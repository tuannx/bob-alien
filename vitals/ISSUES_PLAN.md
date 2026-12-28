# bob-alien Comprehensive Issues Plan

- **Synced Snapshot**: `v8-beyond-all` (`2026-12-27T21:38:43Z`)
- **Current Vitals Score**: **`92.82 / 100.0`** (closing all open issues recovers **`+4.60 pts`** -> **`97.42 / 100.0`**)
- **Ticket Status**: `2` **OPEN**, `5` **CLOSED** (total `7`)

## 1. Executive Ticket Tracker

| Ticket | Sev | Pillar | Status | Owners | Criteria | Score Upside | Summary |
|---|---|---|---|---|---:|---:|---|
| **ISSUE-01** | `P0` | `P2` | **CLOSED** | `fix-sphere-mesh` | 3/3 | 0.00 pts | eval/prim_huge_segs_sphere 8.39M-face sphere >8s timeout & 1,764 MB RSS |
| **ISSUE-02** | `P1` | `P6` | **OPEN** | `fix-binary-eval`, `fix-sphere-mesh`, `fix-render-speed` | 2/3 | +3.50 pts | Binary size 8.02 MB -> <= 5.5-6.0 MB & Cold-Start RSS 6.46 MB -> <= 4.5 MB |
| **ISSUE-03** | `P1` | `P4` | **CLOSED** | `fix-sphere-mesh`, `fix-binary-eval`, `fix-render-speed` | 4/4 | 0.00 pts | Remaining High-RSS Outliers (bicycle 278 MB, pond_real 202-355 MB, sketch_hinge 119 MB, render_studio_product 135 MB) |
| **ISSUE-04** | `P1` | `P3` | **OPEN** | `fix-render-speed` | 1/3 | +1.10 pts | Path Tracer single-core gap (160x120 spp16 413 ms -> <= 300 ms, 320x240 spp8 868 ms -> <= 650 ms, user_ms <= 2.0x) |
| **ISSUE-05** | `P2` | `P3` | **CLOSED** | `fix-sphere-mesh` | 3/3 | 0.00 pts | mp_16x_eval-only (42.3 ms -> <= 24 ms, 2.1x slower than eval+glb) & 32/32 bench/tasks (181.7 ms -> <= 140 ms) |
| **ISSUE-06** | `P2` | `CI` | **CLOSED** | `vitals-eng` | 1/1 | 0.00 pts | Unified Vitals CI Gate (tools/vitals_tracker.py, vitals/*, make vitals / vitals-check / redteam / perf-full / qa) |
| **ISSUE-07** | `P2` | `v1.3.1` | **CLOSED** | `tbd-v131-wave` | 7/7 | 0.00 pts | Upstream Bob v1.3 -> v1.3.1 Upgrade & Parity (--fast rasterizer, even flat faces, bob spec <name>, GLB metres, render/CSG/bevel fixes) |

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

- **Status**: **OPEN** | **Pillar**: `P6` | **Owners**: `fix-binary-eval`, `fix-sphere-mesh`, `fix-render-speed` | **Remaining Score Upside**: `+3.50 pts`
- **Files in Scope**: `src/bob_lang_eval.aln`, `src/bob_cli.aln`, `src/bob_ops_extra.aln`, `src/bob_ops_mod.aln`, `src/bob_csg_geom.aln`, `src/bob_render.aln`, `src/bob_render_bvh.aln`
- **Root Cause**: build/bob-alien grew from 6,938,992 B (6.94 MB, 5.54x ref) to 8,024,256 B (8.02 MB, 6.40x ref 1.25 MB) with exec=7,561,176 B across 5,283 symbols, raising cold-start `bob version` vfork() Peak RSS from 4,348 KB (4.35 MB) to 6,460 KB (6.46 MB, 16.82x ref 384 KB). Top .text contributors: bob_lang_eval (1,336 KB, +420 KB from map-put opcode/kwarg tables & dispatch boilerplate), bob_render (743 KB), bob_csg_geom (692 KB), bob_ops_extra (654 KB), bob_ops_mod (628 KB), plus -O2 loop-peeling bloat in 30-38 KB symbols.
- **Remediation Plan**: Replace repetitive map-put opcode/kwarg/alias chains in bob_lang_eval with compact static string tables parsed at startup; factor repeated eval-prim/op/scene arg-extraction & validation boilerplate; factor -O2 loop-peeled inner bodies in bob_ops_extra/bob_ops_mod/bob_csg_geom/bob_render into non-inlined helpers so cold branches do not duplicate inside hot loops. Target <= 6.0 MB closure gate (stretch <= 5.5 MB for full P6 score) and cold-start RSS <= 4.5 MB.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only cold --symbol-breakdown`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| build/bob-alien binary size (stretch <= 5.5 MB for full P6 score) | 6.939 MB | 8.024 MB | **9.015 MB** | <= 6 MB (stretch ≤ 5.5 MB) | **OPEN** |
| Cold start `bob version` vfork() Peak RSS | 4.348 MB | 6.46 MB | **4.4 MB** | <= 4.5 MB | **PASS** |
| Cold start `bob version` wall time | 0.429 ms | 0.479 ms | **0.462 ms** | <= 0.5 ms | **PASS** |

### ISSUE-03 [P1] — Remaining High-RSS Outliers (bicycle 278 MB, pond_real 202-355 MB, sketch_hinge 119 MB, render_studio_product 135 MB)

- **Status**: **CLOSED** | **Pillar**: `P4` | **Owners**: `fix-sphere-mesh`, `fix-binary-eval`, `fix-render-speed` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_csg.aln`, `src/bob_csg_geom.aln`, `src/bob_ops_extra.aln`, `src/bob_ops_mod.aln`, `src/bob_render.aln`, `src/bob_render_bvh.aln`
- **Root Cause**: While Wave 2/3 slashed RSS 3x-15.7x on denoiser, decimate, walk_cycle, and acoustic_guitar, four high-RSS outliers remain due to un-scoped semispace/arena promotion across iterative CSG unions (bicycle.pipe 277.8 MB = 26.6x ref + THP sys_ms spikes up to 526.7 ms; pond_real.pipe 201.7 MB med / 355.3 MB peak on 9x icosphere rocks), voxel/blend/bevel transient arrays (sketch_hinge.pipe 118.9 MB; mod_blend_smooth_add 75.6 MB), and render scene/BVH staging stacking on top of studio_product.pipe meshes (render_studio_product 135.1 MB vs ref 12.7 MB).
- **Remediation Plan**: Tighten per-step (with-arena ...) scopes and flatten scratch buffers in bob_csg union-all/boolean/split-local/merge-fragments (bicycle <= 100 MB, pond_real med <= 180 MB); reclaim per-slice transient field/V3 buffers in bob_ops_extra/bob_ops_mod (sketch_hinge <= 75 MB, stretch mod_blend_smooth_add <= 40 MB); scope per-part mesh shading and BVH build arenas in bob_render/bob_render_bvh so render_studio_product <= 80 MB.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only examples,mod,render`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| bicycle.pipe Peak RSS | 277.8 MB | 277.8 MB | **31.49 MB** | <= 100.0 MB | **PASS** |
| pond_real.pipe median Peak RSS | 239.0 MB | 201.7 MB | **109.6 MB** | <= 180.0 MB | **PASS** |
| sketch_hinge.pipe Peak RSS | 238.7 MB | 118.9 MB | **23.49 MB** | <= 75.00 MB | **PASS** |
| render_studio_product_160x120_spp8 Peak RSS | 116.2 MB | 135.1 MB | **46.14 MB** | <= 80.00 MB | **PASS** |

### ISSUE-04 [P1] — Path Tracer single-core gap (160x120 spp16 413 ms -> <= 300 ms, 320x240 spp8 868 ms -> <= 650 ms, user_ms <= 2.0x)

- **Status**: **OPEN** | **Pillar**: `P3` | **Owners**: `fix-render-speed` | **Remaining Score Upside**: `+1.10 pts`
- **Files in Scope**: `src/bob_render_bvh.aln`, `src/bob_render.aln`
- **Root Cause**: Wave 2B's 4-core pmap-vec parallel tracer cut wall time 3.5x-3.8x (1,453 -> 413.5 ms on 160x120 spp=16 dn_on; 3,309 -> 868.0 ms on 320x240 spp=8 dn_on), leaving a ~2.5x-3.2x single-core CPU gap (160x120 dn_off: user_ms 1,184.8 ms vs ref 482.1 ms = 2.46x, wall 341.6 vs 130.7 ms = 2.61x; dn_on user_ms 1,353.9 vs 421.1 ms = 3.22x) from 72 B f64 triangle geometry L1d pressure, unordered BVH child visits, and residual boxing/spills in trace-step.
- **Remediation Plan**: Use compact f32-vec triangle geometry relative to BVH center (36 B/tri, preserving precision for distant 1e5 triangles), add near-before-far ordered child traversal with t_far < best_t early pruning in trav-closest-inner, eliminate remaining boxed allocations in trace-step/eval-opaque-scalar/direct-lights, and preserve MAE < 0.25, PSNR > 45 dB, and 3x bit-identical SHA-256 parallel determinism.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only render`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| render_studio_160x120_spp16_dn_on wall time | 1,453.4 ms | 413.5 ms | **390.5 ms** | <= 300.0 ms | **OPEN** |
| render_studio_320x240_spp8_dn_on wall time | 3,309.2 ms | 868.0 ms | **763.6 ms** | <= 650.0 ms | **OPEN** |
| render_studio_160x120_spp16_dn_off user_ms ratio vs bob-v1.3 | 2.637× | 2.458× | **1.822×** | <= 2× | **PASS** |

### ISSUE-05 [P2] — mp_16x_eval-only (42.3 ms -> <= 24 ms, 2.1x slower than eval+glb) & 32/32 bench/tasks (181.7 ms -> <= 140 ms)

- **Status**: **CLOSED** | **Pillar**: `P3` | **Owners**: `fix-sphere-mesh` | **Remaining Score Upside**: `+0.00 pts`
- **Files in Scope**: `src/bob_mesh.aln`, `src/bob_csg.aln`, `src/bob_csg_geom.aln`
- **Root Cause**: `eval --json` on mp_16x (192 parts) takes 42.25 ms (3.62x ref 11.67 ms) — over 2x slower than `eval+glb -q` (20.01 ms) — because bob_mesh/mesh-report rebuilds a full TriMesh + i64-vec edge list + radix sort per part. Meanwhile 32/32 bench/tasks totals 181.74 ms (2.69x ref 67.69 ms; pipe_tee 22.93 ms) and 42/42 examples totals 6,861.20 ms (2.74x ref 2,500.48 ms) due to CSG hot-loop overhead and THP sys_ms compaction spikes.
- **Remediation Plan**: Land streaming zero-TriMesh mesh-report with CSR per-vertex half-edge pairing (shared with ISSUE-01) to cut mp_16x_eval-only <= 24 ms; eliminate redundant tri-mesh/weld/Grid rebuilds in bob_csg/bob_csg_geom hot loops to bring 32/32 bench/tasks <= 140 ms (pipe_tee <= 15 ms) and 42/42 examples <= 5,000 ms.
- **Repro / Measure**: `python3 tests/perf_full_suite.py --bob-alien build/bob-alien --bob-ref /home/antigravity/ref/bin/bob-v1.3 --ref-repo /home/antigravity/ref/bob --only scale,tasks`

| Criterion | v2 Pre-Upgrade | v3 Pre-Fix | Current | Target | State |
|---|---:|---:|---:|---:|---|
| mp_16x_eval-only wall time | 39.80 ms | 42.25 ms | **18.21 ms** | <= 24.00 ms | **PASS** |
| 32/32 bench/tasks total wall time | 192.1 ms | 181.7 ms | **108.3 ms** | <= 140.0 ms | **PASS** |
| 42/42 examples total wall time | 7,573.5 ms | 6,861.2 ms | **2,982.1 ms** | <= 5,000.0 ms | **PASS** |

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
