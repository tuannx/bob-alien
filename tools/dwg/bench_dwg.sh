#!/usr/bin/env bash
# Reproducible macOS arm64 performance & memory benchmark for build/bob-dwg,
# tools/dwg/bob_cad3d.wasm, and build/bob-alien.
# Uses /usr/bin/time -l for Peak RSS (maximum resident set size) & wall time.
#
# Usage:
#   ./tools/dwg/bench_dwg.sh --label before --out /path/to/bench_before.json [--runs 7]

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
BOB_DWG="${BOB_DWG:-$REPO_ROOT/build/bob-dwg}"
BOB_ALIEN="${BOB_ALIEN:-$REPO_ROOT/build/bob-alien}"
WASM_PATH="${WASM_PATH:-$REPO_ROOT/tools/dwg/bob_cad3d.wasm}"
STORES_ROOT="${STORES_ROOT:-}"
SET_A_DIR="${SET_A_DIR:-set_a}"
SET_B_DIR="${SET_B_DIR:-set_b}"
ALIEN_HOME="${ALIEN_HOME:-$HOME/.alien/toolchains/v0.1.1.WJlVP7}"
RUNS=7
LABEL="run"
OUT_JSON=""

while [ $# -gt 0 ]; do
  case "$1" in
    --label) LABEL="$2"; shift 2 ;;
    --out)   OUT_JSON="$2"; shift 2 ;;
    --runs)  RUNS="$2"; shift 2 ;;
    *) echo "Unknown arg: $1" >&2; exit 2 ;;
  esac
done

if [ -z "$OUT_JSON" ]; then
  OUT_JSON="/tmp/bench_dwg_${LABEL}.json"
fi
mkdir -p "$(dirname "$OUT_JSON")"

TMP_DIR="$(mktemp -d /tmp/bench_dwg.XXXXXX)"
trap 'rm -rf "$TMP_DIR"' EXIT

# Run WASM benchmark
WASM_JSON="$TMP_DIR/wasm.json"
node "$REPO_ROOT/tools/dwg/bench_dwg.mjs" --wasm "$WASM_PATH" --runs "$(( RUNS < 9 ? 9 : RUNS ))" --label "$LABEL" --out "$WASM_JSON"

# Check verify-kernel (both with default v0.1.1 toolchain and $HOME/.alien/bin/alien-verify if present)
KERNEL_SHA="$(shasum -a 256 "$REPO_ROOT/src/bob_kernel.aln" | awk '{print $1}')"
VK_DEFAULT_RC=0
VK_DEFAULT_OUT="$("$ALIEN_HOME/bin/alien" --verify-native --strict-types --caps none --lib-dir "$REPO_ROOT/src" --lib-dir "$ALIEN_HOME/lib" --file "$REPO_ROOT/src/bob_kernel.aln" 2>&1)" || VK_DEFAULT_RC=$?
VK_ALT_RC=-1
VK_ALT_OUT="not run"
if [ -x "$HOME/.alien/bin/alien-verify" ]; then
  VK_ALT_RC=0
  VK_ALT_OUT="$("$ALIEN_HOME/bin/alien" --verify-native --verify-bin "$HOME/.alien/bin/alien-verify" --strict-types --caps none --lib-dir "$REPO_ROOT/src" --lib-dir "$ALIEN_HOME/lib" --file "$REPO_ROOT/src/bob_kernel.aln" 2>&1)" || VK_ALT_RC=$?
fi

python3 - "$LABEL" "$RUNS" "$BOB_DWG" "$BOB_ALIEN" "$STORES_ROOT" "$SET_A_DIR" "$SET_B_DIR" "$WASM_JSON" "$OUT_JSON" "$TMP_DIR" "$KERNEL_SHA" "$VK_DEFAULT_RC" "$VK_DEFAULT_OUT" "$VK_ALT_RC" "$VK_ALT_OUT" <<'PY'
import json
import os
import platform
import re
import statistics
import subprocess
import sys
import time

(
    label,
    runs_s,
    bob_dwg,
    bob_alien,
    stores_root,
    set_a_dir,
    set_b_dir,
    wasm_json_path,
    out_json_path,
    tmp_dir,
    kernel_sha,
    vk_default_rc,
    vk_default_out,
    vk_alt_rc,
    vk_alt_out,
) = sys.argv[1:]
runs = max(7, int(runs_s))

def parse_time_l(stderr_text):
    real_s = user_s = sys_s = 0.0
    m = re.search(r"([0-9.]+)\s+real\s+([0-9.]+)\s+user\s+([0-9.]+)\s+sys", stderr_text)
    if m:
        real_s, user_s, sys_s = float(m.group(1)), float(m.group(2)), float(m.group(3))
    m_rss = re.search(r"(\d+)\s+maximum resident set size", stderr_text)
    max_rss_bytes = int(m_rss.group(1)) if m_rss else 0
    m_fp = re.search(r"(\d+)\s+peak memory footprint", stderr_text)
    peak_fp_bytes = int(m_fp.group(1)) if m_fp else 0
    return real_s, user_s, sys_s, max_rss_bytes, peak_fp_bytes

