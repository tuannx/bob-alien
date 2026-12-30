# Optional v1.3.1 / dev-compiler override: make vitals ALIEN_HOME=/home/antigravity/.alien/main-8096f327/alien BOB_REF=/home/antigravity/ref/bin/bob-v1.3.1 BOB_REPO=/home/antigravity/ref/bob-v131 VITALS_LABEL=v6-v131-parity
ALIEN_HOME ?= /home/antigravity/.alien/v0.1.1/alien
ALIEN      ?= $(ALIEN_HOME)/bin/alien
ALIEN_FMT  ?= $(ALIEN_HOME)/bin/alien-fmt
ALIEN_RUN  ?= $(ALIEN_HOME)/bin/alien-run
ALIEN_LIB  ?= $(ALIEN_HOME)/lib
BOB_REF    ?= /home/antigravity/ref/bin/bob-v1.3
BOB_REPO   ?= /home/antigravity/ref/bob

LIB_FLAGS := --lib-dir src --lib-dir $(ALIEN_LIB)
TOOLS_LIB := --lib-dir src --lib-dir tools --lib-dir $(ALIEN_LIB)

TOOL_BINS := \
	build/bob-srgb-convert \
	build/bob-totex \
	build/bob-cad \
	build/bob-glb-uv \
	build/bob-glb-shapes \
	build/bob-glb-merge \
	build/bob-fbx-build \
	build/bob-mcp \
	build/bob-live \
	build/bob-vitals \
	build/bob-matrix

.PHONY: all build build-size build-fbx build-tools build-dwg build/bob-cad3d-wasm verify-ir verify-ir-tools verify-kernel verify-geom fmt-check check test test-phase2 test-phase34 test-tools test-v8-step test-dwg diff-test diff-phase2 diff-phase34 bench audit-bench redteam redteam-v9 stress perf-full vitals vitals-check matrix-check matrix-refresh qa clean

all: build build-tools

# Shipped ELFs omit --verify-ir because Alien v0.1.1 embeds extra (7, 0x2820)
# RW function descriptors when --verify-ir is enabled (+230,480 B / +177,232 B RW
# on bob-alien, +181,880 B on bob-alien-small, +156,528 B on bob-totex,
# +92,752 B on bob-mcp, +18,376 B on bob-cad; bob-vitals/bob-fbx-build also
# drop RW descriptors by -7,984 B / -3,032 B). Full AIR/backend verification
# stays active via `make verify-ir` and `make verify-ir-tools` (both in `make qa`).
build: build/bob-alien

