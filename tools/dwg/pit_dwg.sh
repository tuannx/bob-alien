#!/usr/bin/env bash
# Reproducible, fail-closed alien-pit v2.0.0 mutation testing runner
# for the 6 pure --caps none --strict-types leaf libraries in tools/dwg/.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

ALIEN_HOME="${ALIEN_HOME:-$HOME/.alien/toolchains/v0.1.1.WJlVP7}"
ALIEN_BIN="${ALIEN_BIN:-$ALIEN_HOME/bin/alien}"
ALIEN_LIB="${ALIEN_LIB:-$ALIEN_HOME/lib}"
PIT_BIN="${PIT_BIN:-$REPO_ROOT/../../AIKitLLC/alien-pit/build/alien-pit}"
OUT_DIR="${OUT_DIR:-$REPO_ROOT/tests/pit}"
KINDS="${KINDS:-all}"
JOBS="${JOBS:-auto}"
OPT="${OPT:--O0}"
TIMEOUT="${TIMEOUT:-8}"
MIN_SCORE="${MIN_SCORE:-0}"
STRICT_GATE="${STRICT_GATE:-0}"
SKIP_RUN="${SKIP_RUN:-0}"

if [[ -n "${TARGETS_CSV:-}" ]]; then
  IFS=',' read -r -a TARGETS <<< "$TARGETS_CSV"
else
  TARGETS=(rulc1_codec.aln zone_map.aln cad3d_math.aln studio_templates.aln kiri_slice.aln cam_gcode.aln)
fi

# Fail-closed preconditions
[[ -x "$ALIEN_BIN" ]] || { echo "ERROR: alien binary not executable: $ALIEN_BIN" >&2; exit 1; }
[[ -d "$ALIEN_LIB" ]] || { echo "ERROR: alien lib dir missing: $ALIEN_LIB" >&2; exit 1; }
[[ -x "$PIT_BIN" ]]   || { echo "ERROR: alien-pit binary not executable: $PIT_BIN" >&2; exit 1; }
[[ -f "$SCRIPT_DIR/test_dwg_leaves.aln" ]] || { echo "ERROR: missing test_dwg_leaves.aln" >&2; exit 1; }

case "$KINDS" in
  fast|standard|strong|all|*,*|boundary|cond_neg|arith|bitwise|bool_const|branch|eq_neg|const_num|return_val|incr_decr|negate_arith|arg_swap|str_const|float_const|cond_drop) ;;
  *) echo "ERROR: unsupported KINDS=$KINDS" >&2; exit 1 ;;
esac

mkdir -p "$OUT_DIR"

echo "=== alien-pit version ==="
"$PIT_BIN" version

# Fail-closed baseline check (standalone --caps none --strict-types --warn=all)
echo "=== Baseline leaf typechecks ==="
for t in "${TARGETS[@]}"; do
  "$ALIEN_BIN" --check-only --caps none --strict-types --warn=all \
    --lib-dir "$ALIEN_LIB" --file "$SCRIPT_DIR/$t"
done

# Fail-closed baseline build & test
BASE_BIN="$(mktemp "${TMPDIR:-/tmp}/test-dwg-leaves.XXXXXX")"
trap 'rm -f "$BASE_BIN"' EXIT
echo "=== Baseline build & test ($OPT) ==="
"$ALIEN_BIN" "$OPT" --strict-types \
  --lib-dir "$SCRIPT_DIR" --lib-dir "$ALIEN_LIB" \
  --file "$SCRIPT_DIR/test_dwg_leaves.aln" --link-exe "$BASE_BIN"
"$BASE_BIN"

BUILD_CMD="\"$ALIEN_BIN\" $OPT --strict-types --lib-dir . --lib-dir \"$ALIEN_LIB\" --file test_dwg_leaves.aln --link-exe ./test-dwg-leaves.mut"
TEST_CMD="./test-dwg-leaves.mut"
cleanup_all() { rm -f "$BASE_BIN" "$SCRIPT_DIR/test-dwg-leaves.mut"; }
trap cleanup_all EXIT

GATE_RC=0
for t in "${TARGETS[@]}"; do
  stem="${t%.aln}"
  echo ""
  echo "=== [$stem] scan ($KINDS) ==="
  "$PIT_BIN" scan "$SCRIPT_DIR/$t" --kinds "$KINDS" --json > "$OUT_DIR/$stem.scan.json"

  echo "=== [$stem] equivalents ($KINDS) ==="
  "$PIT_BIN" equivalents "$SCRIPT_DIR/$t" --kinds "$KINDS" --json > "$OUT_DIR/$stem.equivalents.json"

  if [[ "$SKIP_RUN" == "1" ]]; then
    echo "=== [$stem] run skipped (SKIP_RUN=1) ==="
    continue
  fi

  echo "=== [$stem] run ($KINDS, jobs=$JOBS, stage=tools/dwg) ==="
  set +e
  (
    cd "$SCRIPT_DIR"
    "$PIT_BIN" run \
      --target "$t" \
      --build-cmd "$BUILD_CMD" \
      --test-cmd "$TEST_CMD" \
      --stage-dir "." \
      --stage-exclude "bob_cad3d.wasm,bob-dwg-viewer.html,README.md,pit_dwg.sh,bench_dwg.mjs,bench_dwg.sh,dwg_to_rulite.mjs,tcvn3.mjs,test-dwg-leaves.mut" \
      --jobs "$JOBS" \
      --timeout "$TIMEOUT" \
      --kinds "$KINDS" \
      --prune-equivalents \
      --min-score "$MIN_SCORE" \
      --schema v3 \
      --json "$OUT_DIR/$stem.v3.json" \
      --md "$OUT_DIR/$stem.md" \
      --html "$OUT_DIR/$stem.html" \
      --quiet
  )
  rc=$?
  set -e

  if [[ "$rc" -eq 1 ]]; then
    echo "ERROR: alien-pit run failed (rc=1) for $t" >&2
    exit 1
  elif [[ "$rc" -eq 2 ]]; then
    echo "WARN: alien-pit quality gate failed (rc=2) for $t (min_score=$MIN_SCORE)" >&2
    GATE_RC=2
  fi
