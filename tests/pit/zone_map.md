## Alien-PIT Mutation Report: `zone_map.aln`

- **Mutation Score**: **97.04%** (9704/0 bps — PASS)
- **Total**: 169 | **Killed**: 164 | **Timeout**: 0 | **Survived**: 5 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 21270 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #45 | `prim-bbox-hit-p` | L78:54 | `arith` | `f64+` -> `f64-` | `(bbox-overlap-p (f64- px0 px1) (f64- py0 px1) (f64+ px0 px1) (f64+ py0 px1) vx0 vy0 vx1 vy1)` | `--lines 78 --kinds arith` |
| #49 | `read-tiles-header` | L83:9 | `branch` | `(fx< (len ibuf) 44)` -> `nil` | `(if (fx< (len ibuf) 44)` | `--lines 83 --kinds branch` |
| #72 | `read-tiles-header` | L91:29 | `const_num` | `0` -> `1` | `(if (and (fx> trows 0) (fx>= nt 0) (fx>= (len ibuf) (fx+ 44 (fx* nt 40))))` | `--lines 91 --kinds const_num` |
| #105 | `read-tile-entry` | L98:32 | `arith` | `fx+` -> `fx-` | `(if (or (fx< ti 0) (fx> (fx+ off 40) (len ibuf)))` | `--lines 98 --kinds arith` |
| #141 | `zone-skip-pct` | L128:22 | `const_num` | `0` -> `1` | `(if (fx> total 0)` | `--lines 128 --kinds const_num` |
