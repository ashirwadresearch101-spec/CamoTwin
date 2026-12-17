
## Result (CamoTwin v0.3, 17 Dec 2026)

Run on 40 scenes with ImageJ 1.x compiled from source and micaToolbox's GabRat_Disruption.java (under a virtual display, since GenericDialog needs one; the harness names its thread `Run$_…` so ImageJ applies the macro options):

- GabRat: largest absolute difference 2.4e-6
- Band energies: median relative difference < 0.01%, largest 0.28%
- PatternDiff: largest relative difference 0.01%, r = 1.00000

`java.txt` (micaToolbox) and `js.json` (CamoTwin) are the raw outputs; `compare.py` reproduces the numbers.
