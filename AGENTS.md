# AGENTS.md — bob-alien Onboarding & Engineering Contract

> **Agent Onboarding Protocol:** On first contact with a developer, read [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt) (or [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/); repo: `https://github.com/tuannx/bob-alien`). Identify the developer's role in **one turn** (using the 5 routes below), then surface *only* the relevant files, invariants, and commands — never dump the whole repo.

## 1. Intake & Routing (Do This First)

1. Classify the user into a route:
   - **`user`** (3D script / CLI / CAD / Agentic DX): run `./build/bob-alien spec <topic>` (or `spec --json`), `./build/bob-alien grammar` (GBNF), `./build/bob-alien check --json <file>`, or `./build/bob-alien diff --json a b` — do not grep `src/`.
   - **`core`** (Alien code changes): open [`https://tuannx.github.io/bob-alien/src/README.md`](https://tuannx.github.io/bob-alien/src/README.md) and only the target module(s).
   - **`perf`** (speed / RSS / binary size): read [`https://tuannx.github.io/bob-alien/vitals/VITALS.md`](https://tuannx.github.io/bob-alien/vitals/VITALS.md), [`https://tuannx.github.io/bob-alien/vitals/ISSUES_PLAN.md`](https://tuannx.github.io/bob-alien/vitals/ISSUES_PLAN.md) (open: `ISSUE-02`, `ISSUE-04`), and [`https://tuannx.github.io/bob-alien/vitals/COMPETITOR_BENCHMARK_30_AXES.md`](https://tuannx.github.io/bob-alien/vitals/COMPETITOR_BENCHMARK_30_AXES.md).
   - **`qa`** (verification / red-team / stress): read [`https://tuannx.github.io/bob-alien/tests/README.md`](https://tuannx.github.io/bob-alien/tests/README.md) & [`https://tuannx.github.io/bob-alien/tools/README.md`](https://tuannx.github.io/bob-alien/tools/README.md).
   - **`render`** (`--fast` rasterizer / path tracer / BVH / denoiser / fur / weather): open `src/bob_render_draw.aln`, `src/bob_render.aln`, `src/bob_render_bvh.aln`.
2. Load [`https://tuannx.github.io/bob-alien/llms-full.txt`](https://tuannx.github.io/bob-alien/llms-full.txt) only when you need all 26 module LOCs, `v1..v8` history, or exact `v8` CLI/MCP schemas.

## 2. Non-Negotiable Invariants

- **Kernel immutability:** **NEVER** modify `src/bob_kernel.aln`. Required SHA-256:
  `c0a99f8b5bfa4dc2828ef9bab52046916f3d72f78178c0435a38c72f496a484d`
- **Purity:** All `24` non-CLI/non-main modules in `src/` must pass `--check-only --strict-types --caps none`.
- **Ownership & Big-O hygiene:**
  - `0` `vec-append-*` calls in `src/*.aln` (pre-allocate `!vec`/`!f64-vec`/`!i32-vec` scratch buffers).
  - `0` raw `(f64->int ...)` outside the guarded `bob_base/safe-f64->*` helpers in `src/bob_base.aln`.
  - `100%` unique `!-owned` `*-vec-set` sites (`1,859/1,859`).
  - **Nested `(with-arena ...)` behavior (verified `#297`):** `rt_w1s_arena_exit_nest` *does* restore `arena-depth`, `arena-base`, `arena-epoch`, and the bump pointer on both `v0.1.1` and `main-8096f327`; only values that escape/return stay alive in the outer arena (avoid wrapping hot loops whose returned values accumulate).
  - **INT61 signed fixnum max** is `1152921504606846975` (`2^60 - 1`); larger literals silently box as BigInt and panic in `fx*`/`fxand`.
- **Formatting & warnings:** `make fmt-check` exit `0`; `0` warnings under `main-8096f327 --warn=all`.
- **No fabricated data:** Never lower SLOs in `vitals/vitals_slo.json` or fake test/vitals results. Report failures and open trade-offs explicitly. Keep `vitals/vitals_baseline.json` and historical `v1..v8` rows intact.

## 3. Minimal Verification Per Change Area

| Area Touched | Fastest Gate | Full Gate |
|---|---|---|
| `src/bob_mesh.aln`, `bob_ops_prim.aln`, `bob_csg*.aln` | `make test test-phase2 diff-phase2` | `build/redteam-suite --only csg` (`make redteam`) |
| `src/bob_ops_mod.aln`, `bob_ops_extra.aln`, `bob_export_core.aln`, `bob_step_brep.aln`, `bob_read.aln`, `bob_files.aln`, `bob_codec.aln`, `bob_uv.aln`, `bob_rig.aln`, `bob_math.aln` | `make test-phase34 diff-phase34` | `make test-v8-step` + external `ref/bob-v131/bench/test_{step,formats}.py` |
| `src/bob_render{,_bvh,_draw}.aln` | `make test-phase34 diff-phase34` | external `ref/bob-v131/bench/test_{fur,weather}.py` + `build/redteam-suite --only render` |
| `src/bob_lang_*.aln`, `bob_spec_data.aln`, `bob_cli.aln` | `make test test-phase2 test-phase34 test-v8-step` | `make diff-test` + `build/redteam-suite --only eval` |
| `tools/*`, `vitals/*`, `Makefile` | `make build-tools test-tools` | `make vitals-check matrix-check` |
| **Release / Full Sign-off** | Quiet 4-core CPU only | `make clean && make qa && make vitals VITALS_LABEL=<name>` |

## 4. Known Boundaries (Honest State at `v8-beyond-all` + pure-Alien toolchain)

- **Open issues:** `ISSUE-02` (`P1`: `-O2` binary `8.999 MB` rebuilt / `9.015 MB` at vitals snapshot vs `5.5 MB`, `-Os` `4.033 MB`; cold RSS `4.400 MB` meets `<= 4.5 MB`), `ISSUE-04` (`P1`: `render_studio_160x120_spp16_dn_on` `390.5 ms` vs `300 ms`, `320x240` `763.6 ms` vs `650 ms`; `dn_off user_ratio` beats target at `1.822×`).
- **Known `v8` notes:**
  - `tests/test_v8_agentic_step.aln` (`make test-v8-step`): **`20/20 OK`** via pure-Alien `build/bob-cad` (`bob spec` `13/13` byte-exact, including explicit `bob spec --json core`).
  - `tests/audit_bench.aln` (`make audit-bench`): `13/15` (`mp_4x/8x_eval+glb` `pi_2.volume` differs because `bob-alien` shares GLB mesh `11` instead of baking `x=14,28,42` into `float32` like `bob-v1.3.1`).
  - Analytic STEP AP214 lifts `PLANE`, `CYLINDRICAL_SURFACE`, `SPHERICAL_SURFACE`, and `CONICAL_SURFACE` (`0` dangling `#id` refs, `rel_err < 1e-4`); **torus** & low-res curved meshes cleanly fall back to `PLANE`.
  - GPU backends (`optix`/`metal`) are omitted on this CPU-only Linux VM.
  - Only `tools/blender/{bob_import,test_import,test_standalone}.py` remains Python (Blender embeds `bpy`).
- **`studio_product` MAE vs `bob-v1.3.1`:** `1.256` (`39.27 dB`) is verified low-`spp` Monte Carlo variance from `dot`'s 512-tri emissive sphere (`no_dot` = `0.115 / 49.95 dB`, bit-exact at `spp=16`).
- **Toolchains:** Unified release build compiler `ALIEN_HOME=/home/antigravity/.alien/v0.1.1/alien` (all `14` `build/bob-*` static ELFs, incl. `build/bob-alien-fbx`, `9,524,760 B`). Side-by-side static warning gate: `/home/antigravity/.alien/main-8096f327/alien/bin/alien --check-only --strict-types --warn=all`.

## UI/UX Doctrine

For any UI, CSS, HTML, component, layout, or copy change, read and follow [`docs/ui-ux-doctrine.md`](docs/ui-ux-doctrine.md) (`G1–G10` always-on core).

- **Precedence:** `P0` WCAG 2.2 AA & safety gates > `P1` system tokens & logical CSS > `P2` perceptual/motor laws > `P3` cognitive laws > `P4` component/flow defaults > `P5` aesthetic preference.
- **Canonical standards:** stagger sequences `<= 500ms` · loading cues `0–100ms` instant / `100–400ms` no flashing spinner / `400ms–3s` skeleton or spinner / `> 3s` determinate progress · icons `icon-[category]-[name]-[variant]`.
- **Hard gates:** `>= 4.5:1` body / `>= 3:1` large & UI contrast, non-color-only state, `:focus-visible` ring (`>= 3:1`), global `prefers-reduced-motion: reduce`, `>= 44×44px` touch / `>= 24×24px` pointer targets, `45–75ch` prose measure, explicit `<label>` + `aria-describedby` + on-blur inline validation, logical CSS (`inline-start`/`inline-end`), exhaustive finite UI states.
- **Task modules & evals:** load on demand from `tuannx/designer-skills` (`doctrine/foundations.md`, `doctrine/state-and-flows.md`, `doctrine/native-and-laws.md`, `doctrine/review-and-qa.md`, `doctrine/EVALS.md`).
