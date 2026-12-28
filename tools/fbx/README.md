# `tools/fbx/` — Pure-Alien FBX 7.4 Build Overlay

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`). Stock `bob-alien` stays lean; this overlay stages a temporary copy of `src/` in `/tmp/bob_fbx_build/` (leaving `src/` untouched) to build `build/bob-alien-fbx`.

| File | Role |
|---|---|
| `bob_fbx_bin.aln` | Pure `--caps none` FBX 7.4 binary writer (reversed chunks + LE32 patch pass). |
| `bob_fbx_anim.aln` | Takes, XYZ Euler unwrap curves, skeleton `LimbNode` hierarchy, bind poses, and `Skin` clusters. |
| `bob_fbx_shape.aln` | Blend shapes, animated deformation tracks, fan-centroid deltas, and mirror/topology warnings. |
| `bob_fbx.aln` | Scene graph, crease-aware normals, smoothing edges, OBJ/box UVs, PBR materials, embedded PNGs, camera/lights, and exact affine instance sharing. |
| `bob_fbx_cli.aln` | Overlay CLI hook for `--shape name=value`, `--format fbx`, `--ext fbx`, `.fbx` outputs, and `@fbx` clip logs. |
| `spec_fbx.txt` | `@fbx` help topic injected into `bob_spec_data.aln`. |
| `build_fbx.aln` | Pure-Alien builder (`build/bob-fbx-build`): stages `/tmp/bob_fbx_build/`, applies exact single-match patches, compiles `build/bob-alien-fbx` (`v0.1.1 -O2`), cleans stage. |

```bash
make build-fbx   # builds build/bob-fbx-build and build/bob-alien-fbx
BOB=build/bob-alien-fbx python3 /home/antigravity/ref/bob-v131/bench/test_fbx.py
```

GPU backends (`tools/optix/` CUDA/OptiX, `tools/metal/` Apple Metal) are hardware-blocked on this CPU-only Linux VM and omitted.
