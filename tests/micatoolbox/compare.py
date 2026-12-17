import json,numpy as np
js=json.load(open('/tmp/val/js.json'))['cases'];nb=len(js[0]['Ep'])
jv={}
for l in open('/tmp/val/java.txt'):
    p=l.split();k=int(p[0]);g=float(p[1]);ep=list(map(float,p[2].split(',')));eb=list(map(float,p[3].split(',')));jv[k]=(g,ep,eb)
gd,ed,pdj,pdc=[],[],[],[]
for c in js:
    g,ep,eb=jv[c['k']];gd.append(abs(c['gab']-g))
    for a,b in zip(c['Ep']+c['Eb'],ep+eb):
        if b>1e-6: ed.append(abs(a-b)/b)
    pdj.append(sum(abs(a-b) for a,b in zip(ep,eb)));pdc.append(sum(abs(a-b) for a,b in zip(c['Ep'],c['Eb'])))
gd=np.array(gd);ed=np.array(ed);pdj=np.array(pdj);pdc=np.array(pdc)
print('GabRat abs diff: max %.2e  mean %.2e'%(gd.max(),gd.mean()))
print('band energy rel diff: median %.4f  95%% %.4f  max %.4f'%(np.median(ed),np.percentile(ed,95),ed.max()))
print('PatternDiff rel diff: median %.4f max %.4f  r=%.5f'%(np.median(abs(pdc-pdj)/pdj),(abs(pdc-pdj)/pdj).max(),np.corrcoef(pdc,pdj)[0,1]))
# per scale
sc=json.load(open('/tmp/val/js.json'))['scales']
for i in range(nb):
    r=[abs(c['Ep'][i]-jv[c['k']][1][i])/jv[c['k']][1][i] for c in js if jv[c['k']][1][i]>1e-6]
    print('scale %.2f median rel diff %.4f max %.4f'%(sc[i],np.median(r),max(r)))
print('example',js[5]['pred'],js[5]['type'],js[5]['gab'],jv[5][0])
