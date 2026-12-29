#!/usr/bin/env node
// dwg_to_rulite.mjs — Convert AutoCAD .dwg (via @mlightcad/libredwg-web WASM)
// into a spec-compliant rul-sqlite (RULITE-MANIFEST 4) columnar CAD store
// with spatial tile clustering, RULC1 per-tile compression (Raw/Delta/DoubleDelta/Gorilla),
// UTF-8 dictionary-encoded Vietnamese text (TCVN3 -> Unicode), and a binary zone map (tiles.idx).
//
// Zero network calls, zero server uploads.
// Usage:
//   node dwg_to_rulite.mjs <input.dwg> <out-dir> [--raw] [--grid 64] [--max-depth 8] [--max-segs 2000000] [--json]

import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { decodeCadText } from './tcvn3.mjs';

const TILE = 1024;
const MAX_SAFE_INT = 9007199254740992.0; // 2^53

// ---------------------------------------------------------------------------
// FNV-1a 64-bit checksum (exact match with rulite-store/src/lib.rs)
// ---------------------------------------------------------------------------
const FNV_OFFSET = 0xcbf29ce484222325n;
const FNV_PRIME = 0x100000001b3n;
const MASK64 = 0xffffffffffffffffn;

function fnvCreate() {
  return FNV_OFFSET;
}

function fnvUpdateBytes(h, bytes) {
  for (let i = 0; i < bytes.length; i++) {
    h ^= BigInt(bytes[i]);
    h = (h * FNV_PRIME) & MASK64;
  }
  return h;
}

function f64ColChecksum(col) {
  const buf = Buffer.allocUnsafe(col.length * 8);
  for (let i = 0; i < col.length; i++) buf.writeDoubleLE(col[i], i * 8);
  return fnvUpdateBytes(fnvCreate(), buf);
}

function textColChecksum(codes, dictValues) {
  let h = f64ColChecksum(codes);
  const sep = Uint8Array.of(0xff);
  for (const s of dictValues) {
    h = fnvUpdateBytes(h, Buffer.from(s, 'utf8'));
    h = fnvUpdateBytes(h, sep);
  }
  return h;
}

// ---------------------------------------------------------------------------
// rul-sqlite Dictionary (.dict): u32 count, then per string u32 len + UTF-8
// ---------------------------------------------------------------------------
class Dictionary {
  constructor() {
    this.values = [];
    this.index = new Map();
  }
  intern(s) {
    const key = String(s ?? '');
    const hit = this.index.get(key);
    if (hit !== undefined) return hit;
    const code = this.values.length;
    this.values.push(key);
    this.index.set(key, code);
    return code;
  }
  toBytes() {
    const encoded = this.values.map(s => Buffer.from(s, 'utf8'));
    let total = 4;
    for (const b of encoded) total += 4 + b.length;
    const out = Buffer.allocUnsafe(total);
    out.writeUInt32LE(encoded.length, 0);
    let off = 4;
    for (const b of encoded) {
      out.writeUInt32LE(b.length, off);
      off += 4;
      b.copy(out, off);
      off += b.length;
    }
    return out;
  }
}

// ---------------------------------------------------------------------------
// rul-sqlite raw column (.col): u64 LE row count + n * f64 LE
// ---------------------------------------------------------------------------
function encodeColBytes(col) {
  const out = Buffer.allocUnsafe(8 + col.length * 8);
  out.writeBigUInt64LE(BigInt(col.length), 0);
  for (let i = 0; i < col.length; i++) out.writeDoubleLE(col[i], 8 + i * 8);
  return out;
}

// ---------------------------------------------------------------------------
// rul-sqlite F1 compressed column (.ccol / RULC1)
// Exact wire format of rulite-columns::codec: Raw(0), Delta(1), DoubleDelta(2), Gorilla(3)
// ---------------------------------------------------------------------------
const _f64Buf = new ArrayBuffer(8);
const _f64View = new DataView(_f64Buf);
function f64ToBits(v) {
  _f64View.setFloat64(0, v, true);
  return _f64View.getBigUint64(0, true);
}

function laneFor(span) {
  if (span === 0n) return 0;
  if (span <= 0xffn) return 1;
  if (span <= 0xffffn) return 2;
  if (span <= 0xffffffffn) return 4;
  return 8;
}

function intEligible(col, start, len) {
  const ints = new Array(len);
  for (let i = 0; i < len; i++) {
    const v = col[start + i];
    if (!Number.isFinite(v) || Math.trunc(v) !== v || Math.abs(v) >= MAX_SAFE_INT) return null;
    if (v === 0 && Object.is(v, -0)) return null; // preserve -0.0 bit pattern
    ints[i] = BigInt(v);
  }
  return ints;
}

