# 11-Competitor × 30-Axis Benchmark Scorecard (`bob-alien`)

> Generated deterministically by `build/bob-matrix --refresh` · Schema `1.0.0` · Date `2026-12-27`
> Live `bob-alien` snapshot: **`v9-wave2`** (`96.24/100` internal vitals, `-O2` ELF `8,379,304 B`)
> Reference `Bndrwe/bob v1.3.1` ELF: `1,273,785 B` · `blender.json` date: `2026-12-25 23:59:55 UTC`

## 1. Overall Weighted Ranking (6 Pillars → 12 Dimensions → 30 Axes, `100.00%`)

| Rank | Engine | Type | P1 Perf (`22%`) | P2 Mem (`16%`) | P3 CAD/Ren (`20%`) | P4 Safe/Ver (`16%`) | P5 I/O+Eco (`14%`) | P6 AgentDX (`12%`) | **Weighted Total** | Evidence (`L/U/D/E`) |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | **Bndrwe/bob v1.3.1** | competitor | 90.0 | 96.5 | 76.6 | 91.6 | 79.7 | 86.0 | **86.71** | `7/4/19/0` |
| 2 | **bob-alien** | **SUBJECT** | 80.0 | 83.0 | 80.2 | 93.5 | 79.7 | 91.5 | **84.03** | `29/0/1/0` |
| 3 | **Sculta 0.5.1** | competitor | 66.9 | 79.0 | 65.0 | 74.0 | 73.1 | 88.5 | **73.06** | `0/9/19/2` |
| 4 | **Blender 4.0.2 (headless bpy)** | competitor | 68.4 | 36.4 | 82.8 | 46.0 | 97.7 | 43.0 | **63.63** | `0/9/18/3` |
| 5 | **Zoo KCL 3.0 (KittyCAD)** | competitor | 51.3 | 47.4 | 61.8 | 62.4 | 82.6 | 67.0 | **60.79** | `0/0/20/10` |
| 6 | **Manifold 4.0.0 (manifold3d)** | competitor | 72.7 | 76.9 | 38.6 | 69.0 | 47.1 | 48.5 | **59.48** | `0/0/25/5` |
| 7 | **Kiri:Moto 4.2 (GridSpace)** | competitor | 51.3 | 55.0 | 45.0 | 57.6 | 87.1 | 51.0 | **56.62** | `0/0/21/9` |
| 8 | **OpenSCAD 2026.11-RC1** | competitor | 56.9 | 56.3 | 41.2 | 52.8 | 63.1 | 73.0 | **55.82** | `0/0/25/5` |
| 9 | **Build123d 0.15.0** | competitor | 36.3 | 43.4 | 58.3 | 55.1 | 76.0 | 74.0 | **54.94** | `0/1/17/12` |
| 10 | **CadQuery 2.8.0** | competitor | 36.3 | 43.2 | 57.3 | 52.2 | 74.0 | 71.0 | **53.60** | `0/0/17/13` |
| 11 | **FreeCAD 26.3** | competitor | 37.6 | 33.3 | 64.8 | 44.1 | 88.0 | 43.0 | **51.10** | `0/4/19/7` |
| 12 | **JSCAD (@jscad/modeling 2.13)** | competitor | 31.7 | 48.3 | 33.2 | 52.5 | 52.3 | 54.0 | **43.54** | `0/0/16/14` |

> **Evidence tag totals (`360` cells = `12 × 30`):** `LIVE_MEASURED=36` · `UPSTREAM_BENCH=27` · `DOCS_VERIFIED=217` · `EST_ARCH=80`.

**Delta vs origin `Bndrwe/bob v1.3.1`:** `-2.68` pts overall (`P1 -10.0`, `P2 -13.5`, `P3 +3.6`, `P4 +1.9`, `P5 +0.0`, `P6 +5.5`).

## 2. Level-2 Rollup (12 Dimensions)

