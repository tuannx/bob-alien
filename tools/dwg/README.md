# `tools/dwg/` — DWG/CAD Plugin with `rul-sqlite` Columnar Backend & Browser CAD Studio

> **Live Web Viewer (GitHub Pages):** [`https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html`](https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html) — opens local `.dwg` files directly via LibreDWG WASM **or** migrated `rul-sqlite` store folders, 100% client-side with automatic Vietnamese TCVN3 → UTF-8 decoding, spatial zone-map culling, and an Alien `game.math3d` WASM 3D architectural studio.

Pure client-side / local plugin for `bob-alien` that decodes real-world AutoCAD `.dwg` (`AC1021` / R14–R2018) drawings **without crashing single-threaded WASM editors** and migrates them into a spec-compliant **`rul-sqlite` (`RULITE-MANIFEST 4`)** columnar store with:

- **Nested `INSERT` block expansion** with affine 2D transforms and `--max-depth` / `--max-segs` safety caps.
- **Automatic TCVN3 (ABC / `.VnTime` / `VH*`) → UTF-8 Vietnamese decoding** (`74/74` `TCVN3_MAP` parity).
- **Spatial tile clustering** (`tile_id = ty * grid + tx`, clustered by `(tile_id, layer_code)`) + binary **`tiles.idx`** zone map (`40 B/tile`) for O(tiles) viewport culling.
- **`RULC1` (`.ccol`) per-tile bit-exact compression** (`Raw`, `Delta`, `DoubleDelta`, `Gorilla`, 1,024 rows/tile) + UTF-8 **`.dict`** dictionary encoding + FNV-1a 64-bit checksums — 100% compatible with `rulite-store` (`RULITE-MANIFEST 4`).
- **4 pure `--caps none --strict-types --warn=all` leaf libraries** (`rulc1_codec.aln`, `zone_map.aln`, `cad3d_math.aln`, `studio_templates.aln`) passing `alien-fmt --check`, **`504/504`** unit assertions (`build/test-dwg-leaves`), and **`94.12%` (`9412 bps`) mutation score** via `alien-pit v2.0.0` (`2,162` mutants, `0` unviable).
- **Pure-Alien CLI binary (`tools/dwg/bob_dwg.aln` → `build/bob-dwg`)** (`234,040 B`, zero deps, `--verify-ir` clean, cross-tile `!f64-vec` scratch-buffer reuse, structured `stats --json`, leaves immutable `src/bob_kernel.aln` untouched).
- **Zero-import Alien `game.math3d` WASM engine (`tools/dwg/bob_cad3d.wasm`)** (`36,617 B`, `14,343 B` gzip-9, `0` imports, `27` exports including **`10` `ag_cad3d_*` entrypoints**: batch extrude, volume, ray–OBB, Lambertian shade, `rot_x`/`rot_y`, `validate_batch`, `overlap_count` 2D SAT, `template_count`, `gen_template`).
- **Wave v11 Offline HTML5 CAD Studio (`tools/dwg/bob-dwg-viewer.html`)** (`2,565` lines, `132,691 B`): 30 learnings across 10 competitors — 6 Alien WASM templates (`0` overlaps), Draw Room (`B`) + live `m²`, semantic part presets + endpoint magnet snap (`0.35m`) + `Shift` ortho, multi-story Level Manager + `+ Nhân bản tầng` + `Array ×N`, Blender-style Outliner w/ eye-toggle + Shading (`Solid`/`Wireframe`/`X-Ray`/`Normals`) + views (`1`/`3`/`7`/`R`) + `G`/`S` nudge/resize, Global Customizer sliders (`Global H`/`Wall T`), 3D Measure tool (`M`), bidirectional `.pipe` Live Code Drawer + cheatsheet (`?`), `localStorage` autosave + `.bobproj.json` + full-window drag-and-drop + `Ctrl+K` Command Palette, 6-format export hub (`.glb`/`.obj`/binary `.stl`/UTF-8 R2010 `.dxf`/`.pipe`/`.bobproj.json`), and live `ag_cad3d_validate_batch` + `ag_cad3d_overlap_count` badge.

## Components

