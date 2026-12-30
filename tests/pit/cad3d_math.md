## Alien-PIT Mutation Report: `cad3d_math.aln`

- **Mutation Score**: **87.56%** (8756/0 bps — PASS)
- **Total**: 563 | **Killed**: 493 | **Timeout**: 0 | **Survived**: 70 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 92162 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #7 | `f64-abs` | L57:51 | `arith` | `f64*` -> `f64/` | `(def f64-abs ((x f64)) -> f64 (if (f64< x 0.0) (f64* x -1.0) x))` | `--lines 57 --kinds arith` |
| #24 | `cad-sqrt` | L65:31 | `boundary` | `f64<=` -> `f64<` | `(if (or (not (f64= x x)) (f64<= x 0.0)) 0.0 (f64sqrt x)))` | `--lines 65 --kinds boundary` |
| #27 | `cad-sqrt` | L65:39 | `float_const` | `0.0` -> `1.0` | `(if (or (not (f64= x x)) (f64<= x 0.0)) 0.0 (f64sqrt x)))` | `--lines 65 --kinds float_const` |
| #37 | `wall-geom-from-seg` | L74:25 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 74 --kinds branch` |
| #42 | `wall-geom-from-seg` | L74:36 | `float_const` | `0.0` -> `1.0` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 74 --kinds float_const` |
| #61 | `wall-geom-from-seg` | L81:17 | `arith` | `f64*` -> `f64/` | `(px (f64* uy -1.0))` | `--lines 81 --kinds arith` |
| #69 | `wall-geom-from-seg` | L88:18 | `arith` | `f64*` -> `f64/` | `(c0z (f64* (f64- ay (f64* py ht)) -1.0))` | `--lines 88 --kinds arith` |
| #77 | `wall-geom-from-seg` | L90:18 | `arith` | `f64*` -> `f64/` | `(c1z (f64* (f64- by (f64* py ht)) -1.0))` | `--lines 90 --kinds arith` |
| #84 | `wall-geom-from-seg` | L92:18 | `arith` | `f64*` -> `f64/` | `(c2z (f64* (f64+ by (f64* py ht)) -1.0))` | `--lines 92 --kinds arith` |
| #90 | `wall-geom-from-seg` | L94:18 | `arith` | `f64*` -> `f64/` | `(c3z (f64* (f64+ ay (f64* py ht)) -1.0)))` | `--lines 94 --kinds arith` |
| #94 | `wall-geom-from-seg` | L96:23 | `arith` | `f64*` -> `f64/` | `(f64* px -1.0) py px (f64* py -1.0)` | `--lines 96 --kinds arith` |
| #96 | `wall-geom-from-seg` | L96:44 | `arith` | `f64*` -> `f64/` | `(f64* px -1.0) py px (f64* py -1.0)` | `--lines 96 --kinds arith` |
| #98 | `wall-geom-from-seg` | L97:23 | `arith` | `f64*` -> `f64/` | `(f64* ux -1.0) uy ux (f64* uy -1.0))))` | `--lines 97 --kinds arith` |
| #100 | `wall-geom-from-seg` | L97:44 | `arith` | `f64*` -> `f64/` | `(f64* ux -1.0) uy ux (f64* uy -1.0))))` | `--lines 97 --kinds arith` |
| #107 | `wall-volume` | L103:16 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(dx (f64- x1 x0))` | `--lines 103 --kinds arg_swap` |
| #109 | `wall-volume` | L104:16 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(dy (f64- y1 y0))` | `--lines 104 --kinds arg_swap` |
| #113 | `wall-volume` | L106:25 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 106 --kinds branch` |
| #206 | `ray-hit-box` | L137:25 | `branch` | `(f64> len2 0.0)` -> `t` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 137 --kinds branch` |
| #211 | `ray-hit-box` | L137:36 | `float_const` | `0.0` -> `1.0` | `(seg-len (if (f64> len2 0.0) (f64sqrt len2) 0.0))` | `--lines 137 --kinds float_const` |
| #226 | `ray-hit-box` | L142:27 | `float_const` | `0.0` -> `1.0` | `(uy (if is-col 0.0 (f64/ wy seg-len)))` | `--lines 142 --kinds float_const` |
| #241 | `ray-hit-box` | L147:24 | `arith` | `f64*` -> `f64/` | `(rcy (f64- (f64* oz -1.0) cy))` | `--lines 147 --kinds arith` |
| #243 | `ray-hit-box` | L148:18 | `arith` | `f64*` -> `f64/` | `(dcy (f64* dz -1.0))` | `--lines 148 --kinds arith` |
| #245 | `ray-hit-box` | L149:18 | `arith` | `f64*` -> `f64/` | `(nuy (f64* uy -1.0))` | `--lines 149 --kinds arith` |
| #247 | `ray-hit-box` | L154:35 | `arith` | `f64*` -> `f64/` | `(tmin0 (slab-t0 lu du (f64* hl -1.0) hl 0.0))` | `--lines 154 --kinds arith` |
| #248 | `ray-hit-box` | L154:43 | `float_const` | `-1.0` -> `0.0` | `(tmin0 (slab-t0 lu du (f64* hl -1.0) hl 0.0))` | `--lines 154 --kinds float_const` |
| #250 | `ray-hit-box` | L155:35 | `arith` | `f64*` -> `f64/` | `(tmin1 (slab-t0 lv dv (f64* ht -1.0) ht tmin0))` | `--lines 155 --kinds arith` |
| #253 | `ray-hit-box` | L157:35 | `arith` | `f64*` -> `f64/` | `(tmax0 (slab-t1 lu du (f64* hl -1.0) hl 1000000000000.0))` | `--lines 157 --kinds arith` |
| #254 | `ray-hit-box` | L157:43 | `float_const` | `-1.0` -> `0.0` | `(tmax0 (slab-t1 lu du (f64* hl -1.0) hl 1000000000000.0))` | `--lines 157 --kinds float_const` |
| #256 | `ray-hit-box` | L158:35 | `arith` | `f64*` -> `f64/` | `(tmax1 (slab-t1 lv dv (f64* ht -1.0) ht tmax0))` | `--lines 158 --kinds arith` |
| #257 | `ray-hit-box` | L158:43 | `float_const` | `-1.0` -> `0.0` | `(tmax1 (slab-t1 lv dv (f64* ht -1.0) ht tmax0))` | `--lines 158 --kinds float_const` |
| #261 | `ray-hit-box` | L160:12 | `cond_neg` | `and` -> `or` | `(if (and (f64<= tmin2 tmax2) (f64>= tmax2 0.0)) tmin2 -1.0)))` | `--lines 160 --kinds cond_neg` |
| #272 | `shade-lambert-rgba` | L164:24 | `arith` | `f64*` -> `f64/` | `(let* ((dot (f64+ (f64* nx 0.45) (f64+ (f64* ny 0.80) (f64* nz 0.38))))` | `--lines 164 --kinds arith` |
| #273 | `shade-lambert-rgba` | L164:32 | `float_const` | `0.45` -> `0.0` | `(let* ((dot (f64+ (f64* nx 0.45) (f64+ (f64* ny 0.80) (f64* nz 0.38))))` | `--lines 164 --kinds float_const` |
| #290 | `shade-lambert-rgba` | L165:80 | `float_const` | `0.25` -> `0.0` | `(k (m3/m3-clamp (f64+ 0.42 (f64* (if (f64> dot 0.0) dot 0.0) 0.72)) 0.25 1.35))` | `--lines 165 --kinds float_const` |
| #320 | `snap-coord` | L182:22 | `boundary` | `f64>=` -> `f64>` | `(r (if (f64>= q 0.0) (f64+ q 0.5) (f64- q 0.5)))` | `--lines 182 --kinds boundary` |
| #337 | `valid-wall-p` | L194:18 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(let* ((dx (f64- x1 x0))` | `--lines 194 --kinds arg_swap` |
| #339 | `valid-wall-p` | L195:18 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(dy (f64- y1 y0))` | `--lines 195 --kinds arg_swap` |
| #368 | `obb-proj-rad` | L205:25 | `arith` | `f64+` -> `f64-` | `(dv (f64-abs (f64+ (f64* (f64* uy -1.0) nx) (f64* ux ny)))))` | `--lines 205 --kinds arith` |
| #370 | `obb-proj-rad` | L205:37 | `arith` | `f64*` -> `f64/` | `(dv (f64-abs (f64+ (f64* (f64* uy -1.0) nx) (f64* ux ny)))))` | `--lines 205 --kinds arith` |
| #371 | `obb-proj-rad` | L205:45 | `float_const` | `-1.0` -> `0.0` | `(dv (f64-abs (f64+ (f64* (f64* uy -1.0) nx) (f64* ux ny)))))` | `--lines 205 --kinds float_const` |
| #377 | `sat-axis-overlap-p` | L213:27 | `arith` | `f64+` -> `f64-` | `(let ((dist (f64-abs (f64+ (f64* dcx nx) (f64* dcy ny))))` | `--lines 213 --kinds arith` |
| #392 | `wall-overlap-p` | L226:33 | `float_const` | `0.01` -> `0.0` | `(ahh (m3/m3-clamp ah 0.01 500.0))` | `--lines 226 --kinds float_const` |
| #394 | `wall-overlap-p` | L227:33 | `float_const` | `0.01` -> `0.0` | `(bhh (m3/m3-clamp bh 0.01 500.0))` | `--lines 227 --kinds float_const` |
| #399 | `wall-overlap-p` | L230:21 | `branch` | `(f64> az0 bz0)` -> `nil` | `(zlo (if (f64> az0 bz0) az0 bz0))` | `--lines 230 --kinds branch` |
| #403 | `wall-overlap-p` | L231:21 | `branch` | `(f64< az1 bz1)` -> `t` | `(zhi (if (f64< az1 bz1) az1 bz1)))` | `--lines 231 --kinds branch` |
| #418 | `wall-overlap-p` | L235:22 | `arith` | `f64-` -> `f64+` | `(ady (f64- ay1 ay0))` | `--lines 235 --kinds arith` |
| #420 | `wall-overlap-p` | L236:24 | `arith` | `f64+` -> `f64-` | `(alen2 (f64+ (f64* adx adx) (f64* ady ady)))` | `--lines 236 --kinds arith` |
| #422 | `wall-overlap-p` | L236:45 | `arith` | `f64*` -> `f64/` | `(alen2 (f64+ (f64* adx adx) (f64* ady ady)))` | `--lines 236 --kinds arith` |
| #423 | `wall-overlap-p` | L237:26 | `branch` | `(f64> alen2 0.0)` -> `t` | `(alen (if (f64> alen2 0.0) (f64sqrt alen2) 0.0))` | `--lines 237 --kinds branch` |
| #424 | `wall-overlap-p` | L237:26 | `branch` | `(f64> alen2 0.0)` -> `nil` | `(alen (if (f64> alen2 0.0) (f64sqrt alen2) 0.0))` | `--lines 237 --kinds branch` |
| #427 | `wall-overlap-p` | L237:26 | `arg_swap` | `(f64> alen2 0.0)` -> `(f64> 0.0 alen2)` | `(alen (if (f64> alen2 0.0) (f64sqrt alen2) 0.0))` | `--lines 237 --kinds arg_swap` |
| #428 | `wall-overlap-p` | L237:38 | `float_const` | `0.0` -> `1.0` | `(alen (if (f64> alen2 0.0) (f64sqrt alen2) 0.0))` | `--lines 237 --kinds float_const` |
| #436 | `wall-overlap-p` | L239:49 | `float_const` | `0.005` -> `0.0` | `(aht0 (m3/m3-clamp (f64* at 0.5) 0.005 50.0))` | `--lines 239 --kinds float_const` |
| #438 | `wall-overlap-p` | L240:37 | `arith` | `f64*` -> `f64/` | `(ahl0 (if acol aht0 (f64* alen 0.5)))` | `--lines 240 --kinds arith` |
| #450 | `wall-overlap-p` | L245:45 | `arith` | `f64*` -> `f64/` | `(blen2 (f64+ (f64* bdx bdx) (f64* bdy bdy)))` | `--lines 245 --kinds arith` |
| #451 | `wall-overlap-p` | L246:26 | `branch` | `(f64> blen2 0.0)` -> `t` | `(blen (if (f64> blen2 0.0) (f64sqrt blen2) 0.0))` | `--lines 246 --kinds branch` |
| #456 | `wall-overlap-p` | L246:38 | `float_const` | `0.0` -> `1.0` | `(blen (if (f64> blen2 0.0) (f64sqrt blen2) 0.0))` | `--lines 246 --kinds float_const` |
| #464 | `wall-overlap-p` | L248:49 | `float_const` | `0.005` -> `0.0` | `(bht0 (m3/m3-clamp (f64* bt 0.5) 0.005 50.0))` | `--lines 248 --kinds float_const` |
| #475 | `wall-overlap-p` | L252:20 | `boundary` | `f64<=` -> `f64<` | `(if (or (f64<= ahl 0.0) (f64<= aht 0.0) (f64<= bhl 0.0) (f64<= bht 0.0))` | `--lines 252 --kinds boundary` |
| #483 | `wall-overlap-p` | L252:52 | `boundary` | `f64<=` -> `f64<` | `(if (or (f64<= ahl 0.0) (f64<= aht 0.0) (f64<= bhl 0.0) (f64<= bht 0.0))` | `--lines 252 --kinds boundary` |
| #506 | `wall-overlap-p` | L258:31 | `arg_swap` | `(f64- (f64+ bx0 bx1) (f64+ ax0 ax1))` -> `(f64- (f64+ ax0 ax1) (f64+ bx0 bx1))` | `(dcx (f64* (f64- (f64+ bx0 bx1) (f64+ ax0 ax1)) 0.5))` | `--lines 258 --kinds arg_swap` |
| #512 | `wall-overlap-p` | L259:31 | `arg_swap` | `(f64- (f64+ by0 by1) (f64+ ay0 ay1))` -> `(f64- (f64+ ay0 ay1) (f64+ by0 by1))` | `(dcy (f64* (f64- (f64+ by0 by1) (f64+ ay0 ay1)) 0.5)))` | `--lines 259 --kinds arg_swap` |
| #517 | `wall-overlap-p` | L261:81 | `arith` | `f64*` -> `f64/` | `(sat-axis-overlap-p dcx dcy ahl aht aux auy bhl bht bux buy (f64* auy -1.0) aux)` | `--lines 261 --kinds arith` |
| #518 | `wall-overlap-p` | L261:90 | `float_const` | `-1.0` -> `0.0` | `(sat-axis-overlap-p dcx dcy ahl aht aux auy bhl bht bux buy (f64* auy -1.0) aux)` | `--lines 261 --kinds float_const` |
| #519 | `wall-overlap-p` | L263:81 | `arith` | `f64*` -> `f64/` | `(sat-axis-overlap-p dcx dcy ahl aht aux auy bhl bht bux buy (f64* buy -1.0) bux))))))))` | `--lines 263 --kinds arith` |
| #524 | `slab-area` | L267:20 | `arg_swap` | `(f64- x1 x0)` -> `(f64- x0 x1)` | `(f64* (f64-abs (f64- x1 x0)) (f64-abs (f64- y1 y0))))` | `--lines 267 --kinds arg_swap` |
| #526 | `slab-area` | L267:43 | `arg_swap` | `(f64- y1 y0)` -> `(f64- y0 y1)` | `(f64* (f64-abs (f64- x1 x0)) (f64-abs (f64- y1 y0))))` | `--lines 267 --kinds arg_swap` |
| #558 | `slab-geom-from-rect` | L282:19 | `branch` | `(f64< span-y 0.01)` -> `nil` | `(w (if (f64< span-y 0.01) 0.01 span-y)))` | `--lines 282 --kinds branch` |
| #562 | `slab-geom-from-rect` | L282:32 | `float_const` | `0.01` -> `0.0` | `(w (if (f64< span-y 0.01) 0.01 span-y)))` | `--lines 282 --kinds float_const` |
| #563 | `slab-geom-from-rect` | L282:38 | `float_const` | `0.01` -> `0.0` | `(w (if (f64< span-y 0.01) 0.01 span-y)))` | `--lines 282 --kinds float_const` |
