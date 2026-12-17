import rdata, numpy as np, warnings, json, sys
warnings.filterwarnings('ignore')
P='ext/pavo/'
sy=rdata.read_rda(P+'R/sysdata.rda'); vs=sy['vissyst']
sic=rdata.read_rda(P+'data/sicalis.rda')['sicalis']
def vismodel(df,visual,ach='l',illum=None):
    y=df.drop(columns='wl').to_numpy(float)
    if y.max()>1: y=y/100
    S=vs[[c for c in vs.columns if c.startswith(visual+'.')]].to_numpy(float)
    I=np.ones(len(S)) if illum is None else illum
    Q=y.T@(S*I[:,None]); lum=y.T@(S[:,-1]*I)
    Q=Q/Q.sum(1,keepdims=True)
    return Q,lum,list(df.columns[1:])
def rnl(df,e):
    n=len(df)
    if n==2: return np.sqrt((df[0]-df[1])**2/(e[0]**2+e[1]**2))
    if n==3:
        a,b,c=e;f1,f2,f3=df
        return np.sqrt((a*a*(f3-f2)**2+b*b*(f3-f1)**2+c*c*(f1-f2)**2)/((a*b)**2+(a*c)**2+(b*c)**2))
    a,b,c,d=e;f1,f2,f3,f4=df
    num=(a*b)**2*(f4-f3)**2+(a*c)**2*(f4-f2)**2+(a*d)**2*(f3-f2)**2+(b*c)**2*(f4-f1)**2+(b*d)**2*(f3-f1)**2+(c*d)**2*(f2-f1)**2
    den=(a*b*c)**2+(a*b*d)**2+(a*c*d)**2+(b*c*d)**2
    return np.sqrt(num/den)
def weber(n,w):
    n=np.array(n,float);rn=n/n.sum();return w*np.sqrt(rn[-1])/np.sqrt(rn)
Q,lum,names=vismodel(sic,'apis')
grp=[nm.split('.')[-1] for nm in names]
gm=lambda x:np.exp(np.log(x).mean(0))
G={g:(gm(Q[[i for i,x in enumerate(grp) if x==g]]),gm(lum[[i for i,x in enumerate(grp) if x==g]])) for g in 'BCT'}
e=weber([1,2,3],0.1);out=[]
for a,b in [('B','C'),('B','T'),('C','T')]:
    dS=rnl(np.log(G[a][0])-np.log(G[b][0]),e);dL=abs(np.log(G[a][1]/G[b][1]))/0.1;out.append((a+'-'+b,round(dS,4),round(dL,4)))
print('python reference:',out)
print('pavo recorded   : dS 4.5760 1.1340 5.6378 | dL 8.2510 0.0124 8.2387')