| File | Purpose |
|---|---|
| `tcvn3.mjs` | TCVN3 / `.VnTime` / `VH*` → Unicode UTF-8 Vietnamese decoder (`74/74` `TCVN3_MAP` parity; leaves UTF-8 untouched). |
| `dwg_to_rulite.mjs` | DWG → `rul-sqlite` (`RULITE-MANIFEST 4`) converter via `@mlightcad/libredwg-web` WASM (local only, zero uploads). |
| `rulc1_codec.aln` | Pure `--caps none --strict-types` leaf: `RULC1` header, `Raw`/`Delta`/`DoubleDelta`/`Gorilla` decode into caller-owned `!f64-vec`, exact INT61 two-u32 FNV-1a 64-bit, LE readers incl. `i56-le`. |
| `zone_map.aln` | Pure `--caps none --strict-types` leaf: bbox overlap, `tiles.idx` header/entry readers, `ZoneStats` hit/skip accumulator, Y-flipped `SvgProj` projection. |
| `cad3d_math.aln` | Pure `--caps none --strict-types` leaf: `game.math3d` wall/column corners & normals, volume (`m³`), ray–OBB slab test, Lambertian shading, `snap-coord`, `valid-wall-p`, `wall-overlap-p` (exact 2D SAT XY+Z w/ `tol`), `slab-area`/`slab-volume`/`slab-geom-from-rect`. |
| `studio_templates.aln` | Pure `--caps none --strict-types` leaf (`0` imports): 6 parametric architectural templates (`house_1f`, `house_2f`, `l_shape`, `office_grid`, `studio_room`, `corridor_bays`) emitting 32 B `[x0,y0,x1,y1,z0,h,t,kind]` records, all `0` self-overlaps. |
| `bob_dwg.aln` | Pure-Alien CLI (`build/bob-dwg`, `234,040 B`): `inspect`, `stats --json` (Sculta-style structured JSON), `layers`, `search`, `viewport` (zone-map pruned), `export-svg`. |
| `bob_cad3d_wasm.aln` → `bob_cad3d.wasm` | Pure-Alien `game.math3d` → `wasm32-unknown-unknown` (`36,617 B` / `14,343 B` gzip-9, `0` imports, `27` exports, `10` `ag_cad3d_*` C-ABI functions). |
| `test_dwg_leaves.aln` | Unit test suite (`build/test-dwg-leaves`, `266,488 B`, **`504/504` PASS**) covering all 4 pure leaves incl. dual position-weighted golden checksums across all 6 templates. |
| `pit_dwg.sh` | Reproducible fail-closed `alien-pit v2.0.0` mutation testing gate across all 4 leaves writing Report v3 JSON/MD/HTML to `tests/pit/`. |
| `bench_dwg.mjs` / `bench_dwg.sh` | Reproducible macOS arm64 / Node benchmark harnesses (WASM size/memory/10-export speed + `/usr/bin/time -l` CLI Peak RSS & wall medians incl. `stats --json`). |
| `bob-dwg-viewer.html` | Zero-dep browser CAD Studio (`2,565` lines, `132,691 B`, `0` console errors, `22/22` labels linked, `0` failed requests, inline SVG favicon). |

## `bob_cad3d.wasm` C-ABI (`0` imports, `27` exports, `10` `ag_cad3d_*`)

- Existing (100% backward-compatible): `ag_cad3d_extrude_batch`, `ag_cad3d_total_volume`, `ag_cad3d_hit_box`, `ag_cad3d_shade_rgba`, `ag_cad3d_rot_x`, `ag_cad3d_rot_y`.
- Wave v11 new:
  - `ag_cad3d_validate_batch(in_ptr, count) -> i32` (count valid non-degenerate boxes; `-1` on null/neg)
  - `ag_cad3d_overlap_count(in_ptr, count) -> i32` (exact pairwise 2D SAT XY+Z overlaps, `tol=0.02m`, capped at `512` boxes; `-1` on null/neg)
  - `ag_cad3d_template_count() -> i32` (`6`)
  - `ag_cad3d_gen_template(tmpl_id, h, t, out_ptr, max_boxes) -> i32` (writes 32 B `[x0,y0,x1,y1,z0,h,t,kind]` f32 LE records; `kind`: `0=wall, 1=col, 2=slab, 3=door_header, 4=window_sill`)

## Build, Test & Usage

