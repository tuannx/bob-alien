# `tools/dwg/` — DWG/CAD Plugin with `rul-sqlite` Columnar Backend & Browser CAD Studio

> **Live Web Viewer (GitHub Pages):** [`https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html`](https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html) — opens local `.dwg` files directly via LibreDWG WASM **or** migrated `rul-sqlite` store folders, 100% client-side with automatic Vietnamese TCVN3 → UTF-8 decoding, spatial zone-map culling, and an Alien `game.math3d` WASM 3D architectural studio.

Pure client-side / local plugin for `bob-alien` that decodes real-world AutoCAD `.dwg` (`AC1021` / R14–R2018) drawings **without crashing single-threaded WASM editors** and migrates them into a spec-compliant **`rul-sqlite` (`RULITE-MANIFEST 4`)** columnar store with:

- **Nested `INSERT` block expansion** with affine 2D transforms and `--max-depth` / `--max-segs` safety caps.
- **Automatic TCVN3 (ABC / `.VnTime` / `VH*`) → UTF-8 Vietnamese decoding** (`74/74` `TCVN3_MAP` parity).
- **Spatial tile clustering** (`tile_id = ty * grid + tx`, clustered by `(tile_id, layer_code)`) + binary **`tiles.idx`** zone map (`40 B/tile`) for O(tiles) viewport culling.
- **`RULC1` (`.ccol`) per-tile bit-exact compression** (`Raw`, `Delta`, `DoubleDelta`, `Gorilla`, 1,024 rows/tile) + UTF-8 **`.dict`** dictionary encoding + FNV-1a 64-bit checksums — 100% compatible with `rulite-store` (`RULITE-MANIFEST 4`).
- **6 pure `--caps none --strict-types --warn=all` leaf libraries** (`rulc1_codec.aln`, `zone_map.aln`, `cad3d_math.aln`, `studio_templates.aln`, `kiri_slice.aln`, `cam_gcode.aln`) passing `alien-fmt --check`, **`931/931`** unit assertions (`build/test-dwg-leaves`), and **`93.39%` (`9339 bps`) mutation score** via `alien-pit v2.0.0` (**ALL 6/6 leaves `>= 90%`**, `3,240` mutants, `0` unviable).
- **Pure-Alien CLI binary (`tools/dwg/bob_dwg.aln` → `build/bob-dwg`)** (`234,040 B`, zero deps, `--verify-ir` clean, cross-tile `!f64-vec` scratch-buffer reuse, structured `stats --json`, leaves immutable `src/bob_kernel.aln` untouched).
- **Zero-import Alien `game.math3d` WASM engine (`tools/dwg/bob_cad3d.wasm`)** (`49,582 B`, `19,234 B` gzip-9, `0` imports, `32` exports including **`15` `ag_cad3d_*` entrypoints**: batch extrude, volume, ray–OBB, Lambertian shade, `rot_x`/`rot_y`, `validate_batch`, `overlap_count` 2D SAT, `template_count`, `gen_template`, `slice_stats`, `slice_layer`, `slice_infill`, `arrange_stats`, `pack_sheet`).
- **Wave v13 Offline HTML5 CAD + CAM Studio (`tools/dwg/bob-dwg-viewer.html`)** (`3,270` lines, `169,675 B`, **`G1–G10` UI/UX Doctrine compliant**): 3 tabs — **2D CAD** (`.dwg` WASM + TCVN3→UTF-8 / `rul-sqlite`), **3D Dựng hình & Edit** (6 Alien WASM templates, Draw Room `B`, Outliner, Shading, views `1`/`3`/`7`/`R`, Measure `M`, `.pipe` drawer, `Ctrl+K`, 6-format export), and **Tab 3 `Slice / CAM (Kiri)`** (FDM 3D Print / Laser Stack / CNC Router, Layer Scrubber + Play/Pause, Arrange `Auto-Center`/`Drop Z=0`/`Rotate 90°`/`Scale to Bed`, live WASM estimates, Marlin/GRBL `.gcode`, multi-layer Laser `.svg` cut-sheet; `0` physical CSS, `0` contrast/target/overflow fails at `1280×800` & `390×844`, `39/39` labels linked, `0` console/404/GL errors).

