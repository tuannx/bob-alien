## Alien-PIT Mutation Report: `cam_gcode.aln`

- **Mutation Score**: **90.70%** (9070/0 bps — PASS)
- **Total**: 409 | **Killed**: 371 | **Timeout**: 0 | **Survived**: 38 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 342851 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #28 | `ceil-pos` | L68:9 | `branch` | `(or (not (finite-p x)) (not (f64> x 0.0)))` -> `nil` | `(if (or (not (finite-p x)) (not (f64> x 0.0)))` | `--lines 68 --kinds branch` |
| #29 | `ceil-pos` | L68:10 | `cond_neg` | `or` -> `and` | `(if (or (not (finite-p x)) (not (f64> x 0.0)))` | `--lines 68 --kinds cond_neg` |
| #35 | `ceil-pos` | L68:45 | `float_const` | `0.0` -> `1.0` | `(if (or (not (finite-p x)) (not (f64> x 0.0)))` | `--lines 68 --kinds float_const` |
| #36 | `ceil-pos` | L69:7 | `const_num` | `0` -> `1` | `0` | `--lines 69 --kinds const_num` |
| #47 | `i64-quot` | L74:9 | `branch` | `(fx= b 0)` -> `nil` | `(if (fx= b 0) 0 (let ((q (/ a b))) (if (fixnump q) q 0))))` | `--lines 74 --kinds branch` |
| #49 | `i64-quot` | L74:16 | `const_num` | `0` -> `1` | `(if (fx= b 0) 0 (let ((q (/ a b))) (if (fixnump q) q 0))))` | `--lines 74 --kinds const_num` |
| #50 | `i64-quot` | L74:19 | `const_num` | `0` -> `1` | `(if (fx= b 0) 0 (let ((q (/ a b))) (if (fixnump q) q 0))))` | `--lines 74 --kinds const_num` |
| #52 | `i64-quot` | L74:58 | `const_num` | `0` -> `1` | `(if (fx= b 0) 0 (let ((q (/ a b))) (if (fixnump q) q 0))))` | `--lines 74 --kinds const_num` |
| #85 | `aabb-include-seg` | L93:18 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(let* ((dx (f64- x1 x0))` | `--lines 93 --kinds arg_swap` |
| #87 | `aabb-include-seg` | L94:18 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(dy (f64- y1 y0))` | `--lines 94 --kinds arg_swap` |
| #91 | `aabb-include-seg` | L96:27 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 96 --kinds branch` |
| #114 | `aabb-include-seg` | L102:19 | `arith` | `f64*` -> `f64/` | `(px (f64* uy -1.0))` | `--lines 102 --kinds arith` |
| #119 | `aabb-include-seg` | L106:20 | `arith` | `f64-` -> `f64+` | `(c0x (f64- ax (f64* px ht))) (c0y (f64- y0 (f64* py ht)))` | `--lines 106 --kinds arith` |
| #121 | `aabb-include-seg` | L106:29 | `arith` | `f64*` -> `f64/` | `(c0x (f64- ax (f64* px ht))) (c0y (f64- y0 (f64* py ht)))` | `--lines 106 --kinds arith` |
| #128 | `aabb-include-seg` | L107:49 | `arith` | `f64-` -> `f64+` | `(c1x (f64- bx (f64* px ht))) (c1y (f64- y1 (f64* py ht)))` | `--lines 107 --kinds arith` |
| #131 | `aabb-include-seg` | L108:20 | `arith` | `f64+` -> `f64-` | `(c2x (f64+ bx (f64* px ht))) (c2y (f64+ y1 (f64* py ht)))` | `--lines 108 --kinds arith` |
| #132 | `aabb-include-seg` | L108:29 | `arith` | `f64*` -> `f64/` | `(c2x (f64+ bx (f64* px ht))) (c2y (f64+ y1 (f64* py ht)))` | `--lines 108 --kinds arith` |
| #137 | `aabb-include-seg` | L109:49 | `arith` | `f64+` -> `f64-` | `(c3x (f64+ ax (f64* px ht))) (c3y (f64+ y0 (f64* py ht)))` | `--lines 109 --kinds arith` |
| #144 | `auto-center-dx` | L127:9 | `branch` | `(aabb3-ok b)` -> `t` | `(if (aabb3-ok b) (f64* (f64+ (aabb3-min-x b) (aabb3-max-x b)) -0.5) 0.0))` | `--lines 127 --kinds branch` |
| #151 | `auto-center-dy` | L131:9 | `branch` | `(aabb3-ok b)` -> `t` | `(if (aabb3-ok b) (f64* (f64+ (aabb3-min-y b) (aabb3-max-y b)) -0.5) 0.0))` | `--lines 131 --kinds branch` |
| #158 | `drop-z0-dz` | L135:9 | `branch` | `(aabb3-ok b)` -> `t` | `(if (aabb3-ok b) (f64* (aabb3-min-z b) -1.0) 0.0))` | `--lines 135 --kinds branch` |
| #160 | `drop-z0-dz` | L135:23 | `arith` | `f64*` -> `f64/` | `(if (aabb3-ok b) (f64* (aabb3-min-z b) -1.0) 0.0))` | `--lines 135 --kinds arith` |
| #164 | `rotate-90-z-x` | L139:20 | `arith` | `f64*` -> `f64/` | `(let ((_x x)) (f64* y -1.0)))` | `--lines 139 --kinds arith` |
| #191 | `scale-to-bed` | L151:19 | `arith` | `f64-` -> `f64+` | `(sx (f64- (aabb3-max-x b) (aabb3-min-x b)))` | `--lines 151 --kinds arith` |
| #196 | `scale-to-bed` | L154:13 | `branch` | `(or (not (f64> usable 0.0)) (not (f64> span 0.0)))` -> `nil` | `(if (or (not (f64> usable 0.0)) (not (f64> span 0.0)))` | `--lines 154 --kinds branch` |
| #197 | `scale-to-bed` | L154:14 | `cond_neg` | `or` -> `and` | `(if (or (not (f64> usable 0.0)) (not (f64> span 0.0)))` | `--lines 154 --kinds cond_neg` |
| #225 | `pack-grid-cols` | L162:30 | `boundary` | `fx<` -> `fx<=` | `((fx> req-cols 0) (if (fx< req-cols n) req-cols n))` | `--lines 162 --kinds boundary` |
| #229 | `pack-grid-cols` | L164:16 | `branch` | `(fx<= c 0)` -> `nil` | `(if (fx<= c 0) 1 c)))))` | `--lines 164 --kinds branch` |
| #230 | `pack-grid-cols` | L164:17 | `boundary` | `fx<=` -> `fx<` | `(if (fx<= c 0) 1 c)))))` | `--lines 164 --kinds boundary` |
| #233 | `pack-grid-cols` | L164:24 | `const_num` | `0` -> `1` | `(if (fx<= c 0) 1 c)))))` | `--lines 164 --kinds const_num` |
| #234 | `pack-grid-cols` | L164:27 | `const_num` | `1` -> `0` | `(if (fx<= c 0) 1 c)))))` | `--lines 164 --kinds const_num` |
| #235 | `pack-grid-cols` | L164:27 | `incr_decr` | `1` -> `2` | `(if (fx<= c 0) 1 c)))))` | `--lines 164 --kinds incr_decr` |
| #243 | `pack-sheet-dims` | L168:21 | `const_num` | `0` -> `1` | `(if (or (fx<= n 0) (not (finite-p cell-w)) (not (finite-p cell-h)) (not (finite-p gap))` | `--lines 168 --kinds const_num` |
| #312 | `tab-count-clamp` | L193:9 | `boundary` | `fx<` -> `fx<=` | `((fx< count 0) 0)` | `--lines 193 --kinds boundary` |
| #315 | `tab-count-clamp` | L193:19 | `const_num` | `0` -> `1` | `((fx< count 0) 0)` | `--lines 193 --kinds const_num` |
| #318 | `tab-count-clamp` | L194:9 | `boundary` | `fx>` -> `fx>=` | `((fx> count 8) 8)` | `--lines 194 --kinds boundary` |
| #327 | `tab-center-at` | L200:16 | `boundary` | `fx<=` -> `fx<` | `(if (or (fx<= n 0) (fx< idx 0) (fx>= idx n)` | `--lines 200 --kinds boundary` |
| #369 | `kerf-half-offset` | L218:25 | `arith` | `f64*` -> `f64/` | `(if outside hw (f64* hw -1.0)))))` | `--lines 218 --kinds arith` |