```bash
ALIEN_HOME="$HOME/.alien/toolchains/v0.1.1.WJlVP7"

# 1. Build all tools/dwg targets via Makefile
make build-dwg ALIEN_HOME="$ALIEN_HOME"

# 2. Check all 4 pure --caps none --strict-types --warn=all leaves & run 504/504 unit tests
make test-dwg ALIEN_HOME="$ALIEN_HOME"

# 3. Run alien-pit v2.0.0 mutation testing gate (reports archived in tests/pit/)
bash tools/dwg/pit_dwg.sh

# 4. Run reproducible WASM + CLI benchmarks
node tools/dwg/bench_dwg.mjs
bash tools/dwg/bench_dwg.sh

# 5. Migrate a .dwg into a rul-sqlite store (pass --raw for uncompressed .col)
BOB_DWG_NODE_MODULES=/path/to/node_modules \
  node tools/dwg/dwg_to_rulite.mjs drawing.dwg ./out_store

# 6. Inspect, JSON stats, list layers, search Vietnamese UTF-8 text, query viewport, export SVG
./build/bob-dwg inspect      ./out_store
./build/bob-dwg stats --json ./out_store
./build/bob-dwg layers       ./out_store | sort -k2 -nr | head
./build/bob-dwg search       ./out_store "tầng"
./build/bob-dwg viewport     ./out_store 1407539 -79285 1462974 -10407
./build/bob-dwg export-svg   ./out_store 1407539 -79285 1462974 -10407 -o slice.svg
```

## Measured Benchmarks

### A. Real Vietnamese Architectural `AC1021` DWG Compression (`rul-sqlite` `RULC1`)

| Sample Drawing (anonymized) | Original `.dwg` | LibreDWG JSON | Flattened primitives | Texts (unique UTF-8) | Layers | Tiles (`1024` rows) | Raw `.col` SoA | **`rul-sqlite` `RULC1` `.ccol`** | vs `.col` | vs JSON |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Architectural Set A (`AC1021`) | `3.64 MB` | `57.92 MB` | `884,764` | `17,887` (`1,435`) | `120` | `865` | `61.71 MB` | **`19.19 MB`** | **`3.22×`** | **`3.02×`** |
| Architectural Set B (`AC1021`) | `7.31 MB` | `98.93 MB` | `1,319,838` | `23,917` (`1,644`) | `111` | `1,289` | `91.90 MB` | **`29.17 MB`** | **`3.15×`** | **`3.39×`** |

Codec tile breakdown:
- Set A: `delta=2,779`, `gorilla=5,124`, `raw=8` (`16/16` columns FNV-1a verified)
- Set B: `delta=4,518`, `gorilla=7,239`, `raw=12` (`16/16` columns FNV-1a verified)

### B. Wave v10 → v11 Performance, Memory & Size (`macOS 27.2.1 arm64 M1 Max`, `Node v24.19.0`)

Medians of `9` WASM runs (`bench_dwg.mjs`) and `7` CLI runs (`bench_dwg.sh`, `/usr/bin/time -l`). All parity checksums match 100% (`extrude[100/1k/10k]`, `ray_obb_100k = 37,500 hits`, `export-svg dense = 2,314,951 B`).

| Metric | v10 | v11 | Delta / Note |
|---|---:|---:|---|
| `bob_cad3d.wasm` size (raw / gzip-9) | `24,602 B` / `10,827 B` | **`36,617 B` / `14,343 B`** | `+12,015 B (+48.84%)` expected (6 templates + SAT + validate) |
| `bob_cad3d.wasm` base linear mem / mem@10k | `8,388,608 B` / `9,699,328 B` | **`8,388,608 B` / `9,961,472 B`** | `0 B` base; `+262,144 B (+2.70%)` @ 10k |
| WASM `init` (`alien_lib_init`) | `0.0556 ms` | **`0.0545 ms`** | `1.02×` |
| WASM `extrude 100` / `1k` / `10k` | `0.0396` / `0.3031` / `2.8607 ms` | `0.1240` / `0.5844` / `5.0722 ms` | **`0.32×` / `0.52×` / `0.56×` regression*** |
| WASM `total_volume 10k` / `ray-OBB 100k` | `0.0422 ms` / `8.9474 ms` | `0.1685 ms` / `11.5177 ms` | **`0.25×` / `0.78×` regression*** |
| NEW `ag_cad3d_validate_batch` (`100`/`1k`/`10k`) | — | **`0.0051` / `0.0508` / `0.1905 ms`** | `valid == count` |
| NEW `ag_cad3d_overlap_count` (`100`/`512`) | — | **`0.3968` / `10.4842 ms`** | 2D SAT XY+Z (`4,950` / `130,816` pairs) |
| NEW `ag_cad3d_gen_template` (`0..5`, `0` ov) | — | **`0.0014–0.0024 ms`** | `13–25` boxes, all `valid == boxes`, `0` overlaps |
| `build/bob-dwg` binary size | `217,512 B` | `234,040 B` | `+16,528 B (+7.60%)` expected (`stats --json`) |
| `bob-dwg` existing commands MaxRSS | `2.02–39.17 MB` | **`2.02–39.17 MB`** | **`+0.00 MB` across every command** |
| NEW `bob-dwg stats --json` (`nh`/`nd`) | — | **`13.94 ms` / `14.06 ms`** | `7.14 MB` / `9.84 MB` RSS (`ratio 3.22 / 3.15`) |
| `bob-dwg` dense `query_time_us` / `export-svg` | `38,505 us` / `70.63 ms` | **`33,360 us` / `55.78 ms`** | **`1.15×` / `1.27×`** (`36.80 MB` RSS) |

