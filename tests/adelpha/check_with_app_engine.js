const fs=require('fs');let src=fs.readFileSync('/home/claude/build/site/app.js','utf8');
global.document={getElementById:()=>null,createElement:()=>({getContext:()=>({})})};global.window={};global.localStorage={getItem:()=>null,setItem(){}};global.ResizeObserver=class{observe(){}};
global.fetch=async()=>({ok:false});global.location={hash:''};
src=src.replace(/^\s*\{/,'').replace(/\}\s*$/,'');
eval(src+`
const I=JSON.parse(fs.readFileSync('/tmp/adelpha_in.json'));const pub={};
const F='/home/claude/data/adelpha/Dryad_deposition/Rstudio/Rstudio_supplement/Figure_7_ColorSpaces_VisualModels/';
for(const f of['Vave','UVave','AFE']){pub[f]={};for(const l of fs.readFileSync(F+f+'_JND_meanCI_processed.csv','utf8').split(/\\n/).slice(1)){const p=l.split(',').map(s=>s.replace(/"/g,''));if(p[0])pub[f][p[0].trim()]=+p[1]}}
const gm=a=>Math.exp(a.reduce((s,v)=>s+Math.log(v),0)/a.length);let worst=0,n=0;
for(const[f,peaks,nn,wv,wa]of[['Vave',[418,453,507,571],[1,2,4,4],null,0.22],['UVave',[372,449,502,563],[1,2,2,4],null,0.18],['AFE',[355,431,530],[0.15,0.13,1],[0.13,0.06,0.12],0.16]]){
 const sens=peaks.map(gov),E={n:nn,w:f==='Vave'?0.06:0.1,wvec:wv,id:'x'+f},e=noiseOf(E);
 const Q=I.M.map(R=>sens.map(s=>{let t=0;for(let i=0;i<401;i++)t+=R[i]*I.D65[i]*s[i];return t}));
 for(const[a,b,lab]of[['BLFWOR','FLFwOr','LFwOr'],['BRFWOr','FRFwOr','RFwOr'],['BLFWWh','FLFwWh','LFwWh'],['BLHWWh','FLHwWh','LHwWh']]){
  const A=I.grp.map((g,i)=>g===a?i:-1).filter(i=>i>=0),B=I.grp.map((g,i)=>g===b?i:-1).filter(i=>i>=0);
  const qa=sens.map((_,k)=>gm(A.map(i=>Q[i][k]))),qb=sens.map((_,k)=>gm(B.map(i=>Q[i][k])));
  const dS=rnl(qa.map((v,k)=>Math.log(v/qb[k])),e),dL=Math.abs(Math.log(qa.at(-1)/qb.at(-1)))/wa;
  for(const[k,v]of[[lab+'_c',dS],[lab+'_a',dL]]){const p=pub[f][k],d=Math.abs(v-p)/p;worst=Math.max(worst,d);n++}}}
console.log('CamoTwin engine vs published Adelpha JNDs: n='+n+', largest difference '+(100*worst).toFixed(2)+'%')`);