| Dim | Weight | bob-aln | bob1.3.1 | sculta | blender | openscad | cadquery | bld123d | freecad | jscad | manifold | zoo-kcl | kiri |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **D1.1** Execution Speed | 14% | 86.5 | 94.0 | 73.5 | 57.0 | 54.0 | 33.9 | 33.9 | 33.4 | 35.6 | 70.9 | 40.2 | 45.3 |
| **D1.2** Parallel & Scaling | 8% | 68.7 | 83.0 | 55.4 | 88.2 | 62.0 | 40.5 | 40.5 | 45.0 | 25.0 | 75.8 | 70.6 | 61.8 |
| **D2.1** Runtime Memory | 10% | 83.8 | 95.0 | 78.7 | 37.4 | 54.2 | 40.8 | 40.8 | 32.0 | 42.0 | 67.4 | 53.0 | 51.6 |
| **D2.2** Distribution Footprint | 6% | 81.5 | 99.0 | 79.4 | 34.7 | 59.9 | 47.1 | 47.8 | 35.5 | 58.7 | 92.7 | 38.0 | 60.7 |
| **D3.1** Modeling & Topology | 12% | 82.0 | 75.0 | 79.3 | 72.0 | 55.8 | 85.0 | 85.8 | 86.2 | 43.3 | 60.7 | 78.7 | 58.5 |
| **D3.2** Rendering & Visuals | 8% | 77.6 | 79.0 | 43.6 | 99.0 | 19.5 | 15.8 | 17.0 | 32.5 | 18.0 | 5.6 | 36.4 | 24.8 |
| **D4.1** Formal & Type Safety | 8% | 92.0 | 95.5 | 65.0 | 25.0 | 36.0 | 39.0 | 43.0 | 28.0 | 46.5 | 51.5 | 59.0 | 49.0 |
| **D4.2** Testing & Resilience | 8% | 95.0 | 87.8 | 83.0 | 67.0 | 69.5 | 65.5 | 67.2 | 60.2 | 58.5 | 86.5 | 65.8 | 66.2 |
| **D5.1** I/O, Standards & Interop | 8% | 84.0 | 84.0 | 74.0 | 96.0 | 52.0 | 74.0 | 76.0 | 88.0 | 48.0 | 30.0 | 86.0 | 88.0 |
| **D5.2** Ecosystem & Tooling | 6% | 74.0 | 74.0 | 72.0 | 100.0 | 78.0 | 74.0 | 76.0 | 88.0 | 58.0 | 70.0 | 78.0 | 86.0 |
| **D6.1** Token Efficiency & Discoverability | 6% | 97.0 | 92.0 | 95.0 | 34.0 | 76.0 | 64.0 | 68.0 | 32.0 | 60.0 | 52.0 | 72.0 | 42.0 |
| **D6.2** Agentic Loop & DX | 6% | 86.0 | 80.0 | 82.0 | 52.0 | 70.0 | 78.0 | 80.0 | 54.0 | 48.0 | 45.0 | 62.0 | 60.0 |

## 3. Full 30-Axis Score Matrix (0–100 + Evidence Tag)

Evidence tags: `L` = `LIVE_MEASURED`, `U` = `UPSTREAM_BENCH`, `D` = `DOCS_VERIFIED`, `E` = `EST_ARCH`.

