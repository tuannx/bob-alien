# bob-alien Project Vitals Dashboard

- **Latest Snapshot**: `v9-wave2` (`2026-12-28T15:11:42Z`)
- **Composite Health Score**: **`96.24 / 100`** (+1.84 vs `v9-wave1`) (+40.24 vs `v2-phase4-pre-upgrade`)
- **Gate Status**: **BLOCKED — 1 HARD GATE(S): P5.audit_bench_fidelity**
- **Kernel Immutability (`src/bob_kernel.aln`)**: SHA-256 `c0a99f8b5bfa4dc2828ef9bab52046916f3d72f78178c0435a38c72f496a484d` (`verify-kernel`: **PASS**, contracts=23, vcs=2365, certs=2025)
- **SLO Coverage**: `100.0%` (`41` PASS, `1` WARN, `1` FAIL, `0` N/A)

## 1. Historical Vitals Progression

| Snapshot | Timestamp (UTC) | P1 Corr (/25) | P2 RedTeam (/20) | P3 Speed (/20) | P4 Mem (/15) | P5 Fid (/10) | P6 Foot (/10) | **Composite (/100)** | Red-Team | Binary | 32 Tasks | 42 Ex | Render 160×120 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `v1-phase1-baseline` | `2026-12-25T08:32:15Z` | 0.00 | 0.00 | 0.00 | 3.50 | 6.00 | 4.50 | **14.00** | — | 1.432 MB | — | — | — |
| `v2-phase4-pre-upgrade` | `2026-12-25T15:03:13Z` | 25.00 | 5.52 | 6.84 | 5.32 | 7.00 | 6.32 | **56.00** | 414/450 | 6.939 MB | 192.1 ms | 7,573.5 ms | 1,453.4 ms |
| `v3-wave3b-pre-issues` | `2026-12-25T17:17:13Z` | 25.00 | 14.99 | 15.04 | 12.50 | 10.00 | 6.41 | **83.94** | 476/477 | 8.024 MB | 181.7 ms | 6,861.2 ms | 413.5 ms |
| `v4-issues-resolved` | `2026-12-26T05:34:18Z` | 25.00 | 20.00 | 19.30 | 14.82 | 9.96 | 7.15 | **96.23** | 477/477 | 7.384 MB | 152.6 ms | 4,019.8 ms | 312.1 ms |
| `v5-slo-100` | `2026-12-27T00:31:43Z` | 25.00 | 20.00 | 19.85 | 15.00 | 10.00 | 8.65 | **98.50** | 477/477 | 6.65 MB | 129.4 ms | 3,832.4 ms | 270.9 ms |
| `v6-v131-parity` | `2026-12-27T01:44:58Z` | 25.00 | 20.00 | 20.00 | 14.97 | 8.42 | 7.52 | **95.91** | 477/477 | 7.628 MB | 140.0 ms | 3,537.5 ms | 262.7 ms |
| `v7-origin-closed` | `2026-12-27T19:26:09Z` | 25.00 | 20.00 | 18.89 | 14.84 | 8.42 | 6.86 | **94.01** | 477/477 | 8.19 MB | 122.6 ms | 3,346.1 ms | 377.8 ms |
| `v7-final` | `2026-12-27T19:59:27Z` | 25.00 | 20.00 | 19.05 | 14.42 | 8.42 | 6.84 | **93.73** | 477/477 | 8.211 MB | 125.6 ms | 3,631.7 ms | 336.0 ms |
| `v8-beyond-all` | `2026-12-27T21:38:43Z` | 25.00 | 20.00 | 18.90 | 14.39 | 8.03 | 6.50 | **92.82** | 477/477 | 9.015 MB | 108.3 ms | 2,982.1 ms | 390.5 ms |
| `v9-wave1` | `2026-12-28T14:12:40Z` | 25.00 | 20.00 | 19.91 | 15.00 | 8.03 | 6.46 | **94.40** | 477/477 | 8.805 MB | 108.3 ms | 3,972.6 ms | 273.2 ms |
| `v9-wave2` | `2026-12-28T15:11:42Z` | 25.00 | 20.00 | 20.00 | 15.00 | 9.60 | 6.64 | **96.24** | 477/477 | 8.379 MB | 108.1 ms | 2,870.4 ms | 276.3 ms |

