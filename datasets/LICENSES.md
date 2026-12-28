# Dataset Licenses & Attribution

All datasets converted and distributed in `bob-alien/datasets` are sourced exclusively from **Public Domain** or **Creative Commons Zero (CC0 1.0)** open collections.

## 1. NASA 3D Resources (`nasa_*`)
- **Repository:** https://github.com/nasa/NASA-3D-Resources
- **License:** Public Domain (free and without copyright per NASA's README; see [NASA Media Usage Guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media)).
- **Contributors credited upstream:** NASA ARC, GSFC, JPL-Caltech, JSC, APL (DART), OSIRIS-REx, Dawn, Kepler/Spacecraft teams.
- **Note:** NASA assets are redistributed solely for open 3D/CAD benchmarking, rendering, and education; no NASA endorsement is implied.

## 2. Khronos glTF-Sample-Assets (`khronos_*`)
- **Repository:** https://github.com/KhronosGroup/glTF-Sample-Assets
- **License:** [Creative Commons Zero v1.0 Universal (CC0 1.0)](https://creativecommons.org/publicdomain/zero/1.0/legalcode) — verified individually per model README:
  - `AntiqueCamera` — © 2018 UX3D, CC0 1.0 (note: UX3D Trademark or Logo separate notice in upstream repo).
  - `ToyCar` — © 2020 Public, CC0 1.0.
  - `Lantern` — © 2017 Microsoft / 2018 Frank Galligan, CC0 1.0.
- **Excluded intentionally:** `DamagedHelmet` (CC-BY-NC), `DragonAttenuation` (Stanford Graphics License), and `ChronographWatch` (CC-BY) were **not** included so every redistributed file remains Public Domain / CC0 1.0.
- **Note:** `bob-alien convert` outputs pure indexed geometry `.glb` files (embedded PBR texture maps from Khronos GLBs are stripped during conversion).
