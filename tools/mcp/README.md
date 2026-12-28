# `tools/mcp/` — Pure-Alien Agentic CAD MCP Server (`bob_mcp.aln`)

> **Feed your agent directly:** *"Read `https://tuannx.github.io/bob-alien/tools/mcp/README.md` and `https://tuannx.github.io/bob-alien/llms.txt` (`https://github.com/tuannx/bob-alien`), help me connect `build/bob-mcp` to my MCP client, then run a verified `check` → `export_step_analytic` smoke test."*

Static zero-dependency Alien JSON-RPC 2.0 MCP server over **stdio** (newline-delimited JSON-RPC 2.0, `0.37 ms` `--version` startup, auto-detects `build/bob-alien` when `BOB` is unset).
- **Supported MCP revisions:** `2026-07-28` (stateless `server/discover`) and `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05` (`initialize` handshake).
- **Compact schema footprint:** `4,641` chars (`4,715` with `BOB_FBX=1`), `5,005` / `5,084` default.

## 1. Build (Linux, Alien `v0.1.1`)

```bash
make build build/bob-mcp build/bob-live   # Core engine + MCP server + live viewer
make build-fbx                            # Optional: FBX 7.4 overlay -> build/bob-alien-fbx
make test-tools                           # Runs test_mcp.aln (106/106; BOB_FBX=1 107/107)
```

*(Note: `build/bob-mcp` compiles from `tools/mcp/bob_mcp.aln`; `build/bob-live` is used by `live_preview`.)*

## 2. Connect to Your MCP Client

### Standard `mcpServers` JSON (Claude Desktop, Cursor, Antigravity, generic stdio clients)

```json
{
  "mcpServers": {
    "bob-alien": {
      "command": "/ABS/PATH/TO/bob-alien/build/bob-mcp",
      "env": {
        "BOB": "/ABS/PATH/TO/bob-alien/build/bob-alien",
        "BOB_MCP_DIR": "/ABS/PATH/TO/your-cad-workspace",
        "BOB_MCP_TIMEOUT": "120"
      }
    }
  }
}
```

### FBX 7.4 Overlay Variant (exposes `.fbx` export & `shapes` on `eval`)

```json
{
  "mcpServers": {
    "bob-alien-fbx": {
      "command": "/ABS/PATH/TO/bob-alien/build/bob-mcp",
      "env": {
        "BOB": "/ABS/PATH/TO/bob-alien/build/bob-alien-fbx",
        "BOB_FBX": "1",
        "BOB_MCP_DIR": "/ABS/PATH/TO/your-cad-workspace"
      }
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add --transport stdio bob-alien \
  -e BOB=/ABS/PATH/TO/bob-alien/build/bob-alien \
  -e BOB_MCP_DIR="$PWD" \
  -- /ABS/PATH/TO/bob-alien/build/bob-mcp
```

### Environment Variables

| Variable | Default | Purpose |
|---|---|---|
| `BOB` | `build/bob-alien`, then `PATH` | Engine binary (`build/bob-alien-fbx` for FBX 7.4) |
| `BOB_MCP_DIR` | Server working directory | Base directory for relative `path`/`out` arguments |
| `BOB_MCP_TIMEOUT` | `120` (eval) / `900` (render) | Per-call timeout in seconds before stopping `bob` |
| `BOB_FBX` | unset (`0`) | Set to `1` to expose `.fbx` output and `shapes` in `eval` |

## 3. Verified Protocol Smoke Tests

**Stateless discovery (`2026-07-28`):**

```bash
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"server/discover","params":{}}' \
  | ./build/bob-mcp 2>/dev/null
```

**Handshake + `check` call (`2025-11-25`):** *(keep stdin briefly open with `sleep 1` when piping one-off shell tests; real MCP clients keep stdio open automatically)*

```bash
(printf '%s\n%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"smoke","version":"1.0"}}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"check","arguments":{"script":"b = box(20, 20, 10)","assert_watertight":true,"perturb_eps":0.0001}}}'; \
  sleep 1) | ./build/bob-mcp 2>/dev/null
```

Expected `id:2` verdict: `VERIFIED_WATERTIGHT` (`parts: 1, faces: 6, verts: 8, watertight: true, volume: 4000, exit_code: 0`).

## 4. Complete 11-Tool Reference (verified via `tools/list`)

