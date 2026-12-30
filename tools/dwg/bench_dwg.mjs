#!/usr/bin/env node
// Reproducible WebAssembly benchmark for tools/dwg/bob_cad3d.wasm
// Measures: byte size (raw + gzip-9), imports/exports, instantiation time,
// batch wall/column extrusion (100 / 1,000 / 10,000 walls) + linear memory bytes,
// total volume checksum, and 100k ray-OBB picks. Median of >= 7 runs.

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { performance } from "node:perf_hooks";

function parseArgs(argv) {
  const opts = {
    wasm: path.resolve(path.dirname(new URL(import.meta.url).pathname), "bob_cad3d.wasm"),
    runs: 9,
    label: "run",
    out: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--wasm") opts.wasm = path.resolve(argv[++i]);
    else if (a === "--runs") opts.runs = Math.max(7, Number(argv[++i]) || 9);
    else if (a === "--label") opts.label = argv[++i];
    else if (a === "--out") opts.out = path.resolve(argv[++i]);
  }
  return opts;
}

function stats(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const n = s.length;
  const mid = Math.floor(n / 2);
  const median = n % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) * 0.5;
  const p90 = s[Math.min(n - 1, Math.ceil(n * 0.9) - 1)];
  return {
    runs: n,
    median_ms: Number(median.toFixed(4)),
    min_ms: Number(s[0].toFixed(4)),
    p90_ms: Number(p90.toFixed(4)),
    max_ms: Number(s[n - 1].toFixed(4)),
  };
}

function makeWallsBuffer(count) {
  // Record layout: 32 bytes [x0, y0, x1, y1, z0, h, t, pad] (f32 LE)
  const buf = new Float32Array(count * 8);
  for (let i = 0; i < count; i++) {
    const o = i * 8;
    const col = (i % 10) === 0;
    const gx = (i % 100) * 4.5;
    const gy = Math.floor(i / 100) * 4.5;
    if (col) {
      buf[o] = gx;
      buf[o + 1] = gy;
      buf[o + 2] = gx;
      buf[o + 3] = gy;
      buf[o + 4] = 0.0;
      buf[o + 5] = 3.2;
      buf[o + 6] = 0.35;
      buf[o + 7] = 0.0;
    } else {
      const ang = (i * 0.6180339887) % (Math.PI * 2);
      const len = 1.5 + (i % 7) * 0.8;
      buf[o] = gx;
      buf[o + 1] = gy;
      buf[o + 2] = gx + Math.cos(ang) * len;
      buf[o + 3] = gy + Math.sin(ang) * len;
      buf[o + 4] = (i % 3) * 3.0;
      buf[o + 5] = 2.8 + (i % 4) * 0.3;
      buf[o + 6] = 0.15 + (i % 3) * 0.05;
      buf[o + 7] = 0.0;
    }
  }
  return buf;
}

function instantiate(mod) {
  const inst = new WebAssembly.Instance(mod, {});
  const ex = inst.exports;
  if (typeof ex.alien_lib_init === "function") ex.alien_lib_init();
  return ex;
}

