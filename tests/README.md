# `tests/` — Verification, Red-Team, Stress & Benchmark Suites

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`) — ask your agent to pick only the suite matching your edit instead of running everything blindly.

| Suite | Scope | Latest (`v8-beyond-all`) | Command |
|---|---|---|---|
| `test_phase{1,2,34}.aln` | Alien unit tests | `136/136` (`55+40+41`) | `make test test-phase2 test-phase34` |
| `diff_phase{1,2,34}.aln` | Diff parity vs `bob-v1.3.1` (`32/32 bench/tasks`) | `206/206` (`57+75+74`) | `make diff-test diff-phase2 diff-phase34` |
| `test_v8_agentic_step.aln` | GBNF `grammar`, `spec --json`, `check --json`, `--perturb-eps`, `diff --json`, `--strict-rollback`, analytic STEP AP214 via `build/bob-cad` | **`20/20 OK`** | `make test-v8-step` |
| `redteam_suite.aln` | Adversarial crash/hang/edge-case suite | `477/477` (`0` P0/P1/P2) | `make redteam` (`build/redteam-suite --only ...`) |
| `stress_aggressive.aln` | `cases/179..181`, notch/bevel, `512×512` DN, corrupt, `ALIEN_MAX_HEAP` | `132 pass, 1 adv, 1 skip, 0 fail` | `make stress` |
| `perf_full_suite.aln` | Isolated `vfork()` wall/CPU/RSS/MAE/PSNR vs `bob-v1.3.1` | `tasks_32=108.3 ms`, `ex=2,982 ms` | `make perf-full` |
| `audit_bench.aln` | Scaling (`1x/4x/8x`), determinism, fidelity | `13/15` (`0` det fail; GLB `inst()` vol delta) | `make audit-bench` |

External upstream `bob-v1.3.1` suites (`BOB=$PWD/build/bob-alien python3 /home/antigravity/ref/bob-v131/bench/test_<name>.py`): **`18/18` PASS** (incl. `test_fur 8/8`, `test_step 6/6`, `test_weather 11/11`, `test_first_try 21/21`, `test_deform_more ok`) + **`test_fbx 19/19`** (`BOB=build/bob-alien-fbx`). Pure-Alien companion suites (`make test-tools`): `tools/mcp/test_mcp.aln` (`106/106` stock / `107/107` `BOB_FBX=1`), `tools/live/test_live.aln` (`8/8`), `tools/test_*.aln` (`46/46` PASS).