def bench_cmd(name, cmd, allow_nonzero=False):
    # Warmup
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    walls_ms = []
    time_real_ms = []
    user_ms = []
    sys_ms = []
    rss_bytes = []
    fp_bytes = []
    last_stdout = ""
    last_rc = 0
    for _ in range(runs):
        t0 = time.perf_counter_ns()
        p = subprocess.run(["/usr/bin/time", "-l", *cmd], capture_output=True, text=True)
        t1 = time.perf_counter_ns()
        last_rc = p.returncode
        if p.returncode != 0 and not allow_nonzero:
            raise RuntimeError(f"Command failed ({name}, rc={p.returncode}): {' '.join(cmd)}\n{p.stderr[:400]}")
        last_stdout = p.stdout
        r_s, u_s, s_s, rss, fp = parse_time_l(p.stderr)
        walls_ms.append((t1 - t0) / 1e6)
        time_real_ms.append(r_s * 1000.0)
        user_ms.append(u_s * 1000.0)
        sys_ms.append(s_s * 1000.0)
        rss_bytes.append(rss)
        fp_bytes.append(fp)

    out = {
        "runs": runs,
        "rc": last_rc,
        "wall_median_ms": round(statistics.median(walls_ms), 3),
        "wall_min_ms": round(min(walls_ms), 3),
        "wall_max_ms": round(max(walls_ms), 3),
        "time_real_median_ms": round(statistics.median(time_real_ms), 3),
        "user_median_ms": round(statistics.median(user_ms), 3),
        "sys_median_ms": round(statistics.median(sys_ms), 3),
        "max_rss_bytes_median": int(statistics.median(rss_bytes)),
        "max_rss_bytes_max": int(max(rss_bytes)),
        "max_rss_mb_median": round(statistics.median(rss_bytes) / (1024 * 1024), 3),
        "peak_footprint_bytes_median": int(statistics.median(fp_bytes)),
        "peak_footprint_mb_median": round(statistics.median(fp_bytes) / (1024 * 1024), 3),
    }
    m_qt = re.search(r"query_time_us:\s*(\d+)", last_stdout)
    if m_qt:
        out["reported_query_time_us"] = int(m_qt.group(1))
    m_hits = re.search(r"tiles_hit:\s*(\d+)\s+tiles_skipped:\s*(\d+)", last_stdout)
    if m_hits:
        out["tiles_hit"] = int(m_hits.group(1))
        out["tiles_skipped"] = int(m_hits.group(2))
    m_prims = re.search(r"primitives_in_viewport:\s*(\d+)", last_stdout)
    if m_prims:
        out["primitives_in_viewport"] = int(m_prims.group(1))
    m_lines = len(last_stdout.splitlines())
    out["stdout_lines"] = m_lines
    return out

set_a = os.path.join(stores_root, set_a_dir) if stores_root else ""
set_b = os.path.join(stores_root, set_b_dir) if stores_root else ""
svg_out = os.path.join(tmp_dir, "dense.svg")

dwg_results = {}
dwg_results["cold"] = bench_cmd("cold", [bob_dwg], allow_nonzero=True)
if stores_root and os.path.isdir(set_a) and os.path.isdir(set_b):
    dwg_results["inspect_set_a"] = bench_cmd("inspect_set_a", [bob_dwg, "inspect", set_a])
    dwg_results["inspect_set_b"] = bench_cmd("inspect_set_b", [bob_dwg, "inspect", set_b])
    # Sculta-style structured stats --json (Wave v11)
    for sname, spath in [("set_a", set_a), ("set_b", set_b)]:
        probe = subprocess.run([bob_dwg, "stats", "--json", spath], capture_output=True, text=True)
        if probe.returncode == 0:
            parsed = json.loads(probe.stdout)
            res = bench_cmd(f"stats_json_{sname}", [bob_dwg, "stats", "--json", spath])
            res["json_valid"] = True
            res["json_bytes"] = len(probe.stdout.encode("utf-8"))
            res["primitives"] = parsed.get("primitives")
            res["ratio"] = parsed.get("ratio")
            dwg_results[f"stats_json_{sname}"] = res
    dwg_results["layers_set_a"] = bench_cmd("layers_set_a", [bob_dwg, "layers", set_a])
    dwg_results["layers_set_b"] = bench_cmd("layers_set_b", [bob_dwg, "layers", set_b])
    dwg_results["search_set_a"] = bench_cmd("search_set_a", [bob_dwg, "search", set_a, "tầng"])
    dwg_results["search_set_b"] = bench_cmd("search_set_b", [bob_dwg, "search", set_b, "tầng"])
    dwg_results["viewport_sparse_set_a"] = bench_cmd(
        "viewport_sparse_set_a",
        [bob_dwg, "viewport", set_a, "1393942", "1334437", "1394000", "1334500"],
    )
    dwg_results["viewport_sparse_set_b"] = bench_cmd(
        "viewport_sparse_set_b",
        [bob_dwg, "viewport", set_b, "2513619", "2054991", "2514000", "2055500"],
    )
    dwg_results["viewport_dense_set_a"] = bench_cmd(
        "viewport_dense_set_a",
        [bob_dwg, "viewport", set_a, "1407539", "-79285", "1462974", "-10407"],
    )
    dwg_results["export_svg_dense_set_a"] = bench_cmd(
        "export_svg_dense_set_a",
        [bob_dwg, "export-svg", set_a, "1407539", "-79285", "1462974", "-10407", "-o", svg_out],
    )
    if os.path.exists(svg_out):
        dwg_results["export_svg_dense_set_a"]["svg_bytes"] = os.path.getsize(svg_out)

