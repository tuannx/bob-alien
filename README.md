# bob-alien

[![Change Atlas](https://github-atlas.com/badge/tuannx/bob-alien.svg)](https://github-atlas.com/tuannx/bob-alien?utm_source=github) [Rankings](https://github-atlas.com/rankings.html?utm_source=github) · [Benchmarks](https://github-atlas.com/benchmarks.html?utm_source=github)

> **Skip reading docs manually — feed [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt) directly to your AI agent.**
> Paste this prompt and let your agent fetch, route, and tailor next steps to your role:
>
> ```text
> Read https://tuannx.github.io/bob-alien/ (or https://tuannx.github.io/bob-alien/llms.txt) and https://tuannx.github.io/bob-alien/AGENTS.md for the bob-alien repository (https://github.com/tuannx/bob-alien). Identify or ask what I am building (CAD/STEP part, studio render, rigged FBX/GLB game asset, procedural scene, or engine contribution), then onboard me with only the exact files, commands, recipes, invariants, and verification checks I need.
> ```

Pure, native **Alien (`.aln`)** rewrite of [`Bndrwe/bob`](https://github.com/Bndrwe/bob) **`v1.3.1`** with **v8 Agentic DX**, **analytic B-Rep STEP AP214**, **pure-Alien FBX 7.4 overlay**, and **11-tool MCP server** (`26` modules, `55,682` LOC, `24/24` non-CLI `--caps none --strict-types`, formally verified [`src/bob_kernel.aln`](src/bob_kernel.aln)).

## Agent-First Route Table

| Your Role | Feed Your Agent | Primary Entrypoints | Verify Command |
|---|---|---|---|
| **3D Script / CAD / Agentic DX** | [`llms.txt`](llms.txt) | `bob spec`, `bob grammar`, `bob check --json`, `bob diff --json` | `./build/bob-alien grammar && ./build/bob-alien spec --json` |
| **Core Alien Contributor** | [`AGENTS.md`](AGENTS.md) + [`src/README.md`](src/README.md) | `src/*.aln` (5 layers, `26` modules) | `make fmt-check && make check && make test` |
| **Perf & Memory Engineer** | [`llms-full.txt`](llms-full.txt) + [`vitals/README.md`](vitals/README.md) | `vitals/VITALS.md`, `vitals/COMPETITOR_BENCHMARK_30_AXES.md` | `make perf-full && make build-size` |
| **Verification / QA / Security** | [`tests/README.md`](tests/README.md) + [`tools/README.md`](tools/README.md) | `src/bob_kernel.aln`, `tests/*.aln`, `tools/mcp/` | `make verify-kernel && make redteam && make stress && make test-tools` |
| **Render / Graphics Integrator** | [`src/README.md#render`](src/README.md) | `src/bob_render{,_bvh,_draw}.aln` | `make test-phase34 && make diff-phase34` |

## Snapshot (`v8-beyond-all` + pure-Alien toolchain, vs `bob 1.3.1`)

- **30-Axis Cross-Competitor Scorecard:** **`83.17 / 100`** (#2 behind `Bndrwe/bob v1.3.1` `86.71`, **`+10.11`** above #3 `Sculta 0.5.1` `73.06`; `P3=79.6`, `P4=92.5`, `P6=91.5` **ahead of origin**!)
- **Internal Vitals:** `92.82 / 100` (`P1=25/25`, `P2=20/20`, `P3=18.90/20`, `P4=14.39/15`, `P5=8.03/10`, `P6=6.50/10`)
- **Pure-Alien Toolchain (`v0.1.1` unified, `62` `.aln` files):** `14` static zero-dep ELFs (`bob-alien`, `bob-alien-small`, `bob-alien-fbx`, `bob-fbx-build`, `bob-mcp`, `bob-live`, `bob-cad`, `bob-srgb-convert`, `bob-totex`, `bob-glb-{uv,shapes,merge}`, `bob-vitals`, `bob-matrix`). Only `tools/blender/*.py` remains Python (Blender embeds `bpy`).
- **Gates:** `verify-kernel` PASS (`2,365` VCs / `2,025` certs) · `18/18` upstream `ref/bob-v131/bench/test_*.py` (`test_fur 8/8`, `test_step 6/6`, `test_weather 11/11`) · `test_fbx 19/19` · `test_v8_agentic_step.aln 20/20` · `test_mcp.aln 106/106` (`107/107` `BOB_FBX=1`) · `test_live.aln 8/8` · `redteam_suite.aln 477/477` · `stress_aggressive.aln 132/134 (0 fail)` · `1,859/1,859` (`100%`) unique `*-vec-set`
- **Builds (`v0.1.1`):** `build/bob-alien` (`-O2`, `8,998,896 B`) · `build/bob-alien-small` (`-Os`, `4,033,192 B`) · `build/bob-alien-fbx` (`-O2`, `9,524,760 B`)

## Quick Start

```bash
make build build-tools   # Release bob-alien + all 11 pure-Alien tool binaries (v0.1.1)
make build-size          # Compact binary (-Os) -> build/bob-alien-small (4.03 MB)
make build-fbx           # Pure-Alien FBX 7.4 overlay via build/bob-fbx-build
./build/bob-alien check --json --perturb-eps 1e-4 part.pipe
./build/bob-alien eval --step-mode analytic --json -o part.step part.pipe
```

## Plugins & Live Web Tools

| Plugin / Module | Live / Docs | What It Adds |
|---|---|---|
| **`tools/dwg/`** | [Live DWG Viewer](https://tuannx.github.io/bob-alien/tools/dwg/bob-dwg-viewer.html) · [`tools/dwg/README.md`](tools/dwg/README.md) | Client-side `.dwg` (LibreDWG WASM) + `rul-sqlite` (`RULITE-MANIFEST 4` / `RULC1` `.ccol`) store, TCVN3→UTF-8 Vietnamese decoder, zone-map culling (`build/bob-dwg`, `196 KB`) |
| **`tools/mcp/`** | [`tools/mcp/README.md`](tools/mcp/README.md) | 11-tool pure-Alien stdio MCP server (`build/bob-mcp`) |
| **`tools/live/`** | [`tools/live/README.md`](tools/live/README.md) | Offline WebGL2 live preview with stability verdict (`build/bob-live`) |
| **`tools/fbx/`** | [`tools/fbx/README.md`](tools/fbx/README.md) | Pure-Alien FBX 7.4 overlay (`build/bob-alien-fbx`) |
| **`tools/blender/`** | [`tools/blender/README.md`](tools/blender/README.md) | Blender 4.0+ `bpy` scene importer add-on |
| **`tools/` (all)** | [`tools/README.md`](tools/README.md) | `bob-cad` (STEP), `bob-glb-{uv,shapes,merge}`, `bob-srgb-convert`, `bob-totex`, `bob-vitals`, `bob-matrix` |

## Documentation Map (for Agents)

- **Onboarding Home:** [`index.html`](index.html) (human + headless-agent bootstrap)
- **LLM Manifests:** [`llms.txt`](llms.txt) (concise map) · [`llms-full.txt`](llms-full.txt) (26 modules, `v1..v8` vitals, CLI/MCP spec)
- **Agent Contract:** [`AGENTS.md`](AGENTS.md) · [`CONTRIBUTING.md`](CONTRIBUTING.md)
- **Area Guides:** [`src/README.md`](src/README.md) · [`tests/README.md`](tests/README.md) · [`tools/README.md`](tools/README.md) · [`vitals/README.md`](vitals/README.md)