function benchExtrude(mod, count, runs) {
  const walls = makeWallsBuffer(count);
  const inBytes = walls.byteLength;
  const outBytes = count * 36 * 12; // 36 verts/wall * 3 f32 * 4 B

  // Fresh instance per batch size to capture exact linear memory footprint
  const ex = instantiate(mod);
  const memAfterInit = ex.memory.buffer.byteLength;

  const inPtr = ex.alien_wasm_alloc(inBytes);
  const op = ex.alien_wasm_alloc(outBytes);
  const on = ex.alien_wasm_alloc(outBytes);
  if (!inPtr || !op || !on) {
    throw new Error(`alien_wasm_alloc failed for count=${count}`);
  }
  new Uint8Array(ex.memory.buffer, inPtr, inBytes).set(
    new Uint8Array(walls.buffer, walls.byteOffset, inBytes)
  );
  const memAfterAlloc = ex.memory.buffer.byteLength;

  // Warmup
  const warmVerts = ex.ag_cad3d_extrude_batch(inPtr, count, op, on);
  if (warmVerts !== count * 36) {
    throw new Error(`Expected ${count * 36} verts for count=${count}, got ${warmVerts}`);
  }
  const vol = ex.ag_cad3d_total_volume(inPtr, count);

  const times = [];
  const volTimes = [];
  let vertsOut = 0;
  for (let r = 0; r < runs; r++) {
    const t0 = performance.now();
    vertsOut = ex.ag_cad3d_extrude_batch(inPtr, count, op, on);
    const t1 = performance.now();
    times.push(t1 - t0);

    const v0 = performance.now();
    ex.ag_cad3d_total_volume(inPtr, count);
    const v1 = performance.now();
    volTimes.push(v1 - v0);
  }
  const memAfterExtrude = ex.memory.buffer.byteLength;

  // Quick position checksum (sum of first & last vertices)
  const posView = new Float32Array(ex.memory.buffer, op, count * 36 * 3);
  const posChecksum =
    posView[0] + posView[1] + posView[2] +
    posView[posView.length - 3] + posView[posView.length - 2] + posView[posView.length - 1];

  // Free allocations (best effort)
  ex.alien_wasm_free(on);
  ex.alien_wasm_free(op);
  ex.alien_wasm_free(inPtr);

  return {
    count,
    expected_verts: count * 36,
    verts_out: vertsOut,
    in_bytes: inBytes,
    out_bytes_each: outBytes,
    mem_bytes_after_init: memAfterInit,
    mem_bytes_after_alloc: memAfterAlloc,
    mem_bytes_after_extrude: memAfterExtrude,
    mem_overhead_bytes: memAfterExtrude - (inBytes + outBytes * 2),
    volume_m3_checksum: Number(vol.toFixed(6)),
    pos_checksum: Number(posChecksum.toFixed(6)),
    extrude: stats(times),
    total_volume: stats(volTimes),
    walls_per_ms: Number((count / stats(times).median_ms).toFixed(1)),
  };
}

function benchRayObb100k(mod, runs) {
  const ex = instantiate(mod);
  const totalPicks = 100000;
  // Precompute deterministic rays outside timing loop? Pass scalars directly from small arrays
  // so loop measures call + ray-OBB math with minimal JS RNG overhead.
  const nBoxes = 64;
  const boxes = new Float64Array(nBoxes * 7);
  for (let i = 0; i < nBoxes; i++) {
    const o = i * 7;
    const col = i % 8 === 0;
    boxes[o] = (i % 8) * 3.0;
    boxes[o + 1] = Math.floor(i / 8) * 3.0;
    boxes[o + 2] = col ? boxes[o] : boxes[o] + 2.4;
    boxes[o + 3] = col ? boxes[o + 1] : boxes[o + 1] + (i % 3 === 0 ? 1.2 : 0.0);
    boxes[o + 4] = 0.0;
    boxes[o + 5] = 3.0;
    boxes[o + 6] = col ? 0.35 : 0.2;
  }

  // Warmup
  let warmHits = 0;
  for (let i = 0; i < 2000; i++) {
    const b = (i & 63) * 7;
    const oy = 1.5;
    const oz = -(boxes[b + 1] + 5.0);
    const hit = ex.ag_cad3d_hit_box(
      boxes[b] + 0.5, oy, oz,
      0.0, 0.0, 1.0,
      boxes[b], boxes[b + 1], boxes[b + 2], boxes[b + 3],
      boxes[b + 4], boxes[b + 5], boxes[b + 6]
    );
    if (hit >= 0) warmHits++;
  }

  const times = [];
  let hits = 0;
  let distSum = 0;
  for (let r = 0; r < runs; r++) {
    hits = 0;
    distSum = 0;
    const t0 = performance.now();
    for (let i = 0; i < totalPicks; i++) {
      const bi = (i & 63) * 7;
      // Half hit directly down -Z (towards CAD +Y), half miss offset far right
      const miss = (i & 1) === 1;
      const ox = miss ? boxes[bi] + 20.0 : boxes[bi] + 0.5;
      const oy = 1.5;
      const oz = -(boxes[bi + 1] - 4.0);
      const t = ex.ag_cad3d_hit_box(
        ox, oy, oz,
        0.0, 0.0, -1.0,
        boxes[bi], boxes[bi + 1], boxes[bi + 2], boxes[bi + 3],
        boxes[bi + 4], boxes[bi + 5], boxes[bi + 6]
      );
      if (t >= 0.0) {
        hits++;
        distSum += t;
      }
    }
    const t1 = performance.now();
    times.push(t1 - t0);
  }
  const s = stats(times);
  return {
    picks: totalPicks,
    warmup_hits: warmHits,
    hits,
    dist_checksum: Number(distSum.toFixed(4)),
    ...s,
    picks_per_sec: Math.round((totalPicks / s.median_ms) * 1000),
  };
}

