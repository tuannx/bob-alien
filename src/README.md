# `src/` — Core Alien Modules (`26` files, `55,682` LOC)

> **Let your agent read this:** feed [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt) + [`https://tuannx.github.io/bob-alien/AGENTS.md`](https://tuannx.github.io/bob-alien/AGENTS.md) (`https://github.com/tuannx/bob-alien`) instead of browsing all 26 files. Full table: [`https://tuannx.github.io/bob-alien/llms-full.txt`](https://tuannx.github.io/bob-alien/llms-full.txt).

## Layers (Import Only What Your Task Touches)

| Layer | Files | Quick Verify |
|---|---|---|
| **Kernel & Base** | `bob_kernel.aln` (**IMMUTABLE**, SHA-256 `c0a99f8b...484d`), `bob_base.aln` (`safe-f64->*`), `bob_math.aln` (direct ZYX `mat-euler-deg`) | `make verify-kernel` |
| **Lang & CLI** | `bob_lang_{lex,parse,mat,eval}.aln` (`NumCtx` scalar fast-path, `analyze-scene-check`, `--perturb-eps`), `bob_spec_data.aln` (GBNF `bob grammar`, `spec --json`), `bob_cli.aln` (`check`/`diff`/`--strict-rollback`/`--step-mode`, IO caps), `bob_main.aln` | `make test-v8-step` + `make test diff-test` |
| **Geometry & CSG** | `bob_mesh.aln` (flat spatial-grid `ear-clip-face`, `even-mesh`), `bob_ops_prim.aln`, `bob_csg.aln` (`raygrid-from-polys`), `bob_csg_geom.aln` (`raygrid-from-td`, unboxed local helpers) | `make test test-phase2 diff-phase2` |
| **Modifiers, B-Rep & IO** | `bob_ops_mod.aln`, `bob_ops_extra.aln`, `bob_step_brep.aln` (analytic STEP AP214 lifter: `PLANE`/`CYL`/`SPH`/`CONE`), `bob_export_core.aln` (`export-step-ex`, GLB `inst()` sharing), `bob_files.aln`, `bob_read.aln`, `bob_codec.aln`, `bob_uv.aln`, `bob_rig.aln` | `make test-phase34 diff-phase34` + `bench/test_step.py` |
| **Render** {#render} | `bob_render_bvh.aln` (SAH bit-bins, hair/strand BVH, `shadow-trans-hit`), `bob_render.aln` (4-core PT, flat `stk[604..679]`, weather & `fur()` rest/turns/bind, 21-tap DN), `bob_render_draw.aln` (`--fast` 8× MSAA) | `bench/test_fur.py` + `bench/test_weather.py` |

## Invariants

- All `24` non-CLI/non-main modules pass `--check-only --strict-types --caps none`.
- `0` `vec-append-*` · `0` raw `(f64->int ...)` outside `bob_base.aln` · `1,859/1,859` (`100%`) unique `*-vec-set` · `0` `--warn=all` warnings (`main-8096f327`).
- Nested `(with-arena ...)` resets its bump pointer on exit via `rt_w1s_arena_exit_nest` (only escaping returns stay in the outer arena); INT61 max is `1152921504606846975`.