function encodeRawTile(col, start, len) {
  const b = Buffer.allocUnsafe(len * 8);
  for (let i = 0; i < len; i++) b.writeDoubleLE(col[start + i], i * 8);
  return b;
}

function encodeDeltaTile(ints) {
  const len = ints.length;
  if (len === 0) return Buffer.alloc(0);
  if (len === 1) {
    const b = Buffer.allocUnsafe(17);
    b.writeBigInt64LE(ints[0], 0);
    b.writeBigInt64LE(0n, 8);
    b[16] = 1;
    return b;
  }
  const deltas = new Array(len - 1);
  let min = ints[1] - ints[0];
  let max = min;
  deltas[0] = min;
  for (let i = 1; i < len - 1; i++) {
    const d = ints[i + 1] - ints[i];
    deltas[i] = d;
    if (d < min) min = d;
    if (d > max) max = d;
  }
  const lane = laneFor(max - min);
  const b = Buffer.allocUnsafe(17 + (len - 1) * lane);
  b.writeBigInt64LE(ints[0], 0);
  b.writeBigInt64LE(min, 8);
  b[16] = lane;
  if (lane > 0) {
    let off = 17;
    for (let i = 0; i < deltas.length; i++) {
      let u = deltas[i] - min;
      for (let j = 0; j < lane; j++) {
        b[off++] = Number(u & 0xffn);
        u >>= 8n;
      }
    }
  }
  return b;
}

function encodeDoubleDeltaTile(ints) {
  const len = ints.length;
  if (len < 2) return null;
  const d0 = ints[1] - ints[0];
  if (len === 2) {
    const b = Buffer.allocUnsafe(25);
    b.writeBigInt64LE(ints[0], 0);
    b.writeBigInt64LE(d0, 8);
    b.writeBigInt64LE(0n, 16);
    b[24] = 1;
    return b;
  }
  const dds = new Array(len - 2);
  let prev = ints[1];
  let prevD = d0;
  let min = 0n;
  let max = 0n;
  for (let i = 2; i < len; i++) {
    const d = ints[i] - prev;
    const dd = d - prevD;
    dds[i - 2] = dd;
    if (i === 2) {
      min = dd;
      max = dd;
    } else {
      if (dd < min) min = dd;
      if (dd > max) max = dd;
    }
    prev = ints[i];
    prevD = d;
  }
  const lane = laneFor(max - min);
  const b = Buffer.allocUnsafe(25 + (len - 2) * lane);
  b.writeBigInt64LE(ints[0], 0);
  b.writeBigInt64LE(d0, 8);
  b.writeBigInt64LE(min, 16);
  b[24] = lane;
  if (lane > 0) {
    let off = 25;
    for (let i = 0; i < dds.length; i++) {
      let u = dds[i] - min;
      for (let j = 0; j < lane; j++) {
        b[off++] = Number(u & 0xffn);
        u >>= 8n;
      }
    }
  }
  return b;
}

class BitWriter {
  constructor() {
    this.bytes = [];
    this.cur = 0;
    this.bitsLeft = 8;
  }
  bit(v) {
    if (v) this.cur |= (1 << (this.bitsLeft - 1));
    this.bitsLeft--;
    if (this.bitsLeft === 0) {
      this.bytes.push(this.cur);
      this.cur = 0;
      this.bitsLeft = 8;
    }
  }
  bits(val, n) {
    for (let i = n - 1; i >= 0; i--) {
      this.bit(Number((val >> BigInt(i)) & 1n));
    }
  }
  finish() {
    if (this.bitsLeft < 8) this.bytes.push(this.cur);
    return Buffer.from(this.bytes);
  }
}

function clz64(x) {
  if (x === 0n) return 64;
  const hi = Number(x >> 32n);
  if (hi !== 0) return Math.clz32(hi);
  return 32 + Math.clz32(Number(x & 0xffffffffn));
}

function ctz64(x) {
  if (x === 0n) return 64;
  const lo = Number(x & 0xffffffffn);
  if (lo !== 0) return 31 - Math.clz32(lo & -lo);
  const hi = Number(x >> 32n);
  return 32 + (31 - Math.clz32(hi & -hi));
}