function benchValidateBatch(mod, count, runs) {
  const ex = instantiate(mod);
  if (typeof ex.ag_cad3d_validate_batch !== "function") return null;
  const walls = makeWallsBuffer(count);
  const inBytes = walls.byteLength;
  const inPtr = ex.alien_wasm_alloc(inBytes);
  new Uint8Array(ex.memory.buffer, inPtr, inBytes).set(
    new Uint8Array(walls.buffer, walls.byteOffset, inBytes)
  );
  const warm = ex.ag_cad3d_validate_batch(inPtr, count);
  if (warm !== count) {
    throw new Error(`validate_batch expected ${count}, got ${warm}`);
  }
  const times = [];
  let out = 0;
  for (let r = 0; r < runs; r++) {
    const t0 = performance.now();
    out = ex.ag_cad3d_validate_batch(inPtr, count);
    const t1 = performance.now();
    times.push(t1 - t0);
  }
  ex.alien_wasm_free(inPtr);
  return { count, valid_out: out, ...stats(times) };
}

function benchOverlapCount(mod, count, runs) {
  const ex = instantiate(mod);
  if (typeof ex.ag_cad3d_overlap_count !== "function") return null;
  const walls = makeWallsBuffer(count);
  const inBytes = walls.byteLength;
  const inPtr = ex.alien_wasm_alloc(inBytes);
  new Uint8Array(ex.memory.buffer, inPtr, inBytes).set(
    new Uint8Array(walls.buffer, walls.byteOffset, inBytes)
  );
  const warm = ex.ag_cad3d_overlap_count(inPtr, count);
  const times = [];
  let out = 0;
  for (let r = 0; r < runs; r++) {
    const t0 = performance.now();
    out = ex.ag_cad3d_overlap_count(inPtr, count);
    const t1 = performance.now();
    times.push(t1 - t0);
  }
  ex.alien_wasm_free(inPtr);
  return { count, overlaps: out, pairs_checked: (count * (count - 1)) / 2, ...stats(times) };
}

function benchTemplates(mod, runs) {
  const ex = instantiate(mod);
  if (typeof ex.ag_cad3d_template_count !== "function" || typeof ex.ag_cad3d_gen_template !== "function") {
    return null;
  }
  const tcount = ex.ag_cad3d_template_count();
  const maxBoxes = 128;
  const outPtr = ex.alien_wasm_alloc(maxBoxes * 32);
  const names = ["house_1f", "house_2f", "l_shape", "office_grid", "studio_room", "corridor_bays"];
  const templates = [];
  for (let id = 0; id < tcount; id++) {
    const n = ex.ag_cad3d_gen_template(id, 3.0, 0.2, outPtr, maxBoxes);
    if (n <= 0) throw new Error(`gen_template(${id}) returned ${n}`);
    const valid = ex.ag_cad3d_validate_batch(outPtr, n);
    const overlaps = ex.ag_cad3d_overlap_count(outPtr, n);
    const vol = ex.ag_cad3d_total_volume(outPtr, n);
    const times = [];
    for (let r = 0; r < runs; r++) {
      const t0 = performance.now();
      ex.ag_cad3d_gen_template(id, 3.0, 0.2, outPtr, maxBoxes);
      const t1 = performance.now();
      times.push(t1 - t0);
    }
    templates.push({
      id,
      name: names[id] || `tmpl_${id}`,
      boxes: n,
      valid,
      overlaps,
      volume_m3: Number(vol.toFixed(4)),
      ...stats(times),
    });
  }
  const memBytes = ex.memory.buffer.byteLength;
  ex.alien_wasm_free(outPtr);
  return { template_count: tcount, mem_bytes: memBytes, templates };
}