| Axis | Dim | Wt | bob-aln | bob1.3.1 | sculta | blender | openscad | cadquery | bld123d | freecad | jscad | manifold | zoo-kcl | kiri |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **A01** Cold-Start Latency | D1.1 | 2% | 97`L` | 98`L` | 83`U` | 35`U` | 55`E` | 25`E` | 25`E` | 38`E` | 48`E` | 86`E` | 18`E` | 40`E` |
| **A02** Simple Eval / Script Throughput | D1.1 | 3% | 89`L` | 96`L` | 87`U` | 24`U` | 62`E` | 34`E` | 34`E` | 28`E` | 48`E` | 95`E` | 22`E` | 42`E` |
| **A03** CSG Boolean Speed | D1.1 | 4% | 85`L` | 93`L` | 85`U` | 53`U` | 82`D` | 48`E` | 48`E` | 42`E` | 38`E` | 98`D` | 64`D` | 76`D` |
| **A04** Modifier / Mesh Ops Speed | D1.1 | 2% | 84`L` | 92`L` | 78`U` | 88`E` | 48`D` | 58`E` | 58`E` | 55`E` | 38`E` | 72`D` | 65`D` | 62`D` |
| **A05** CPU Render / Raytrace Speed | D1.1 | 3% | 81`L` | 92`L` | 35`D` | 90`D` | 12`D` | 5`D` | 5`D` | 10`D` | 10`D` | 0`D` | 25`D` | 0`D` |
| **A06** Multi-Core Determinism & Scaling | D1.2 | 3% | 92`L` | 92`D` | 55`E` | 86`D` | 68`D` | 40`E` | 40`E` | 52`D` | 20`D` | 94`D` | 62`E` | 72`D` |
| **A07** Large-Mesh Asymptotic Scaling | D1.2 | 3% | 83`L` | 88`D` | 76`D` | 84`D` | 76`D` | 60`E` | 60`E` | 48`U` | 28`E` | 96`D` | 65`E` | 78`D` |
| **A08** GPU / Accelerator Readiness | D1.2 | 2% | 12`D` | 62`D` | 25`D` | 98`D` | 32`D` | 12`D` | 12`D` | 30`D` | 28`D` | 18`D` | 92`D` | 22`D` |
| **A09** Idle / Cold-Start Peak RSS | D2.1 | 2% | 81`L` | 100`U` | 77`U` | 27`U` | 50`E` | 33`E` | 33`E` | 36`U` | 44`E` | 82`E` | 30`E` | 38`E` |
| **A10** Complex Assembly Peak RSS | D2.1 | 4% | 81`L` | 96`U` | 78`U` | 34`U` | 62`E` | 48`E` | 48`E` | 24`U` | 38`E` | 90`E` | 55`E` | 54`E` |
| **A11** Render / Denoiser Memory Overhead | D2.1 | 2% | 85`L` | 95`D` | 82`E` | 52`D` | 45`E` | 30`E` | 30`E` | 38`E` | 45`E` | 0`D` | 60`E` | 48`E` |
| **A12** Bounded-Heap / OOM Safety | D2.1 | 2% | 92`L` | 88`D` | 78`D` | 40`D` | 52`D` | 45`E` | 45`E` | 38`U` | 45`E` | 75`D` | 65`E` | 64`D` |
| **A13** Single-Binary / Runtime Size | D2.2 | 4% | 76`L` | 100`L` | 73`U` | 22`U` | 48`D` | 43`D` | 43`D` | 19`D` | 47`E` | 95`D` | 36`E` | 46`E` |
| **A14** Zero-Dependency Portability | D2.2 | 2% | 92`L` | 97`L` | 92`D` | 60`U` | 84`D` | 56`D` | 58`D` | 68`D` | 82`D` | 88`D` | 42`D` | 90`D` |
| **A15** Boolean Watertightness & Robustness | D3.1 | 4% | 93`L` | 93`U` | 91`U` | 76`U` | 90`D` | 82`D` | 82`D` | 78`D` | 55`E` | 98`D` | 74`D` | 90`D` |
| **A16** B-Rep / Analytic Precision vs Mesh | D3.1 | 3% | 76`L` | 48`D` | 76`D` | 42`D` | 35`D` | 96`D` | 96`D` | 95`D` | 32`D` | 40`D` | 88`D` | 34`D` |
| **A17** Modifiers (Bevel/Shell/Offset/Deform/Decimate) | D3.1 | 3% | 84`L` | 84`D` | 76`D` | 98`D` | 36`D` | 76`D` | 78`D` | 82`D` | 40`D` | 52`D` | 72`D` | 56`D` |
| **A18** 2D Sketching, Loft & Assembly Ergonomics | D3.1 | 2% | 66`L` | 66`D` | 66`D` | 70`D` | 48`D` | 88`D` | 90`D` | 96`D` | 42`D` | 30`D` | 84`D` | 36`D` |
| **A19** Fast Preview / Rasterizer | D3.2 | 2% | 76`L` | 82`D` | 80`D` | 96`D` | 45`D` | 36`D` | 38`D` | 58`D` | 45`D` | 0`D` | 78`D` | 84`D` |
| **A20** Path-Tracing Quality & Denoising | D3.2 | 3% | 80`L` | 80`D` | 25`D` | 100`D` | 0`D` | 0`D` | 0`D` | 20`D` | 0`D` | 0`D` | 20`D` | 0`D` |
| **A21** Weather / Materials / Rigging / Animation | D3.2 | 3% | 76`L` | 76`D` | 38`D` | 100`D` | 22`D` | 18`D` | 20`D` | 28`D` | 18`D` | 15`D` | 25`D` | 10`D` |
| **A22** Formal Verification / Kernel Proofs | D4.1 | 4% | 90`L` | 96`D` | 42`D` | 18`D` | 20`D` | 30`D` | 38`D` | 18`D` | 28`D` | 45`D` | 40`D` | 22`D` |
| **A23** Effect Isolation & Memory Safety | D4.1 | 4% | 94`L` | 95`D` | 88`D` | 32`D` | 52`D` | 48`D` | 48`D` | 38`D` | 65`D` | 58`D` | 78`D` | 76`D` |
| **A24** Adversarial / Corrupt-Input Resilience | D4.2 | 3% | 94`L` | 86`D` | 80`D` | 60`E` | 62`D` | 58`E` | 60`E` | 54`E` | 48`E` | 88`D` | 56`E` | 64`E` |
| **A25** Deterministic Reproducibility | D4.2 | 3% | 96`L` | 96`D` | 92`D` | 64`E` | 86`D` | 78`E` | 78`E` | 68`D` | 80`D` | 86`D` | 76`D` | 78`D` |
| **A26** Continuous Vitals / Regression Gates | D4.2 | 2% | 95`L` | 78`D` | 74`D` | 82`D` | 56`D` | 58`E` | 62`D` | 58`D` | 42`D` | 85`D` | 65`D` | 52`E` |
| **A27** 3D Export/Import Breadth, Units, Normals & UV Fidelity | D5.1 | 8% | 84`L` | 84`D` | 74`D` | 96`D` | 52`D` | 74`D` | 76`D` | 88`D` | 48`D` | 30`D` | 86`D` | 88`D` |
| **A28** Ecosystem, Plugins & Companion Tools (MCP/Live/GUI) | D5.2 | 6% | 74`L` | 74`D` | 72`D` | 100`D` | 78`D` | 74`D` | 76`D` | 88`D` | 58`D` | 70`D` | 78`D` | 86`D` |
| **A29** Script Token Efficiency, Spec Lookup & Onboarding | D6.1 | 6% | 97`L` | 92`U` | 95`U` | 34`U` | 76`D` | 64`D` | 68`D` | 32`E` | 60`E` | 52`E` | 72`D` | 42`E` |
| **A30** Self-Checking Diagnostics, Rollback, Corpus & API Stability | D6.2 | 6% | 86`L` | 80`D` | 82`D` | 52`D` | 70`D` | 78`D` | 80`U` | 54`D` | 48`E` | 45`D` | 62`D` | 60`D` |

