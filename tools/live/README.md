# `tools/live/` — Live Offline WebGL2 Preview

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`). Pure-Alien CSP-locked WebGL2 viewer (`bob_live.aln` → `build/bob-live`, compiled with `--acr -O2`, + `bob-live.html`) auto-detecting `build/bob-alien`.

Each rebuild attaches a zero-overhead stability `verdict` badge (`VERIFIED_WATERTIGHT`, `FRAGILE_TOLERANCE`, `NON_MANIFOLD`, or `EMPTY_SCENE`) directly from `bob eval --json`.

```bash
make build/bob-live && ./build/bob-live scene.pipe
make test-tools   # runs test_live.aln (8/8 PASS)
```