function benchSliceCase(mod, name, fillFn, zPlane, spacing, layerH, scaleMm, feedMmMin, maxSegs, runs) {
  const ex = instantiate(mod);
  if (
    typeof ex.ag_cad3d_slice_stats !== "function" ||
    typeof ex.ag_cad3d_slice_layer !== "function" ||
    typeof ex.ag_cad3d_slice_infill !== "function"
  ) {
    return null;
  }
  const { ptr: inPtr, count } = fillFn(ex);
  const statsPtr = ex.alien_wasm_alloc(48); // 6 f64
  const segsPtr = ex.alien_wasm_alloc(maxSegs * 16); // 4 f32 per seg

  // Warmup & read checksums
  const nl = ex.ag_cad3d_slice_stats(inPtr, count, layerH, scaleMm, feedMmMin, statsPtr);
  const sf = new Float64Array(ex.memory.buffer, statsPtr, 6);
  const statsOut = {
    layers: sf[0],
    total_segs: sf[1],
    cut_mm: Number(sf[2].toFixed(2)),
    travel_mm: Number(sf[3].toFixed(2)),
    est_filament_m: Number(sf[4].toFixed(4)),
    est_time_s: Number(sf[5].toFixed(2)),
  };
  const layerSegs = ex.ag_cad3d_slice_layer(inPtr, count, zPlane, segsPtr, maxSegs);
  const infillSegs = ex.ag_cad3d_slice_infill(inPtr, count, zPlane, spacing, segsPtr, maxSegs);
  if (nl < 0 || layerSegs < 0 || infillSegs < 0) {
    throw new Error(`slice benchmark failed for ${name}: nl=${nl}, layerSegs=${layerSegs}, infillSegs=${infillSegs}`);
  }

  const tStats = [];
  const tLayer = [];
  const tInfill = [];
  for (let r = 0; r < runs; r++) {
    let t0 = performance.now();
    ex.ag_cad3d_slice_stats(inPtr, count, layerH, scaleMm, feedMmMin, statsPtr);
    tStats.push(performance.now() - t0);

    t0 = performance.now();
    ex.ag_cad3d_slice_layer(inPtr, count, zPlane, segsPtr, maxSegs);
    tLayer.push(performance.now() - t0);

    t0 = performance.now();
    ex.ag_cad3d_slice_infill(inPtr, count, zPlane, spacing, segsPtr, maxSegs);
    tInfill.push(performance.now() - t0);
  }
  const memBytes = ex.memory.buffer.byteLength;
  ex.alien_wasm_free(segsPtr);
  ex.alien_wasm_free(statsPtr);
  ex.alien_wasm_free(inPtr);

  return {
    name,
    boxes: count,
    z_plane: zPlane,
    spacing,
    layer_h_mm: layerH,
    scale_mm_per_unit: scaleMm,
    feed_mm_min: feedMmMin,
    mem_bytes: memBytes,
    stats_out: statsOut,
    layer_segs: layerSegs,
    infill_segs: infillSegs,
    slice_stats: stats(tStats),
    slice_layer: stats(tLayer),
    slice_infill: stats(tInfill),
  };
}