> *Note: `v1-phase1-baseline` covers only Phase 1 (`audit_bench.py`, measured 15.5/100 possible SLO points; Phase 2/3/4 & red-team suites did not exist yet). All `v2`/`v3`/`v4` snapshots use the `vfork()`+`wait4()` C launcher (`384 KB` RSS floor) and report `MB = KB / 1000` (binary `MB = bytes / 1e6`) matching `tests/perf_full_suite.py`.*

## 2. Pillar Breakdown (`v9-wave2`)

| Pillar | Name | Score | Max | Pct | Open Linked Issues |
|---|---|---:|---:|---:|---|
| **P1** | Correctness & Formal Verification | **25.00** | 25 | 100.0% | None |
| **P2** | Red-Team Resilience | **20.00** | 20 | 100.0% | None |
| **P3** | Speed & Scaling | **20.00** | 20 | 100.0% | ISSUE-04 |
| **P4** | Memory & Hardware Vitals | **15.00** | 15 | 100.0% | None |
| **P5** | Fidelity & Determinism | **9.60** | 10 | 96.0% | None |
| **P6** | Binary Footprint & Code Hygiene | **6.64** | 10 | 66.4% | ISSUE-02 |

## 3. Complete Per-SLO Scorecard

### P1. Correctness & Formal Verification (25.00 / 25 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| bob_kernel.aln SHA-256 immutable & verify-kernel PASS | PASS | PASS | PASS | 6.00 / 6.00 | **PASS** | HARD | — |
| Non-CLI modules --strict-types --caps none (22/22) | 100.0% | 100.0% | ≥ 100.0% | 4.00 / 4.00 | **PASS** | HARD | — |
| Unit tests (136/136: phase1 55 + phase2 40 + phase34 41) | 100.0% | 100.0% | ≥ 100.0% | 5.00 / 5.00 | **PASS** | HARD | — |
| Differential tests (206/206 incl. 32/32 bench/tasks) | 100.0% | 100.0% | ≥ 100.0% | 6.00 / 6.00 | **PASS** | HARD | — |
| Examples parity (42/42 examples/*.pipe) | 100.0% | 100.0% | ≥ 100.0% | 4.00 / 4.00 | **PASS** | HARD | — |

### P2. Red-Team Resilience (20.00 / 20 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| redteam_suite.py pass rate (477/477) | 100.0% | 92.00% | ≥ 100.0% | 6.00 / 6.00 | **PASS** | SLO | ISSUE-01 |
| Zero OS crashes/signals & zero runtime panics | 0 | 17 | 0 | 5.00 / 5.00 | **PASS** | HARD | — |
| Zero P0 findings (crashes/hangs/OOM) | 0 | 17 | 0 | 5.00 / 5.00 | **PASS** | HARD | ISSUE-01 |
| Zero P1 findings (geometry/correctness/determinism) | 0 | 7 | 0 | 2.50 / 2.50 | **PASS** | SLO | — |
| Zero P2 findings (edge-case/error parity) | 0 | 12 | 0 | 1.50 / 1.50 | **PASS** | SLO | — |

### P3. Speed & Scaling (20.00 / 20 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| mp_16x_eval-only wall time | 17.15 ms | 39.80 ms | ≤ 24.00 ms | 2.00 / 2.00 | **PASS** | SLO | ISSUE-05 |
| mp_16x_eval+glb wall time | 14.02 ms | 20.02 ms | ≤ 24.00 ms | 1.50 / 1.50 | **PASS** | SLO | — |
| 32/32 bench/tasks total wall time | 108.1 ms | 192.1 ms | ≤ 140.0 ms | 2.50 / 2.50 | **PASS** | SLO | ISSUE-05 |
| 42/42 examples total wall time | 2,870.4 ms | 7,573.5 ms | ≤ 5,000.0 ms | 2.50 / 2.50 | **PASS** | SLO | ISSUE-05 |
| mod_shell_nonconvex wall time | 7.776 ms | 50.00 ms | ≤ 16.00 ms | 1.50 / 1.50 | **PASS** | SLO | — |
| mod_decimate_8k_1k wall time | 47.82 ms | 325.4 ms | ≤ 140.0 ms | 1.50 / 1.50 | **PASS** | SLO | — |
| mod_blend_smooth_add wall time | 21.92 ms | 81.22 ms | ≤ 60.00 ms | 1.50 / 1.50 | **PASS** | SLO | — |
| load_16k_3mf wall time | 16.52 ms | 50.64 ms | ≤ 28.00 ms | 1.00 / 1.00 | **PASS** | SLO | — |
| rig_walk_cycle_glb wall time | 634.1 ms | 3,297.6 ms | ≤ 900.0 ms | 1.50 / 1.50 | **PASS** | SLO | — |
| render_studio_160x120_spp16_dn_on wall time | 276.3 ms | 1,453.4 ms | ≤ 300.0 ms | 2.50 / 2.50 | **PASS** | SLO | ISSUE-04 |
| render_studio_320x240_spp8_dn_on wall time | 601.7 ms | 3,309.2 ms | ≤ 650.0 ms | 2.00 / 2.00 | **PASS** | SLO | ISSUE-04 |

### P4. Memory & Hardware Vitals (15.00 / 15 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| Zero OS page swaps across all runs | 0 | 0 | 0 | 2.00 / 2.00 | **PASS** | HARD | — |
| Zero major page faults across all runs | 0 | 0 | 0 | 1.50 / 1.50 | **PASS** | HARD | — |
| Denoiser Peak RSS delta (160x120 spp=16) | -120 KB | 32,776 KB | ≤ 3,072.0 KB | 2.00 / 2.00 | **PASS** | SLO | — |
| walk_cycle.pipe Peak RSS | 43.03 MB | 297.1 MB | ≤ 65.00 MB | 1.50 / 1.50 | **PASS** | SLO | — |
| mod_decimate_8k_1k Peak RSS | 11.44 MB | 280.1 MB | ≤ 60.00 MB | 1.50 / 1.50 | **PASS** | SLO | — |
| sketch_hinge.pipe Peak RSS | 17.90 MB | 238.7 MB | ≤ 75.00 MB | 1.50 / 1.50 | **PASS** | SLO | ISSUE-03 |
| bicycle.pipe Peak RSS | 28.00 MB | 277.8 MB | ≤ 100.0 MB | 1.50 / 1.50 | **PASS** | SLO | ISSUE-03 |
| pond_real.pipe median Peak RSS | 105.9 MB | 239.0 MB | ≤ 180.0 MB | 1.50 / 1.50 | **PASS** | SLO | ISSUE-03 |
| render_studio_320x240_spp8_dn_on Peak RSS | 47.14 MB | 183.2 MB | ≤ 60.00 MB | 1.00 / 1.00 | **PASS** | SLO | — |
| render_studio_product_160x120_spp8 Peak RSS | 37.41 MB | 116.2 MB | ≤ 80.00 MB | 1.00 / 1.00 | **PASS** | SLO | ISSUE-03 |

### P5. Fidelity & Determinism (9.60 / 10 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| audit_bench geometry fidelity (15/15) | 86.67% | — | ≥ 100.0% | 2.60 / 3.00 | **FAIL** | HARD | — |
| Zero SHA-256 determinism failures | 0 | 0 | 0 | 3.00 / 3.00 | **PASS** | HARD | — |
| Visibility max pixel diff vs bob-v1.3 | 0 px | 0 px | 0 px | 2.00 / 2.00 | **PASS** | HARD | — |
| Path tracer max MAE vs bob-v1.3 (< 0.25) | 0.113 MAE | 0.206 MAE | < 0.25 MAE | 1.00 / 1.00 | **PASS** | SLO | — |
| Path tracer min PSNR vs bob-v1.3 (> 45 dB) | 49.37 dB | 46.59 dB | > 45.00 dB | 1.00 / 1.00 | **PASS** | SLO | — |

### P6. Binary Footprint & Code Hygiene (6.64 / 10 pts)

| Metric | Current | v2 Pre-Upgrade | Target SLO | Score | Status | Gate | Issue |
|---|---:|---:|---:|---:|---|---|---|
| build/bob-alien binary size (<= 5.5 MB full, linear 5.5-8.5 MB) | 8.379 MB | 6.939 MB | ≤ 5.5 MB | 0.14 / 3.50 | **WARN** | SLO | ISSUE-02 |
| Cold start `bob version` wall time | 0.466 ms | 0.429 ms | ≤ 0.5 ms | 1.00 / 1.00 | **PASS** | SLO | ISSUE-02 |
| Cold start `bob version` vfork() Peak RSS | 2.404 MB | 4.348 MB | ≤ 4.5 MB | 1.50 / 1.50 | **PASS** | SLO | ISSUE-02 |
| Zero O(N^2) vec-append-* calls in src/*.aln | 0 | 0 | 0 | 1.00 / 1.00 | **PASS** | HARD | — |
| Zero raw (f64->int ...) outside src/bob_base.aln | 0 | 15 | 0 | 1.00 / 1.00 | **PASS** | HARD | — |
| Unique !-owned *-vec-set share (>= 99.5%) | 100.0% | — | ≥ 99.50% | 1.00 / 1.00 | **PASS** | SLO | — |
| Zero stray temp/artifact files in repo | 0 | 0 | 0 | 1.00 / 1.00 | **PASS** | HARD | — |

## 4. Binary Footprint & Top Modules (`build/bob-alien`)

- **ELF Size**: `8,379,304 B` (**8.379 MB**, `6.578×` vs `bob-v1.3.1` `1,273,785 B`), `exec=7,968,830 B`, `rw=408,488 B`, `6,715` symbols.

| Module | `.text` KB | Symbols | Share |
|---|---:|---:|---:|
| `bob_render` | 1167.9 KB | 592 | 15.01% |
| `bob_lang_eval` | 1001.7 KB | 699 | 12.87% |
| `bob_render_bvh` | 559.7 KB | 286 | 7.19% |
| `bob_ops_mod` | 542.3 KB | 415 | 6.97% |
| `bob_render_draw` | 503.4 KB | 174 | 6.47% |
| `bob_csg_geom` | 497.0 KB | 450 | 6.39% |
| `bob_mesh` | 402.9 KB | 375 | 5.18% |
| `bob_ops_extra` | 401.8 KB | 343 | 5.16% |
| `bob_csg` | 305.7 KB | 253 | 3.93% |
| `bob_step_brep` | 286.2 KB | 210 | 3.68% |

## 5. Issues Snapshot & CI Commands

- **Open Issues**: `2` (ISSUE-02 [P1], ISSUE-04 [P1]) — see [`vitals/ISSUES_PLAN.md`](ISSUES_PLAN.md) for root causes, owners, and acceptance criteria.
- **Closed Issues**: `5` (ISSUE-01, ISSUE-03, ISSUE-05, ISSUE-06, ISSUE-07).

```bash
make build-size     # Opt-in -Os size build -> build/bob-alien-small
make vitals         # Full quiet-CPU verify + redteam + perf-full + audit_bench + score update
make vitals-check   # Enforce hard gates & zero-regression CI check against vitals/vitals_slo.json
make redteam        # Run full 477-test adversarial redteam_suite.py
make stress         # Run tests/stress_aggressive.py stress, OOM-bound & PGO corpus suite
make perf-full      # Run isolated vfork() full-stack benchmark suite
make qa             # Full clean QA pipeline: fmt-check + check + verify-kernel + unit + diff + redteam + vitals-check
```
