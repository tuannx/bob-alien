# `tools/` — Ecosystem, MCP, Live Viewer, FBX Overlay & Vitals

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`) — use `bob grammar` for GBNF constrained decoding and `bob check --json` for deterministic verification.

| Path | Purpose |
|---|---|
| [`mcp/`](mcp/) | Pure-Alien static MCP server (`bob_mcp.aln` → `build/bob-mcp`, 11 compact tools, `4,641` schema chars): `spec`, `grammar`, `eval`, `check`, `diff`, `checkpoint`, `rollback`, `export_step_analytic`, `render`, `live_preview`, `inspect`. |
| [`live/`](live/) | Pure-Alien live offline WebGL2 preview (`bob_live.aln` → `build/bob-live` + CSP-locked `bob-live.html`) with compact stability verdict badge. |
| [`dwg/`](dwg/) | DWG/CAD plugin with `rul-sqlite` (`RULITE-MANIFEST 4` / `RULC1` `.ccol`) backend (`bob_dwg.aln` → `build/bob-dwg`), TCVN3→UTF-8 decoder, and [live GitHub Pages viewer](https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html). |
| [`fbx/`](fbx/) | Pure-Alien **FBX 7.4** overlay (`bob_fbx_*.aln` + `build_fbx.aln` → `build/bob-fbx-build`) staging in `/tmp/bob_fbx_build/` to compile `build/bob-alien-fbx` without touching `src/`. |
| [`blender/`](blender/) | Blender 4.0+ scene importer add-on (`bob_import.py`, auto-detects `build/bob-alien`) + standalone helpers (`test_standalone.py`). Retained in Python because Blender embeds `bpy`. |
| `glb_merge.aln`, `glb_shapes.aln`, `glb_uv.aln` | Pure-Alien GLB material merge, morph/blend-shape injection, and dominant-axis box UV projection (`build/bob-glb-{merge,shapes,uv}` + `test_glb_*.aln`). |
| `srgb_convert.aln`, `totex.aln`, `bob_cad.aln` | Pure-Alien linear→sRGB converter (`build/bob-srgb-convert`), photo→Radiance `.hdr` converter (`build/bob-totex`), and zero-`OCP` ISO-10303-21 STEP B-Rep inspector (`build/bob-cad`) (+ `test_srgb_convert.aln`, `test_totex.aln`, `test_resample.aln`). |
| [`vitals_tracker.aln`](vitals_tracker.aln) | Pure-Alien `0–100` vitals runner & SLO gate (`build/bob-vitals`, `make vitals`, `make vitals-check`). Never alter `vitals/vitals_slo.json` to hide regressions. |
| [`competitor_matrix.aln`](competitor_matrix.aln) | Pure-Alien 10-competitor × 30-axis benchmark scorer (`build/bob-matrix`, `make matrix-check`, `make matrix-refresh`). |

```bash
make build-tools                # Build all 11 pure-Alien tool binaries (v0.1.1)
make build-fbx                  # Build build/bob-alien-fbx via build/bob-fbx-build
make test-tools                 # Run all 8 pure-Alien tool test suites
make vitals VITALS_LABEL=<name> # Quiet-CPU full run + update vitals/*
make matrix-check               # Verify 30-axis scorecard byte-exact
```

Pass `BOB_REF=/home/antigravity/ref/bin/bob-v1.3.1 BOB_REPO=/home/antigravity/ref/bob-v131` to `make vitals`. Blender add-on tests stay Python (`python3 tools/blender/test_standalone.py`). All helper tests auto-detect `build/bob-alien` when `BOB` is unset.
