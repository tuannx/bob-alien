# `tools/dwg/` — DWG/CAD Plugin with `rul-sqlite` Columnar Backend

> **Live Web Viewer (GitHub Pages):** [`https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html`](https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html) — opens local `.dwg` files directly via LibreDWG WASM **or** migrated `rul-sqlite` store folders, 100% client-side with automatic Vietnamese TCVN3 → UTF-8 decoding and spatial zone-map culling.

Pure client-side / local plugin for `bob-alien` that decodes real-world AutoCAD `.dwg` (`AC1021` / R14–R2018) drawings **without crashing single-threaded WASM editors** and migrates them into a spec-compliant **`rul-sqlite` (`RULITE-MANIFEST 4`)** columnar store with:

- **Nested `INSERT` block expansion** with affine 2D transforms and `--max-depth` / `--max-segs` safety caps.
- **Automatic TCVN3 (ABC / `.VnTime` / `VH*`) → UTF-8 Vietnamese decoding** (fixes the mojibake seen in web viewers like MLightCAD when legacy Vietnamese SHX/TTF fonts are missing).
- **Spatial tile clustering** (`tile_id = ty * grid + tx`, clustered by `(tile_id, layer_code)`) + binary **`tiles.idx`** zone map (`40 B/tile`) for O(tiles) viewport culling.
- **`RULC1` (`.ccol`) per-tile bit-exact compression** (`Raw`, `Delta`, `DoubleDelta`, `Gorilla`, 1,024 rows/tile) + UTF-8 **`.dict`** dictionary encoding + FNV-1a 64-bit checksums — 100% compatible with `rulite-store` (`RULITE-MANIFEST 4`).
- **Pure-Alien CLI binary (`tools/dwg/bob_dwg.aln` → `build/bob-dwg`)** (`196 KB`, zero dependencies, leaves immutable `src/bob_kernel.aln` untouched).
- **Offline HTML5 viewer (`tools/dwg/bob-dwg-viewer.html`)** that opens any migrated `rul-sqlite` folder directly in Chrome with zone-map tile culling, layer toggles, and UTF-8 Vietnamese text search.

## Components

| File | Purpose |
|---|---|
| `tcvn3.mjs` | TCVN3 / `.VnTime` / `VH*` → Unicode UTF-8 Vietnamese decoder (auto-detects legacy fonts & byte ranges; leaves UTF-8 untouched). |
| `dwg_to_rulite.mjs` | DWG → `rul-sqlite` (`RULITE-MANIFEST 4`) converter via `@mlightcad/libredwg-web` WASM (local only, zero uploads). |
| `bob_dwg.aln` | Pure-Alien CLI (`build/bob-dwg`): `inspect`, `layers`, `search`, `viewport` (zone-map pruned), `export-svg`. |
| `bob_cad3d_wasm.aln` → `bob_cad3d.wasm` | Pure-Alien `game.math3d` → `wasm32-unknown-unknown` (`24.8 KB`, `0` imports): batch wall/column extrusion, ray–OBB picking, Lambertian shading, volume (`m³`). |
| `bob-dwg-viewer.html` | Zero-dep browser CAD Studio: **2D CAD** (`.dwg` WASM + TCVN3→UTF-8 or `rul-sqlite` folder) + **3D Dựng hình & Edit** (`bob_cad3d.wasm` + WebGL2, draw/edit walls & columns, undo/redo, export `.glb` / `.obj` / `.pipe`). |

## Build & Usage

```bash
# 1. Build pure-Alien CLI (macOS arm64 / Linux)
ALIEN_HOME="$HOME/.alien/toolchains/v0.1.1.WJlVP7"
"$ALIEN_HOME/bin/alien" -O2 --strict-types --verify-ir \
  --lib-dir src --lib-dir tools --lib-dir "$ALIEN_HOME/lib" \
  --file tools/dwg/bob_dwg.aln --out-elf build/bob-dwg

# 1b. Build Alien game.math3d WASM 3D engine (24.8 KB, zero imports)
"$ALIEN_HOME/bin/alien" -O2 --strict-types --target wasm32-unknown-unknown \
  --wasm-no-eh --lib --lib-dir "$ALIEN_HOME/lib" \
  --file tools/dwg/bob_cad3d_wasm.aln --out-obj tools/dwg/bob_cad3d.wasm

# 2. Migrate a .dwg into a rul-sqlite store (pass --raw for uncompressed .col)
BOB_DWG_NODE_MODULES=/path/to/node_modules \
  node tools/dwg/dwg_to_rulite.mjs drawing.dwg ./out_store

# 3. Inspect, list layers, search Vietnamese UTF-8 text, query viewport, export SVG
./build/bob-dwg inspect    ./out_store
./build/bob-dwg layers     ./out_store | sort -k2 -nr | head
./build/bob-dwg search     ./out_store "tầng"
./build/bob-dwg viewport   ./out_store 1407539 -79285 1462974 -10407
./build/bob-dwg export-svg ./out_store 1407539 -79285 1462974 -10407 -o slice.svg
```

## Measured Benchmarks (Real Vietnamese Architectural `AC1021` DWG Files)

| Sample Drawing (anonymized) | Original `.dwg` | LibreDWG JSON | Flattened primitives | Texts (unique UTF-8) | Layers | Tiles (`1024` rows) | Raw `.col` SoA | **`rul-sqlite` `RULC1` `.ccol`** | vs `.col` | vs JSON |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Architectural Set A (`AC1021`) | `3.64 MB` | `57.92 MB` | `884,764` | `17,887` (`1,435`) | `120` | `865` | `61.71 MB` | **`19.19 MB`** | **`3.22×`** | **`3.02×`** |
| Architectural Set B (`AC1021`) | `7.31 MB` | `98.93 MB` | `1,319,838` | `23,917` (`1,644`) | `111` | `1,289` | `91.90 MB` | **`29.17 MB`** | **`3.15×`** | **`3.39×`** |

Codec tile breakdown:
- Set A: `delta=2,779`, `gorilla=5,124`, `raw=8` (`16/16` columns FNV-1a verified)
- Set B: `delta=4,518`, `gorilla=7,239`, `raw=12` (`16/16` columns FNV-1a verified)

Zone-map pruning (`build/bob-dwg viewport`):
- Set A (`884,764` rows): skipped `863/865` tiles (`99.77%`), scanned `2,048` rows in `1.4 ms`; dense center slice skipped `756/865` (`87.40%`), exported `40,584` primitives to SVG in `67.0 ms`.
- Set B (`1,319,838` rows): skipped `1,284/1,289` tiles (`99.61%`), scanned `5,120` rows in `4.1 ms`.

Note: `.dwg` stays smaller on disk as an archival format, while `rul-sqlite` (`RULC1` `.ccol` + `.dict` + `tiles.idx`) is **3.0×–3.4× smaller than JSON and raw SoA** and gives instant **spatial zone-map culling + UTF-8 Vietnamese search** without re-parsing or expanding blocks.

## Honest Boundaries

- `dwg_to_rulite.mjs` currently uses `@mlightcad/libredwg-web` (WASM) for decoding proprietary AutoCAD binary `.dwg` files; `bob_dwg.aln` itself is 100% pure Alien with zero external deps.
- `RULC1` LZ4 fallback (`codec=4`) is omitted in the pure-JS/pure-Alien writers/readers; `Raw`, `Delta`, `DoubleDelta`, and `Gorilla` are implemented bit-exact and FNV-1a verified.
- `src/bob_kernel.aln` is completely unmodified.