## 4. Axis Anchor Rubrics

| Axis | Name | Pillar / Dim | Weight | Scoring Anchor / Formula |
|---|---|---|---:|---|
| `A01` | Cold-Start Latency | `P1/D1.1` | 2% | 100 - 20*log10(max(ms, 0.25)/0.25); <=0.25ms=100, 1ms=88, 10ms=68, 452ms=35 |
| `A02` | Simple Eval / Script Throughput | `P1/D1.1` | 3% | 96 - 30*log10(ratio vs bob-v1.3.1 on 32-task bench); 1x=96, 2x=87, 251x=24 |
| `A03` | CSG Boolean Speed | `P1/D1.1` | 4% | 93 - 28*log10(ratio vs bob-v1.3.1); Manifold 4.0 parallel=98, 27x=53 |
| `A04` | Modifier / Mesh Ops Speed | `P1/D1.1` | 2% | Bevel/shell/decimate/remesh/subsurf/smooth-blend throughput (0=none, 100=fastest native) |
| `A05` | CPU Render / Raytrace Speed | `P1/D1.1` | 3% | 92 - 28*log10(ratio vs bob-v1.3.1 160/320 CPU PT+DN); 0=no renderer |
| `A06` | Multi-Core Determinism & Scaling | `P1/D1.2` | 3% | Deterministic multi-thread CPU utilization across CSG/render/eval |
| `A07` | Large-Mesh Asymptotic Scaling | `P1/D1.2` | 3% | Spatial sorting/BVH/local face-subset booleans on 100s of cuts or 100k+ tris |
| `A08` | GPU / Accelerator Readiness | `P1/D1.2` | 2% | Production GPU path tracing/CSG (CUDA/OptiX/HIP/Metal/cloud GPU)=90-100, CPU-only=0-20 |
| `A09` | Idle / Cold-Start Peak RSS | `P2/D2.1` | 2% | 100 - 28*log10(max(mb, 0.5)/0.5); <=0.5MB=100, 3.2MB=77, 4.5MB=73, 199MB=27 |
| `A10` | Complex Assembly Peak RSS | `P2/D2.1` | 4% | Peak RSS on multi-part assemblies & complex scenes (1.8MB=96, 8MB=78, 222MB=34, >1GB=20-25) |
| `A11` | Render / Denoiser Memory Overhead | `P2/D2.1` | 2% | Peak RSS & denoiser delta for CPU/preview render (0=no renderer) |
| `A12` | Bounded-Heap / OOM Safety | `P2/D2.1` | 2% | Hard heap limits, arena reuse, zero-swap/zero-OOM stress evidence |
| `A13` | Single-Binary / Runtime Size | `P2/D2.2` | 4% | 100 - 29*log10(max(mb, 1.27)/1.27); 1.27MB=100, 7.6MB=77, 80MB=48, 616MB=22, 767MB=19 |
| `A14` | Zero-Dependency Portability | `P2/D2.2` | 2% | Static binary/WASM, zero external runtime/network/account, OS+arch breadth |
| `A15` | Boolean Watertightness & Robustness | `P3/D3.1` | 4% | Guaranteed manifold output, coplanar/tangent handling, self-checked WT=ok |
| `A16` | B-Rep / Analytic Precision vs Mesh | `P3/D3.1` | 3% | True NURBS/analytic B-Rep STEP=90-100, analytic lifter=70-80, faceted mesh=30-50 |
| `A17` | Modifiers (Bevel/Shell/Offset/Deform/Decimate) | `P3/D3.1` | 3% | Breadth & robustness of 3D modeling/refinement/deformation operators |
| `A18` | 2D Sketching, Loft & Assembly Ergonomics | `P3/D3.1` | 2% | Constraint sketchers, loft/sweep, joints/mates, hierarchies & clearance checks |
| `A19` | Fast Preview / Rasterizer | `P3/D3.2` | 2% | Real-time/draft preview speed & shading fidelity (0=no renderer) |
| `A20` | Path-Tracing Quality & Denoising | `P3/D3.2` | 3% | Physically based PT (HDRI/SSS/DoF/AgX/denoiser); 100=Cycles, 0=none |
| `A21` | Weather / Materials / Rigging / Animation | `P3/D3.2` | 3% | PBR/procedural shaders, textures, fur, snow/rain/fog/wind, skeletal rigging, video |
| `A22` | Formal Verification / Kernel Proofs | `P4/D4.1` | 4% | Machine-checked SMT/contract proofs (whole program=95-100, kernel=80-90, types/fuzz=25-45) |
| `A23` | Effect Isolation & Memory Safety | `P4/D4.1` | 4% | Capability confinement (--caps none), sandboxing, memory-safe language |
| `A24` | Adversarial / Corrupt-Input Resilience | `P4/D4.2` | 3% | Red-team/fuzzing/corrupt-file/DoS/timeout resistance with zero crashes |
| `A25` | Deterministic Reproducibility | `P4/D4.2` | 3% | Byte-exact/hash-stable geometry & renders across runs/platforms |
| `A26` | Continuous Vitals / Regression Gates | `P4/D4.2` | 2% | Automated perf/RSS/correctness SLO gates, historical tracking, CI benchmarks |
| `A27` | 3D Export/Import Breadth, Units, Normals & UV Fidelity | `P5/D5.1` | 8% | GLB/STEP/3MF/STL/USDZ/FBX/OBJ/PLY/SVG coverage + unit scaling, normals & UVs |
| `A28` | Ecosystem, Plugins & Companion Tools (MCP/Live/GUI) | `P5/D5.2` | 6% | GUI, MCP servers, live preview, plugins/libraries, community & host bridges |
| `A29` | Script Token Efficiency, Spec Lookup & Onboarding | `P6/D6.1` | 6% | Per-task token compactness (blender.json), progressive spec CLI, llms.txt/GBNF |
| `A30` | Self-Checking Diagnostics, Rollback, Corpus & API Stability | `P6/D6.2` | 6% | Strict rollback, inline WT/clearance checks + LLM training corpus & API stability |