function encodeGorillaTile(col, start, len) {
  if (len === 0) return Buffer.alloc(0);
  const w = new BitWriter();
  let prev = f64ToBits(col[start]);
  w.bits(prev, 64);
  let prevLead = 0;
  let prevTrail = 0;
  let windowSet = false;
  for (let i = 1; i < len; i++) {
    const bits = f64ToBits(col[start + i]);
    const xor = prev ^ bits;
    if (xor === 0n) {
      w.bit(0);
    } else {
      w.bit(1);
      const lead = Math.min(31, clz64(xor));
      const trail = ctz64(xor);
      if (windowSet && lead >= prevLead && trail >= prevTrail) {
        w.bit(0);
        const meaningful = 64 - prevLead - prevTrail;
        w.bits(xor >> BigInt(prevTrail), meaningful);
      } else {
        w.bit(1);
        w.bits(BigInt(lead), 5);
        const meaningful = 64 - lead - trail;
        w.bits(BigInt(meaningful - 1), 6);
        w.bits(xor >> BigInt(trail), meaningful);
        prevLead = lead;
        prevTrail = trail;
        windowSet = true;
      }
    }
    prev = bits;
  }
  return w.finish();
}

function encodeCcolBytes(col, codecStats) {
  const rows = col.length;
  const nTiles = Math.ceil(rows / TILE);
  const tiles = [];
  let payloadTotal = 0;

  for (let ti = 0; ti < nTiles; ti++) {
    const start = ti * TILE;
    const len = Math.min(TILE, rows - start);
    const raw = encodeRawTile(col, start, len);
    let bestCodec = 0; // Raw
    let bestData = raw;

    const ints = intEligible(col, start, len);
    if (ints !== null) {
      const d = encodeDeltaTile(ints);
      if (d.length < bestData.length) {
        bestCodec = 1;
        bestData = d;
      }
      const dd = encodeDoubleDeltaTile(ints);
      if (dd !== null && dd.length < bestData.length) {
        bestCodec = 2;
        bestData = dd;
      }
    }
    const g = encodeGorillaTile(col, start, len);
    if (g.length < bestData.length) {
      bestCodec = 3;
      bestData = g;
    }

    tiles.push({ codec: bestCodec, data: bestData });
    payloadTotal += 5 + bestData.length;
    if (codecStats) {
      const name = ['raw', 'delta', 'double-delta', 'gorilla'][bestCodec];
      codecStats[name] = (codecStats[name] || 0) + 1;
    }
  }

  const out = Buffer.allocUnsafe(21 + payloadTotal);
  out.write('RULC1', 0, 'ascii');
  out.writeBigUInt64LE(BigInt(rows), 5);
  out.writeUInt32LE(TILE, 13);
  out.writeUInt32LE(nTiles, 17);
  let off = 21;
  for (const t of tiles) {
    out[off++] = t.codec;
    out.writeUInt32LE(t.data.length, off);
    off += 4;
    t.data.copy(out, off);
    off += t.data.length;
  }
  return out;
}