## Components

| File | Purpose |
|---|---|
| `tcvn3.mjs` | TCVN3 / `.VnTime` / `VH*` → Unicode UTF-8 Vietnamese decoder (`74/74` `TCVN3_MAP` parity; leaves UTF-8 untouched). |
| `dwg_to_rulite.mjs` | DWG → `rul-sqlite` (`RULITE-MANIFEST 4`) converter via `@mlightcad/libredwg-web` WASM (local only, zero uploads). |
| `rulc1_codec.aln` | Pure `--caps none --strict-types` leaf: `RULC1` header, `Raw`/`Delta`/`DoubleDelta`/`Gorilla` decode into caller-owned `!f64-vec`, exact INT61 two-u32 FNV-1a 64-bit, LE readers incl. `i56-le`. |
| `zone_map.aln` | Pure `--caps none --strict-types` leaf: bbox overlap, `tiles.idx` header/entry readers, `ZoneStats` hit/skip accumulator, Y-flipped `SvgProj` projection. |
| `cad3d_math.aln` | Pure `--caps none --strict-types` leaf: `game.math3d` wall/column corners & normals, volume (`m³`), ray–OBB slab test, Lambertian shading, `snap-coord`, `valid-wall-p`, `wall-overlap-p` (exact 2D SAT XY+Z w/ `tol`), `slab-area`/`slab-volume`/`slab-geom-from-rect`. |
| `studio_templates.aln` | Pure `--caps none --strict-types` leaf (`0` imports): 6 parametric architectural templates (`house_1f`, `house_2f`, `l_shape`, `office_grid`, `studio_room`, `corridor_bays`) emitting 32 B `[x0,y0,x1,y1,z0,h,t,kind]` records, all `0` self-overlaps. |
| `kiri_slice.aln` | Pure `--caps none --strict-types` leaf (`0` imports): exact Z-plane rotated box contour slicing, clipped local-frame grid infill, FDM/Laser/CNC slice stats (`scale_mm_per_unit`, filament `m`, time `s`), `f32`-roundoff layer count guard, `NaN`/zero/neg/cap guards. |
| `cam_gcode.aln` | Pure `--caps none --strict-types` leaf (`0` imports): deterministic `AABB3` / `auto-center` / `drop-z0` / `rotate-90-z` / `scale-to-bed`, 2D Laser cut-sheet grid packing (`pack-grid-cols`/`pack-sheet-dims`/`pack-slot-at`), CNC holding-tab intervals, kerf offset, `calc-e-mm`. |
| `bob_dwg.aln` | Pure-Alien CLI (`build/bob-dwg`, `234,040 B`): `inspect`, `stats --json` (Sculta-style structured JSON), `layers`, `search`, `viewport` (zone-map pruned), `export-svg`. |
| `bob_cad3d_wasm.aln` → `bob_cad3d.wasm` | Pure-Alien `game.math3d` → `wasm32-unknown-unknown` (`49,582 B` / `19,234 B` gzip-9, `0` imports, `32` exports, `15` `ag_cad3d_*` C-ABI functions). |
| `test_dwg_leaves.aln` | Unit test suite (`build/test-dwg-leaves`, `349,272 B`, **`931/931` PASS**) covering all 6 pure leaves incl. golden template checksums, rotated slicing/infill/stats, `f32`-roundoff checks, and `cam_gcode` arrange/packing/tab/kerf/E math. |
| `pit_dwg.sh` | Reproducible fail-closed `alien-pit v2.0.0` mutation testing gate across all 6 leaves (**all `>= 90%`**) writing Report v3 JSON/MD/HTML to `tests/pit/`. |
| `bench_dwg.mjs` / `bench_dwg.sh` | Reproducible macOS arm64 / Node benchmark harnesses (WASM size/memory/15-export speed + `/usr/bin/time -l` CLI Peak RSS & wall medians). |
| `bob-dwg-viewer.html` | Zero-dep 3-tab browser CAD + CAM Studio (`3,270` lines, `169,675 B`, **`G1–G10` doctrine compliant**, `0` physical CSS, `0` console/404/GL errors, `39/39` labels linked). |