## 5. Honest Strengths, Gaps & Caveats

### Where `bob-alien` genuinely leads or ties at the top
- **Adversarial & OOM Resilience (`A12`, `A24`):** redteam 477/477 (0 P0/P1/P2, 0 crashes/panics) + stress 132/134 (0 fail) + DWG leaves 931/931 & alien-pit v2.0.0 9339 bps (3009k+17t/3240, 6/6 >=90%; macOS arm64); `swaps=0`, `majflt=0`, bounded `ALIEN_MAX_HEAP` verification.
- **Deterministic Reproducibility & Vitals Gates (`A25`, `A26`):** `0` SHA-256 determinism failures, bob-vitals (tools/vitals_tracker.aln) SLO gates, v1..v9-wave2 history, unit 136/136, diff 206/206, verify-ir/verify-ir-tools, verify-kernel, verify-geom, redteam, stress; alien-pit v2.0.0 mutation gate on 6/6 tools/dwg leaves (93.39% / 9339 bps, all >=90%, tests/pit/; macOS arm64) (`108` combined contracts, `11,588` VCs, `9,918` certs).
- **Effect Isolation (`A23`):** 25/25 non-CLI src modules --caps none, 0 raw f64->int, 100.0% unique vec-set + 6/6 tools/dwg pure --caps none leaves (rulc1_codec, zone_map, cad3d_math, studio_templates, kiri_slice, cam_gcode; macOS arm64) (`--strict-types`).
- **Agent-First Onboarding & Token Efficiency (`A29`):** ~`71` tokens geomean (`1.96×` smaller than `bpy` body, `10.26×` smaller than standalone `bpy`+header), verbatim `bob spec` (`13/13`), plus `index.html`, `llms.txt`, `llms-full.txt`, and `AGENTS.md`.