build/bob-alien: src/*.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(LIB_FLAGS) --file src/bob_main.aln --out-elf build/bob-alien

# Size-optimized opt-in build (v0.1.1 -Os)
build-size: build/bob-alien-small

build/bob-alien-small: src/*.aln
	mkdir -p build
	$(ALIEN) -Os --strict-types $(LIB_FLAGS) --file src/bob_main.aln --out-elf build/bob-alien-small

build-fbx: build/bob-alien-fbx

# bob-fbx-build omits --verify-ir by default; `make verify-ir-tools` runs it via --verify-ir to a temp ELF.
build/bob-alien-fbx: build/bob-fbx-build src/*.aln tools/fbx/*.aln
	mkdir -p build
	build/bob-fbx-build --alien-home $(ALIEN_HOME) --out build/bob-alien-fbx

build-tools: $(TOOL_BINS)

build/bob-srgb-convert: tools/srgb_convert.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/srgb_convert.aln --out-elf $@

build/bob-totex: tools/totex.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/totex.aln --out-elf $@

build/bob-cad: tools/bob_cad.aln src/bob_step_brep.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/bob_cad.aln --out-elf $@

build/bob-glb-uv: tools/glb_uv.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/glb_uv.aln --out-elf $@

build/bob-glb-shapes: tools/glb_shapes.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/glb_shapes.aln --out-elf $@

build/bob-glb-merge: tools/glb_merge.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/glb_merge.aln --out-elf $@

build/bob-fbx-build: tools/fbx/build_fbx.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/fbx/build_fbx.aln --out-elf $@

build/bob-mcp: tools/mcp/bob_mcp.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/mcp/bob_mcp.aln --out-elf $@

# --acr cannot be combined with --verify-ir on Alien v0.1.1
build/bob-live: tools/live/bob_live.aln tools/live/bob-live.html
	mkdir -p build
	$(ALIEN) --acr -O2 --strict-types $(TOOLS_LIB) --file tools/live/bob_live.aln --out-elf $@

build/bob-vitals: tools/vitals_tracker.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/vitals_tracker.aln --out-elf $@

build/bob-matrix: tools/competitor_matrix.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/competitor_matrix.aln --out-elf $@

build-dwg: build/bob-dwg build/bob-cad3d-wasm build/test-dwg-leaves

build/bob-dwg: tools/dwg/bob_dwg.aln tools/dwg/rulc1_codec.aln tools/dwg/zone_map.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --lib-dir tools/dwg --file tools/dwg/bob_dwg.aln --out-elf $@

build/bob-cad3d-wasm: tools/dwg/bob_cad3d.wasm

tools/dwg/bob_cad3d.wasm: tools/dwg/bob_cad3d_wasm.aln tools/dwg/cad3d_math.aln tools/dwg/studio_templates.aln tools/dwg/kiri_slice.aln tools/dwg/cam_gcode.aln
	$(ALIEN) -O2 --strict-types --target wasm32-unknown-unknown --wasm-no-eh --wasm-compact --wasm-strip --lib --lib-dir $(ALIEN_LIB) --lib-dir tools/dwg --file tools/dwg/bob_cad3d_wasm.aln --out-obj $@

build/test-dwg-leaves: tools/dwg/test_dwg_leaves.aln tools/dwg/rulc1_codec.aln tools/dwg/zone_map.aln tools/dwg/cad3d_math.aln tools/dwg/studio_templates.aln tools/dwg/kiri_slice.aln tools/dwg/cam_gcode.aln
	mkdir -p build
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --lib-dir tools/dwg --file tools/dwg/test_dwg_leaves.aln --out-elf $@

test-dwg: build/bob-dwg build/test-dwg-leaves build/bob-cad3d-wasm
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/rulc1_codec.aln
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/zone_map.aln
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/cad3d_math.aln
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/studio_templates.aln
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/kiri_slice.aln
	$(ALIEN) --check-only --caps none --strict-types --warn=all --lib-dir $(ALIEN_LIB) --file tools/dwg/cam_gcode.aln
	build/test-dwg-leaves

# --check-only rejects --verify-ir on Alien v0.1.1, so compile to a temp ELF and remove it.
verify-ir:
	set -e; tmp=$$(mktemp /tmp/bob_verify_ir.XXXXXX.elf); trap 'rm -f "$$tmp"' EXIT; \
	$(ALIEN) -O2 --strict-types --verify-ir $(LIB_FLAGS) --file src/bob_main.aln --out-elf "$$tmp"

verify-ir-tools:
	set -e; tmp=$$(mktemp /tmp/bob_verify_ir_tool.XXXXXX.elf); tmp_fbx=""; trap 'rm -f "$$tmp" "$$tmp_fbx"' EXIT; \
	for src in tools/srgb_convert.aln tools/totex.aln tools/bob_cad.aln tools/glb_uv.aln tools/glb_shapes.aln tools/glb_merge.aln tools/fbx/build_fbx.aln tools/mcp/bob_mcp.aln tools/vitals_tracker.aln tools/competitor_matrix.aln; do \
		echo "verify-ir: $$src"; \
		$(ALIEN) -O2 --strict-types --verify-ir $(TOOLS_LIB) --file "$$src" --out-elf "$$tmp"; \
	done; \
	echo "verify-ir: bob-alien-fbx overlay"; \
	tmp_fbx=$$(mktemp /tmp/bob_fbx_build.XXXXXX.elf); \
	$(ALIEN) -O2 --strict-types $(TOOLS_LIB) --file tools/fbx/build_fbx.aln --out-elf "$$tmp_fbx"; \
	"$$tmp_fbx" --alien-home $(ALIEN_HOME) --verify-ir --out "$$tmp"

verify-kernel:
	$(ALIEN) --verify-native --strict-types --caps none $(LIB_FLAGS) --file src/bob_kernel.aln

verify-geom:
	if [ -f src/bob_geom_verified.aln ]; then \
		$(ALIEN) --verify-native --strict-types --caps none $(LIB_FLAGS) --file src/bob_geom_verified.aln; \
	else \
		echo "verify-geom: src/bob_geom_verified.aln not present yet; skipping"; \
	fi
	if [ -f tests/test_geom_verified.aln ]; then \
		mkdir -p build && \
		$(ALIEN) -O2 --strict-types $(LIB_FLAGS) --file tests/test_geom_verified.aln --out-elf build/test-geom-verified && \
		build/test-geom-verified; \
	else \
		echo "verify-geom: tests/test_geom_verified.aln not present yet; skipping"; \
	fi

fmt-check:
	$(ALIEN_FMT) --check src/*.aln tests/*.aln tools/*.aln tools/live/*.aln tools/mcp/*.aln tools/fbx/*.aln

# Fast type/uniqueness/caps check only; run `make verify-ir` / `make verify-ir-tools` (or `make qa`) for IR verification.
check:
	$(ALIEN) --check-only --strict-types $(LIB_FLAGS) --file src/bob_main.aln

test: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/test_phase1.aln

test-phase2: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/test_phase2.aln

test-phase34: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/test_phase34.aln

test-v8-step: build build/bob-cad
	$(ALIEN_RUN) --lib-dir $(ALIEN_LIB) tests/test_v8_agentic_step.aln --bob build/bob-alien --bob-cad build/bob-cad

test-tools: build build-tools
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_srgb_convert.aln
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_totex.aln
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_glb_merge.aln
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_glb_shapes.aln
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_glb_uv.aln
	$(ALIEN_RUN) $(TOOLS_LIB) tools/test_resample.aln
	$(ALIEN) -O2 --strict-types --verify-ir $(TOOLS_LIB) --file tools/live/test_live.aln --out-elf build/test-live
	build/test-live
	$(ALIEN) -O2 --strict-types --verify-ir $(TOOLS_LIB) --file tools/mcp/test_mcp.aln --out-elf build/test-mcp
	build/test-mcp

diff-test: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/diff_phase1.aln --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO)

diff-phase2: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/diff_phase2.aln --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO)

diff-phase34: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/diff_phase34.aln --bob-alien $(CURDIR)/build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO)

bench: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/bench_phase1.aln --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO)

audit-bench: build
	$(ALIEN_RUN) $(LIB_FLAGS) tests/audit_bench.aln --bob-alien build/bob-alien --bob-ref $(BOB_REF)

redteam: build
	$(ALIEN) -O2 --strict-types --verify-ir --lib-dir $(ALIEN_LIB) --file tests/redteam_suite.aln --out-elf build/redteam-suite
	build/redteam-suite --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO)

redteam-v9: build build-tools
	$(ALIEN) -O2 --strict-types --verify-ir $(LIB_FLAGS) --file tests/redteam_v9_independent.aln --out-elf build/redteam-v9
	build/redteam-v9 --bob $(CURDIR)/build/bob-alien --bob-cad $(CURDIR)/build/bob-cad --bob-mcp $(CURDIR)/build/bob-mcp --bob-live $(CURDIR)/build/bob-live --tools-dir $(CURDIR)/build

stress: build
	$(ALIEN) -O2 --strict-types --verify-ir $(LIB_FLAGS) --file tests/stress_aggressive.aln --out-elf build/bob-stress
	build/bob-stress --bob-alien build/bob-alien

perf-full: build
	$(ALIEN) -O2 --strict-types --verify-ir $(LIB_FLAGS) --file tests/perf_full_suite.aln --out-elf build/bob-perf
	build/bob-perf --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO) --symbol-breakdown

vitals: build build/bob-vitals
	build/bob-vitals --run $(if $(VITALS_LABEL),--label $(VITALS_LABEL)) --bob-alien build/bob-alien --bob-ref $(BOB_REF) --ref-repo $(BOB_REPO) --alien-home $(ALIEN_HOME)

vitals-check: build/bob-vitals
	build/bob-vitals --check

matrix-check: build/bob-matrix
	build/bob-matrix --check

matrix-refresh: build/bob-matrix
	build/bob-matrix --refresh

# Note: `verify-geom` and `redteam-v9` are standalone targets while Wave 2 verification lands.
qa: fmt-check check verify-ir verify-ir-tools verify-kernel test test-phase2 test-phase34 test-v8-step test-tools diff-test diff-phase2 diff-phase34 redteam stress vitals-check matrix-check

clean:
	rm -rf build/bob-alien build/bob-alien-small build/bob-alien-fbx $(TOOL_BINS) build/bob-dwg build/test-dwg-leaves build/test-live build/test-mcp build/test-geom-verified build/redteam-suite build/redteam-v9 build/bob-stress build/bob-perf
