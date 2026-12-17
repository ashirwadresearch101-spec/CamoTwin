import json,re
P=json.load(open('/home/claude/build/parts.json'));C=json.load(open('/home/claude/build/calib.json'))
OUT='/home/claude/build/site/'
LOGO='''<svg viewBox="0 0 40 40" aria-hidden="true">
<rect width="40" height="40" rx="10" fill="#1f4e79"/>
<path d="M8 28C8 17 16 9 32 8c-1 16-9 24-20 24-1.5 0-3-.2-4-.6Z" fill="#eef3f8"/>
<path d="M9.5 30.5 26 14" stroke="#1f4e79" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="19.6" cy="20.4" r="4.6" fill="#1f4e79"/>
<circle cx="19.6" cy="20.4" r="2.1" fill="#e0a46f"/>
<circle cx="20.6" cy="19.4" r=".8" fill="#fff"/>
</svg>'''
open(OUT+'logo.svg','w').write(LOGO.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))
NAV=[('index.html','Overview'),('simulator.html','Simulator'),('compare.html','Compare'),('patterns.html','Patterns'),('evolve.html','Evolve'),('photo.html','Photo view'),('eyes.html','Eyes'),('spectra.html','Spectra'),('methods.html','Methods')]
HOT='<script type="module">const h=self.claude?.hot;</script>'
def page(slug,title,desc,body,head=None,search=''):
    nav=''.join(f'<a href="{u}"{" aria-current=\"page\"" if u==slug else ""}>{t}</a>' for u,t in NAV)
    ph='' if head is None else f'<div class="phead"><div class="wrap"><h1>{head[0]}</h1><p class="lede">{head[1]}</p>{head[2] if len(head)>2 else ""}</div></div>'
    html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search or desc}">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="preload" href="fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>new MutationObserver(()=>{{for(const c of document.querySelectorAll('.stack td:not([data-l])')){{let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}}}).observe(document,{{childList:true,subtree:true}})</script>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="index.html" aria-label="CamoTwin home"><b>Camo<i>Twin</i></b><span>Predator Vision Model</span></a><nav class="nav" aria-label="Main">{nav}</nav></div></header>
<main>
{ph}
{body}
</main>
<footer><div class="wrap">
<div><b>CamoTwin</b> v0.4<br>An open predator–prey vision model for terrestrial animals, by Ashirwad Tripathy.</div>
<div><b>Cite as</b><br>Tripathy, A. (2026). CamoTwin: an open predator–prey vision model (version 1.0.0). Zenodo. <a href="https://doi.org/10.5281/zenodo.25337244">doi:10.5281/zenodo.25337244</a></div>
<div><b>Built on</b><br>pavo, VPOD, micaToolbox, AcuityView and the datasets listed under <a href="methods.html#data">Methods</a>. Released under GPL-3.0.</div>
</div></footer>
<script src="app.js"></script>
</body>
</html>'''
    open(OUT+slug,'w').write(html)

ctxsel='''<div class="panel" style="margin-bottom:var(--s3)"><div class="ectl" style="max-width:none;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
<div><label for="pred">Predator</label><select id="pred"></select></div>
<div><label for="prey">Prey</label><select id="prey"></select></div>
<div><label for="bg">Background</label><select id="bg"></select></div>
<div><label for="ill">Light</label><select id="ill"></select></div></div></div>'''
strip=lambda s,tag='section':re.sub(r'^<section[^>]*>|</section>$','',s.strip())
def noh2(s):return re.sub(r'<h2[^>]*>.*?</h2>\s*','',s,count=1)

# ---- home
home=f'''<div class="hero"><div class="wrap">
<h1>See prey through a predator's eyes</h1>
<p class="lede">CamoTwin is an open, browser-based model of colour, brightness, pattern and acuity for terrestrial predator–prey interactions. It runs on measured photoreceptor curves, visual pigments from about 1,500 species and nearly 900 measured reflectance spectra. Its methods are checked against pavo and micaToolbox and tied to real search times.</p>
<div class="stats" id="stats"><div><b>…</b><span>loading data</span></div></div>
<div class="badge"><i></i><span id="valid">Checking the model against pavo…</span></div>
</div></div>
<section><div class="wrap">
<h2>Tools</h2><p class="lede" style="margin-bottom:var(--s3)">Each tool works on the same predator, prey and background, so a choice made in one carries to the next.</p>
<div class="tools">
<a class="tool" href="simulator.html"><h3>Simulator</h3><p>Colour and brightness contrast of one prey against one background, for one predator, with uncertainty.</p><span class="go">Open</span></a>
<a class="tool" href="compare.html"><h3>Compare</h3><p>Which predators see this prey, where it could hide, and a prey-by-predator detectability atlas.</p><span class="go">Open</span></a>
<a class="tool" href="patterns.html"><h3>Patterns</h3><p>Spots, stripes and disruptive marks viewed through each predator's acuity, with PatternDiff, GabRat and detection distance.</p><span class="go">Open</span></a>
<a class="tool" href="evolve.html"><h3>Evolve</h3><p>Let predation by one predator or a community shape prey colour over generations. Seeded and repeatable.</p><span class="go">Open</span></a>
<a class="tool" href="photo.html"><h3>Photo view</h3><p>Load any photo and see how much detail each predator resolves at a given distance.</p><span class="go">Open</span></a>
<a class="tool" href="eyes.html"><h3>Eyes</h3><p>The receiver registry, and an eye for any of about 1,500 species from VPOD, with measured acuity where it exists.</p><span class="go">Open</span></a>
<a class="tool" href="spectra.html"><h3>Spectra</h3><p>The measured reflectance library, and a place to add your own spectrometer files.</p><span class="go">Open</span></a>
<a class="tool" href="methods.html"><h3>Methods</h3><p>Equations, validation results, data sources, known limits and how to cite.</p><span class="go">Open</span></a>
</div></div></section>
<section class="tinted"><div class="wrap">
<h2>How the model works</h2>
<div class="steps3" style="margin-top:var(--s3)">
<div><h3>1. Light reaches the eye</h3><p class="small">Reflectance × illuminant × receptor sensitivity gives each receptor's photon catch, from 300 to 700 nm at 1 nm.</p></div>
<div><h3>2. Noise sets the limit</h3><p class="small">The receptor noise limited model turns catch differences into just-noticeable differences for colour and brightness.</p></div>
<div><h3>3. Acuity blurs pattern</h3><p class="small">The scene is blurred to the predator's acuity at the viewing distance before pattern and outline are measured.</p></div>
<div><h3>4. Behaviour anchors it</h3><p class="small">Edge disruption is calibrated against 3,819 human search trials, the dataset in which GabRat was first validated.</p></div>
</div></div></section>'''
page('index.html','CamoTwin','Open predator–prey vision model with measured eyes, spectra and acuity.',home,search='CamoTwin home page: an open browser tool that models how predators with different eyes see prey against natural backgrounds, using measured photoreceptor curves, reflectance spectra and visual acuity, validated against pavo and micaToolbox. Links to the simulator, comparison, pattern, evolution, photo, eye and spectra tools.')

# ---- simulator
sim=strip(P['sim']);
page('simulator.html','Simulator · CamoTwin','Colour and brightness contrast of a prey for one predator.',f'<section><div class="wrap">{sim}</div></section>',
 ('Simulator','Choose who is looking, what is hiding, where and under what light. Contrast is reported in just-noticeable differences (JND) for colour and brightness, with a range that reflects uncertainty in the eye parameters.'))
# ---- compare
band=strip(P['band']);atlas=noh2(strip(P['atlas']))
page('compare.html','Compare · CamoTwin','Which predators see a prey, where it can hide, and a detectability atlas.',
 f'<section><div class="wrap">{ctxsel}{band}</div></section><section class="tinted" id="atlas"><div class="wrap"><h2>Detectability atlas</h2>{atlas}</div></section>',
 ('Compare','The same prey judged by every receiver, the same prey placed on every background in the library, and every prey in a set against every receiver.'))
# ---- patterns
pat=strip(P['pat']);pat=re.sub(r'<h2>.*?</h2>\s*<p style="max-width:74ch">.*?</p>','',pat,count=1,flags=re.S)
page('patterns.html','Patterns · CamoTwin','Prey patterns through predator acuity: PatternDiff, GabRat, detection distance.',
 f'<section id="pat"><div class="wrap">{ctxsel}{pat}</div></section>',
 ('Patterns','Give the prey a two-tone pattern on a two-tone background and view it through each receiver\'s acuity at a chosen distance. PatternDiff compares pattern energy across spatial scales; GabRat measures how much of the edge energy at the outline runs across it rather than along it (higher values mean more false edges across the outline; in the human trials, higher GabRat meant longer search times).'))
# ---- evolve
evo=noh2(strip(P['evo']))
page('evolve.html','Evolve · CamoTwin','Camouflage evolution under one predator or a community.',f'<section><div class="wrap">{ctxsel}{evo}</div></section>',
 ('Evolve','Forty prey with random reflectance are hunted generation after generation. The more detectable are taken more often, and survivors reproduce with small mutations.'))
# ---- photo
photo='''<section><div class="wrap">
<div class="grid"><div class="ctl panel">
<label for="pred">Predator</label><select id="pred"></select>
<label for="phDemo">Photo</label><select id="phDemo"><option value="photos/caves_1.jpg">Grouse in grass (Caves et al.)</option><option value="photos/caves_2.jpg">Beech woodland (Caves et al.)</option><option value="photos/caves_3.jpg">Agapanthus flowers (Caves et al.)</option></select>
<label for="phFile">Or load your own</label><input id="phFile" type="file" accept="image/*">
<div class="two"><div><label for="phW">Scene width (cm)</label><input id="phW" type="number" min="1" step="1"></div><div><label for="phD">Viewing distance (cm)</label><input id="phD" type="number" min="1" step="1"></div></div>
<p class="small" style="margin-top:var(--s2)">Set the real width of the scene in the photo and how far the predator is from it. Only spatial detail is modelled here; colours stay as the camera recorded them.</p>
</div>
<div><div class="phmain"><figure><canvas id="phIn"></canvas><figcaption>Original</figcaption></figure><figure><canvas id="phOut"></canvas><figcaption>Through this predator's acuity</figcaption></figure></div>
<p id="phCap" style="font-weight:600;margin-top:var(--s2)"></p></div></div>
</div></section>
<section class="tinted"><div class="wrap"><h2>Same scene, every receiver</h2><p class="small">Each tile uses that receiver's acuity at the same distance and scene width.</p><div class="phgrid" id="phGrid"></div></div></section>'''
page('photo.html','Photo view · CamoTwin','Any photo blurred to a predator\'s visual acuity.',photo,
 ('Photo view','The blur follows AcuityView (Caves and Johnsen 2018): a Gaussian modulation transfer function whose cut-off is set by the receiver\'s acuity in cycles per degree.'))
# ---- eyes
build=noh2(strip(P['build']));reg=noh2(strip(P['reg']))
page('eyes.html','Eyes · CamoTwin','Receiver registry and an eye for any VPOD species.',
 f'<section><div class="wrap"><h2>Receivers in the comparison set</h2>{reg}</div></section><section class="tinted" id="build"><div class="wrap"><h2>Give any species an eye</h2>{build}</div></section>',
 ('Eyes','Measured receiver curves from pavo, template eyes built from visual pigments, measured bird ocular media, and acuity from published measurements where they exist.'))
# ---- spectra
lib=noh2(strip(P['lib']))
page('spectra.html','Spectra · CamoTwin','Measured reflectance library and your own spectra.',
 f'<section><div class="wrap"><h2>What is in the library</h2><ul id="libCounts" class="prose"></ul><p class="small">Groups also appear in every prey and background menu. Australian backgrounds and flowers come from Dorin et al.; crab spiders are species means from Gawryszewski et al.; butterflies are patch means.</p></div></section><section class="tinted"><div class="wrap"><h2>Bring your own spectra</h2>{lib}</div></section>',
 ('Spectra','Reflectance spectra from published datasets, resampled to 1 nm from 300 to 700 nm, with the number of specimens averaged shown in each name.'))
# ---- methods
m=strip(P['methods']);m=re.sub(r'^\s*<div class="wrap">\s*<div>\s*<h2>.*?</h2>','<div class="wrap"><div class="prose">',m,flags=re.S)
m=re.sub(r'<h3 style="margin-top:22px">Data inside this build</h3>.*?</p>\s*</div>\s*$','</div>',m,flags=re.S)
AD='''<p style="margin-top:var(--s4)"><b>Validation against a published study.</b> The Adelpha butterfly study (Dryad doi:10.5061/dryad.xd2547dr5) modelled wing-patch contrasts between two mimetic species for violet- and UV-sensitive birds and for the butterflies themselves. CamoTwin, given the same 110 spectra, the same smoothing (LOESS, span 0.25), eyes, receptor ratios and Weber fractions, reproduces all 24 published values within 0.4%. The small remainder comes from R's approximate LOESS surface.</p>
<details><summary>Show all 24 values</summary><div class="scroll"><table><thead><tr><th>Receiver</th><th>Patch contrast</th><th>Published</th><th>CamoTwin</th></tr></thead><tbody><tr><td>V birds</td><td>LFwOr colour</td><td>1.3470</td><td>1.3460</td></tr><tr><td>V birds</td><td>RFwOr colour</td><td>1.4079</td><td>1.4069</td></tr><tr><td>V birds</td><td>LFwWh colour</td><td>0.3175</td><td>0.3174</td></tr><tr><td>V birds</td><td>LHwWh colour</td><td>0.2761</td><td>0.2761</td></tr><tr><td>V birds</td><td>LFwOr brightness</td><td>0.3110</td><td>0.3109</td></tr><tr><td>V birds</td><td>RFwOr brightness</td><td>0.1747</td><td>0.1746</td></tr><tr><td>V birds</td><td>LFwWh brightness</td><td>0.0990</td><td>0.0990</td></tr><tr><td>V birds</td><td>LHwWh brightness</td><td>0.5208</td><td>0.5208</td></tr><tr><td>UV birds</td><td>LFwOr colour</td><td>0.6790</td><td>0.6784</td></tr><tr><td>UV birds</td><td>RFwOr colour</td><td>0.7215</td><td>0.7208</td></tr><tr><td>UV birds</td><td>LFwWh colour</td><td>0.2361</td><td>0.2363</td></tr><tr><td>UV birds</td><td>LHwWh colour</td><td>0.3453</td><td>0.3455</td></tr><tr><td>UV birds</td><td>LFwOr brightness</td><td>0.3124</td><td>0.3123</td></tr><tr><td>UV birds</td><td>RFwOr brightness</td><td>0.1353</td><td>0.1352</td></tr><tr><td>UV birds</td><td>LFwWh brightness</td><td>0.1190</td><td>0.1190</td></tr><tr><td>UV birds</td><td>LHwWh brightness</td><td>0.6490</td><td>0.6489</td></tr><tr><td>Adelpha</td><td>LFwOr colour</td><td>0.5892</td><td>0.5870</td></tr><tr><td>Adelpha</td><td>RFwOr colour</td><td>0.7161</td><td>0.7139</td></tr><tr><td>Adelpha</td><td>LFwWh colour</td><td>0.2974</td><td>0.2977</td></tr><tr><td>Adelpha</td><td>LHwWh colour</td><td>0.5757</td><td>0.5760</td></tr><tr><td>Adelpha</td><td>LFwOr brightness</td><td>0.0645</td><td>0.0646</td></tr><tr><td>Adelpha</td><td>RFwOr brightness</td><td>0.1672</td><td>0.1672</td></tr><tr><td>Adelpha</td><td>LFwWh brightness</td><td>0.1417</td><td>0.1416</td></tr><tr><td>Adelpha</td><td>LHwWh brightness</td><td>0.7784</td><td>0.7785</td></tr></tbody></table></div></details>'''
rk=''.join(f'<tr><td>{a.replace("C(mothTreatment)","Prey treatment (category)")}</td><td>{b:.1f}%</td></tr>' for a,b,*_ in C['ranking'])
beh=f'''<section id="behaviour" class="tinted"><div class="wrap prose">
<h2>Behavioural calibration</h2>
<p>Troscianko, Skelhorn and Stevens (2017) recorded {C["n"]:,} capture times of human observers searching for computer-generated prey on tree bark. Using their published data, CamoTwin refits the analysis: log capture time against each camouflage metric, with screen position (quadratic, with interaction), first slide, slide number, participant and background as covariates. As in the paper, GabRat at σ = 3 px explains the most variance and local SIFT is the best pattern metric. The edge-intersecting patch count ranks higher here than in the paper, because the paper fitted it to disruptive prey only.</p>
<div class="scroll"><table><thead><tr><th>Metric</th><th>Share of residual variance explained</th></tr></thead><tbody>{rk}</tbody></table></div>
<p style="margin-top:var(--s2)">GabRat at σ = 3 px has a slope of {C["b"]:.2f} (SE {C["se"]:.2f}) on log capture time. Prey in the top tenth of GabRat took {C["ratio_top_bottom"]:.2f} times longer to find than those in the bottom tenth (the paper reports 2.23). CamoTwin uses this slope to state search-time effects in the Patterns tool, only within the tested GabRat range ({C["g_lo"]:.2f}–{C["g_hi"]:.2f}). The edge filter in that study spanned 0.11° of visual angle; for other receivers CamoTwin scales it by acuity relative to humans (60 cycles/degree). That scaling is an assumption, and the calibration itself comes from human observers on a screen.</p>
</div></section>'''
limits='''<section id="limits"><div class="wrap prose">
<h2>What is checked and what is not</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Status</th><th>Detail</th></tr></thead><tbody>
<tr><td>Colour and brightness contrast</td><td><span class="conf">Validated</span></td><td>Reproduces pavo's own regression test to four decimals; rerun every time a page loads (banner on the Overview page).</td></tr>
<tr><td>GabRat and PatternDiff</td><td><span class="conf">Validated</span></td><td>Compared with micaToolbox's GabRat_Disruption.java and its granularity steps run in ImageJ on 40 scenes: GabRat within 0.0000024, PatternDiff within 0.01%.</td></tr>
<tr><td>Link from GabRat to search time</td><td><span class="conf">Validated, humans</span></td><td>Refit on 3,819 human trials; GabRat σ3 again the best predictor. Not tested on animal predators.</td></tr>
<tr><td>Acuity blur</td><td><span class="conf">Checked against formula</span></td><td>Same transfer function as AcuityView; AcuityView itself was not run.</td></tr>
<tr><td>Acuity values</td><td><span class="conf">Measured</span></td><td>Every preset now has a published value. Birds, dog and honeybee from behaviour or retinal ganglion cells; ants, wasp, house fly and Drosophila from interommatidial angles (Feller et al. 2021); jumping spiders from principal-eye resolution (Land 1969); the anole from its central fovea (Fleishman et al. 2020). Blue tit and the Adelpha butterfly use close relatives, and Myrmecia croslandi uses M. gulosa. Lizards see far less detail outside the fovea (about 1.2 c/deg), so set acuity by hand when prey sits in peripheral view.</td></tr>
<tr><td>VPOD eyes</td><td><span class="conf">Approximate</span></td><td>Template curves with equal receptor abundance; rod pigments flagged from gene family where known. Bird eyes get measured ocular media where available (10 VPOD species) or a T50-matched approximation (13 more); oil droplets are not modelled.</td></tr>
<tr><td>T50-matched ocular media</td><td><span class="conf">Checked</span></td><td>Leave-one-out on 48 measured species: mean absolute error 0.03 transmission between 300 and 420 nm (median), largest point error 0.09 in a typical species.</td></tr>
<tr><td>Modelled prey and backgrounds</td><td><span class="conf">Illustrative</span></td><td>The "Modelled" groups are drawn curves. Use the measured groups for conclusions.</td></tr>
<tr><td>Evolution</td><td><span class="conf">Illustrative</span></td><td>Clonal toy model; pattern-evolution weights are a modelling choice.</td></tr>
<tr><td>Published colour contrasts (Adelpha study)</td><td><span class="conf">Validated</span></td><td>All 24 JNDs for two bird eyes and the butterfly eye reproduced within 0.4%, including the study's spectral smoothing.</td></tr>

<tr><td>Xiao and Cuthill bark data</td><td><span class="conf">Not used</span></td><td>Detection distances only make sense with the bark images and target measurements, which are not in the file.</td></tr>
<tr><td>Crab spider transmission files (Dryad 367d0)</td><td><span class="conf">Not used</span></td><td>Raw spectrometer and histology files; the clean species spectra from Dryad 8567b are used instead.</td></tr>
</tbody></table></div></div></section>'''
data='''<section id="data" class="tinted"><div class="wrap">
<h2>Data and credit</h2>
<div class="scroll"><table><thead><tr><th>What</th><th>Source</th><th></th></tr></thead><tbody id="credits"></tbody></table></div>
<p class="small" style="margin-top:var(--s2)">pavo and VPOD are released under the GNU GPL, so CamoTwin is released under GPL-3.0. Please cite the datasets you rely on alongside CamoTwin.</p></div></section>'''
m=m.replace('<h3 style="margin-top:22px">Data inside this build</h3>','')
m=m.replace('</div>\n</div>',AD+'</div>\n</div>',1) if '</div>\n</div>' in m else m+AD
page('methods.html','Methods · CamoTwin','Equations, validation, data and limits.',f'<section>{m}</section>{beh}{limits}{data}',
 ('Methods','How each number is computed, how it was checked, where the data come from, and what is still approximate.'))
print('pages written')