### Honest gaps vs specific competitors (do not hide)
- **vs `Bndrwe/bob v1.3.1`:** Origin cold-start (`0.173 ms` vs `0.258 ms` direct), smaller static ELF (`1.274 MB` vs `8.379 MB -O2`), faster on `A02`/`A03`/`A05`, whole-program Rattle proof (`A22`), and experimental GPU backends (`bob-gpu`/`metal`/`optix`).
- **vs `Manifold 4.0.0`:** Manifold is the strongest open-source mesh CSG kernel on parallel speed (`A03`), TBB scaling (`A06`), Morton-sorted large-mesh scaling (`A07`), and watertightness guarantee (`A15`).
- **vs `Blender 4.0.2` (and Dec 2026 `5.3.1`):** Unmatched GPU Cycles/EEVEE (`A08`/`A19`/`A20`), modifier stack (`A17`), rigging/weather/physics (`A21`), format breadth (`A27`), and ecosystem (`A28`).
- **vs `CadQuery 2.8.0` / `Build123d 0.15.0` / `FreeCAD 26.3`:** True analytic NURBS B-Rep STEP (`A16`), constraint sketching & assemblies (`A18`), and `build123d` holds #1 on Hugging Face CADGenBench (`0.830` w/ `build123d-mcp`, Oct 2026).
- **vs `Sculta 0.5.1`:** `npx` WASM / Cloudflare Workers portability (`A14`).
- **vs `Zoo KCL 3.0`:** Proprietary cloud GPU engine (`A08`) and CAD format imports (SolidWorks/CATIA/Creo/NX/Parasolid, `A27`), traded against closed engine / cloud dependency (`A14`, `A22`) and KCL 1→2→3 breaking syntax churn (`A30`).