| Tool | Required | Parameters | What it does |
|---|---|---|---|
| `spec` | — | `topic`, `json`, `gbnf` | DSL reference (`none`=core, `names`, `materials`, `scene`, `anim`, `rig`, `sculta`, `cli`, `all`; optional JSON / GBNF). |
| `grammar` | — | *(none)* | 58-rule llama.cpp GBNF grammar for constrained LLM decoding. |
| `eval` | — | `script`, `path`, `edits`, `out`, `scene`, `strict_rollback`, `assert_watertight`, `min_clearance`, `step_mode`, `scripts`, `sets`, `out_dir`, `ext`, `cwd` *(+ `shapes` when `BOB_FBX=1`)* | Evaluate script/file/batch; export `.glb`, `.stl`, `.obj`, `.3mf`, `.step`, `.usdz`, etc. (`scene=true` for all parts). |
| `check` | — | `script`, `path`, `edits`, `perturb_eps`, `min_clearance`, `assert_watertight`, `strict_rollback`, `auto_rollback`, `label`, `cwd` | Deterministic `bob check --json` verdict, line/col errors, `did_you_mean` hints, bbox, volume. |
| `diff` | — | `a_path`, `a_script`, `b_path`, `b_script`, `from_checkpoint`, `label`, `cwd` | Deterministic JSON diff (`face_delta`, `vert_delta`, `volume_delta`, `bbox_shift_max`, `regressions`). |
| `checkpoint` | — | `script`, `path`, `edits`, `label`, `force`, `cwd` | Verify via `check` and store session snapshot (source, SHA-256, geometry summary). `force=true` skips check. |
| `rollback` | — | `label`, `path`, `cwd` | Restore last saved checkpoint (writes back to `path` if provided or saved). |
| `export_step_analytic` | `out` | `script`, `path`, `edits`, `scene`, `step_mode`, `strict_rollback`, `cwd` | Export ISO-10303-21 STEP AP214 (`--step-mode analytic`) + plane/cylinder/sphere/cone counts & dangling `#id` audit. |
| `render` | `out` | `script`, `path`, `edits`, `fast`, `preview`, `show`, `size`, `spp`, `frames`, `strict_rollback`, `cwd` | Render `.png` / `.gif` / `.y4m` and return inline PNG preview (`show=0` disables preview; `fast=true` uses 8× MSAA). |
| `live_preview` | `path` | `script`, `fast`, `lan`, `stop`, `cwd` | Start/update/stop `build/bob-live` WebGL2 viewer with live stability verdict badge (rebuilds on save). |
| `inspect` | `path` | `cwd` | Inspect `.stl` / `.obj` mesh (watertightness, genus, volume, bbox). |

## 5. Recommended Zero-Trust Agent Playbook

1. **Discover once:** Call `grammar` (for constrained decoding) or `spec` with `{"topic":"core","json":true}` (only fetch other topics like `materials`/`rig` when needed).
2. **Name your outputs:** Every standalone geometry in Bob DSL must be assigned (e.g. `part = box(20, 20, 10)`); leading `_` names are hidden helpers.
3. **Snapshot before edits:** Call `checkpoint` with a `label` (e.g. `"base"`) on the last known-good version.
4. **Edit & verify deterministically:** Call `check` with `assert_watertight=true`, `perturb_eps=0.0001`, and `min_clearance=<mm>` (set `auto_rollback=true` to revert automatically on failure).
   - Verdict precedence: `SYNTAX_ERROR > RUNTIME_ERROR > EMPTY_SCENE > NON_MANIFOLD > INTERFERENCE > FRAGILE_TOLERANCE > VERIFIED_WATERTIGHT`.
5. **Audit drift:** Call `diff` with `from_checkpoint=true` to catch unintended `WATERTIGHT_REGRESSION`, `PART_REMOVED`, `SHELL_COUNT_CHANGED`, or `EMPTY_AFTER`.
6. **Export & preview safely:**
   - Guard outputs with `strict_rollback: true` so existing outputs stay untouched and `.pipe` writes (plus parent-dir creation) are deferred until validation/export succeeds across `check`, `eval` (single and batch, `good == n`), `export_step_analytic` (incl. dangling `#id` audit), and `render` (`check` also skips `auto_rollback` overwrite when `strict_rollback: true`).
   - Use `export_step_analytic` for CAD/CNC STEP AP214 (`0` dangling `#id` refs; `torus` falls back to `PLANE`).
   - Use `render` with `fast=true, preview=true` for sub-second iteration before full path tracing, or `live_preview` for interactive WebGL2 orbit.
7. **Recover cleanly:** If an edit degrades geometry, call `rollback` with the saved `label` instead of guessing fixes blindly.

## 6. Troubleshooting & Notes

- **Startup diagnostics go to `stderr`** (`bob-mcp: bob is ...; working directory ...`) so `stdout` stays strict JSON-RPC 2.0.
- **Piped shell test drops `id:2`:** Add `; sleep 1` before closing stdin so child `bob-alien` calls finish replying before EOF.
- **`shapes requires the FBX build and BOB_FBX=1`:** Build `make build-fbx`, point `BOB` to `build/bob-alien-fbx`, and set `BOB_FBX=1`.
- **Render timeout:** Increase `BOB_MCP_TIMEOUT`, lower `size`/`spp`/`frames`, or pass `fast=true` for iteration.
- **Root confinement & paths:** Relative paths resolve against `cwd` (if passed) or the server root (`BOB_MCP_DIR`, else the server's writable cwd or `~/bob-mcp`). All path arguments — including `~/`, `$HOME`, and symlink targets — are canonicalized and must stay strictly inside that root (escapes, prefix collisions, `..`, symlink loops, and NUL bytes are rejected).
