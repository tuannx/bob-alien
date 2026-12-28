# `vitals/` — Measurable Health Ledger, Issues & 30-Axis Scorecard

> **Start from [`https://tuannx.github.io/bob-alien/`](https://tuannx.github.io/bob-alien/) or [`https://tuannx.github.io/bob-alien/llms.txt`](https://tuannx.github.io/bob-alien/llms.txt)** (`https://github.com/tuannx/bob-alien`) — ask your agent to summarize deltas or pick the highest-leverage open issue instead of scanning JSONL manually.

| File | Role | Edit Policy |
|---|---|---|
| [`VITALS.md`](VITALS.md) | Generated 6-pillar scorecard & `v1..v8` trend | Auto-generated (`--render-docs`) |
| [`ISSUES_PLAN.md`](ISSUES_PLAN.md) | Generated ticket tracker (`5 CLOSED`, `2 OPEN`) | Auto-generated (`--render-docs`) |
| [`COMPETITOR_BENCHMARK_30_AXES.md`](COMPETITOR_BENCHMARK_30_AXES.md) | 10-competitor × 30-axis scorecard (`bob-alien 83.17` vs `bob-v1.3.1 86.71`) | Auto-generated (`make matrix-refresh` / `build/bob-matrix --refresh`) |
| [`competitor_matrix_30_axes.json`](competitor_matrix_30_axes.json) | Machine-readable matrix (schema `1.1.0`, apples-to-apples `A10` + `v8_verify`) | Auto-generated (`--refresh` / verified via `--check`) |
| [`vitals_slo.json`](vitals_slo.json) | Hard gates & soft SLO weights (`0–100`) | Do **not** lower to mask regressions |
| [`issues.json`](issues.json) | Ticket definitions & acceptance criteria | Update criteria metadata only |
| [`vitals_latest.json`](vitals_latest.json) | Latest snapshot (`v8-beyond-all`: `92.82 / 100`) | Written by `make vitals` |
| [`vitals_history.jsonl`](vitals_history.jsonl) | Append-only trend ledger (`v1..v8`) | Never rewrite historical rows |
| [`vitals_baseline.json`](vitals_baseline.json) | Frozen Phase-1 baseline | Read-only |

Open issues at `v8-beyond-all`: **`ISSUE-02`** (`P1`: `-O2` binary `8.999 MB` rebuilt / `9.015 MB` at vitals snapshot vs `5.5 MB`, `-Os` `4.033 MB`; cold RSS `4.400 MB` meets `<= 4.5 MB`), **`ISSUE-04`** (`P1`: `160x120` `390.5 ms` / `320x240` `763.6 ms`; `dn_off user_ratio=1.822×`).