### Measurement Methodology & Caveats
- **Zero fabricated timings:** Competitors not installed locally (`OpenSCAD`, `CadQuery`, `Build123d`, `FreeCAD`, `JSCAD`, `Manifold`, `Zoo KCL`) are tagged `DOCS_VERIFIED` or `EST_ARCH` — never assigned fake local millisecond measurements.
- **Platform provenance (macOS arm64 vs Linux x86_64):** Core `bob-alien` `v9-wave2` vitals (`A01`–`A13`, `A15`–`A22`, `A25`, `A29`, `A30`), `vs_v131_snapshot`, `v8_verify_snapshot`, and `blender.json`-derived competitor cells (`bob-v1.3.1`, `sculta-0.5.1`, `blender-4.0.2`) are **preserved verbatim from Linux x86_64 snapshots** (no score inflation). `kiri-moto-4.2` (11th competitor, `12` engines / `360` cells) uses exclusively `DOCS_VERIFIED` (`21`) / `EST_ARCH` (`9`) tags (`0` fabricated timings). **Wave v13 live macOS 27.2.1 arm64 M1 Max measurements** (`Node v24.19.0`, Alien `v0.1.1`): (a) PR #3 `G1–G10` UI/UX doctrine (`3,270` lines / `169,675 B`, `0` physical CSS, `0` contrast/target/overflow fails at `1280×800` & `390×844`, `0` console/404 errors); (b) PR #4 `cam_gcode.aln` 6th pure leaf + `bob_cad3d.wasm` `49,582 B` / `19,234 B` gzip-9 / `0` imports / `32` exports / `15` `ag_cad3d_*` (`0 B` base+10k mem growth vs v11; `arrange_stats` `0.0033 ms` `h1f`, `0.0992 ms` `1k`, `pack_sheet` `0.0005 ms`), `test-dwg-leaves` **`931/931`**, `alien-pit v2.0.0` **6/6 leaves `>= 90%`** (**`93.39%` / `9339 bps`**, `3,240` gen, `3,009k+17t/214s`, `0` unviable); (c) PR #5 `bob_render`/`bob_render_bvh` `-O2` `6,063,224→6,046,696 B` (`-16,528 B`, `__text -13,056 B`), `-Os __text -10,524 B`, cold `version` `instr -11.23%` / `cycles -32.99%` / `rss -0.60%` / `fp 0.00%`, 5 render scenes bit-exact (`MAE=0.0`, `sha_match=True`, **`instructions` 5/5 strictly disjoint `-3.38%..-4.63%`, `cycles` 4/5 strictly disjoint `-11.40%..-16.16%`** [studio `dn_off` slightly overlaps under load 80–177], `user_ms -11.70%..-15.69%`, `+0.29%/+0.32%` peak FP on 2 studio scenes). Linux `ISSUE-02`/`ISSUE-04` gates remain **OPEN** pending Linux x86_64 re-measure.
- **Launcher overhead differences:** `vitals_latest.json` uses a `vfork()`+`wait4()` C runner (`384 KB` RSS floor); `blender.json` uses GNU `time %M`. Direct 9-rep `subprocess` cold-start check measured `bob-v1.3.1 = 0.173 ms` vs `bob-alien = 0.258 ms`.
- **`A10` apples-to-apples disclosure (`apples_to_apples_31_plus_heavy6`):** Same-workload `vfork()` `bob-alien` vs `bob-v1.3.1` geomean Peak RSS: **31 `bench/tasks`** (excl. `chess_pawn`) = **`8.68 / 1.68 MB` (`5.18×`, score `75.3`)** (`32`-task incl. `chess_pawn`: `8.71/1.70 MB`, `5.12×`); **6 heavy scenes** (`bicycle, walk_cycle, pond_real, tree_real, mod_decimate_8k_1k, mod_pegboard_4x`) = **`41.3 / 19.1 MB` (`2.16×`, score `86.3`)**. Cross-competitor `blender.json` anchor (31 tasks, GNU `time`): `bob-v1.3.1` `1.76 MB`, `Sculta` `8.04 MB`, `Blender` `222 MB`.
- **Re-running after future vitals runs:** Run `build/bob-matrix --refresh --bob-alien-vitals vitals/vitals_latest.json --vs-v131 <perf_json> --v8-verify-json <v8_json>` to persist fresh speeds/RSS & verified v8 probes; bare `--check` validates and matches saved snapshots bit-for-bit. Saved `vs_v131`: `/tmp/v9_w2verify/v9_w2_vs_v131.json`. Saved `v8_verify`: `v9-verifier live verification on build/bob-alien (v0.1.1 -O2, no --verify-ir) + build/bob-alien-fbx (v0.1.1 -O2)`.