done

if [[ "$SKIP_RUN" != "1" ]]; then
  echo ""
  echo "=== Summary ==="
  node -e '
const fs = require("fs");
const path = require("path");
const outDir = process.argv[1];
const kinds = process.argv[2];
const targets = ["rulc1_codec", "zone_map", "cad3d_math", "studio_templates", "kiri_slice", "cam_gcode"];
const rows = [];
let totGen = 0, totEq = 0, totKilled = 0, totTimeout = 0, totSurvived = 0, totUnv = 0, totNoCov = 0;
for (const stem of targets) {
  const v3Path = path.join(outDir, stem + ".v3.json");
  if (!fs.existsSync(v3Path)) continue;
  const r = JSON.parse(fs.readFileSync(v3Path, "utf8"));
  const scan = JSON.parse(fs.readFileSync(path.join(outDir, stem + ".scan.json"), "utf8"));
  const eq = JSON.parse(fs.readFileSync(path.join(outDir, stem + ".equivalents.json"), "utf8"));
  const gen = scan.total ?? 0;
  const eqP = r.equivalent_pruned ?? eq.total ?? 0;
  const k = r.killed ?? 0;
  const to = r.timeout ?? 0;
  const s = r.survived ?? 0;
  const u = r.unviable ?? 0;
  const nc = r.no_coverage ?? 0;
  const score = r.score_bps ?? r.mutation_score_bps ?? 0;
  rows.push({
    module: stem + ".aln",
    kinds,
    generated: gen,
    equivalent_pruned: eqP,
    killed: k,
    timeout: to,
    survived: s,
    unviable: u,
    no_coverage: nc,
    mutation_score_bps: score,
    mutation_score_pct: Number((score / 100).toFixed(2)),
    viable: k + to + s,
    all_unviable: Boolean(r.all_unviable),
    elapsed_ms: r.elapsed_ms ?? null,
    surviving_count: Array.isArray(r.survived_mutants) ? r.survived_mutants.length : s
  });
  totGen += gen; totEq += eqP; totKilled += k; totTimeout += to;
  totSurvived += s; totUnv += u; totNoCov += nc;
}
const viable = totKilled + totTimeout + totSurvived;
const aggBps = viable > 0 ? Math.floor(((totKilled + totTimeout) * 10000) / viable) : 0;
const summary = {
  schema: "bob-dwg-pit-summary/v1",
  tool: "alien-pit v2.0.0",
  kinds,
  modules: rows,
  totals: {
    generated: totGen,
    equivalent_pruned: totEq,
    killed: totKilled,
    timeout: totTimeout,
    survived: totSurvived,
    unviable: totUnv,
    no_coverage: totNoCov,
    viable,
    mutation_score_bps: aggBps,
    mutation_score_pct: Number((aggBps / 100).toFixed(2))
  }
};
fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
const lines = [
  "# tools/dwg/ Leaf Library Mutation Summary (`alien-pit v2.0.0`, `--kinds " + kinds + "`)",
  "",
  "| Module | Generated | Eq Pruned | Killed | Timeout | Survived | Unviable | Viable | Score (bps) | Score (%) |",
  "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|"
];
for (const m of rows) {
  lines.push(`| \`${m.module}\` | ${m.generated} | ${m.equivalent_pruned} | ${m.killed} | ${m.timeout} | ${m.survived} | ${m.unviable} | ${m.viable} | ${m.mutation_score_bps} | ${m.mutation_score_pct.toFixed(2)}% |`);
}
lines.push(`| **Total** | **${totGen}** | **${totEq}** | **${totKilled}** | **${totTimeout}** | **${totSurvived}** | **${totUnv}** | **${viable}** | **${aggBps}** | **${(aggBps/100).toFixed(2)}%** |`);
fs.writeFileSync(path.join(outDir, "summary.md"), lines.join("\n") + "\n");
console.log(lines.join("\n"));
' "$OUT_DIR" "$KINDS"
fi

if [[ "$STRICT_GATE" == "1" && "$GATE_RC" -ne 0 ]]; then
  exit "$GATE_RC"
fi
exit 0
