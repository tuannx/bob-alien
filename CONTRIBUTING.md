# Contributing to bob-alien

> **Feed [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt) to your AI agent instead of reading guides end-to-end.**
> Prompt: *"Read `https://tuannx.github.io/bob-alien/AGENTS.md` and `https://tuannx.github.io/bob-alien/llms.txt` for `https://github.com/tuannx/bob-alien`, then guide my change to `<goal>` with minimal diff and exact verification."*

## Minimal Loop

1. **Pick a route** via [`AGENTS.md`](AGENTS.md) (`user` / `core` / `perf` / `qa` / `render`).
2. **Keep diffs scoped** — one module layer per PR; never modify [`src/bob_kernel.aln`](src/bob_kernel.aln).
3. **Run fast checks** for your touched layer (see [`tests/README.md`](tests/README.md)) and use `bob check --json` / `bob diff --json` when editing DSL scripts.
4. **Before sign-off:**
   ```bash
   make fmt-check
   make check
   make verify-kernel
   make vitals-check
   make matrix-check
   ```
5. **Perf / footprint changes:** run `make perf-full` (and `make build-size` for `-Os`) on a quiet CPU, report exact before/after numbers, and never edit SLO targets in `vitals/vitals_slo.json` to mask regressions.
6. **Docs hygiene:** keep READMEs concise and agent-first — link back to [`index.html`](index.html) / [`llms.txt`](llms.txt) instead of duplicating long reference prose.