## 6. Key Verified Competitor Profiles (December 2026)

| Engine | Version | Language | Kernel | License | Primary Source |
|---|---|---|---|---|---|
| **bob-alien** | 1.3.1-parity (live vitals) | Alien (.aln) | Local-face CSG + BSP + SAH BVH | Local / rewrite of MIT Bndrwe/bob | local:/home/antigravity/bob-alien |
| **Bndrwe/bob v1.3.1** | 1.3.1 (commit 3cf0390) | Rattle (.rt) | Local-face CSG + BSP + SAH BVH | MIT | https://github.com/Bndrwe/bob |
| **Sculta 0.5.1** | 0.5.1 (formerly Forma) | Rust / WASM | Manifold CSG + STEP AP214 lifter | GPL-3.0 | https://github.com/wrong-nebula/sculta |
| **Blender 4.0.2 (headless bpy)** | 4.0.2 (bench); Dec 2026 latest 5.3.1 / 5.2 LTS | C / C++ / Python (bpy) | bmesh + EXACT Bool + Cycles/EEVEE | GPLv2+ | https://www.blender.org/ |
| **OpenSCAD 2026.11-RC1** | 2026.11-RC1 (Manifold default Aug 2025) | C++ / OpenSCAD DSL / WASM | Manifold (default) / CGAL fallback | GPL-2.0-or-later | https://openscad.org/ |
| **CadQuery 2.8.0** | 2.8.0 (Jun 2026) + OCP 8.0.1 | Python + C++ (OCCT) | OpenCASCADE (OCCT) B-Rep | Apache-2.0 | https://github.com/CadQuery/cadquery |
| **Build123d 0.15.0** | 0.15.0 (Dec 2026) + OCP 8.0.1 | Python + C++ (OCCT) | OpenCASCADE (OCCT) B-Rep | Apache-2.0 | https://pypi.org/project/build123d/ |
| **FreeCAD 26.3** | 26.3 (Dec 2026, follows 1.1) | C++ / Python | OpenCASCADE 8 B-Rep + TNP | LGPL-2.0-or-later | https://github.com/FreeCAD/FreeCAD/releases |
| **JSCAD (@jscad/modeling 2.13)** | 2.13.0 (V3 alpha Apr 2026) | JavaScript / TypeScript | Pure-JS BSP-tree CSG | MIT | https://github.com/jscad/OpenJSCAD.org |
| **Manifold 4.0.0 (manifold3d)** | 4.0.0 (Dec 2026) | C++ / Python / TS-WASM / Rust port | Guaranteed-manifold triangle CSG | Apache-2.0 | https://github.com/elalish/manifold |
| **Zoo KCL 3.0 (KittyCAD)** | KCL 3.0 / Design Studio 1.5.3 (Oct 2026) | Rust/TS/WASM client + KCL DSL | Proprietary cloud GPU B-Rep engine | MIT (client/lang) + Closed (engine) | https://zoo.dev/blog/kcl-3 |
| **Kiri:Moto 4.2 (GridSpace)** | 4.2 series (Dec 2026) | JS / WebGL / Web Workers / manifold.wasm | Manifold WASM + FDM/Laser/CNC/SLA slicer | MIT | https://grid.space/kiri/ |
