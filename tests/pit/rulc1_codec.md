## Alien-PIT Mutation Report: `rulc1_codec.aln`

- **Mutation Score**: **92.37%** (9237/0 bps — PASS)
- **Total**: 577 | **Killed**: 518 | **Timeout**: 15 | **Survived**: 44 | **Unviable**: 0 (0.00%) | **Suppressed**: 0 | **Elapsed**: 86252 ms

### Survived Mutants

| ID | Function | Location | Family | Mutation | Source | Repro |
|---|---|---|---|---|---|---|
| #75 | `i56-le` | L71:22 | `arith` | `fx+` -> `fx-` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds arith` |
| #76 | `i56-le` | L71:31 | `arith` | `fx+` -> `fx-` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds arith` |
| #77 | `i56-le` | L71:36 | `bitwise` | `fxshl` -> `fxshr` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds bitwise` |
| #79 | `i56-le` | L71:46 | `incr_decr` | `8` -> `9` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds incr_decr` |
| #80 | `i56-le` | L71:50 | `bitwise` | `fxshl` -> `fxshr` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds bitwise` |
| #82 | `i56-le` | L71:60 | `incr_decr` | `16` -> `17` | `(nhi (fx+ nb4 (fx+ (fxshl nb5 8) (fxshl nb6 16))))` | `--lines 71 --kinds incr_decr` |
| #84 | `i56-le` | L72:27 | `arith` | `fx+` -> `fx-` | `(mag (fx+ (fx+ nlo (fxshl nhi 32)) 1)))` | `--lines 72 --kinds arith` |
| #85 | `i56-le` | L72:36 | `bitwise` | `fxshl` -> `fxshr` | `(mag (fx+ (fx+ nlo (fxshl nhi 32)) 1)))` | `--lines 72 --kinds bitwise` |
| #87 | `i56-le` | L72:46 | `incr_decr` | `32` -> `33` | `(mag (fx+ (fx+ nlo (fxshl nhi 32)) 1)))` | `--lines 72 --kinds incr_decr` |
| #148 | `read-bits-u32` | L107:25 | `boundary` | `fx<` -> `fx<=` | `(take (if (fx< n avail) n avail))` | `--lines 107 --kinds boundary` |
| #171 | `pair-shl-hi` | L116:8 | `cond_drop` | `(fx= k 0)` -> `nil` | `((fx= k 0) (fxand hi 4294967295))` | `--lines 116 --kinds cond_drop` |
| #176 | `pair-shl-hi` | L117:9 | `boundary` | `fx<` -> `fx<=` | `((fx< k 32) (fxand (fxor (fxshl hi k) (fxshr lo (fx- 32 k))) 4294967295))` | `--lines 117 --kinds boundary` |
| #179 | `pair-shl-hi` | L117:15 | `incr_decr` | `32` -> `33` | `((fx< k 32) (fxand (fxor (fxshl hi k) (fxshr lo (fx- 32 k))) 4294967295))` | `--lines 117 --kinds incr_decr` |
| #192 | `pair-shl-hi` | L118:28 | `arith` | `fx-` -> `fx+` | `(t (fxand (fxshl lo (fx- k 32)) 4294967295))))` | `--lines 118 --kinds arith` |
| #196 | `pair-shl-lo` | L122:9 | `branch` | `(fx< k 32)` -> `t` | `(if (fx< k 32) (fxand (fxshl lo k) 4294967295) 0))` | `--lines 122 --kinds branch` |
| #198 | `pair-shl-lo` | L122:10 | `boundary` | `fx<` -> `fx<=` | `(if (fx< k 32) (fxand (fxshl lo k) 4294967295) 0))` | `--lines 122 --kinds boundary` |
| #201 | `pair-shl-lo` | L122:16 | `incr_decr` | `32` -> `33` | `(if (fx< k 32) (fxand (fxshl lo k) 4294967295) 0))` | `--lines 122 --kinds incr_decr` |
| #231 | `parse-rulc1-header` | L130:40 | `const_num` | `0` -> `1` | `(if (and (fx>= rows 0) (fx> ts 0) (fx>= nt 0))` | `--lines 130 --kinds const_num` |
| #248 | `decode-raw-tile` | L137:10 | `boundary` | `fx>=` -> `fx>` | `(if (fx>= i cnt)` | `--lines 137 --kinds boundary` |
| #298 | `decode-gorilla-loop` | L171:25 | `branch` | `(fx= b1 0)` -> `nil` | `(lead (if (fx= b1 0) p-lead (read-bits-u32 data p2 5 0)))` | `--lines 171 --kinds branch` |
| #319 | `decode-gorilla-loop` | L173:26 | `branch` | `(fx= b1 0)` -> `nil` | `(trail (if (fx= b1 0) p-trail (fx- 64 (fx+ lead mean))))` | `--lines 173 --kinds branch` |
| #334 | `decode-gorilla-loop` | L175:31 | `boundary` | `fx>` -> `fx>=` | `(x-hi-bits (if (fx> mean 32) (fx- mean 32) 0))` | `--lines 175 --kinds boundary` |
| #344 | `decode-gorilla-loop` | L176:31 | `boundary` | `fx>` -> `fx>=` | `(x-lo-bits (if (fx> mean 32) 32 mean))` | `--lines 176 --kinds boundary` |
| #349 | `decode-gorilla-loop` | L177:25 | `branch` | `(fx> x-hi-bits 0)` -> `t` | `(v-hi (if (fx> x-hi-bits 0) (read-bits-u32 data p3 x-hi-bits 0) 0))` | `--lines 177 --kinds branch` |
| #351 | `decode-gorilla-loop` | L177:26 | `boundary` | `fx>` -> `fx>=` | `(v-hi (if (fx> x-hi-bits 0) (read-bits-u32 data p3 x-hi-bits 0) 0))` | `--lines 177 --kinds boundary` |
| #368 | `slice-ok-p` | L188:11 | `boundary` | `fx>=` -> `fx>` | `(and (fx>= need 0) (fx<= need plen) (fx<= (fx+ off need) data-len)))` | `--lines 188 --kinds boundary` |
| #371 | `slice-ok-p` | L188:21 | `const_num` | `0` -> `1` | `(and (fx>= need 0) (fx<= need plen) (fx<= (fx+ off need) data-len)))` | `--lines 188 --kinds const_num` |
| #378 | `slice-ok-p` | L188:48 | `arith` | `fx+` -> `fx-` | `(and (fx>= need 0) (fx<= need plen) (fx<= (fx+ off need) data-len)))` | `--lines 188 --kinds arith` |
| #394 | `decode-tile-into` | L198:15 | `boundary` | `fx<=` -> `fx<` | `((or (fx<= cnt 0) (fx< off 0) (fx< plen 0) (fx> cnt (f64-vec-len out))) out)` | `--lines 198 --kinds boundary` |
| #402 | `decode-tile-into` | L198:40 | `boundary` | `fx<` -> `fx<=` | `((or (fx<= cnt 0) (fx< off 0) (fx< plen 0) (fx> cnt (f64-vec-len out))) out)` | `--lines 198 --kinds boundary` |
| #405 | `decode-tile-into` | L198:49 | `const_num` | `0` -> `1` | `((or (fx<= cnt 0) (fx< off 0) (fx< plen 0) (fx> cnt (f64-vec-len out))) out)` | `--lines 198 --kinds const_num` |
| #414 | `decode-tile-into` | L200:40 | `arg_swap` | `(fxshl cnt 3)` -> `(fxshl 3 cnt)` | `(if (slice-ok-p dlen off plen (fxshl cnt 3))` | `--lines 200 --kinds arg_swap` |
| #425 | `decode-tile-into` | L209:18 | `boundary` | `fx<=` -> `fx<` | `((fx<= cnt 1) out1)` | `--lines 209 --kinds boundary` |
| #428 | `decode-tile-into` | L209:27 | `const_num` | `1` -> `0` | `((fx<= cnt 1) out1)` | `--lines 209 --kinds const_num` |
| #460 | `decode-tile-into` | L222:23 | `boundary` | `fx<=` -> `fx<` | `(if (or (fx<= cnt 1) (not (slice-ok-p dlen off plen 16)))` | `--lines 222 --kinds boundary` |
| #463 | `decode-tile-into` | L222:32 | `const_num` | `1` -> `0` | `(if (or (fx<= cnt 1) (not (slice-ok-p dlen off plen 16)))` | `--lines 222 --kinds const_num` |
| #472 | `decode-tile-into` | L228:22 | `boundary` | `fx<=` -> `fx<` | `((fx<= cnt 2) out2)` | `--lines 228 --kinds boundary` |
| #504 | `decode-tile-into` | L240:55 | `const_num` | `0` -> `1` | `(hi (read-bits-u32 data base-bit 32 0))` | `--lines 240 --kinds const_num` |
| #506 | `decode-tile-into` | L241:57 | `incr_decr` | `32` -> `33` | `(lo (read-bits-u32 data (fx+ base-bit 32) 32 0))` | `--lines 241 --kinds incr_decr` |
| #507 | `decode-tile-into` | L241:61 | `incr_decr` | `32` -> `33` | `(lo (read-bits-u32 data (fx+ base-bit 32) 32 0))` | `--lines 241 --kinds incr_decr` |
| #508 | `decode-tile-into` | L241:64 | `const_num` | `0` -> `1` | `(lo (read-bits-u32 data (fx+ base-bit 32) 32 0))` | `--lines 241 --kinds const_num` |
| #512 | `decode-tile-into` | L243:64 | `const_num` | `0` -> `1` | `(decode-gorilla-loop data (fx+ base-bit 64) hi lo 0 0 1 cnt out1))))` | `--lines 243 --kinds const_num` |
| #513 | `decode-tile-into` | L243:66 | `const_num` | `0` -> `1` | `(decode-gorilla-loop data (fx+ base-bit 64) hi lo 0 0 1 cnt out1))))` | `--lines 243 --kinds const_num` |
| #574 | `fnv1a-hex` | L287:39 | `incr_decr` | `16` -> `17` | `(let* (((sb0 !strbuf) (strbuf-new 16))` | `--lines 287 --kinds incr_decr` |