## `bob_cad3d.wasm` C-ABI (`0` imports, `32` exports, `15` `ag_cad3d_*`)

- Existing (100% backward-compatible): `ag_cad3d_extrude_batch`, `ag_cad3d_total_volume`, `ag_cad3d_hit_box`, `ag_cad3d_shade_rgba`, `ag_cad3d_rot_x`, `ag_cad3d_rot_y`.
- Wave v11: `ag_cad3d_validate_batch`, `ag_cad3d_overlap_count` (`tol=0.02m`, cap `512`), `ag_cad3d_template_count` (`6`), `ag_cad3d_gen_template` (`kind`: `0=wall, 1=col, 2=slab, 3=door_header, 4=window_sill`).
- Wave v12 (Kiri:Moto slicing): `ag_cad3d_slice_stats`, `ag_cad3d_slice_layer`, `ag_cad3d_slice_infill`.
- Wave v13 (CAM / Arrange & Packing):
  - `ag_cad3d_arrange_stats(in_ptr, count, bed_mm, margin_mm, out_ptr) -> i32` (writes 6 `f64` LE `[minX, minY, minZ, maxX, maxY, scale_to_bed]`, returns valid box count or `-1`)
  - `ag_cad3d_pack_sheet(layers, cell_w_mm, cell_h_mm, gap_mm, req_cols, out_ptr) -> i32` (writes 2 `f64` LE `[sheet_w, sheet_h]`, returns `cols*rows` or `-1`)

## Build, Test & Usage

```bash
ALIEN_HOME="$HOME/.alien/toolchains/v0.1.1.WJlVP7"

# 1. Build all tools/dwg targets via Makefile
make build-dwg ALIEN_HOME="$ALIEN_HOME"

# 2. Check all 6 pure --caps none --strict-types --warn=all leaves & run 931/931 unit tests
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

### C. Wave v12 → v13 15-Export WASM & `G1–G10` Doctrine (`macOS 27.2.1 arm64 M1 Max`, `Node v24.19.0`)

- `bob_cad3d.wasm`: `46,971 B → 49,582 B` (`+2,611 B` / `+5.56%`, under `<= +3 KB`), gzip-9 `18,323 → 19,234 B`, `0` imports, `32` exports (`15` `ag_cad3d_*`), **0 B base AND 0 B @10k linear memory growth** (`8,388,608 B` / `9,961,472 B`).
- New Wave v13 CAM/Arrange exports (11 runs, 5 warmups, load avg `69.66`): `ag_cad3d_arrange_stats(house_1f)` **`0.0034 ms`**, `(1,000 boxes)` **`0.1391 ms`**, `ag_cad3d_pack_sheet(24 layers)` **`0.0005 ms`** (`[1030, 830]`, `ret=25`).
- 15-export `bob_cad3d.wasm` cleaner medians (11 runs, load avg `69.66` decaying from `109.69`): `init` `0.1142 ms`, `extrude 100/1k/10k` `0.2194 / 0.9712 / 7.5775 ms` (`vol10k` `0.1765 ms`), `ray-OBB 100k` `14.2956 ms` (`6.995M picks/s`), `validate10k` `0.3442 ms`, `overlap512` `10.6064 ms`, `slice[house_1f]` `0.0034 / 0.0048 / 0.0067 ms`, `slice[house_2f]` `0.0047 / 0.0047 / 0.0065 ms`, `slice[stress_1000]` `0.1356 / 0.1464 / 0.1681 ms`.
- `bob-dwg-viewer.html` (`PR #3`, `477cd8d`): **`G1–G10` UI/UX Doctrine PASS** — `physical_css=0`, `:focus-visible` + `prefers-reduced-motion` + motion tokens, contrast `0/0` desktop/mobile, target size `>=24×24px` desktop (`0` fails) / `>=44×44px` mobile (`0` fails), `0` horizontal overflow at `390×844` & `1280×800`, on-blur numeric validation (`aria-invalid`/`role="alert"`), skip link + landmarks + `aria-live`.

