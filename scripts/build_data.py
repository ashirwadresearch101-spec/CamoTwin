import rdata, numpy as np, pandas as pd, json, warnings, re
warnings.filterwarnings('ignore')
P='ext/pavo/';V='ext/vpod/vpod_data/VPOD_1.3/raw_database_files/'
OUT='docs/'
import os;os.makedirs(OUT,exist_ok=True)
sy=rdata.read_rda(P+'R/sysdata.rda');vs=sy['vissyst'];bi=sy['bgandilum']
assert list(vs.wl)==list(range(300,701))
r=lambda a:[float('%.7g'%float(x)) for x in a]
out={'wl':[300,700],'sens':{c:r(vs[c]) for c in vs.columns if c!='wl'},
 'illum':{c:r(bi[c]) for c in ['bluesky','D65','forestshade']},'bkg':{'green':r(bi['green']/100)},
 'spectra':{}}
for f,lab in [('flowers','Flowers (pavo data, Australia)'),('sicalis','Sicalis citrina plumage (pavo data)'),('teal','Teal wing patches (pavo data)')]:
    d=rdata.read_rda(P+f'data/{f}.rda')[f];assert list(d.wl)==list(range(300,701))
    y=d.drop(columns='wl').to_numpy(float)
    if y.max()>1:y=y/100
    out['spectra'][lab]={str(c):r(y[:,i]) for i,c in enumerate(d.columns[1:])}
s=json.dumps(out,separators=(',',':'));open(OUT+'pavo.json','w').write(s);print('pavo.json',len(s)//1024,'KB',len(out['sens']),'curves')

op=pd.read_csv(V+'opsins.csv',sep='\t',usecols=['Phylum','Class','Genus','Accession','GeneFamily'])
fam={str(a).split('.')[0]:str(f) for a,f in zip(op.Accession,op.GeneFamily) if isinstance(a,str)}
op=op[['Phylum','Class','Genus']]
tax={g:(p,c if isinstance(c,str) else '') for p,c,g in op.dropna(subset=['Genus']).itertuples(index=False,name=None) if isinstance(p,str)}
viv=pd.read_csv(V+'VPOD_in_vivo_v1.0_2025-05-09_18-17-49.csv')
het=pd.read_csv(V+'heterologous.csv',sep='\t');het=het[het.Mutations.isna()]
rows=[(s,float(l),'in vivo') for s,l in zip(viv.Full_Species,viv.LambdaMax) if isinstance(s,str)]
rows+=[(f'{g} {sp}',float(l),'heterologous:'+fam.get(str(a).split('.')[0],'')) for g,sp,l,a in zip(het.Genus,het.Species,het.LambdaMax,het.Accession) if isinstance(g,str) and isinstance(sp,str)]
sp={}
for s,l,src in rows:
    if not(300<=l<=700):continue
    s=re.sub(r'\s+',' ',s).strip();sp.setdefault(s,[]).append((l,src))
eyes=[]
for s,v in sp.items():
    isrod=lambda b:b.split(':')[-1].upper().startswith('RH1')
    cl=[]
    for grp in ([x for x in v if not isrod(x[1])],[x for x in v if isrod(x[1])]):
        ls=sorted(grp)
        if not ls: continue
        cc=[[ls[0]]]
        for x in ls[1:]:
            (cc[-1].append(x) if x[0]-cc[-1][-1][0]<=6 else cc.append([x]))
        cl+=cc
    cl.sort(key=lambda c:c[0][0])
    lm=[round(sum(a for a,_ in c)/len(c),1) for c in cl]
    srcs=sorted({b.split(':')[0] for c in cl for _,b in c})
    rod=[int(any(b.split(':')[-1].upper().startswith('RH1') for _,b in c)) for c in cl]
    p,c=tax.get(s.split(' ')[0],('',''))
    if c=='Ancestor' or 'ancest' in s.lower(): continue
    eyes.append([s,p,c,lm,'+'.join(srcs),rod])
eyes.sort()
json.dump(eyes,open(OUT+'eyes.json','w'),separators=(',',':'))
df=pd.DataFrame(eyes,columns=['sp','phy','cls','lm','src'])
print('species',len(df),'with taxonomy',(df.phy!='').sum(),'size',os.path.getsize(OUT+'eyes.json')//1024,'KB')
print(df.cls.value_counts().head(15).to_string())
for q in ['Apis','Camponotus','Cataglyphis','Myrmecia','Formica','Habronattus','Phidippus','Gallus','Cyanistes','Anolis','Canis','Papilio','Hierodula','Vespula']:
    m=df[df.sp.str.startswith(q)];print(q,m[['sp','lm']].values.tolist()[:3])