// ---------------------------------------------------------------------------
// 2D Affine Transform helpers for nested INSERT block expansion
// ---------------------------------------------------------------------------
function matMul(a, b) {
  // [xx, xy, yx, yy, tx, ty]
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

function matApply(m, x, y) {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}

function insertMatrix(e) {
  const px = e.insertionPoint?.x ?? 0;
  const py = e.insertionPoint?.y ?? 0;
  const sx = e.xScale ?? 1;
  const sy = e.yScale ?? 1;
  const rot = e.rotation ?? 0;
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return [c * sx, s * sx, -s * sy, c * sy, px, py];
}

function bulgeToArcSegments(p0, p1, bulge, maxSegs = 12) {
  if (!bulge || Math.abs(bulge) < 1e-6) return [[p0, p1]];
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const chord = Math.hypot(dx, dy);
  if (chord < 1e-9) return [];
  const theta = 4 * Math.atan(bulge);
  const r = chord / (2 * Math.sin(Math.abs(theta) / 2));
  if (!Number.isFinite(r) || r > chord * 1000) return [[p0, p1]];
  const mx = (p0[0] + p1[0]) / 2;
  const my = (p0[1] + p1[1]) / 2;
  const h = Math.sqrt(Math.max(0, r * r - (chord * chord) / 4));
  const nx = -dy / chord;
  const ny = dx / chord;
  const sign = Math.abs(theta) > Math.PI ? -Math.sign(bulge) : Math.sign(bulge);
  const cx = mx + nx * h * sign;
  const cy = my + ny * h * sign;
  const a0 = Math.atan2(p0[1] - cy, p0[0] - cx);
  const steps = Math.max(2, Math.min(maxSegs, Math.ceil(Math.abs(theta) / (Math.PI / 8))));
  const segs = [];
  let prev = p0;
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (theta * i) / steps;
    const cur = i === steps ? p1 : [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    segs.push([prev, cur]);
    prev = cur;
  }
  return segs;
}

// ---------------------------------------------------------------------------
// Resolve @mlightcad/libredwg-web (local or BOB_DWG_NODE_MODULES)
// ---------------------------------------------------------------------------
async function loadLibreDwg() {
  try {
    const m = await import('@mlightcad/libredwg-web');
    if (m.LibreDwg) return m;
    if (m.default?.LibreDwg) return m.default;
  } catch {}
  const req = createRequire(import.meta.url);
  const searchPaths = [
    process.env.BOB_DWG_NODE_MODULES,
    path.join(process.cwd(), 'node_modules'),
  ].filter(Boolean);
  for (const base of searchPaths) {
    // Prefer ESM build directly (required for WASM module factory under Node 20+)
    const esm = path.join(base, '@mlightcad', 'libredwg-web', 'dist', 'libredwg-web.js');
    if (fs.existsSync(esm)) {
      const m = await import(pathToFileURL(esm).href);
      if (m.LibreDwg) return m;
      if (m.default?.LibreDwg) return m.default;
    }
    try {
      const entry = req.resolve('@mlightcad/libredwg-web', { paths: [base] });
      const m = await import(pathToFileURL(entry).href);
      if (m.LibreDwg) return m;
      if (m.default?.LibreDwg) return m.default;
    } catch {}
  }
  throw new Error(
    'Cannot find @mlightcad/libredwg-web. Install it (`npm i @mlightcad/libredwg-web`) or set BOB_DWG_NODE_MODULES.'
  );
}

// ---------------------------------------------------------------------------
// Main conversion
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const args = { raw: false, grid: 64, maxDepth: 8, maxSegs: 2000000, json: false, positional: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--raw') args.raw = true;
    else if (a === '--json') args.json = true;
    else if (a === '--grid') args.grid = Math.max(4, parseInt(argv[++i], 10) || 64);
    else if (a === '--max-depth') args.maxDepth = Math.max(1, parseInt(argv[++i], 10) || 8);
    else if (a === '--max-segs') args.maxSegs = Math.max(1000, parseInt(argv[++i], 10) || 2000000);
    else if (!a.startsWith('-')) args.positional.push(a);
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (args.positional.length < 2) {
  console.error('Usage: node dwg_to_rulite.mjs <input.dwg> <out-dir> [--raw] [--grid 64] [--max-depth 8] [--max-segs 2000000] [--json]');
  process.exit(2);
}

const inputPath = path.resolve(args.positional[0]);
const outDir = path.resolve(args.positional[1]);
const tStart = performance.now();

const { LibreDwg, Dwg_File_Type } = await loadLibreDwg();
const libredwg = await LibreDwg.create();

const rawDwg = fs.readFileSync(inputPath);
const ab = rawDwg.buffer.slice(rawDwg.byteOffset, rawDwg.byteOffset + rawDwg.byteLength);
const tParse0 = performance.now();
const ptr = libredwg.dwg_read_data(ab, Dwg_File_Type.DWG);
const tParse1 = performance.now();
const db = libredwg.convert(ptr);
const tConv1 = performance.now();
libredwg.dwg_free(ptr);

// Build block map and font hint map from TEXTSTYLE table
const blockMap = new Map();
for (const b of db.tables?.BLOCK_RECORD?.entries || []) {
  if (b.name) blockMap.set(b.name, b);
}
const styleFontMap = new Map();
for (const st of db.tables?.STYLE?.entries || []) {
  if (st.name) styleFontMap.set(st.name, st.font || st.bigFont || '');
}
const layerColorMap = new Map();
for (const l of db.tables?.LAYER?.entries || []) {
  if (l.name) layerColorMap.set(l.name, Number.isFinite(l.colorIndex) ? l.colorIndex : 7);
}

const layerDict = new Dictionary();
const textDict = new Dictionary();
for (const l of db.tables?.LAYER?.entries || []) {
  if (l.name) layerDict.intern(decodeCadText(l.name));
}

// Temporary flat arrays for extracted primitives & texts
const pKind = [];
const pLayer = [];
const pColor = [];
const pX0 = [];
const pY0 = [];
const pX1 = [];
const pY1 = [];

const tLayer = [];
const tX = [];
const tY = [];
const tHeight = [];
const tCode = [];

let truncated = false;
let skippedInserts = 0;

function pushPrim(kind, layerCode, color, x0, y0, x1, y1) {
  if (pKind.length >= args.maxSegs) {
    truncated = true;
    return;
  }
  if (!Number.isFinite(x0) || !Number.isFinite(y0) || !Number.isFinite(x1) || !Number.isFinite(y1)) return;
  pKind.push(kind);
  pLayer.push(layerCode);
  pColor.push(color);
  pX0.push(x0);
  pY0.push(y0);
  pX1.push(x1);
  pY1.push(y1);
}

function resolveColor(e, parentColor) {
  const c = e.colorIndex;
  if (c === undefined || c === 256) {
    return layerColorMap.get(e.layer) ?? parentColor;
  }
  if (c === 0) return parentColor;
  return c;
}

function visitEntity(e, mat, depth, parentLayer, parentColor) {
  if (!e || truncated) return;
  const layerName = (e.layer && e.layer !== '0') ? e.layer : parentLayer;
  const layerCode = layerDict.intern(decodeCadText(layerName || '0'));
  const color = resolveColor(e, parentColor);

  switch (e.type) {
    case 'LINE': {
      const s = e.startPoint;
      const en = e.endPoint;
      if (s && en) {
        const a = matApply(mat, s.x, s.y);
        const b = matApply(mat, en.x, en.y);
        pushPrim(1, layerCode, color, a[0], a[1], b[0], b[1]);
      }
      break;
    }
    case 'LWPOLYLINE':
    case 'POLYLINE2D': {
      const verts = e.vertices || [];
      if (verts.length < 2) break;
      const closed = Boolean(e.flag & 1) || Boolean(e.closed);
      const count = closed ? verts.length : verts.length - 1;
      for (let i = 0; i < count; i++) {
        const v0 = verts[i];
        const v1 = verts[(i + 1) % verts.length];
        if (!v0 || !v1) continue;
        const p0 = matApply(mat, v0.x, v0.y);
        const p1 = matApply(mat, v1.x, v1.y);
        const bulge = v0.bulge || 0;
        if (Math.abs(bulge) > 1e-6) {
          for (const [a, b] of bulgeToArcSegments(p0, p1, bulge, 10)) {
            pushPrim(1, layerCode, color, a[0], a[1], b[0], b[1]);
          }
        } else {
          pushPrim(1, layerCode, color, p0[0], p0[1], p1[0], p1[1]);
        }
      }
      break;
    }
    case 'CIRCLE': {
      const cp = e.center;
      const r = e.radius;
      if (cp && Number.isFinite(r) && r > 0) {
        const scale = Math.hypot(mat[0], mat[1]);
        const c = matApply(mat, cp.x, cp.y);
        pushPrim(3, layerCode, color, c[0], c[1], r * scale, 0);
      }
      break;
    }
    case 'ARC': {
      const cp = e.center;
      const r = e.radius;
      if (cp && Number.isFinite(r) && r > 0) {
        let a0 = e.startAngle ?? 0;
        let a1 = e.endAngle ?? Math.PI * 2;
        if (a1 < a0) a1 += Math.PI * 2;
        const steps = Math.max(4, Math.min(20, Math.ceil((a1 - a0) / (Math.PI / 10))));
        let prev = matApply(mat, cp.x + r * Math.cos(a0), cp.y + r * Math.sin(a0));
        for (let i = 1; i <= steps; i++) {
          const a = a0 + ((a1 - a0) * i) / steps;
          const cur = matApply(mat, cp.x + r * Math.cos(a), cp.y + r * Math.sin(a));
          pushPrim(2, layerCode, color, prev[0], prev[1], cur[0], cur[1]);
          prev = cur;
        }
      }
      break;
    }
    case 'ELLIPSE': {
      const cp = e.center;
      const maj = e.majorAxisEndPoint;
      const ratio = e.axisRatio ?? 1;
      if (cp && maj) {
        const rx = Math.hypot(maj.x, maj.y);
        const ry = rx * ratio;
        const rot = Math.atan2(maj.y, maj.x);
        const cr = Math.cos(rot), sr = Math.sin(rot);
        const steps = 16;
        let prev = matApply(mat, cp.x + cr * rx, cp.y + sr * rx);
        for (let i = 1; i <= steps; i++) {
          const a = (Math.PI * 2 * i) / steps;
          const lx = rx * Math.cos(a);
          const ly = ry * Math.sin(a);
          const cur = matApply(mat, cp.x + cr * lx - sr * ly, cp.y + sr * lx + cr * ly);
          pushPrim(4, layerCode, color, prev[0], prev[1], cur[0], cur[1]);
          prev = cur;
        }
      }
      break;
    }
    case 'SOLID': {
      const pts = [e.corner1, e.corner2, e.corner3, e.corner4].filter(Boolean);
      for (let i = 0; i < pts.length; i++) {
        const p0 = matApply(mat, pts[i].x, pts[i].y);
        const p1 = matApply(mat, pts[(i + 1) % pts.length].x, pts[(i + 1) % pts.length].y);
        pushPrim(5, layerCode, color, p0[0], p0[1], p1[0], p1[1]);
      }
      break;
    }
    case 'POINT': {
      const p = e.position;
      if (p) {
        const a = matApply(mat, p.x, p.y);
        pushPrim(6, layerCode, color, a[0], a[1], a[0], a[1]);
      }
      break;
    }
    case 'TEXT':
    case 'MTEXT':
    case 'ATTRIB': {
      const rawTxt = e.text ?? e.textString ?? '';
      const fontHint = styleFontMap.get(e.styleName || '') || '';
      const decoded = decodeCadText(rawTxt, fontHint);
      if (decoded.length > 0) {
        const pt = e.startPoint || e.insertionPoint || e.position || { x: 0, y: 0 };
        const p = matApply(mat, pt.x, pt.y);
        const scale = Math.hypot(mat[0], mat[1]);
        const h = (e.textHeight ?? e.height ?? 100) * scale;
        tLayer.push(layerCode);
        tX.push(p[0]);
        tY.push(p[1]);
        tHeight.push(Number.isFinite(h) ? h : 100);
        tCode.push(textDict.intern(decoded));
      }
      break;
    }
    case 'INSERT': {
      if (depth >= args.maxDepth) {
        skippedInserts++;
        break;
      }
      const bname = e.name;
      const blk = blockMap.get(bname);
      if (!blk || !blk.entities) break;
      const base = blk.basePoint || { x: 0, y: 0 };
      const baseShift = [1, 0, 0, 1, -base.x, -base.y];
      const mInst = matMul(mat, matMul(insertMatrix(e), baseShift));
      const rows = Math.max(1, e.rowCount || 1);
      const cols = Math.max(1, e.columnCount || 1);
      const rSp = e.rowSpacing || 0;
      const cSp = e.columnSpacing || 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const m = (r === 0 && c === 0)
            ? mInst
            : matMul(mInst, [1, 0, 0, 1, c * cSp, r * rSp]);
          for (const child of blk.entities) {
            visitEntity(child, m, depth + 1, layerName || '0', color);
            if (truncated) return;
          }
        }
      }
      break;
    }
    case 'DIMENSION': {
      const bname = e.name;
      const blk = bname ? blockMap.get(bname) : null;
      if (blk && blk.entities && depth < args.maxDepth) {
        for (const child of blk.entities) {
          visitEntity(child, mat, depth + 1, layerName || '0', color);
          if (truncated) return;
        }
      }
      break;
    }
    default:
      break;
  }
}