function benchSlice(mod, runs) {
  const probe = instantiate(mod);
  if (typeof probe.ag_cad3d_slice_stats !== "function") return null;

  const h1 = benchSliceCase(
    mod,
    "house_1f",
    (ex) => {
      const p = ex.alien_wasm_alloc(64 * 32);
      const n = ex.ag_cad3d_gen_template(0, 3.0, 0.2, p, 64);
      return { ptr: p, count: n };
    },
    1.5, 0.5, 2.0, 20.0, 1800.0, 1024, runs
  );
  const h2 = benchSliceCase(
    mod,
    "house_2f",
    (ex) => {
      const p = ex.alien_wasm_alloc(64 * 32);
      const n = ex.ag_cad3d_gen_template(1, 3.0, 0.2, p, 64);
      return { ptr: p, count: n };
    },
    1.5, 0.5, 2.0, 20.0, 1800.0, 1024, runs
  );
  const w1k = benchSliceCase(
    mod,
    "stress_1000",
    (ex) => {
      const walls = makeWallsBuffer(1000);
      const p = ex.alien_wasm_alloc(walls.byteLength);
      new Uint8Array(ex.memory.buffer, p, walls.byteLength).set(
        new Uint8Array(walls.buffer, walls.byteOffset, walls.byteLength)
      );
      return { ptr: p, count: 1000 };
    },
    1.5, 0.5, 2.0, 20.0, 1800.0, 8192, runs
  );
  return { house_1f: h1, house_2f: h2, stress_1000: w1k };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const raw = fs.readFileSync(opts.wasm);
  const gzip = zlib.gzipSync(raw, { level: 9 });
  const mod = new WebAssembly.Module(raw);
  const imports = WebAssembly.Module.imports(mod);
  const exportsList = WebAssembly.Module.exports(mod);

  // Instantiation benchmark
  const initTimes = [];
  let baseMemBytes = 0;
  for (let r = 0; r < opts.runs; r++) {
    const t0 = performance.now();
    const ex = instantiate(mod);
    const t1 = performance.now();
    initTimes.push(t1 - t0);
    baseMemBytes = ex.memory.buffer.byteLength;
  }

  const result = {
    label: opts.label,
    timestamp: new Date().toISOString(),
    node_version: process.version,
    wasm_path: opts.wasm,
    wasm_bytes: raw.length,
    wasm_gzip9_bytes: gzip.length,
    imports_count: imports.length,
    imports,
    exports_count: exportsList.length,
    exports: exportsList.map((e) => `${e.name}:${e.kind}`),
    base_memory_bytes: baseMemBytes,
    init: stats(initTimes),
    extrude: {
      100: benchExtrude(mod, 100, opts.runs),
      1000: benchExtrude(mod, 1000, opts.runs),
      10000: benchExtrude(mod, 10000, opts.runs),
    },
    ray_obb_100k: benchRayObb100k(mod, opts.runs),
  };

  const v100 = benchValidateBatch(mod, 100, opts.runs);
  if (v100) {
    result.validate_batch = {
      100: v100,
      1000: benchValidateBatch(mod, 1000, opts.runs),
      10000: benchValidateBatch(mod, 10000, opts.runs),
    };
  }
  const ov100 = benchOverlapCount(mod, 100, opts.runs);
  if (ov100) {
    result.overlap_count = {
      100: ov100,
      512: benchOverlapCount(mod, 512, opts.runs),
    };
  }
  const tmpl = benchTemplates(mod, opts.runs);
  if (tmpl) {
    result.templates = tmpl;
  }
  const sl = benchSlice(mod, opts.runs);
  if (sl) {
    result.slice = sl;
  }

  const json = JSON.stringify(result, null, 2);
  if (opts.out) {
    fs.mkdirSync(path.dirname(opts.out), { recursive: true });
    fs.writeFileSync(opts.out, json + "\n");
    const extraParts = [];
    if (tmpl) extraParts.push(`tmpls=${tmpl.template_count}`);
    if (result.validate_batch) extraParts.push(`val10k=${result.validate_batch[10000].median_ms}ms`);
    if (result.overlap_count) extraParts.push(`ov512=${result.overlap_count[512].median_ms}ms`);
    if (sl) {
      extraParts.push(
        `slice_h2f=${sl.house_2f.slice_stats.median_ms}/${sl.house_2f.slice_layer.median_ms}/${sl.house_2f.slice_infill.median_ms}ms`,
        `slice_1k=${sl.stress_1000.slice_stats.median_ms}/${sl.stress_1000.slice_layer.median_ms}/${sl.stress_1000.slice_infill.median_ms}ms`
      );
    }
    const extra = extraParts.length ? `, ${extraParts.join(", ")}` : "";
    process.stdout.write(
      `[bench_dwg.mjs] ${opts.label}: ${raw.length} B (gzip9 ${gzip.length} B), ` +
      `imports=${imports.length}, ` +
      `extrude 100/1k/10k=${result.extrude[100].extrude.median_ms}/` +
      `${result.extrude[1000].extrude.median_ms}/` +
      `${result.extrude[10000].extrude.median_ms} ms, ` +
      `mem10k=${result.extrude[10000].mem_bytes_after_extrude} B, ` +
      `ray100k=${result.ray_obb_100k.median_ms} ms${extra} -> ${opts.out}\n`
    );
  } else {
    process.stdout.write(json + "\n");
  }
}

main();
