# bob-alien Comprehensive Issues Plan

- **Synced Snapshot**: `v13-doctrine-perf-wave` (`2026-12-30T10:16:00Z`; core Linux x86_64 vitals remain `v9-wave2` `2026-12-28T15:11:42Z`)
- **Current Vitals Score**: **`96.24 / 100.0`** (closing all open issues recovers **`+3.36 pts`** -> **`99.60 / 100.0`**)
- **Ticket Status**: `2` **OPEN**, `28` **CLOSED** (total `30`)

## 1. Executive Ticket Tracker

| Ticket | Sev | Pillar | Status | Owners | Criteria | Score Upside | Summary |
|---|---|---|---|---|---:|---:|---|
| **ISSUE-01** | `P0` | `P2` | **CLOSED** | `fix-sphere-mesh` | 3/3 | 0.00 pts | eval/prim_huge_segs_sphere 8.39M-face sphere >8s timeout & 1,764 MB RSS |
| **ISSUE-02** | `P1` | `P6` | **OPEN** | `fix-binary-eval`, `fix-sphere-mesh`, `fix-render-speed` | 2/3 | +3.36 pts | Binary size 8.02 MB -> <= 5.5-6.0 MB & Cold-Start RSS 6.46 MB -> <= 4.5 MB (macOS arm64 Mach-O audit: 6.178 MB / 2.609 MB RSS, not comparable to Linux ELF) |
| **ISSUE-03** | `P1` | `P4` | **CLOSED** | `fix-sphere-mesh`, `fix-binary-eval`, `fix-render-speed` | 4/4 | 0.00 pts | Remaining High-RSS Outliers (bicycle 278 MB, pond_real 202-355 MB, sketch_hinge 119 MB, render_studio_product 135 MB) |
| **ISSUE-04** | `P1` | `P3` | **OPEN** | `fix-render-speed` | 2/3 | +0.00 pts | Path Tracer single-core gap (160x120 spp16 413 ms -> <= 300 ms, 320x240 spp8 868 ms -> <= 650 ms, user_ms <= 2.0x) |
| **ISSUE-05** | `P2` | `P3` | **CLOSED** | `fix-sphere-mesh` | 3/3 | 0.00 pts | mp_16x_eval-only (42.3 ms -> <= 24 ms, 2.1x slower than eval+glb) & 32/32 bench/tasks (181.7 ms -> <= 140 ms) |
| **ISSUE-06** | `P2` | `CI` | **CLOSED** | `vitals-eng` | 1/1 | 0.00 pts | Unified Vitals CI Gate (tools/vitals_tracker.py, vitals/*, make vitals / vitals-check / redteam / perf-full / qa) |
| **ISSUE-07** | `P2` | `v1.3.1` | **CLOSED** | `tbd-v131-wave` | 7/7 | 0.00 pts | Upstream Bob v1.3 -> v1.3.1 Upgrade & Parity (--fast rasterizer, even flat faces, bob spec <name>, GLB metres, render/CSG/bevel fixes) |
| **ISSUE-08** | `P1` | `DWG` | **CLOSED** | `leaf-codec` | 3/3 | 0.00 pts | Pure `--caps none --strict-types` leaf extraction (`rulc1_codec`, `zone_map`, `cad3d_math`), `279/279` tests, `0`-import `bob_cad3d.wasm` |
| **ISSUE-09** | `P1` | `DWG` | **CLOSED** | `perf-mem`, `leaf-codec` | 3/3 | 0.00 pts | DWG CLI & WASM perf/RSS/size harness (`macOS arm64`): WASM `24,602 B` (-3.06%), mem10k `-49.83%`, dense query `3.04x`, SVG `2.06x` / `-5.14 MB` RSS |
| **ISSUE-10** | `P1` | `P4` | **CLOSED** | `pit-qa`, `leaf-codec` | 2/2 | 0.00 pts | `alien-pit v2.0.0` mutation gate on 3/3 DWG leaves (`1,049` gen, `948k+15t/86s`, `7940 -> 9180 bps` / `91.80%`) |
| **ISSUE-11** | `P2` | `DWG` | **CLOSED** | `viewer-polish` | 2/2 | 0.00 pts | `bob-dwg-viewer.html` polish: inline SVG favicon (`0` 404), `15/15` labels, reusable `Float32Array`, live WASM mem/ms, live Draw Wall preview |
| **ISSUE-12** | `P2` | `CI` | **CLOSED** | `matrix-issues` | 2/2 | 0.00 pts | 10-competitor × 30-axis weighted matrix refresh (`build/bob-matrix --refresh` / `--check` PASS, honest macOS vs Linux disclosure) |
| **ISSUE-13** | `P2` | `v11-DX` | **CLOSED** | `viewer-polish`, `leaf-codec` | 3/3 | 0.00 pts | Bndrwe/bob v1.3.1: zero-dep ergonomics, inline cheatsheet (`?`), exact metres GLB |
| **ISSUE-14** | `P2` | `v11-DX` | **CLOSED** | `leaf-codec`, `viewer-polish` | 3/3 | 0.00 pts | Sculta 0.5.1: `bob-dwg stats --json`, parametric single-line primitives, fast deterministic preview |
| **ISSUE-15** | `P2` | `v11-UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | Blender 4.0.2: `G`/`S` transforms, Scene Outliner tree w/ eye-toggle, Shading modes + presets `1`/`3`/`7`/`R` |
| **ISSUE-16** | `P2` | `v11-UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | Zoo KCL 3.0: live bidirectional `.pipe` drawer, Draw Room (`B`) w/ floor slab + `m²`, unit-first dims |
| **ISSUE-17** | `P1` | `v11-WASM` | **CLOSED** | `leaf-codec`, `viewer-polish` | 3/3 | 0.00 pts | Manifold 4.0.0: `ag_cad3d_validate_batch`, zero-copy typed arrays, binary watertight `.stl` export |
| **ISSUE-18** | `P2` | `v11-UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | OpenSCAD 2026.11-RC1: Global Customizer sliders (H/T), instant auto-rebuild, UTF-8 R2010 `.dxf` export |
| **ISSUE-19** | `P1` | `v11-WASM` | **CLOSED** | `leaf-codec`, `viewer-polish` | 3/3 | 0.00 pts | Build123d 0.15.0: endpoint magnet snap + `Shift` ortho, semantic part presets, `ag_cad3d_overlap_count` badge |
| **ISSUE-20** | `P2` | `v11-UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | CadQuery 2.8.0: Level Selector + `+ Nhân bản tầng`, Linear Array repeat, commented `.pipe` by level |
| **ISSUE-21** | `P2` | `v11-UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | FreeCAD 26.3: 3D Measure tool (`M`), `.bobproj.json` Save/Open + `localStorage` autosave, 6-format export hub |
| **ISSUE-22** | `P1` | `v11-WASM` | **CLOSED** | `leaf-codec`, `viewer-polish` | 3/3 | 0.00 pts | JSCAD 2.13: 6 Alien WASM templates (`studio_templates.aln`), full-window drag-and-drop, `Ctrl+K` Command Palette |
| **ISSUE-23** | `P2` | `CI` | **CLOSED** | `matrix-issues` | 2/2 | 0.00 pts | Add Kiri:Moto 4.2 (GridSpace) as 11th competitor (`12` engines, `360` cells, #7 at `56.62`, `21D/9E/0L/0U`) in 30-axis matrix |
| **ISSUE-24** | `P1` | `DWG` | **CLOSED** | `leaf-codec`, `pit-qa`, `perf-mem` | 3/3 | 0.00 pts | Pure leaf `tools/dwg/kiri_slice.aln` + 3 WASM exports (`46,971 B`, `0` imp, `13` `ag_cad3d_*`, `f32` guard) + `alien-pit` `92.68%` (`kiri_slice` `88.04%`) |
| **ISSUE-25** | `P2` | `DWG` | **CLOSED** | `viewer-polish` | 2/2 | 0.00 pts | Tab 3 `Slice / CAM (Kiri)` in `bob-dwg-viewer.html` (`3,191` lines): FDM `18/18`, Laser `24/24`, CNC `36/36`, scrubber, Arrange, `.gcode` & `.svg` |
| **ISSUE-26** | `P1` | `UI/UX` | **CLOSED** | `viewer-polish` | 3/3 | 0.00 pts | PR #3 (`477cd8d`): `G1–G10` UI/UX doctrine compliance on `bob-dwg-viewer.html` (`3,270` lines / `169,675 B`, `0` physical CSS, `0` contrast/target/overflow fails) |
| **ISSUE-27** | `P1` | `DWG` | **CLOSED** | `leaf-codec`, `pit-qa`, `perf-mem` | 3/3 | 0.00 pts | PR #4 (`77e89bf`): `cam_gcode.aln` 6th pure leaf + 15-export `bob_cad3d.wasm` (`49,582 B`) + `931/931` tests + **6/6 leaves `>= 90%`** `alien-pit` (`93.39%`) |
| **ISSUE-28** | `P1` | `P6` | **CLOSED** | `core-perf`, `perf-mem` | 2/2 | 0.00 pts | PR #5 (`5f53cdd`): macOS arm64 `-O2` `6,063,224→6,046,696 B` (`-16,528 B`, `__text -13,056 B`), cold `instr -11.23%` / `cycles -32.99%` (`ISSUE-02` Linux gate stays OPEN) |
| **ISSUE-29** | `P1` | `P3` | **CLOSED** | `core-perf`, `perf-mem` | 2/2 | 0.00 pts | PR #5 (`5f53cdd`): macOS arm64 path tracer bit-exact (`MAE=0.0`), `instr` 5/5 disjoint `-3.38%..-4.63%`, `cycles` 4/5 disjoint `-11.40%..-16.16%`, `user_ms -11.70%..-15.69%` (`ISSUE-04` Linux gate stays OPEN) |
| **ISSUE-30** | `P2` | `CI` | **CLOSED** | `matrix-issues`, `release-pr` | 2/2 | 0.00 pts | PR #6: 11-competitor (`12`-engine, `360`-cell) 30-axis refresh + `tools/dwg/README.md` + `issues.json`/`ISSUES_PLAN.md` + PRs #1–#6 & Pages rollout |

## 2. Detailed Issue Dossiers & Measurable Acceptance Criteria

### ISSUE-01 [P0] — eval/prim_huge_segs_sphere 8.39M-face sphere >8s timeout & 1,764 MB RSS

- **Status**: **CLOSED** | **Pillar**: `P2` | **Owners**: `fix-sphere-mesh` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_ops_prim.aln`, `src/bob_mesh.aln`
- **Root Cause**: Both bob-v1.3 and bob-alien clamp sphere(1, segs=100000, rings=100000) to 4096x2048 (8,388,608 faces). bob-v1.3 completes in ~2.0s (rc=0), whereas bob-alien allocates cons-list + reverse + list-to-vec churn in bob_ops_prim/make-sphere and then builds a 50.3M-element tri-mesh-i32 + 50.3M-element i64-vec edge array + 804 MB radix sort in bob_mesh/mesh-report -> bk/is-closed, hitting 1,764 MB Peak RSS and timing out at >8.0s (8,008 ms).
- **Remediation Plan**: Preserve the exact 4096/2048 clamp (100% parity with bob-v1.3). Pre-allocate (!vec bm/V3) and (!vec (vec i64)) directly in-place in make-sphere/make-torus/make-cyl/make-cone/make-revolve. Add an exact streaming zero-50M-edge-array fast path in bob_mesh/mesh-report for tri/quad meshes using CSR per-vertex half-edge pairing in flat i32-vec buffers (off[V+1] + nbr[E], in-place insertion sort per low-degree vertex, exact directed edge cancellation & open_at detection). Keep src/bob_kernel.aln untouched.
- **Repro / Measure**: `python3 tests/redteam_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only eval/prim_huge_segs_sphere`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| redteam_suite.py total passed | 414 | 476 | **477** | >= 477 | **PASS** |
| redteam_suite.py total failed | 36 | 1 | **0** | == 0 | **PASS** |
| redteam_suite.py P0 findings | 17 | 1 | **0** | == 0 | **PASS** |

### ISSUE-02 [P1] — Binary size 8.02 MB -> <= 5.5-6.0 MB & Cold-Start RSS 6.46 MB -> <= 4.5 MB

- **Status**: **OPEN** | **Pillar**: `P6` | **Owners**: `fix-binary-eval`, `fix-sphere-mesh`, `fix-render-speed` | **Remaining Score Upside**: `+3.36 pts`
- **Files in Scope**: `src/bob_lang_eval.aln`, `src/bob_cli.aln`, `src/bob_ops_extra.aln`, `src/bob_ops_mod.aln`, `src/bob_csg_geom.aln`, `src/bob_render.aln`, `src/bob_render_bvh.aln`
- **Root Cause**: build/bob-alien grew from 6,938,992 B (6.94 MB, 5.54x ref) to 8,024,256 B (8.02 MB, 6.40x ref 1.25 MB) with exec=7,561,176 B across 5,283 symbols, raising cold-start `bob version` vfork() Peak RSS from 4,348 KB (4.35 MB) to 6,460 KB (6.46 MB, 16.82x ref 384 KB). Top .text contributors: bob_lang_eval (1,336 KB, +420 KB from map-put opcode/kwarg tables & dispatch boilerplate), bob_render (743 KB), bob_csg_geom (692 KB), bob_ops_extra (654 KB), bob_ops_mod (628 KB), plus -O2 loop-peeling bloat in 30-38 KB symbols.
- **Remediation Plan**: Replace repetitive map-put opcode/kwarg/alias chains in bob_lang_eval with compact static string tables parsed at startup; factor repeated eval-prim/op/scene arg-extraction & validation boilerplate; factor -O2 loop-peeled inner bodies in bob_ops_extra/bob_ops_mod/bob_csg_geom/bob_render into non-inlined helpers so cold branches do not duplicate inside hot loops. Target <= 6.0 MB closure gate (stretch <= 5.5 MB for full P6 score) and cold-start RSS <= 4.5 MB.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only cold --symbol-breakdown`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| build/bob-alien binary size (stretch <= 5.5 MB for full P6 score) | 6.939 MB | 8.024 MB | **8.379 MB** | <= 6 MB (stretch ≤ 5.5 MB) | **OPEN** |
| Cold start `bob version` vfork() Peak RSS | 4.348 MB | 6.46 MB | **2.404 MB** | <= 4.5 MB | **PASS** |
| Cold start `bob version` wall time | 0.429 ms | 0.479 ms | **0.466 ms** | <= 0.5 ms | **PASS** |

### ISSUE-03 [P1] — Remaining High-RSS Outliers (bicycle 278 MB, pond_real 202-355 MB, sketch_hinge 119 MB, render_studio_product 135 MB)

- **Status**: **CLOSED** | **Pillar**: `P4` | **Owners**: `fix-sphere-mesh`, `fix-binary-eval`, `fix-render-speed` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_csg.aln`, `src/bob_csg_geom.aln`, `src/bob_ops_extra.aln`, `src/bob_ops_mod.aln`, `src/bob_render.aln`, `src/bob_render_bvh.aln`
- **Root Cause**: While Wave 2/3 slashed RSS 3x-15.7x on denoiser, decimate, walk_cycle, and acoustic_guitar, four high-RSS outliers remain due to un-scoped semispace/arena promotion across iterative CSG unions (bicycle.pipe 277.8 MB = 26.6x ref + THP sys_ms spikes up to 526.7 ms; pond_real.pipe 201.7 MB med / 355.3 MB peak on 9x icosphere rocks), voxel/blend/bevel transient arrays (sketch_hinge.pipe 118.9 MB; mod_blend_smooth_add 75.6 MB), and render scene/BVH staging stacking on top of studio_product.pipe meshes (render_studio_product 135.1 MB vs ref 12.7 MB).
- **Remediation Plan**: Tighten per-step (with-arena ...) scopes and flatten scratch buffers in bob_csg union-all/boolean/split-local/merge-fragments (bicycle <= 100 MB, pond_real med <= 180 MB); reclaim per-slice transient field/V3 buffers in bob_ops_extra/bob_ops_mod (sketch_hinge <= 75 MB, stretch mod_blend_smooth_add <= 40 MB); scope per-part mesh shading and BVH build arenas in bob_render/bob_render_bvh so render_studio_product <= 80 MB.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only examples,mod,render`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| bicycle.pipe Peak RSS | 277.8 MB | 277.8 MB | **28.00 MB** | <= 100.0 MB | **PASS** |
| pond_real.pipe median Peak RSS | 239.0 MB | 201.7 MB | **105.9 MB** | <= 180.0 MB | **PASS** |
| sketch_hinge.pipe Peak RSS | 238.7 MB | 118.9 MB | **17.90 MB** | <= 75.00 MB | **PASS** |
| render_studio_product_160x120_spp8 Peak RSS | 116.2 MB | 135.1 MB | **37.41 MB** | <= 80.00 MB | **PASS** |

### ISSUE-04 [P1] — Path Tracer single-core gap (160x120 spp16 413 ms -> <= 300 ms, 320x240 spp8 868 ms -> <= 650 ms, user_ms <= 2.0x)

- **Status**: **OPEN** | **Pillar**: `P3` | **Owners**: `fix-render-speed` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_render_bvh.aln`, `src/bob_render.aln`
- **Root Cause**: Wave 2B's 4-core pmap-vec parallel tracer cut wall time 3.5x-3.8x (1,453 -> 413.5 ms on 160x120 spp=16 dn_on; 3,309 -> 868.0 ms on 320x240 spp=8 dn_on), leaving a ~2.5x-3.2x single-core CPU gap (160x120 dn_off: user_ms 1,184.8 ms vs ref 482.1 ms = 2.46x, wall 341.6 vs 130.7 ms = 2.61x; dn_on user_ms 1,353.9 vs 421.1 ms = 3.22x) from 72 B f64 triangle geometry L1d pressure, unordered BVH child visits, and residual boxing/spills in trace-step.
- **Remediation Plan**: Use compact f32-vec triangle geometry relative to BVH center (36 B/tri, preserving precision for distant 1e5 triangles), add near-before-far ordered child traversal with t_far < best_t early pruning in trav-closest-inner, eliminate remaining boxed allocations in trace-step/eval-opaque-scalar/direct-lights, and preserve MAE < 0.25, PSNR > 45 dB, and 3x bit-identical SHA-256 parallel determinism.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only render`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| render_studio_160x120_spp16_dn_on wall time | 1,453.4 ms | 413.5 ms | **276.3 ms** | <= 300.0 ms | **PASS** |
| render_studio_320x240_spp8_dn_on wall time | 3,309.2 ms | 868.0 ms | **601.7 ms** | <= 650.0 ms | **PASS** |
| render_studio_160x120_spp16_dn_off user_ms ratio vs bob-v1.3 | 2.637× | 2.458× | **2.004×** | <= 2× | **OPEN** |

### ISSUE-05 [P2] — mp_16x_eval-only (42.3 ms -> <= 24 ms, 2.1x slower than eval+glb) & 32/32 bench/tasks (181.7 ms -> <= 140 ms)

- **Status**: **CLOSED** | **Pillar**: `P3` | **Owners**: `fix-sphere-mesh` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_mesh.aln`, `src/bob_csg.aln`, `src/bob_csg_geom.aln`
- **Root Cause**: `eval --json` on mp_16x (192 parts) takes 42.25 ms (3.62x ref 11.67 ms) — over 2x slower than `eval+glb -q` (20.01 ms) — because bob_mesh/mesh-report rebuilds a full TriMesh + i64-vec edge list + radix sort per part. Meanwhile 32/32 bench/tasks totals 181.74 ms (2.69x ref 67.69 ms; pipe_tee 22.93 ms) and 42/42 examples totals 6,861.20 ms (2.74x ref 2,500.48 ms) due to CSG hot-loop overhead and THP sys_ms compaction spikes.
- **Remediation Plan**: Land streaming zero-TriMesh mesh-report with CSR per-vertex half-edge pairing (shared with ISSUE-01) to cut mp_16x_eval-only <= 24 ms; eliminate redundant tri-mesh/weld/Grid rebuilds in bob_csg/bob_csg_geom hot loops to bring 32/32 bench/tasks <= 140 ms (pipe_tee <= 15 ms) and 42/42 examples <= 5,000 ms.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only scale,tasks`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| mp_16x_eval-only wall time | 39.80 ms | 42.25 ms | **17.15 ms** | <= 24.00 ms | **PASS** |
| 32/32 bench/tasks total wall time | 192.1 ms | 181.7 ms | **108.1 ms** | <= 140.0 ms | **PASS** |
| 42/42 examples total wall time | 7,573.5 ms | 6,861.2 ms | **2,870.4 ms** | <= 5,000.0 ms | **PASS** |

### ISSUE-06 [P2] — Unified Vitals CI Gate (tools/vitals_tracker.py, vitals/*, make vitals / vitals-check / redteam / perf-full / qa)

- **Status**: **CLOSED** | **Pillar**: `CI` | **Owners**: `vitals-eng` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/vitals_tracker.py`, `vitals/vitals_slo.json`, `vitals/vitals_baseline.json`, `vitals/vitals_latest.json`, `vitals/vitals_history.jsonl`, `vitals/VITALS.md`, `vitals/issues.json`, `vitals/ISSUES_PLAN.md`, `Makefile`
- **Root Cause**: Benchmarks, red-team tests, kernel formal verification, static hygiene audits, and historical baselines were previously run via ad-hoc commands with results scattered across /tmp/*.json and swarm board posts, lacking a single deterministic 0-100 health score, historical trend ledger, machine-enforced CI gate, and live issue dashboard.
- **Remediation Plan**: Implement pure-stdlib tools/vitals_tracker.py (--seed-history, --run --label, --check, --render-docs), define vitals/vitals_slo.json (6 pillars, 0-100 deterministic score), seed real historical snapshots (v1/v2/v3), generate vitals/VITALS.md + vitals/ISSUES_PLAN.md, and wire Makefile targets (vitals, vitals-check, redteam, perf-full, qa).
- **Repro / Measure**: `make vitals-check`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| Unified Vitals tracker, SLO spec, history ledger, docs & Makefile CI targets installed | FAIL | PASS | **PASS** | == PASS | **PASS** |

### ISSUE-07 [P2] — Upstream Bob v1.3 -> v1.3.1 Upgrade & Parity (--fast rasterizer, even flat faces, bob spec <name>, GLB metres, render/CSG/bevel fixes)

- **Status**: **CLOSED** | **Pillar**: `v1.3.1` | **Owners**: `tbd-v131-wave` | **Remaining Score Upside**: `+0.00 pts`
- **Upstream Reference**: Bndrwe/bob v1.3.1 (f899abc..3cf0390, tag 15cc133 on 2026-12-26T01:00:57Z, 244 commits, 113 files +9,885/-5,587; bob-linux-x86_64 1,273,785 B SHA-256 194acbf78ad2765b30da6ff67eefb4c1f3aa0c3e109a03acf673591685595896; board #126)
- **Files in Scope**: `src/bob_render_draw.aln (new)`, `src/bob_render.aln`, `src/bob_render_bvh.aln`, `src/bob_mesh.aln`, `src/bob_export_core.aln`, `src/bob_csg.aln`, `src/bob_csg_geom.aln`, `src/bob_ops_mod.aln`, `src/bob_ops_extra.aln`, `src/bob_ops_prim.aln`, `src/bob_lang_parse.aln`, `src/bob_lang_eval.aln`, `src/bob_spec_data.aln`, `src/bob_read.aln`, `src/bob_cli.aln`
- **Root Cause**: Upstream Bndrwe/bob released v1.3.1 (2026-12-26) with a 1,431-line CPU --fast rasterizer, bob spec <name> lookup, breaking GLB metres scaling (#195), even flat-face remeshing & area-weighted GLB shading, bevel/extrude2d/CSG/loft/deform/section fixes, denoiser right-edge (#147) & fur-speck fixes, 2-pass adaptive sampling, and +20.3 KB net binary growth (1,253,449 B -> 1,273,785 B). Scheduled to open as the next wave once ISSUE-01..ISSUE-05 close on v1.3 parity.
- **Remediation Plan**: Stage official bob-v1.3.1 Linux binary (gh release download v1.3.1 -R Bndrwe/bob -p bob-linux-x86_64 -p SHA256SUMS), then execute ISSUE-07a (Features/CLI/Language/GLB metres), ISSUE-07b (Geometry/Topology/Shading/Render fixes), and ISSUE-07c (Algorithmic & code-size synergies: measured cold-path outlining, table-driven presets, integer bit-bin BVH SAH <= 2^14 cap, streaming Pass-1 row free, 4 B/px RGBA8/RGBE textures, CoW Mesh). Keep src/bob_kernel.aln SHA-256 and formal proofs untouched.
- **Audit Corrections / Guardrails**:
  - Do NOT port commit 4717819 (unwrap rewrite): reverted by 90056f6 ('Unwrapping as it was'); net src/unwrap.rt diff is +19/-29 pure code-size cleanup.
  - FBX export is NOT in src/files.rt or src/read.rt (lives in separate binary bob-fbx under tools/fbx/*.rt since v1.3); track bob-alien-fbx separately if desired.
  - In-CSG even faces (ba74eda) was replaced by d5bc9cc+ff914a3+edeb31b running once inside export::shade() via Mesh::even_mesh() when uv.is_empty() && bind.is_none() (zero CSG overhead).
- **Categorized Sub-Scopes**:
  - **ISSUE-07a (New Features, CLI, Language & GLB Metres)**: --fast / render(fast=true) 8x MSAA CPU rasterizer (new src/bob_render_draw.aln); bob spec <name> 2-pass lookup; breaking GLB metres root 'units' scale node & lamp m^2 scaling (#195); ternary-looser-than-pipe precedence, L[a:b] slicing, Python-method/tuple-assign hints, --no-strict odd-even extrude2d, smooth_* voxel_size warning, bob version -> 1.3.1.
  - **ISSUE-07b (Geometry, Topology, Shading & Render Fixes)**: Mesh::even_mesh() collinear strip + Delaunay flips & flat_region_area*corner_angle shading (<2 deg next to bevels); concave bevel taper & per-step fallback; extrude2d duplicate-point dedup; CSG HALF warped-quad lofts, cut_cells deform, drop_flat/drop_dust & 4-face short-edge closure, smooth offset, convex shell fast-path, section() tolerance, exact offset2d; denoiser right-edge (#147) & fur depth fix, unified glass ray-split (0ac8f98), 2-pass adaptive sampling, 65k HDRI CDF.
  - **ISSUE-07c (Algorithmic & Binary-Size Synergies)**: Measured cold-path outlining (bf02a61/5abfa95); table-driven PRESETS/LOOKS & parser-time aliases (c0dc028); BVH SAH integer bit-bins & <= 2^14 box sample cap (f132ebd); streaming denoiser Pass-1 row free (86ed294) & 4 B/px RGBA8/RGBE textures; coplanar normal-weight skip (81a79fc), 2D gear bore & extrude2d holes, decimate plane prefilter, blend 8-corner cache.
- **Repro / Measure**: `gh release view v1.3.1 -R Bndrwe/bob --json tagName,assets && gh api repos/Bndrwe/bob/compare/f899abc...3cf0390 --jq '.total_commits'`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| bob-alien version parity with upstream v1.3.1 | 1.3 | 1.3 | **1.3.1** | == 1.3.1 | **PASS** |
| --fast / render(fast=true) rasterizer parity (bench/test_fast.py) | FAIL | FAIL | **PASS** | == PASS | **PASS** |
| Even flat faces & duplicate-corner extrude2d (bench/test_even_faces.py) | FAIL | FAIL | **PASS** | == PASS | **PASS** |
| Adaptive film sampling & thread determinism (bench/test_film.py) | FAIL | FAIL | **PASS** | == PASS | **PASS** |
| CSG regression cases/179..181 (all parts watertight=True, rc=0) | FAIL | FAIL | **PASS** | == PASS | **PASS** |
| tests/stress_aggressive.py hard gates (0 failures) | — | — | **0** | == 0 | **PASS** |
| GLB metres (#195), bob spec <name>, even_faces/film/179..181/stress & v1.3.1 diff parity | FAIL | FAIL | **PASS** | == PASS | **PASS** |

### ISSUE-08 [P1] — Pure `--caps none --strict-types` leaf-library extraction for `tools/dwg/`

- **Status**: **CLOSED** | **Pillar**: `DWG` | **Owners**: `leaf-codec` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/dwg/rulc1_codec.aln`, `tools/dwg/zone_map.aln`, `tools/dwg/cad3d_math.aln`, `tools/dwg/bob_dwg.aln`, `tools/dwg/bob_cad3d_wasm.aln`, `tools/dwg/bob_cad3d.wasm`, `tools/dwg/test_dwg_leaves.aln`
- **Summary**: Extracted 3 pure `--caps none --strict-types --warn=all` leaf libs (`alien-fmt --check` PASS, 0 warnings), refactored `bob_dwg.aln` to reuse caller-owned `!f64-vec` scratch buffers across tiles (`217,512 B`, `--verify-ir --warn=all` clean), refactored `bob_cad3d_wasm.aln` → `bob_cad3d.wasm` (`24,602 B`, `0` imports, `23` exports incl. all 6 `ag_cad3d_*`), and built `build/test-dwg-leaves` (`216,856 B`, `279/279` PASS after pit kill pass).
- **Repro / Measure**: `make test-dwg ALIEN_HOME=$HOME/.alien/toolchains/v0.1.1.WJlVP7`

| Criterion | Before | Current | Target | State |
|---|---:|---:|---:|---|
| 3 leaf libs `--check-only --caps none --strict-types --warn=all` & `alien-fmt --check` | FAIL | **PASS** | == PASS | **PASS** |
| `build/test-dwg-leaves` unit suite failures (`279/279` passed) | — | **0** | == 0 | **PASS** |
| `bob_cad3d.wasm` `0` imports and all 6 `ag_cad3d_*` exports verified in Node | PASS | **PASS** | == PASS | **PASS** |

### ISSUE-09 [P1] — DWG CLI & WASM performance, Peak RSS, and WASM binary-size optimization (`macOS arm64`)

- **Status**: **CLOSED** | **Pillar**: `DWG` | **Owners**: `perf-mem`, `leaf-codec` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/dwg/bench_dwg.mjs`, `tools/dwg/bench_dwg.sh`, `tools/dwg/bob_dwg.aln`, `tools/dwg/bob_cad3d_wasm.aln`, `tools/dwg/bob_cad3d.wasm`
- **Summary**: Reproducible BEFORE/AFTER benchmarks on `macOS 27.2.1 arm64 M1 Max` (`Node v24.19.0`, `9` WASM / `7` CLI medians): `bob_cad3d.wasm` `25,378 → 24,602 B` (`-3.06%`), gzip-9 `11,342 → 10,827 B` (`-4.54%`), base mem `10.68 → 8.39 MB` (`-21.47%`), mem@10k `19.33 → 9.70 MB` (`-49.83%`), `init 9.31×`, `extrude10k 1.62×`, `vol10k 5.03×`, `ray-OBB 100k 1.24×`; `bob-dwg` dense `query_time_us` `116,880 → 38,505 us` (`3.04×`), sparse Set A `2,302 → 512 us` (`4.50×`), `export-svg` dense `145.20 → 70.63 ms` (`2.06×`) and MaxRSS `41.94 → 36.80 MB` (`-5.14 MB`). All parity checksums match 100%.
- **Honest Regressions / Notes**: `build/bob-dwg` grew `200,776 → 217,512 B` (`+16,736 B`, `+8.34%`) and small CLI commands rose `+0.03–0.17 MB` MaxRSS from leaf-module code pages. `<30 ms` CLI wall fluctuations (`layers Set B` `0.74×`, `search Set A` `0.54×`) fall within macOS spawn jitter (unmodified `bob-alien` control moved `31.055 → 12.286 ms`). macOS arm64 `build/bob-alien` Mach-O (`6,178,424 B`, cold RSS `2.609 MB`) is **not** directly comparable to Linux x86_64 `v9-wave2` ELF (`8,379,304 B`, `2.404 MB`).
- **Repro / Measure**: `node tools/dwg/bench_dwg.mjs && bash tools/dwg/bench_dwg.sh`

| Criterion | Before | Current | Target | State |
|---|---:|---:|---:|---|
| `bench_before.json` and `bench_after.json` captured (`macOS arm64`) | FAIL | **PASS** | == PASS | **PASS** |
| `bob_cad3d.wasm` byte size | 25,378 B | **24,602 B** | <= 25,378 B | **PASS** |
| Exact parity checksums & honest regression disclosure | FAIL | **PASS** | == PASS | **PASS** |

### ISSUE-10 [P1] — `alien-pit v2.0.0` mutation testing gate for `tools/dwg/` pure leaf libraries

- **Status**: **CLOSED** | **Pillar**: `P4` | **Owners**: `pit-qa`, `leaf-codec` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/dwg/pit_dwg.sh`, `tests/pit/`
- **Summary**: Built `alien-pit v2.0.0` on `macOS arm64` (`1,145,144 B`, `34/34` self-test PASS) and wired fail-closed `tools/dwg/pit_dwg.sh`. Final verified scores (`--kinds all`, `0` eq pruned, `0` unviable, `177 → 279/279` tests): **`1,049` generated | `948` killed + `15` timeout = `963` caught | `86` survived | `7940 → 9180 bps` (`79.40% → 91.80%`, `+1,240 bps`)** — `rulc1_codec` `9237 bps` (`+832`), `zone_map` `9704 bps` (`+1894`), `cad3d_math` `8778 bps` (`+1650`). Concise Report v3 JSON/MD/HTML archived in `tests/pit/`.
- **Repro / Measure**: `bash tools/dwg/pit_dwg.sh`

| Criterion | Before | Current | Target | State |
|---|---:|---:|---:|---|
| `alien-pit v2.0.0` built & `tools/dwg/pit_dwg.sh` verified across 3/3 leaves | FAIL | **PASS** | == PASS | **PASS** |
| Report v3 JSON/MD/HTML reports archived in `tests/pit/` (`9180 bps` real measured) | FAIL | **PASS** | == PASS | **PASS** |

### ISSUE-11 [P2] — `bob-dwg-viewer.html` polish (zero 404 favicon, 13 a11y fixes, reusable buffers, telemetry, live wall preview)

- **Status**: **CLOSED** | **Pillar**: `DWG` | **Owners**: `viewer-polish` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/dwg/bob-dwg-viewer.html`, `tools/dwg/tcvn3.mjs`
- **Summary**: `1,371 → 1,481` lines (`+110` net; `+149/-39`), `69,347 → 75,178 B` (`+5,831 B`), `tcvn3.mjs` untouched (`74/74` parity). Headless Chrome CDP (`SwiftShader WebGL2`) with rebuilt `24,602 B` `bob_cad3d.wasm`: inline SVG favicon (`0` 404), `15/15` labels linked (`0` missing target, `0` audit issues), `0` `.slice()` in `rebuild3DMesh()` (reusable geometric-growth `Float32Array` + fixed `313 KB` GLB BIN leak → `18,144 B`), `Rebuild: 0.70 ms · WASM mem: 8192.0 KB` (down from `1.70 ms` / `10432.0 KB`), and live WebGL2 rubber-band preview in `Draw Wall (W)` mode.
- **Repro / Measure**: `node --check <extracted script>` + headless Chrome CDP static server check

| Criterion | Before | Current | Target | State |
|---|---:|---:|---:|---|
| Inline SVG favicon (`0` 404) & `15/15` labels linked (`0` a11y warnings) | FAIL | **PASS** | == PASS | **PASS** |
| Reusable `Float32Array` buffers, live WASM mem/ms readout & Draw Wall preview verified | FAIL | **PASS** | == PASS | **PASS** |

### ISSUE-12 [P2] — 10-competitor × 30-axis weighted matrix refresh with verified DWG/WASM/`rul-sqlite`/`alien-pit` evidence

- **Status**: **CLOSED** | **Pillar**: `CI` | **Owners**: `matrix-issues` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `tools/competitor_matrix.aln`, `vitals/competitor_matrix_30_axes.json`, `vitals/COMPETITOR_BENCHMARK_30_AXES.md`, `tools/dwg/README.md`, `Makefile`
- **Summary**: Added `build/bob-dwg`, `build/test-dwg-leaves`, `build/bob-cad3d-wasm`, and `test-dwg` targets to `Makefile`, added `dwg_*`/`pit_reports` probes and honest saved-snapshot fallback to `tools/competitor_matrix.aln` (preserving Linux `v9-wave2` & `blender.json` cells verbatim while recording macOS arm64 live evidence with zero score inflation), rebuilt `build/bob-matrix` with `v0.1.1`, and verified `--refresh` + `--check` PASS (`bob-alien=84.03`, `bob-v1.3.1=86.71`).
- **Repro / Measure**: `make matrix-check ALIEN_HOME=$HOME/.alien/toolchains/v0.1.1.WJlVP7`

| Criterion | Before | Current | Target | State |
|---|---:|---:|---:|---|
| `build/bob-matrix` compiled with `v0.1.1`, `--refresh` and `--check` PASS | FAIL | **PASS** | == PASS | **PASS** |
| Honest evidence tags & macOS arm64 vs Linux disclosure (zero score inflation) | FAIL | **PASS** | == PASS | **PASS** |

## 3. Wave v11 — 10 Competitors × 3 Best Practices (30 Content-Creation Learnings)

| Ticket | Competitor | Status | 3 Concrete Learnings (Criteria) |
|---|---|---|---|
| **ISSUE-13** | Bndrwe/bob v1.3.1 | **CLOSED** | (1) Zero-dep offline start w/ 0-import WASM (`36,617 B`); (2) inline cheatsheet (`?`); (3) exact metres GLB w/ tight `3 * meshVerts * 12` BIN chunk (`POSITION`/`NORMAL`/`COLOR_0`, zero spare capacity) |
| **ISSUE-14** | Sculta 0.5.1 | **CLOSED** | (1) `bob-dwg stats --json` (`13.94/14.06 ms`, ratio `3.22/3.15`); (2) parametric single-line primitives; (3) fast deterministic preview (`0.40 ms`) |
| **ISSUE-15** | Blender 4.0.2 | **CLOSED** | (1) `G`/`S` quick transforms; (2) Scene Outliner tree w/ eye-toggle (`42→38→42`); (3) Shading modes + camera presets `1`/`3`/`7`/`R` |
| **ISSUE-16** | Zoo KCL 3.0 | **CLOSED** | (1) Bidirectional live `.pipe` drawer (`15→15, 0 ov`); (2) Draw Room (`B`) w/ floor slab + `m²` (`5, 0 ov`); (3) unit-first dimensions (`m`/`m²`/`m³`) |
| **ISSUE-17** | Manifold 4.0.0 | **CLOSED** | (1) `ag_cad3d_validate_batch` (`10k=0.1905 ms`); (2) zero-copy typed arrays; (3) binary `.stl` export (`84+50*tris B`) |
| **ISSUE-18** | OpenSCAD 2026.11-RC1 | **CLOSED** | (1) Global Customizer sliders (H/T); (2) instant auto-rebuild; (3) UTF-8 R2010 `.dxf` export (`HEADER`/`$INSUNITS 6`/`ENTITIES`/`EOF`) |
| **ISSUE-19** | Build123d 0.15.0 | **CLOSED** | (1) Endpoint magnet snap (`0.35m`) + `Shift` ortho; (2) semantic part presets (0..4); (3) `ag_cad3d_overlap_count` badge (`cad3d_math` `87.56%` pit) |
| **ISSUE-20** | CadQuery 2.8.0 | **CLOSED** | (1) Level Selector + `+ Nhân bản tầng` (`15→30, 0 ov`); (2) Linear Array/Mirror repeat; (3) commented `.pipe` grouped by level |
| **ISSUE-21** | FreeCAD 26.3 | **CLOSED** | (1) 3D Measure tool (`M`) ΔX/ΔY/ΔZ/dist/angle; (2) `.bobproj.json` Save/Open + `localStorage` autosave; (3) 6-format export hub |
| **ISSUE-22** | JSCAD 2.13 | **CLOSED** | (1) 6 Alien WASM templates (`studio_templates.aln`, `0` ov, `99.06%` pit); (2) full-window drag-and-drop; (3) `Ctrl+K` / `/` Command Palette |

> **Wave v11 Honest Notes**: `bob_cad3d.wasm` grew `24,602 → 36,617 B (+48.84%)` for 6 templates + SAT + validate; `build/bob-dwg` grew `217,512 → 234,040 B (+7.60%)` for `stats --json` (`+0.00 MB` MaxRSS across all existing commands). Existing WASM API timings regressed vs idle v10 (`extrude10k` `2.86 → 5.07 ms`, `vol10k` `0.042 → 0.169 ms`, `ray-OBB 100k` `8.95 → 11.52 ms`; host load avg 71 settling after `alien-pit`).

## 4. Wave v13 — UI/UX Doctrine, 6/6 Leaves `>= 90%`, Core Perf & PR Rollout

| PR | Issue | Status | Key Verified Outcome (`macOS arm64` live; Linux `ISSUE-02`/`04` stay **OPEN**) |
|---|---|---|---|
| **#1** `6dc12ce` | — | **MERGED** | UI/UX Doctrine (`docs/ui-ux-doctrine.md`, `AGENTS.md`, `:focus-visible`, `prefers-reduced-motion`) |
| **#2** `abde2f2` | `ISSUE-23`–`25` | **MERGED** | Kiri:Moto 4.2 11th competitor (`12` engines, `360` cells, #7 at `56.62`), `kiri_slice.aln`, Tab 3 `Slice / CAM (Kiri)` |
| **#3** `477cd8d` | `ISSUE-26` | **MERGED** | `G1–G10` Doctrine on `bob-dwg-viewer.html` (`3,270` lines / `169,675 B`, `0` physical CSS, `0` contrast/target/overflow fails) |
| **#4** `77e89bf` | `ISSUE-27` | **MERGED** | `cam_gcode.aln` 6th pure leaf + 15-export `bob_cad3d.wasm` (`49,582 B`) + `931/931` tests + **6/6 leaves `>= 90%`** `alien-pit` (`93.39%` / `9339 bps`) |
| **#5** `5f53cdd` | `ISSUE-28`, `29` | **MERGED** | `bob_render`/`bob_render_bvh`: `-O2` `-16,528 B` (`__text -13,056 B`), cold `instr -11.23%` / `cycles -32.99%`, 5 scenes bit-exact `MAE=0.0`, **`instr` 5/5 disjoint `-3.38%..-4.63%`, `cycles` 4/5 disjoint `-11.40%..-16.16%`** (`+0.29%/+0.32%` peak FP on 2 studio scenes) |
| **#6** | `ISSUE-30` | **MERGED/READY** | Final matrix/vitals/README refresh (`bob-alien=84.03`, `bob-v1.3.1=86.71`, `kiri-moto-4.2=56.62`, zero score inflation) |