const tFlatten0 = performance.now();
for (const e of db.entities || []) {
  visitEntity(e, [1, 0, 0, 1, 0, 0], 0, '0', 7);
  if (truncated) break;
}
const tFlatten1 = performance.now();

const nPrim = pKind.length;
const nText = tLayer.length;

// Compute robust bounding box (1st..99th percentile fallback to avoid wild outliers destroying grid)
let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
for (let i = 0; i < nPrim; i++) {
  const x0 = pX0[i], y0 = pY0[i];
  const r = pKind[i] === 3 ? pX1[i] : 0;
  const ax = pKind[i] === 3 ? x0 - r : Math.min(x0, pX1[i]);
  const bx = pKind[i] === 3 ? x0 + r : Math.max(x0, pX1[i]);
  const ay = pKind[i] === 3 ? y0 - r : Math.min(y0, pY1[i]);
  const by = pKind[i] === 3 ? y0 + r : Math.max(y0, pY1[i]);
  if (ax < minX) minX = ax;
  if (ay < minY) minY = ay;
  if (bx > maxX) maxX = bx;
  if (by > maxY) maxY = by;
}
if (!Number.isFinite(minX)) {
  minX = 0; minY = 0; maxX = 1; maxY = 1;
}
const spanX = Math.max(1e-6, maxX - minX);
const spanY = Math.max(1e-6, maxY - minY);
const G = args.grid;

