"""Build CamoTwin data layer v2: acuity.json and lib.json from the user's downloaded Dryad / ORE datasets."""
import pandas as pd, numpy as np, json, glob, os, re, csv, io
D='/home/claude/data/'; OUT='/home/claude/build/site/'
W=np.arange(300,701)
def to_grid(wl,r,pct=True):
    wl=np.asarray(wl,float);r=np.asarray(r,float);ok=np.isfinite(wl)&np.isfinite(r);wl,r=wl[ok],r[ok]
    o=np.argsort(wl);wl,r=wl[o],r[o]
    if pct:r=r/100.0
    if wl.min()>305 or wl.max()<695:return None
    g=np.interp(W,wl,r);return np.clip(g,0,1.2)
rd=lambda a:[float('%.4g'%x) for x in a]
LIB={};CRED={}
def add(group,name,arr,cred):
    if arr is None:return
    LIB.setdefault(group,{})[name]=rd(arr);CRED[group]=cred

# 1. Dorin et al. backgrounds and flowers (Dryad fn2z34v2c)
cred_bg='Dorin, Shrestha, Garcia, Burd & Dyer, Dryad doi:10.5061/dryad.fn2z34v2c (Australian backgrounds and flowers, 300-700 nm)'
base=D+'bg/Processed Backgrounds Data 20 percent markers SUBMITTED r1/'
for sub,grp in [('BarkDryLeavesSticks 20 percent markers 96 samples','Bark, dry leaves and sticks (measured, Australia)'),('GreenLeaves 20 percent markers 65 samples','Green leaves (measured, Australia)'),('RocksMinerals 20 percent markers 346 samples','Rocks, sand and minerals (measured, Australia)')]:
    for f in sorted(glob.glob(base+sub+'/*.csv')):
        nm=os.path.basename(f)[:-4]
        if 'histogram' in nm.lower():continue
        try:x=pd.read_csv(f,header=None)
        except Exception:continue
        if x.shape[1]<3:continue
        g=to_grid(x[0],x[2])  # column 3 = smoothed reflectance (%)
        parts=nm.split('_');label=' '.join(re.sub(r'(?<=[a-z])(?=[A-Z])',' ',p) for p in parts[1:])+' #'+parts[0]
        add(grp,label,g,cred_bg)
for sub,grp,lst in [('Flowers InsectOnlyPollinated spectral reflectance data','Flowers, insect-pollinated (measured, Australia)','_FlowerData FileList 2023 Insect Pollinated Only.csv'),('Flowers BirdOnlyPollinated spectral reflectance data','Flowers, bird-pollinated (measured, Australia)','_FlowerData FileList 2023 Bird Pollinated Only.csv')]:
    names={}
    try:
        L=pd.read_csv(D+'bg/'+sub+'/'+lst,encoding='utf-8-sig')
        cc=[c for c in L.columns if 'code' in str(c).lower()][0];sc=[c for c in L.columns if 'species' in str(c).lower()][0]
        for c,s in zip(L[cc],L[sc]):
            if isinstance(s,str):names[str(c).strip().replace('.0','') if isinstance(c,float) else str(c).strip()]=s.strip()
    except Exception as e:print('names',e)
    for f in sorted(glob.glob(D+'bg/'+sub+'/*.csv')):
        b=os.path.basename(f)[:-4]
        if b.startswith('_'):continue
        x=pd.read_csv(f,header=None);g=to_grid(x[0],x[1])
        add(grp,(names.get(b) or names.get(b.split('.')[0]) or 'Sample').replace('_',' ')+' #'+b,g,cred_bg)

# 2. Crab spiders (Gawryszewski et al. 2017, Dryad 8567b): species means
S=D+'1dd3ae4a-doi_10_5061_dryad_8567b__v20170508/'
sp=pd.read_csv(S+'spec.files.csv');meta=pd.read_csv(S+'specimen+data.csv')
m=dict(zip(meta.spectrum_file_name,zip(meta.Clade,meta.country)))
grp={}
for c in sp.columns[1:]:
    cl,co=m.get(c,(re.sub(r'\.\d+$','',c),''));grp.setdefault(cl,[]).append(sp[c].values)
for cl,arrs in sorted(grp.items()):
    a=np.mean(arrs,axis=0);add('Crab spiders, Thomisidae (measured)',f"{cl.replace('_',' ')} (n={len(arrs)})",to_grid(sp.wavelength,a),'Gawryszewski, Calero-Torralbo, Gillespie, Rodríguez-Gironés & Herberstein 2017, Evolution; Dryad doi:10.5061/dryad.8567b')

