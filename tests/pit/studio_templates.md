## Alien-PIT Mutation Report: `studio_templates.aln`

- **Mutation Score**: **99.06%** (9906/0 bps — PASS)
- **Total**: 853 | **Killed**: 845 | **Timeout**: 0 | **Survived**: 8 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 150304 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #43 | `template-emit-count` | L46:15 | `boundary` | `fx<=` -> `fx<` | `((or (fx<= n 0) (fx<= max-boxes 0)) 0)` | `--lines 46 --kinds boundary` |
| #46 | `template-emit-count` | L46:22 | `const_num` | `0` -> `1` | `((or (fx<= n 0) (fx<= max-boxes 0)) 0)` | `--lines 46 --kinds const_num` |
| #47 | `template-emit-count` | L46:26 | `boundary` | `fx<=` -> `fx<` | `((or (fx<= n 0) (fx<= max-boxes 0)) 0)` | `--lines 46 --kinds boundary` |
| #50 | `template-emit-count` | L46:41 | `const_num` | `0` -> `1` | `((or (fx<= n 0) (fx<= max-boxes 0)) 0)` | `--lines 46 --kinds const_num` |
| #53 | `template-emit-count` | L47:11 | `boundary` | `fx<` -> `fx<=` | `((fx< max-boxes n) max-boxes)` | `--lines 47 --kinds boundary` |
| #821 | `template-gen-into` | L223:11 | `branch` | `(fx<= lim 0)` -> `nil` | `(if (fx<= lim 0)` | `--lines 223 --kinds branch` |
| #822 | `template-gen-into` | L223:12 | `boundary` | `fx<=` -> `fx<` | `(if (fx<= lim 0)` | `--lines 223 --kinds boundary` |
| #825 | `template-gen-into` | L223:21 | `const_num` | `0` -> `1` | `(if (fx<= lim 0)` | `--lines 223 --kinds const_num` |