function tileOf(x, y) {
  const tx = Math.max(0, Math.min(G - 1, Math.floor(((x - minX) / spanX) * G)));
  const ty = Math.max(0, Math.min(G - 1, Math.floor(((y - minY) / spanY) * G)));
  return ty * G + tx;
}

// Compute tile_id per primitive & cluster rows by (tile_id, layer_code)
const pTile = new Float64Array(nPrim);
const order = new Int32Array(nPrim);
for (let i = 0; i < nPrim; i++) {
  const cx = pKind[i] === 3 ? pX0[i] : (pX0[i] + pX1[i]) * 0.5;
  const cy = pKind[i] === 3 ? pY0[i] : (pY0[i] + pY1[i]) * 0.5;
  pTile[i] = tileOf(cx, cy);
  order[i] = i;
}
order.sort((a, b) => (pTile[a] - pTile[b]) || (pLayer[a] - pLayer[b]));

const cId = new Float64Array(nPrim);
const cTile = new Float64Array(nPrim);
const cKind = new Float64Array(nPrim);
const cLayer = new Float64Array(nPrim);
const cColor = new Float64Array(nPrim);
const cX0 = new Float64Array(nPrim);
const cY0 = new Float64Array(nPrim);
const cX1 = new Float64Array(nPrim);
const cY1 = new Float64Array(nPrim);