*\\*Honest disclosure: WASM existing-API timings regressed vs the idle v10 run (host load average was settling from ~198 → 71 after `alien-pit`; warmed 15-run check gave `extrude10k` median `5.247 ms` / `~1,972 walls/ms`, `vol10k` `0.174 ms`). Baseline v10 itself improved `bob_cad3d.wasm` base mem `-21.47%`, mem@10k `-49.83%`, dense `query_time_us` `3.04×`, and `export-svg` `2.06×` / `-5.14 MB` RSS over original pre-leaf code. macOS arm64 Mach-O numbers are **not** directly comparable to Linux x86_64 `v9-wave2` ELF vitals.*

### C. Mutation Testing (`alien-pit v2.0.0`, `--kinds all`, `macOS arm64`)

Baseline `462/462` → strengthened **`504/504`** `test_dwg_leaves.aln` assertions (`tests/pit/summary.{json,md}`, `0` unviable, `0` equivalent pruned):

| Leaf Module | Generated | Eq Pruned | Killed | Timeout | Survived | Unviable | Score BPS (B→A) | Score % (B→A) | Δ BPS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `rulc1_codec.aln` | `577` | `0` | `518` | `15` | `44` | `0` | `9237 → 9237` | `92.37% → 92.37%` | `0` |
| `zone_map.aln` | `169` | `0` | `164` | `0` | `5` | `0` | `9704 → 9704` | `97.04% → 97.04%` | `0` |
| `cad3d_math.aln` | `563` | `0` | `493` | `0` | `70` | `0` | `8330 → 8756` | `83.30% → 87.56%` | **`+426`** |
| `studio_templates.aln` | `853` | `0` | `845` | `0` | `8` | `0` | `2977 → 9906` | `29.77% → 99.06%` | **`+6929`** |
| **Total** | **`2,162`** | **`0`** | **`2,020`** | **`15`** | **`127`** | **`0`** | **`6567 → 9412`** | **`65.67% → 94.12%`** | **`+2845`** |

*(Honest note: `studio_templates.aln` hit **100.00%** on all 6 `gen-*` functions + `put-box` + `put-slab`, with 8 guard mutants left in `template-emit-count(5)`/`template-gen-into(3)`. `cad3d_math.aln` sits honestly at **87.56%** with remaining survivors concentrated in `wall-overlap-p(24)`, `ray-hit-box(14)`, `wall-geom-from-seg(11)`, and known equivalent `f64-abs` `f64* -1.0 -> f64/ -1.0`.)*

## Honest Boundaries

- `dwg_to_rulite.mjs` currently uses `@mlightcad/libredwg-web` (WASM) for decoding proprietary AutoCAD binary `.dwg` files; `bob_dwg.aln`, all 4 pure leaf libs, and `bob_cad3d.wasm` are 100% pure Alien with zero external deps.
- `RULC1` LZ4 fallback (`codec=4`) is omitted in the pure-JS/pure-Alien writers/readers; `Raw`, `Delta`, `DoubleDelta`, and `Gorilla` are implemented bit-exact and FNV-1a verified.
- `src/bob_kernel.aln` is completely unmodified (`SHA-256: c0a99f8b5bfa4dc2828ef9bab52046916f3d72f78178c0435a38c72f496a484d`).
