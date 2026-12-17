# CamoTwin

[![DOI](https://zenodo.org/badge/github/1500906671.svg)](https://doi.org/10.5281/zenodo.25337244)

**Use it online:** https://ashirwadresearch101-spec.github.io/CamoTwin/  
**Source code:** https://github.com/ashirwadresearch101-spec/CamoTwin

An open predator–prey vision model for terrestrial animals. CamoTwin joins measured photoreceptor curves, the VPOD opsin database and measured reflectance spectra in one browser tool. It answers four questions:

- Is this prey hidden from this predator? (colour and brightness contrast in JNDs, with uncertainty)
- Which predators can see it?
- Against which background could it hide?
- What colour does predation push it towards, under one predator or a whole community?
- How do its patterns look through each predator's visual acuity, and from how far away can it be detected? (PatternDiff, GabRat, distance sweep, pattern evolution)

## Run it

Serve the `docs/` folder with any static web server, for example `python3 -m http.server -d docs`, then open http://localhost:8000. No install, no build step.

## Validation

On load, the app reruns pavo's `bootcoldist` regression test (Sicalis citrina plumage, honeybee eye) and shows pavo's recorded values next to its own. They agree to four decimals. `tests/validate_pavo.py` repeats the check in Python.

## Rebuild the data

1. `git clone https://github.com/rmaia/pavo ext/pavo`
2. Get `vpod_data/VPOD_1.3/raw_database_files` from https://github.com/VisualPhysiologyDB/visual-physiology-opsin-db into `ext/vpod`
3. `pip install rdata pandas numpy` then `python3 scripts/build_data.py`

## Data and credit

- pavo built-in visual systems, illuminants and example spectra. Maia R, Gruson H, Endler JA, White TE (2019) pavo 2. Methods in Ecology and Evolution 10:1097–1107. GPL ≥ 2.
- VPOD v1.3, Visual Physiology Opsin Database. doi:10.5281/zenodo.19051998. GPL-3.
- Receptor noise limited model: Vorobyev M, Osorio D (1998) Proc R Soc B 265:351–358.
- Pigment templates: Govardovskii VI et al. (2000) Visual Neuroscience 17:509–528.

## Licence

GPL-3.0, to match the licences of the bundled data.

## Version 0.4

- Separate pages: Overview, Simulator, Compare, Patterns, Evolve, Photo view, Eyes, Spectra, Methods. Serve `docs/` and open `index.html`.
- Measured data added: Australian backgrounds and flowers (Dryad fn2z34v2c), 66 crab spider taxa (Dryad 8567b), Delias and Adelpha butterfly patches (Dryad m37pvmdht, xd2547dr5), acuity for 118 species (Dryad bzkh189g3, 2z34tmpsk).
- Adelpha butterfly receiver with per-receptor noise, as in its source study.
- Behavioural calibration of GabRat on 3,819 human capture trials (Troscianko et al. 2017, Open Research Exeter hdl 10871/24464): `scripts/behavioural_calibration.py`.
- Photo view: AcuityView-style blur of any photo for each receiver.
- micaToolbox check rerun on the v0.4 code: GabRat within 2.4e-6, PatternDiff within 0.01%.

### v0.4.1
- Light, calmer interface.
- Third validation: the Adelpha study's 24 published JNDs (two bird eyes and the butterfly eye) reproduced within 0.4%, through CamoTwin's own engine (`tests/adelpha`).
- Acuity checked from the literature: honeybee 0.26 (gratings 0.25–0.34), dog 12 (Lind et al. 2017), house fly 0.25 (from a ~2° interommatidial angle).

### v0.4.2
- Bird ocular media from Olsson et al. 2021 (J Exp Biol, supplementary data): measured curves for 48 species, T50 for 71. Applied to VPOD bird eyes (10 measured, 13 T50-matched). Leave-one-out check of the T50 approximation: mean absolute error 0.03 transmission at 300–420 nm.

### v0.4.3
- Every receiver preset now carries a published acuity value. Ants, wasp, house fly and Drosophila: Feller et al. 2021 (Arthropod Struct Dev 60:101002). Jumping spiders: 2.5 c/deg from Land 1969. Anole: 12.5 c/deg at the fovea (Fleishman et al. 2020), about 1.2 c/deg in the periphery (Fleishman et al. 2017). Ornate dragon stays at 4 c/deg, inside the measured lizard range.
- LICENSE now holds the full GPL-3.0 text.

- New look: dark slate header, white pages, one blue accent; Source Serif 4 and Source Sans 3 bundled with the site (SIL Open Font Licence), so text looks the same on every device.

## How to cite

Tripathy, A. (2026). CamoTwin: an open predator–prey vision model (version 1.0.0). Zenodo. https://doi.org/10.5281/zenodo.25337244

Please also cite pavo (Maia et al. 2019) and VPOD, whose data CamoTwin uses.