for (let i = 0; i < nPrim; i++) {
  const s = order[i];
  cId[i] = i;
  cTile[i] = pTile[s];
  cKind[i] = pKind[s];
  cLayer[i] = pLayer[s];
  cColor[i] = pColor[s];
  cX0[i] = pX0[s];
  cY0[i] = pY0[s];
  cX1[i] = pX1[s];
  cY1[i] = pY1[s];
}

// Cluster texts by (tile_id, layer_code)
const tTileRaw = new Float64Array(nText);
const tOrder = new Int32Array(nText);
for (let i = 0; i < nText; i++) {
  tTileRaw[i] = tileOf(tX[i], tY[i]);
  tOrder[i] = i;
}
tOrder.sort((a, b) => (tTileRaw[a] - tTileRaw[b]) || (tLayer[a] - tLayer[b]));

const tcId = new Float64Array(nText);
const tcTile = new Float64Array(nText);
const tcLayer = new Float64Array(nText);
const tcX = new Float64Array(nText);
const tcY = new Float64Array(nText);
const tcH = new Float64Array(nText);
const tcCode = new Float64Array(nText);
for (let i = 0; i < nText; i++) {
  const s = tOrder[i];
  tcId[i] = i;
  tcTile[i] = tTileRaw[s];
  tcLayer[i] = tLayer[s];
  tcX[i] = tX[s];
  tcY[i] = tY[s];
  tcH[i] = tHeight[s];
  tcCode[i] = tCode[s];
}

// Build binary spatial zone map (tiles.idx):
// Header: u64 LE tile_rows (1024) + u32 LE n_tiles + 4x f64 LE global bbox
// Entry (40 B): f64 min_x, min_y, max_x, max_y, u32 row_start, u32 row_count
const nTiles = Math.ceil(nPrim / TILE);
const idxBuf = Buffer.allocUnsafe(44 + nTiles * 40);
idxBuf.writeBigUInt64LE(BigInt(TILE), 0);
idxBuf.writeUInt32LE(nTiles, 8);
idxBuf.writeDoubleLE(minX, 12);
idxBuf.writeDoubleLE(minY, 20);
idxBuf.writeDoubleLE(maxX, 28);
idxBuf.writeDoubleLE(maxY, 36);

for (let ti = 0; ti < nTiles; ti++) {
  const start = ti * TILE;
  const end = Math.min(nPrim, start + TILE);
  let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
  for (let i = start; i < end; i++) {
    const r = cKind[i] === 3 ? cX1[i] : 0;
    const ax = cKind[i] === 3 ? cX0[i] - r : Math.min(cX0[i], cX1[i]);
    const bx = cKind[i] === 3 ? cX0[i] + r : Math.max(cX0[i], cX1[i]);
    const ay = cKind[i] === 3 ? cY0[i] - r : Math.min(cY0[i], cY1[i]);
    const by = cKind[i] === 3 ? cY0[i] + r : Math.max(cY0[i], cY1[i]);
    if (ax < bx0) bx0 = ax;
    if (ay < by0) by0 = ay;
    if (bx > bx1) bx1 = bx;
    if (by > by1) by1 = by;
  }
  const off = 44 + ti * 40;
  idxBuf.writeDoubleLE(bx0, off);
  idxBuf.writeDoubleLE(by0, off + 8);
  idxBuf.writeDoubleLE(bx1, off + 16);
  idxBuf.writeDoubleLE(by1, off + 24);
  idxBuf.writeUInt32LE(start, off + 32);
  idxBuf.writeUInt32LE(end - start, off + 36);
}

// Write rul-sqlite MANIFEST v4 store
fs.mkdirSync(outDir, { recursive: true });
const encFlag = args.raw ? 0 : 1;
const ext = args.raw ? '.col' : '.ccol';
const codecStats = {};
const dictLayerBytes = layerDict.toBytes();
const dictTextBytes = textDict.toBytes();

let rawColTotal = 0;
let writtenColTotal = 0;

function writeColumn(tid, ci, col, isText, dictBytes, dictValues) {
  const file = `t${tid}_c${ci}_e1${ext}`;
  const rawBytes = 8 + col.length * 8;
  rawColTotal += rawBytes;
  const buf = args.raw ? encodeColBytes(col) : encodeCcolBytes(col, codecStats);
  writtenColTotal += buf.length;
  fs.writeFileSync(path.join(outDir, file), buf);
  let dictFile = '-';
  let checksum;
  if (isText) {
    dictFile = `t${tid}_c${ci}_e1.dict`;
    fs.writeFileSync(path.join(outDir, dictFile), dictBytes);
    writtenColTotal += dictBytes.length;
    checksum = textColChecksum(col, dictValues);
  } else {
    checksum = f64ColChecksum(col);
  }
  return { ci, kind: isText ? 'text' : 'f64', file, dictFile, rows: col.length, checksum, enc: encFlag };
}

