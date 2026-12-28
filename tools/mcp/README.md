# `tools/mcp/` — Pure-Alien Agentic CAD MCP Server (`bob_mcp.aln`)

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`). Static zero-dependency Alien JSON-RPC 2.0 MCP server (`build/bob-mcp`, `2026-07-28` + `2025-11-25`..`2024-11-05`), auto-detecting `build/bob-alien` when `BOB` is unset (`0.37 ms` `--version`).

**11 compact tools (`4,641` compact / `5,005` default JSON schema chars):**
- `spec` (+ `json`, `gbnf`), `grammar` (GBNF for constrained LLM decoding)
- `eval` (+ `strict_rollback`, `assert_watertight`, `min_clearance`, `step_mode`, batch/sets/shapes)
- `check` (`bob check --json`: deterministic verdict, errors/hints, `perturb_eps`, `auto_rollback`)
- `diff` (`bob diff --json` between two scripts or `from_checkpoint=true`)
- `checkpoint` / `rollback` (verified session snapshots with SHA-256 + geometry summary)
- `export_step_analytic` (AP214 `--step-mode analytic` + plane/cylinder/sphere/cone counts & dangling `#id` audit)
- `render` (+ `strict_rollback`), `live_preview` (spawns `build/bob-live`), `inspect`

```bash
make build/bob-mcp && ./build/bob-mcp   # stdio MCP server
make test-tools                         # runs test_mcp.aln (106/106; BOB_FBX=1 107/107)
```
