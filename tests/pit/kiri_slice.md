## Alien-PIT Mutation Report: `kiri_slice.aln`

- **Mutation Score**: **88.04%** (8804/0 bps — PASS)
- **Total**: 669 | **Killed**: 587 | **Timeout**: 2 | **Survived**: 80 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 259003 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #29 | `box-valid-for-slice-p` | L46:18 | `float_const` | `0.0` -> `1.0` | `(f64> h 0.0) (f64> t0 0.0)))` | `--lines 46 --kinds float_const` |
| #71 | `box-perim-units` | L62:18 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(let* ((dx (f64- x1 x0))` | `--lines 62 --kinds arg_swap` |
| #73 | `box-perim-units` | L63:18 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(dy (f64- y1 y0))` | `--lines 63 --kinds arg_swap` |
| #77 | `box-perim-units` | L65:27 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 65 --kinds branch` |
| #101 | `dist-2d` | L72:16 | `arg_swap` | `(f64- bx ax)` -> `(f64- ax bx)` | `(let* ((dx (f64- bx ax))` | `--lines 72 --kinds arg_swap` |
| #103 | `dist-2d` | L73:16 | `arg_swap` | `(f64- by ay)` -> `(f64- ay by)` | `(dy (f64- by ay))` | `--lines 73 --kinds arg_swap` |
| #107 | `dist-2d` | L75:11 | `branch` | `(f64> d2 0.0)` -> `t` | `(if (f64> d2 0.0) (f64sqrt d2) 0.0)))` | `--lines 75 --kinds branch` |
| #112 | `dist-2d` | L75:20 | `float_const` | `0.0` -> `1.0` | `(if (f64> d2 0.0) (f64sqrt d2) 0.0)))` | `--lines 75 --kinds float_const` |
| #127 | `slice-args-ok-p` | L81:49 | `float_const` | `0.0` -> `1.0` | `(f64-finite-p scale-mm) (f64> scale-mm 0.0)` | `--lines 81 --kinds float_const` |
| #131 | `slice-args-ok-p` | L82:55 | `float_const` | `0.0` -> `1.0` | `(f64-finite-p feed-mm-min) (f64> feed-mm-min 0.0)))` | `--lines 82 --kinds float_const` |
| #134 | `f64-ceil-i64` | L86:9 | `branch` | `(or (not (f64-finite-p x)) (f64<= x 0.0))` -> `nil` | `(if (or (not (f64-finite-p x)) (f64<= x 0.0))` | `--lines 86 --kinds branch` |
| #135 | `f64-ceil-i64` | L86:10 | `cond_neg` | `or` -> `and` | `(if (or (not (f64-finite-p x)) (f64<= x 0.0))` | `--lines 86 --kinds cond_neg` |
| #137 | `f64-ceil-i64` | L86:37 | `boundary` | `f64<=` -> `f64<` | `(if (or (not (f64-finite-p x)) (f64<= x 0.0))` | `--lines 86 --kinds boundary` |
| #165 | `calc-layer-count` | L95:52 | `float_const` | `0.0` -> `1.0` | `(f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0) (f64< max-z min-z))` | `--lines 95 --kinds float_const` |
| #183 | `calc-layer-count` | L99:33 | `const_num` | `0` -> `1` | `(cnt (if (fx<= raw 0) 1 raw)))` | `--lines 99 --kinds const_num` |
| #188 | `calc-layer-count` | L100:14 | `boundary` | `fx>` -> `fx>=` | `(if (fx> cnt 10000) 10000 cnt))))` | `--lines 100 --kinds boundary` |
| #198 | `layer-z-at` | L105:44 | `boundary` | `f64<=` -> `f64<` | `(not (f64-finite-p scale-mm)) (f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0))` | `--lines 105 --kinds boundary` |
| #201 | `layer-z-at` | L105:61 | `float_const` | `0.0` -> `1.0` | `(not (f64-finite-p scale-mm)) (f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0))` | `--lines 105 --kinds float_const` |
| #205 | `layer-z-at` | L105:82 | `float_const` | `0.0` -> `1.0` | `(not (f64-finite-p scale-mm)) (f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0))` | `--lines 105 --kinds float_const` |
| #216 | `box-layer-hits` | L113:14 | `boundary` | `fx<=` -> `fx<` | `(if (or (fx<= total-layers 0) (f64<= h 0.0)` | `--lines 113 --kinds boundary` |
| #219 | `box-layer-hits` | L113:32 | `const_num` | `0` -> `1` | `(if (or (fx<= total-layers 0) (f64<= h 0.0)` | `--lines 113 --kinds const_num` |
| #220 | `box-layer-hits` | L113:36 | `boundary` | `f64<=` -> `f64<` | `(if (or (fx<= total-layers 0) (f64<= h 0.0)` | `--lines 113 --kinds boundary` |
| #227 | `box-layer-hits` | L114:31 | `float_const` | `0.0` -> `1.0` | `(f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0)` | `--lines 114 --kinds float_const` |
| #228 | `box-layer-hits` | L114:37 | `boundary` | `f64<=` -> `f64<` | `(f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0)` | `--lines 114 --kinds boundary` |
| #231 | `box-layer-hits` | L114:52 | `float_const` | `0.0` -> `1.0` | `(f64<= layer-h-mm 0.0) (f64<= scale-mm 0.0)` | `--lines 114 --kinds float_const` |
| #239 | `box-layer-hits` | L119:40 | `float_const` | `0.01` -> `0.0` | `(z1 (f64+ z0 (clamp-f64 h 0.01 500.0)))` | `--lines 119 --kinds float_const` |
| #256 | `box-layer-hits` | L123:22 | `branch` | `(fx< k0-raw 0)` -> `nil` | `(k0 (if (fx< k0-raw 0) 0 k0-raw))` | `--lines 123 --kinds branch` |
| #257 | `box-layer-hits` | L123:23 | `boundary` | `fx<` -> `fx<=` | `(k0 (if (fx< k0-raw 0) 0 k0-raw))` | `--lines 123 --kinds boundary` |
| #260 | `box-layer-hits` | L123:34 | `const_num` | `0` -> `1` | `(k0 (if (fx< k0-raw 0) 0 k0-raw))` | `--lines 123 --kinds const_num` |
| #261 | `box-layer-hits` | L123:37 | `const_num` | `0` -> `1` | `(k0 (if (fx< k0-raw 0) 0 k0-raw))` | `--lines 123 --kinds const_num` |
| #263 | `box-layer-hits` | L124:26 | `branch` | `(f64< hi-f 0.0)` -> `nil` | `(k1-raw (if (f64< hi-f 0.0) -1 (f64->int hi-f)))` | `--lines 124 --kinds branch` |
| #269 | `box-layer-hits` | L124:42 | `incr_decr` | `-1` -> `-2` | `(k1-raw (if (f64< hi-f 0.0) -1 (f64->int hi-f)))` | `--lines 124 --kinds incr_decr` |
| #272 | `box-layer-hits` | L125:23 | `boundary` | `fx>=` -> `fx>` | `(k1 (if (fx>= k1-raw total-layers) (fx- total-layers 1) k1-raw)))` | `--lines 125 --kinds boundary` |
| #296 | `calc-filament-m` | L132:14 | `boundary` | `f64<=` -> `f64<` | `(f64<= cut-mm 0.0) (f64<= layer-h-mm 0.0))` | `--lines 132 --kinds boundary` |
| #299 | `calc-filament-m` | L132:27 | `float_const` | `0.0` -> `1.0` | `(f64<= cut-mm 0.0) (f64<= layer-h-mm 0.0))` | `--lines 132 --kinds float_const` |
| #300 | `calc-filament-m` | L132:33 | `boundary` | `f64<=` -> `f64<` | `(f64<= cut-mm 0.0) (f64<= layer-h-mm 0.0))` | `--lines 132 --kinds boundary` |
| #321 | `calc-time-s` | L140:65 | `float_const` | `0.0` -> `1.0` | `(not (f64-finite-p feed-mm-min)) (f64<= feed-mm-min 0.0))` | `--lines 140 --kinds float_const` |
| #328 | `calc-time-s` | L142:34 | `float_const` | `0.0` -> `1.0` | `(let* ((c (if (f64> cut-mm 0.0) cut-mm 0.0))` | `--lines 142 --kinds float_const` |
| #335 | `calc-time-s` | L143:38 | `float_const` | `0.0` -> `1.0` | `(tr (if (f64> travel-mm 0.0) travel-mm 0.0))` | `--lines 143 --kinds float_const` |
| #348 | `put-seg` | L151:9 | `branch` | `(or (fx< idx 0) (fx>= idx max-segs))` -> `nil` | `(if (or (fx< idx 0) (fx>= idx max-segs))` | `--lines 151 --kinds branch` |
| #349 | `put-seg` | L151:10 | `cond_neg` | `or` -> `and` | `(if (or (fx< idx 0) (fx>= idx max-segs))` | `--lines 151 --kinds cond_neg` |
| #354 | `put-seg` | L151:26 | `boundary` | `fx>=` -> `fx>` | `(if (or (fx< idx 0) (fx>= idx max-segs))` | `--lines 151 --kinds boundary` |
| #381 | `slice-box-contour-count` | L165:30 | `boundary` | `fx>=` -> `fx>` | `(if (or (fx< seg-idx 0) (fx>= seg-idx max-segs)` | `--lines 165 --kinds boundary` |
| #391 | `slice-box-contour-count` | L170:14 | `boundary` | `fx<` -> `fx<=` | `(if (fx< room 4) room 4))))` | `--lines 170 --kinds boundary` |
| #394 | `slice-box-contour-count` | L170:23 | `incr_decr` | `4` -> `5` | `(if (fx< room 4) room 4))))` | `--lines 170 --kinds incr_decr` |
| #402 | `slice-box-contour-into` | L176:86 | `const_num` | `0` -> `1` | `(if (fx<= (slice-box-contour-count x0 y0 x1 y1 z0 h t0 z-plane seg-idx max-segs) 0)` | `--lines 176 --kinds const_num` |
| #410 | `slice-box-contour-into` | L181:27 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 181 --kinds branch` |
| #415 | `slice-box-contour-into` | L181:38 | `float_const` | `0.0` -> `1.0` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 181 --kinds float_const` |
| #431 | `slice-box-contour-into` | L186:19 | `arith` | `f64*` -> `f64/` | `(px (f64* uy -1.0))` | `--lines 186 --kinds arith` |
| #464 | `count-axis-lines` | L203:9 | `branch` | `(or (f64<= sp 0.0) (f64<= half 0.0))` -> `nil` | `(if (or (f64<= sp 0.0) (f64<= half 0.0))` | `--lines 203 --kinds branch` |
| #465 | `count-axis-lines` | L203:10 | `cond_neg` | `or` -> `and` | `(if (or (f64<= sp 0.0) (f64<= half 0.0))` | `--lines 203 --kinds cond_neg` |
| #466 | `count-axis-lines` | L203:14 | `boundary` | `f64<=` -> `f64<` | `(if (or (f64<= sp 0.0) (f64<= half 0.0))` | `--lines 203 --kinds boundary` |
| #470 | `count-axis-lines` | L203:29 | `boundary` | `f64<=` -> `f64<` | `(if (or (f64<= sp 0.0) (f64<= half 0.0))` | `--lines 203 --kinds boundary` |
| #474 | `count-axis-lines` | L204:7 | `const_num` | `0` -> `1` | `0` | `--lines 204 --kinds const_num` |
| #480 | `count-axis-lines` | L208:28 | `branch` | `(fx<= k 1)` -> `nil` | `(interior (if (fx<= k 1) 0 (fx- k 1))))` | `--lines 208 --kinds branch` |
| #481 | `count-axis-lines` | L208:29 | `boundary` | `fx<=` -> `fx<` | `(interior (if (fx<= k 1) 0 (fx- k 1))))` | `--lines 208 --kinds boundary` |
| #484 | `count-axis-lines` | L208:36 | `const_num` | `1` -> `0` | `(interior (if (fx<= k 1) 0 (fx- k 1))))` | `--lines 208 --kinds const_num` |
| #493 | `count-axis-lines` | L209:14 | `boundary` | `fx>` -> `fx>=` | `(if (fx> interior 256) 256 interior))))` | `--lines 209 --kinds boundary` |
| #500 | `slice-box-infill-count` | L215:14 | `boundary` | `fx<=` -> `fx<` | `(if (or (fx<= max-segs 0)` | `--lines 215 --kinds boundary` |
| #503 | `slice-box-infill-count` | L215:28 | `const_num` | `0` -> `1` | `(if (or (fx<= max-segs 0)` | `--lines 215 --kinds const_num` |
| #505 | `slice-box-infill-count` | L216:43 | `boundary` | `f64<=` -> `f64<` | `(not (f64-finite-p spacing)) (f64<= spacing 0.0)` | `--lines 216 --kinds boundary` |
| #513 | `slice-box-infill-count` | L220:18 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(let* ((dx (f64- x1 x0))` | `--lines 220 --kinds arg_swap` |
| #515 | `slice-box-infill-count` | L221:18 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(dy (f64- y1 y0))` | `--lines 221 --kinds arg_swap` |
| #519 | `slice-box-infill-count` | L223:27 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 223 --kinds branch` |
| #539 | `slice-box-infill-count` | L230:14 | `boundary` | `fx>` -> `fx>=` | `(if (fx> tot max-segs) max-segs tot))))` | `--lines 230 --kinds boundary` |
| #545 | `emit-infill-u` | L237:10 | `cond_neg` | `or` -> `and` | `(if (or (fx> k nu) (fx>= idx lim))` | `--lines 237 --kinds cond_neg` |
| #546 | `emit-infill-u` | L237:14 | `boundary` | `fx>` -> `fx>=` | `(if (or (fx> k nu) (fx>= idx lim))` | `--lines 237 --kinds boundary` |
| #549 | `emit-infill-u` | L237:25 | `boundary` | `fx>=` -> `fx>` | `(if (or (fx> k nu) (fx>= idx lim))` | `--lines 237 --kinds boundary` |
| #553 | `emit-infill-u` | L239:24 | `arith` | `f64*` -> `f64/` | `(let* ((u (f64+ (f64* hl -1.0) (f64* (f64 k) sp)))` | `--lines 239 --kinds arith` |
| #576 | `emit-infill-v` | L252:10 | `cond_neg` | `or` -> `and` | `(if (or (fx> k nv) (fx>= idx lim))` | `--lines 252 --kinds cond_neg` |
| #580 | `emit-infill-v` | L252:25 | `boundary` | `fx>=` -> `fx>` | `(if (or (fx> k nv) (fx>= idx lim))` | `--lines 252 --kinds boundary` |
| #584 | `emit-infill-v` | L254:24 | `arith` | `f64*` -> `f64/` | `(let* ((v (f64+ (f64* ht -1.0) (f64* (f64 k) sp)))` | `--lines 254 --kinds arith` |
| #612 | `slice-box-infill-into` | L266:30 | `boundary` | `fx>=` -> `fx>` | `(if (or (fx< seg-idx 0) (fx>= seg-idx max-segs)` | `--lines 266 --kinds boundary` |
| #616 | `slice-box-infill-into` | L267:43 | `boundary` | `f64<=` -> `f64<` | `(not (f64-finite-p spacing)) (f64<= spacing 0.0)` | `--lines 267 --kinds boundary` |
| #629 | `slice-box-infill-into` | L274:27 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 274 --kinds branch` |
| #634 | `slice-box-infill-into` | L274:38 | `float_const` | `0.0` -> `1.0` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 274 --kinds float_const` |
| #642 | `slice-box-infill-into` | L276:43 | `float_const` | `0.005` -> `0.0` | `(ht (clamp-f64 (f64* t0 0.5) 0.005 50.0))` | `--lines 276 --kinds float_const` |
| #652 | `slice-box-infill-into` | L280:19 | `arith` | `f64*` -> `f64/` | `(px (f64* uy -1.0))` | `--lines 280 --kinds arith` |
| #664 | `slice-box-infill-into` | L288:13 | `branch` | `(fx>= after-u max-segs)` -> `nil` | `(if (fx>= after-u max-segs)` | `--lines 288 --kinds branch` |
| #665 | `slice-box-infill-into` | L288:14 | `boundary` | `fx>=` -> `fx>` | `(if (fx>= after-u max-segs)` | `--lines 288 --kinds boundary` |
