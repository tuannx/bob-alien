"""Standalone unit tests for pure-Python helpers in tools/blender/bob_import.py (no Blender needed)."""
import os
import sys
import tempfile
import types
import unittest


def _install_bpy_stubs():
    bpy = types.ModuleType("bpy")
    props = types.ModuleType("bpy.props")
    for name in ("BoolProperty", "EnumProperty", "StringProperty"):
        setattr(props, name, lambda *a, **kw: None)
    bpy.props = props
    bpy_types = types.ModuleType("bpy.types")
    bpy_types.AddonPreferences = type("AddonPreferences", (), {})
    bpy_types.Operator = type("Operator", (), {})
    bpy.types = bpy_types

    bpy_extras = types.ModuleType("bpy_extras")
    io_utils = types.ModuleType("bpy_extras.io_utils")
    io_utils.ImportHelper = type("ImportHelper", (), {})
    bpy_extras.io_utils = io_utils

    mathutils = types.ModuleType("mathutils")
    mathutils.Matrix = type("Matrix", (), {})
    mathutils.Vector = type("Vector", (), {})

    for name, mod in (
        ("bpy", bpy),
        ("bpy.props", props),
        ("bpy.types", bpy_types),
        ("bpy_extras", bpy_extras),
        ("bpy_extras.io_utils", io_utils),
        ("mathutils", mathutils),
    ):
        sys.modules.setdefault(name, mod)


_install_bpy_stubs()
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bob_import  # noqa: E402


class StandaloneTests(unittest.TestCase):
    def test_bl_info(self):
        self.assertEqual(bob_import.bl_info["name"], "Bob scene importer")
        self.assertGreaterEqual(bob_import.bl_info["blender"], (4, 0, 0))

    def test_preset_extras(self):
        self.assertEqual(bob_import.preset_extras("brushed_steel")["aniso"], 0.8)
        self.assertIn("edge", bob_import.preset_extras("aluminum"))
        self.assertIn("edge", bob_import.preset_extras("brass"))
        self.assertIn("edge", bob_import.preset_extras("copper"))
        self.assertEqual(bob_import.preset_extras("water")["depth"], 1.0)
        self.assertEqual(bob_import.preset_extras("concrete")["bump"], 0.3)
        self.assertEqual(bob_import.preset_extras("alpine")["bump"], 0.4)
        self.assertEqual(bob_import.preset_extras("matte_plastic"), {})

    def test_material_info_extras(self):
        info = bob_import.material_info({
            "name": "oak",
            "extras": {
                "bob_texture": "oak.hdr",
                "bob_rough_tex": "oak_rough.hdr",
                "bob_bump_tex": "oak_bump.hdr",
                "bob_tscale": 2.4,
            },
        })
        self.assertEqual(info["texture"], "oak.hdr")
        self.assertEqual(info["rough_tex"], "oak_rough.hdr")
        self.assertEqual(info["bump_tex"], "oak_bump.hdr")
        self.assertEqual(info["tscale"], 2.4)

    def test_read_pipe_hints(self):
        script = (
            'panel = box(4, 2, 6, at=(5, -3, 7)) | mat("wood", color=(0.4, 0.2, 0.1), texture="grain.png")\n'
            'light("area", at=(0, -2, 5), size=(3, 1), power=80)\n'
            'light("point", at=(1, 1, 3), radius=0.3, power=20)\n'
            'camera((9, -12, 10), (1, 0, 5), fov=45)\n'
            'render(size=(720, 480), ground=false)\n'
        )
        with tempfile.TemporaryDirectory() as d:
            p = os.path.join(d, "scene.pipe")
            with open(p, "w", encoding="utf-8") as f:
                f.write(script)
            hints = bob_import.read_pipe(p)
        self.assertEqual(len(hints["lights"]), 2)
        self.assertEqual(hints["lights"][0]["size"], (3, 1))
        self.assertEqual(hints["lights"][1]["radius"], 0.3)
        self.assertFalse(hints["render"]["ground"])

    def test_linear_conversion(self):
        self.assertAlmostEqual(bob_import._lin(0.0), 0.0, places=6)
        self.assertAlmostEqual(bob_import._lin(1.0), 1.0, places=6)
        self.assertAlmostEqual(bob_import._lin(0.5), 0.214041, places=5)


if __name__ == "__main__":
    unittest.main()
