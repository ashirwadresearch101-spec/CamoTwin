import pandas as pd,numpy as np,json
X='/mnt/user-data/uploads/65ffbf9c-supplementary_material_OMT_bird_2021.xlsx'
x=pd.read_excel(X,sheet_name=None,header=None);e=x['eye'];s=x['summary']
O={}
for c in range(1,e.shape[1]):
    sp=e.iat[0,c]
    if not isinstance(sp,str):continue
    wl=pd.to_numeric(e.iloc[7:,0],errors='coerce').values;v=pd.to_numeric(e.iloc[7:,c],errors='coerce').values
    ok=np.isfinite(wl)&np.isfinite(v)
    if ok.sum()<300:continue
    g=np.clip(np.interp(np.arange(300,701),wl[ok],v[ok]),0,1)
    O[sp.strip()]={'common':str(e.iat[1,c]).strip(),'order':str(e.iat[2,c]).strip(),'t50':float(e.iat[3,c]) if pd.notna(e.iat[3,c]) else None,'curve':[round(float(z),4) for z in g]}
for r in s.iloc[3:].itertuples(index=False):
    sp=r[4]
    if not isinstance(sp,str):continue
    sp=sp.strip();d=O.setdefault(sp,{'common':str(r[3]).strip(),'order':str(r[2]).strip(),'t50':None})
    if pd.notna(r[7]):
        try:d['t50']=float(r[7])
        except:pass
    d['sws1']=str(r[13]).strip() if pd.notna(r[13]) else None
json.dump(O,open('/home/claude/build/site/omt.json','w'),separators=(',',':'))
vp=json.load(open('/home/claude/build/site/eyes.json'));names={v[0] for v in vp}
curv=[k for k,v in O.items() if 'curve' in v]
print('species total',len(O),'with curves',len(curv),'T50 only',len(O)-len(curv))
print('VPOD matches (curve):',[k for k in curv if k in names])
print('VPOD matches (T50 only):',[k for k in O if k in names and 'curve' not in O[k]])
