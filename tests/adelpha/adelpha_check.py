import pandas as pd,numpy as np,rdata,re,json,warnings;warnings.filterwarnings('ignore')
F='/home/claude/data/adelpha/Dryad_deposition/Rstudio/Rstudio_supplement/Figure_7_ColorSpaces_VisualModels/'
w=pd.read_csv(F+'Adelpha_wings.csv');wl=w.wl.values
def loess2(x,y,span=0.25):
    n=len(x);q=int(np.floor(n*span));out=np.empty(n)
    for i,x0 in enumerate(x):
        d=np.abs(x-x0);idx=np.argpartition(d,q-1)[:q];h=d[idx].max();wts=(1-(d[idx]/h)**3)**3
        X=np.vstack([np.ones(q),x[idx]-x0,(x[idx]-x0)**2]).T;W=np.sqrt(wts)
        b=np.linalg.lstsq(X*W[:,None],y[idx]*W,rcond=None)[0];out[i]=b[0]
    return out
W=np.arange(300,701)
S={}
for c in w.columns[1:]:
    y=pd.to_numeric(w[c],errors='coerce').values;ok=np.isfinite(y)
    sm=np.maximum(loess2(wl[ok],y[ok]),0)          # procspec(opt='smooth', fixneg='zero')
    S[c]=np.interp(W,wl[ok],sm)                       # as.rspec(lim=c(300,700)) linear interpolation
M=np.array(list(S.values()))
if M.max()>1:M=M/100
def gov(lm):
    a=0.8795+0.0459*np.exp(-((lm-300)**2)/11940);x=lm/W
    al=1/(np.exp(69.7*(a-x))+np.exp(28*(0.922-x))+np.exp(-14.9*(1.104-x))+0.674)
    be=0.26*np.exp(-(((W-(189+0.315*lm))/(-40.5+0.195*lm))**2));s=al+be;return s/s.max()
D65=rdata.read_rda('/home/claude/ext/pavo/R/sysdata.rda')['bgandilum']['D65'].values
def rnl(f,e):
    n=len(f);num=0;den=0
    for i in range(n):den+=np.prod([e[k] for k in range(n) if k!=i])**2
    for i in range(n):
        for j in range(i+1,n):num+=np.prod([e[k] for k in range(n) if k not in(i,j)])**2*(f[i]-f[j])**2
    return np.sqrt(num/den)
grp=[re.sub(r'^ADE..','',c) for c in S];pairs=[('BLFWOR','FLFwOr','LFwOr'),('BRFWOr','FRFwOr','RFwOr'),('BLFWWh','FLFwWh','LFwWh'),('BLHWWh','FLHwWh','LHwWh')]
def run(peaks,n,weber,wa):
    sens=np.array([gov(p) for p in peaks]);Q=M@(sens*D65).T;L=Q[:,-1]
    rn=np.array(n)/sum(n);e=np.array(weber) if np.ndim(weber) else weber*np.sqrt(rn[-1])/np.sqrt(rn)
    gm=lambda a:np.exp(np.log(a).mean(0));out={}
    for a,b,lab in pairs:
        A=[i for i,g in enumerate(grp) if g==a];B=[i for i,g in enumerate(grp) if g==b]
        qa,qb=gm(Q[A]),gm(Q[B]);out[lab+'_c']=rnl(np.log(qa/qb),e);out[lab+'_a']=abs(np.log(gm(L[A])/gm(L[B])))/wa
    return out
res={}
for name,peaks,n,web,wa,f in [('V birds',[418,453,507,571],[1,2,4,4],0.06,0.22,'Vave'),('UV birds',[372,449,502,563],[1,2,2,4],0.1,0.18,'UVave'),('Adelpha',[355,431,530],[0.15,0.13,1],[0.13,0.06,0.12],0.16,'AFE')]:
    mine=run(peaks,n,web,wa);pub=pd.read_csv(F+f+'_JND_meanCI_processed.csv',index_col=0,encoding='utf-8-sig')
    rows=[(k,float(pub.loc[k,'JND']),mine[k]) for k in pub.index if k in mine];res[name]=rows
    print(name);[print('  %-9s published %.4f  CamoTwin %.4f  diff %+.1f%%'%(k,p,m,100*(m-p)/p)) for k,p,m in rows]
json.dump(res,open('adelpha_check.json','w'))