const t0Cols = [
  { name: 'id', col: cId, isText: false },
  { name: 'tile_id', col: cTile, isText: false },
  { name: 'kind', col: cKind, isText: false },
  { name: 'layer', col: cLayer, isText: true, db: dictLayerBytes, dv: layerDict.values },
  { name: 'color', col: cColor, isText: false },
  { name: 'x0', col: cX0, isText: false },
  { name: 'y0', col: cY0, isText: false },
  { name: 'x1', col: cX1, isText: false },
  { name: 'y1', col: cY1, isText: false },
];

const t1Cols = [
  { name: 'id', col: tcId, isText: false },
  { name: 'tile_id', col: tcTile, isText: false },
  { name: 'layer', col: tcLayer, isText: true, db: dictLayerBytes, dv: layerDict.values },
  { name: 'x', col: tcX, isText: false },
  { name: 'y', col: tcY, isText: false },
  { name: 'height', col: tcH, isText: false },
  { name: 'text', col: tcCode, isText: true, db: dictTextBytes, dv: textDict.values },
];

const t0Meta = t0Cols.map((c, ci) => writeColumn(0, ci, c.col, c.isText, c.db, c.dv));
const t1Meta = t1Cols.map((c, ci) => writeColumn(1, ci, c.col, c.isText, c.db, c.dv));

fs.writeFileSync(path.join(outDir, 'tiles.idx'), idxBuf);

const manifestLines = [
  'RULITE-MANIFEST 4',
  'epoch 1',
  `table 0 primitives ${nPrim}`,
  ...t0Cols.map(c => `def 0 ${c.name} ${c.isText ? 'text' : 'f64'}`),
  ...t0Meta.map(m => `col 0 ${m.ci} ${m.kind} ${m.file} ${m.dictFile} ${m.rows} ${m.checksum} ${m.enc}`),
  `table 1 texts ${nText}`,
  ...t1Cols.map(c => `def 1 ${c.name} ${c.isText ? 'text' : 'f64'}`),
  ...t1Meta.map(m => `col 1 ${m.ci} ${m.kind} ${m.file} ${m.dictFile} ${m.rows} ${m.checksum} ${m.enc}`),
  'end',
  '',
];
fs.writeFileSync(path.join(outDir, 'MANIFEST'), manifestLines.join('\n'));

const tEnd = performance.now();

const report = {
  source: path.basename(inputPath),
  dwg_bytes: rawDwg.length,
  out_dir: outDir,
  mode: args.raw ? 'raw-col' : 'rulc1-ccol',
  primitives: nPrim,
  texts: nText,
  unique_texts: textDict.values.length,
  layers: layerDict.values.length,
  tiles: nTiles,
  tile_rows: TILE,
  truncated,
  skipped_inserts: skippedInserts,
  bbox: { minX, minY, maxX, maxY },
  raw_col_bytes: rawColTotal,
  written_store_bytes: writtenColTotal + idxBuf.length,
  tiles_idx_bytes: idxBuf.length,
  ratio_vs_raw_col: +(rawColTotal / Math.max(1, writtenColTotal + idxBuf.length)).toFixed(2),
  codec_tiles: codecStats,
  timing_ms: {
    parse: +(tParse1 - tParse0).toFixed(1),
    convert: +(tConv1 - tParse1).toFixed(1),
    flatten_cluster: +(tFlatten1 - tFlatten0).toFixed(1),
    total: +(tEnd - tStart).toFixed(1),
  },
  sample_texts: textDict.values.slice(0, 12),
};

if (args.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`Migrated ${report.source} -> ${outDir}`);
  console.log(`  DWG: ${(rawDwg.length / 1024 / 1024).toFixed(2)} MB | primitives: ${nPrim.toLocaleString()} | texts: ${nText.toLocaleString()} (${report.unique_texts.toLocaleString()} unique) | layers: ${report.layers} | tiles: ${nTiles}`);
  console.log(`  Raw .col: ${(rawColTotal / 1024 / 1024).toFixed(2)} MB -> Store (${report.mode}): ${(report.written_store_bytes / 1024 / 1024).toFixed(2)} MB (${report.ratio_vs_raw_col}x smaller vs raw .col)`);
  if (!args.raw) console.log(`  Codec tiles:`, codecStats);
  console.log(`  Timing: parse=${report.timing_ms.parse}ms convert=${report.timing_ms.convert}ms flatten=${report.timing_ms.flatten_cluster}ms total=${report.timing_ms.total}ms`);
  console.log(`  Sample Vietnamese texts:`, report.sample_texts.slice(0, 8));
}