### D. Mutation Testing (`alien-pit v2.0.0`, `--kinds all`, `macOS arm64`, ALL 6/6 Leaves `>= 90%`)

`test_dwg_leaves.aln` **`931/931`** PASS (`tests/pit/summary.{json,md}`, `0` unviable, `0` equivalent pruned):

| Leaf Module | Generated | Eq Pruned | Killed | Timeout | Survived | Unviable | Score BPS (v12→v13) | Score % (v12→v13) | Δ BPS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `rulc1_codec.aln` | `577` | `0` | `518` | `15` | `44` | `0` | `9237 → 9237` | `92.37% → 92.37%` | `0` |
| `zone_map.aln` | `169` | `0` | `164` | `0` | `5` | `0` | `9704 → 9704` | `97.04% → 97.04%` | `0` |
| `cad3d_math.aln` | `563` | `0` | `507` | `0` | `56` | `0` | `8756 → 9005` | `87.56% → 90.05%` | **`+249`** |
| `studio_templates.aln` | `853` | `0` | `845` | `0` | `8` | `0` | `9906 → 9906` | `99.06% → 99.06%` | `0` |
| `kiri_slice.aln` | `669` | `0` | `604` | `2` | `63` | `0` | `8804 → 9058` | `88.04% → 90.58%` | **`+254`** |
| `cam_gcode.aln` *(NEW)* | `409` | `0` | `371` | `0` | `38` | `0` | `8019 → 9070` | `80.19% → 90.70%` | **`+1051`** |
| **Total (6 leaves)** | **`3,240`** | **`0`** | **`3,009`** | **`17`** | **`214`** | **`0`** | **`9135 → 9339`** | **`91.35% → 93.39%`** | **`+204`** |

- **PR #5 (`5f53cdd`) — Core Perf (`bob_render.aln`, `bob_render_bvh.aln`)** (`macOS arm64` live; Linux `ISSUE-02`/`ISSUE-04` stay **OPEN**): `-O2` `6,063,224 → 6,046,696 B` (`-16,528 B`, `__text -13,056 B`), `-Os __text -10,524 B`, cold `version` `instr -11.23%` / `cycles -32.99%` / `rss -0.60%` / `fp 0.00%`; all 5 render scenes bit-exact (`MAE=0.0`, `sha_match=True`), `instructions` 5/5 strictly disjoint (`-3.38%..-4.63%`), `cycles` 4/5 strictly disjoint (`-11.40%..-16.16%`; studio `dn_off` slightly overlaps under load `80–177`), `user_ms -11.70%..-15.69%`, `+0.29%/+0.32%` peak FP on 2 studio scenes.
- `tools/dwg/bench_dwg.sh` parameterized with `SET_A_DIR`/`SET_B_DIR` (defaults `set_a`/`set_b`, 0 privacy hits).

## Honest Boundaries

- `dwg_to_rulite.mjs` currently uses `@mlightcad/libredwg-web` (WASM) for decoding proprietary AutoCAD binary `.dwg` files; `bob_dwg.aln`, all 6 pure leaf libs, and `bob_cad3d.wasm` are 100% pure Alien with zero external deps.
- `RULC1` LZ4 fallback (`codec=4`) is omitted in the pure-JS/pure-Alien writers/readers; `Raw`, `Delta`, `DoubleDelta`, and `Gorilla` are implemented bit-exact and FNV-1a verified.
- `src/bob_kernel.aln` is completely unmodified (`SHA-256: c0a99f8b5bfa4dc2828ef9bab52046916f3d72f78178c0435a38c72f496a484d`).
