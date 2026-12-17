import pandas as pd,numpy as np,json
import statsmodels.formula.api as smf
d=pd.read_csv('/home/claude/data/08271ec7-29724161/camoData.csv',sep='\t')
d['lumC']=np.abs(np.log(d.mothlumMean/d.locallumMean))
d['x']=(d.TargetX-d.TargetX.mean())/d.TargetX.std();d['y']=(d.TargetY-d.TargetY.mean())/d.TargetY.std()
base='logTime ~ (x+I(x**2))*(y+I(y**2)) + firstSlide + slide + C(Participant) + C(backgroundID)'
m0=smf.ols(base,d).fit();rss0=m0.ssr
res=[]
for v in ['GabRat1','GabRat2','GabRat3','GabRat4','GabRat8','GabRat16','siftLocal','siftGlobal','patternDiffLocal','patternDiffGlobal','lumDiffLocal','lumC','disRat','visRatLocal','disruptionCount','C(mothTreatment)']:
    m=smf.ols(base+' + '+v,d).fit();res.append((v,100*(rss0-m.ssr)/m0.centered_tss if False else 100*(rss0-m.ssr)/rss0,m.params.get(v,np.nan),m.pvalues.get(v,np.nan)))
r=pd.DataFrame(res,columns=['metric','pct_residual_variance','coef','p']).sort_values('pct_residual_variance',ascending=False)
print(r.to_string(index=False))
mf=smf.ols(base+' + GabRat3 + lumC',d).fit()
b=mf.params['GabRat3'];c=mf.params['lumC'];se=mf.bse['GabRat3']
q=d.GabRat3.quantile([.05,.1,.5,.9,.95]).round(3).to_dict()
print('final: GabRat3 coef %.3f (SE %.3f), lumC coef %.3f p=%.3g'%(b,se,c,mf.pvalues['lumC']))
print('GabRat3 quantiles',q,'lumC range',d.lumC.quantile([.05,.95]).round(3).to_dict())
top=d[d.GabRat3>=d.GabRat3.quantile(.9)].time.mean();bot=d[d.GabRat3<=d.GabRat3.quantile(.1)].time.mean()
print('mean time top10%% %.0f ms bottom10%% %.0f ms ratio %.2f'%(top,bot,top/bot))
med=np.exp(d.logTime.median())
json.dump({'b':b,'se':se,'c':c,'g_lo':float(d.GabRat3.quantile(.02)),'g_hi':float(d.GabRat3.quantile(.98)),'g_med':float(d.GabRat3.median()),'t_med_ms':float(med),'n':int(len(d)),'ratio_top_bottom':float(top/bot),'top_ms':float(top),'bot_ms':float(bot),'ranking':r.head(8).values.tolist()},open('calib.json','w'))