# 3. Delias butterflies (Dryad m37pvmdht): mean of replicate readings per patch
pat={}
for f in glob.glob(D+'delias/delias_spectro_package/data/reflection/*.txt'):
    t=open(f,encoding='latin-1').read().split('>>>>>Begin Spectral Data<<<<<')[-1]
    a=np.array([[float(v) for v in l.split()] for l in t.strip().splitlines() if len(l.split())>=2])
    key=re.match(r'([A-Za-z]+?)(UV|Red|Yellow|White)(FW|HW)',os.path.basename(f))
    sp_,col,wing=key.groups();sp_={'Caeneus':'caeneus','Canaeus':'caeneus','Dixey':'dixeyi','Dixeyi':'dixeyi','Hyparete':'hyparete','Timorensis':'timorensis'}.get(sp_,sp_.lower())
    pat.setdefault(f"Delias {sp_}, {col.lower() if col!='UV' else 'UV-reflecting'} {'forewing' if wing=='FW' else 'hindwing'}",[]).append(a)
for k,v in sorted(pat.items()):
    gs=[]
    for a in v:
        wl=a[:,0];r=np.nanmean(a[:,1:],axis=1)
        sel=(wl>=290)&(wl<=710)
        # smooth spectrometer noise with a 5 nm running mean before resampling
        g=to_grid(wl[sel],r[sel]);
        if g is not None:gs.append(np.convolve(g,np.ones(5)/5,'same'))
    if gs:add('Delias butterflies (measured)',k+f' (n={len(gs)})',np.clip(np.mean(gs,0),0,1.2),'Delias UV and aposematic patches, Dryad doi:10.5061/dryad.m37pvmdht')

# 4. Adelpha butterflies (Dryad xd2547dr5): species x patch x sex means
for f in sorted(glob.glob(D+'adelpha/Dryad_deposition/Wing_reflectance_spectra/Adelpha_*.csv')):
    b=os.path.basename(f)[:-4];x=pd.read_csv(f,encoding='utf-8-sig')
    a=x.iloc[:,1:].apply(pd.to_numeric,errors='coerce').mean(axis=1).values
    nm=b.replace('_',' ').replace(' L ',' left ').replace(' R ',' right ')
    nm=re.sub(r' (M|F)$',lambda mm:' male' if mm.group(1)=='M' else ' female',nm)
    add('Adelpha butterflies (measured)',nm+f' (n={x.shape[1]-1})',to_grid(x.iloc[:,0],a),'Adelpha fessonia and A. basiloides wing spectra, Dryad doi:10.5061/dryad.xd2547dr5')

# Acuity database
ac=[]
b=pd.read_csv(D+'a09538b0-doi_10_5061_dryad_bzkh189g3__v20240112/Bird_Acuity_Data.csv')
for r in b.itertuples():ac.append([r.Binomial_IOCWorldBirdList.replace('_',' '),r.Binomial_BirdTree.replace('_',' '),r.CommonName_IOCWorldBirdList,'Aves',float(r.Acuity_CPD),r._9,'Caves, Fernández-Juricic & Kelley 2024 (birds)'])
x=pd.read_csv(D+'a09538b0-doi_10_5061_dryad_bzkh189g3__v20240112/Behav_and_RGC_Data.csv')
have={a[1] for a in ac}|{a[0] for a in ac}
for r in x.itertuples():
    n=r.Binomial.replace('_',' ')
    if n in have:continue
    ac.append([n,n,r._3,r.Class,float(r.Behavior),'Behavior (RGC estimate %.2f)'%r.RGC_density,'Caves, Fernández-Juricic & Kelley 2024 (cross-taxa)'])
H=D+'dda0727a-doi_10_5061_dryad_2z34tmpsk__v20231114/'
th=pd.read_csv(H+'opt_cyr.csv',encoding='utf-8-sig').threshold
ac.append(['Heliconius erato cyrbia','Heliconius erato cyrbia','Heliconius butterfly','Insecta',round(float(th.mean()),3),'Behavior (optomotor, n=%d)'%len(th),'Heliconius acuity, Dryad doi:10.5061/dryad.2z34tmpsk'])
ac.sort(key=lambda a:a[0])
json.dump(ac,open(OUT+'acuity.json','w'),separators=(',',':'))
s=json.dumps({'lib':LIB,'credits':CRED},separators=(',',':'));open(OUT+'lib.json','w').write(s)
print('acuity rows',len(ac),'Heliconius mean',round(float(th.mean()),3),'n',len(th))
for k,v in LIB.items():print(len(v),k)
print('lib.json KB',len(s)//1024)