# Audit build/bob-alien
alien_cold = bench_cmd("bob_alien_cold", [bob_alien, "version"])
alien_size = os.path.getsize(bob_alien)

# Quick ISSUE-04 macOS arm64 standalone render check if ref repo exists (optional, skipped gracefully)
issue04_macos = {"available": False}
if os.path.exists(os.path.join(os.path.dirname(bob_alien), "..", "datasets")):
    pass

# System metadata
def cmd_out(args):
    try:
        return subprocess.check_output(args, text=True).strip()
    except Exception:
        return ""

with open(wasm_json_path) as f:
    wasm_data = json.load(f)

report = {
    "schema_version": "1.0.0",
    "label": label,
    "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    "host": {
        "os": platform.system(),
        "release": platform.release(),
        "arch": platform.machine(),
        "macos_version": cmd_out(["sw_vers", "-productVersion"]),
        "cpu": cmd_out(["sysctl", "-n", "machdep.cpu.brand_string"]),
        "ncpu": int(cmd_out(["sysctl", "-n", "hw.ncpu"]) or 0),
        "mem_bytes": int(cmd_out(["sysctl", "-n", "hw.memsize"]) or 0),
        "node_version": wasm_data.get("node_version"),
        "note": "macOS arm64 /usr/bin/time -l measurements; NOT directly comparable to Linux x86_64 vfork RSS snapshots in vitals/issues.json",
    },
    "bob_dwg": {
        "binary_path": bob_dwg,
        "binary_bytes": os.path.getsize(bob_dwg),
        "benchmarks": dwg_results,
    },
    "bob_cad3d_wasm": wasm_data,
    "bob_alien": {
        "binary_path": bob_alien,
        "binary_bytes": alien_size,
        "binary_mb_decimal": round(alien_size / 1_000_000, 3),
        "binary_mib": round(alien_size / (1024 * 1024), 3),
        "cold_version": alien_cold,
        "bob_kernel_sha256": kernel_sha,
        "verify_kernel_default_toolchain": {
            "rc": int(vk_default_rc),
            "output": vk_default_out.strip(),
        },
        "verify_kernel_alt_bin": {
            "rc": int(vk_alt_rc),
            "output": vk_alt_out.strip(),
        },
        "issue_04_macos": issue04_macos,
    },
}

with open(out_json_path, "w") as f:
    json.dump(report, f, indent=2)
    f.write("\n")

print(f"[bench_dwg.sh] Wrote {out_json_path}")
print(f"  build/bob-dwg:   {report['bob_dwg']['binary_bytes']:,} B")
print(f"  bob_cad3d.wasm:  {wasm_data['wasm_bytes']:,} B (gzip9 {wasm_data['wasm_gzip9_bytes']:,} B, imports={wasm_data['imports_count']})")
print(f"  build/bob-alien: {alien_size:,} B ({report['bob_alien']['binary_mb_decimal']} MB / {report['bob_alien']['binary_mib']} MiB), cold RSS={alien_cold['max_rss_mb_median']} MB (fp={alien_cold['peak_footprint_mb_median']} MB), wall={alien_cold['wall_median_ms']} ms")
print(f"  verify-kernel default rc={vk_default_rc}, alt rc={vk_alt_rc}")
for k, v in dwg_results.items():
    extra = ""
    if "reported_query_time_us" in v:
        extra = f" (query={v['reported_query_time_us']}us, hits={v.get('tiles_hit')}, prims={v.get('primitives_in_viewport')})"
    elif "svg_bytes" in v:
        extra = f" (svg={v['svg_bytes']:,} B)"
    print(f"  {k:32s} wall={v['wall_median_ms']:7.2f} ms  maxRSS={v['max_rss_mb_median']:6.2f} MB  fp={v['peak_footprint_mb_median']:6.2f} MB{extra}")
PY
