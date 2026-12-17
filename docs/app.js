
{
const W=[];for(let l=300;l<=700;l++)W.push(l);const NW=W.length;
const g=(l,m,s)=>Math.exp(-(((l-m)/s)**2)/2), sg=(l,e,w)=>1/(1+Math.exp(-(l-e)/w));
const CTX=new Proxy({},{get:(t,k)=>k==='createImageData'?(w,h)=>({data:new Uint8ClampedArray(Math.max(1,w*h*4))}):k==='getImageData'?(x,y,w,h)=>({data:new Uint8ClampedArray(Math.max(1,w*h*4))}):()=>{},set:()=>true});
const STUB=new Proxy({},{get:(t,k)=>k==='value'||k==='textContent'||k==='innerHTML'||k==='placeholder'?'':k==='checked'||k==='hidden'?false:k==='options'||k==='files'?[]:k==='style'||k==='dataset'?{}:k==='getContext'?()=>CTX:k==='clientWidth'||k==='width'||k==='height'?0:()=>{},set:()=>true});
const $=i=>document.getElementById(i)||STUB,has=i=>!!document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D=null,VP=[],LIB2={};
const PREYGROUPS=/^(Modelled prey|Sicalis|Teal|Crab spiders|Delias|Adelpha|Your spectra)/;

function gov(lm){const a=0.8795+0.0459*Math.exp(-((lm-300)**2)/11940),lb=189+0.315*lm,bb=-40.5+0.195*lm;
 const s=W.map(l=>{const x=lm/l;return 1/(Math.exp(69.7*(a-x))+Math.exp(28*(0.922-x))+Math.exp(-14.9*(1.104-x))+0.674)+0.26*Math.exp(-(((l-lb)/bb)**2))});
 const m=Math.max(...s);return s.map(v=>v/m)}
const peak=a=>W[a.indexOf(Math.max(...a))];

const PAVO_EYES=[
 ['bluetit','Blue tit','Cyanistes caeruleus','birds',['u','s','m','l'],'bt.dc',[1,1.92,2.68,2.7],'pavo "bluetit" (Hart et al. 2000), oil droplets and ocular media included','High',''],
 ['avg.uv','Average UV-sensitive bird','Aves, UVS type','birds',['u','s','m','l'],'bt.dc',[1,2,2,4],'pavo "avg.uv" (Endler and Mielke 2005)','High','Generic avian cone ratios'],
 ['star','European starling','Sturnus vulgaris','birds',['u','s','m','l'],'st.dc',[1,2,2,4],'pavo "star" (Hart et al. 1998)','High','Generic avian cone ratios'],
 ['avg.v','Average violet-sensitive bird','Aves, VS type','birds',['u','s','m','l'],'ch.dc',[1,2,2,4],'pavo "avg.v" (Endler and Mielke 2005)','High','Generic avian cone ratios'],
 ['pfowl','Indian peafowl','Pavo cristatus','birds',['u','s','m','l'],'ch.dc',[1,1.9,2.2,2.1],'pavo "pfowl" (Hart 2002)','High',''],
 ['ctenophorus','Ornate dragon lizard','Ctenophorus ornatus','reptiles',['s','m','l'],null,[1,1,1],'pavo "ctenophorus" (Barbour et al. 2002)','High','Equal receptor abundance assumed'],
 ['apis','Honeybee','Apis mellifera','inv',['s','m','l'],null,[1,0.471,4.412],'pavo "apis" (Peitsch et al. 1992)','High',''],
 ['musca','House fly','Musca domestica','inv',['u','s','m','l'],'md.r1',[1,1,1,1],'pavo "musca"','High','Equal receptor abundance assumed'],
 ['drosophila','Vinegar fly','Drosophila melanogaster','inv',['u','s','m','l'],'dm.r1',[1,1,1,1],'pavo "drosophila" (Sharkey et al. 2020)','High','Equal receptor abundance assumed'],
 ['habronattus','Jumping spider','Habronattus pyrrithrix','inv',['s','m','l'],null,[1,1,1],'pavo "habronattus" (Zurek et al. 2015)','High','Equal abundance assumed; red channel comes from a filter'],
 ['canis','Dog','Canis familiaris','mam',['s','l'],null,[1,9],'pavo "canis"','High','S:L abundance approximate']
];
const TPL_EYES=[
 ['vp-catag','Desert ant','Cataglyphis bicolor','inv',[348.5,508],'VPOD v1.3','Medium','Template curves, equal abundance'],
 ['vp-myrm','Jack jumper ant','Myrmecia croslandi','inv',[370,470,510,550],'VPOD v1.3','Medium','Template curves, equal abundance'],
 ['vp-vesp','Common wasp','Vespula vulgaris','inv',[336,432,536],'VPOD v1.3','Medium','Template curves, equal abundance'],
 ['vp-phid','Regal jumping spider','Phidippus regius','inv',[370,532],'VPOD v1.3','Medium','Template curves, equal abundance'],
 ['vp-anol','Anole lizard','Anolis conspersus','reptiles',[365,460,500,562],'VPOD v1.3','Medium','Template curves, equal abundance, no oil droplets'],
 ['human','Human','Homo sapiens','mam',[420,530,559],'Cone peaks near Stockman and Sharpe (2000)','Medium','L:M:S abundance 10:5:1, Weber 0.02'],
 ['adelpha','Adelpha butterfly','Adelpha fessonia','inv',[355,431,530],'Receiver as modelled with Dryad xd2547dr5: templates at 355/431/530 nm, abundance 0.15:0.13:1, Weber 0.13/0.06/0.12, brightness Weber 0.16','High','Butterflies viewing butterflies; acuity from Heliconius (same family)']
];
let EYES=[];
function buildEyes(){EYES=PAVO_EYES.map(([id,name,sci,grp,rc,ach,n,ref,conf,note])=>{const cv=rc.map(r=>D.sens[id+'.'+r]);
  return{id,name,sci,grp,src:'pavo',curves:cv,lum:ach?D.sens[ach]:cv.at(-1),n,w:0.1,wl:0.1,ref,conf,note,lm:cv.map(peak)}});
 for(const[id,name,sci,grp,lm,ref,conf,note]of TPL_EYES){const cv=lm.map(gov);EYES.push({id,name,sci,grp,src:'template',curves:cv,lum:id==='human'?cv[1].map((v,i)=>v+cv[2][i]):cv.at(-1),n:id==='human'?[1,5,10]:id==='adelpha'?[0.15,0.13,1]:lm.map(()=>1),w:id==='human'?0.02:0.1,wvec:id==='adelpha'?[0.13,0.06,0.12]:null,wl:id==='adelpha'?0.16:0.1,ref,conf,note,lm})}
 for(const c of S.custom)EYES.push(customEye(c))}
let OMT={};
const omKey=sp=>OMT[sp]?sp:Object.keys(OMT).find(k=>k.split(' ').slice(0,2).join(' ')===sp.split(' ').slice(0,2).join(' '));
function omCurve(sp){const k=omKey(sp);if(!k)return null;const o=OMT[k];if(o.curve)return{c:o.curve,src:`measured ocular media, T50 ${o.t50} nm (Olsson et al. 2021)`,k};
 if(o.t50==null)return null;let best=null;for(const[kk,v]of Object.entries(OMT))if(v.curve&&v.t50!=null&&(!best||Math.abs(v.t50-o.t50)<Math.abs(best[1].t50-o.t50)))best=[kk,v];
 if(!best)return null;const d=o.t50-best[1].t50,c=W.map((l,i)=>{const x=l-d,j=Math.floor(x-300),f=x-300-j;if(j<0)return best[1].curve[0];if(j>=NW-1)return best[1].curve[NW-1];return best[1].curve[j]*(1-f)+best[1].curve[j+1]*f});
 return{c,src:`approximate ocular media: ${best[0]} curve shifted to this species' T50 of ${o.t50} nm (Olsson et al. 2021)`,k,approx:1}}
function customEye(c){let cv=c.lm.map(gov),om=null;
 if(c.om&&(om=omCurve(c.sp))){cv=cv.map(s=>{const f=s.map((v,i)=>v*om.c[i]),m=Math.max(...f);return f.map(v=>v/m)})}
 return{id:c.id,name:c.sp,sci:c.cls||'VPOD species',grp:c.grp,src:'vpod',curves:cv,lum:cv.at(-1),n:c.lm.map(()=>1),w:0.1,wl:0.1,cpd:c.cpd,cpdSrc:c.cpdSrc,ref:'VPOD v1.3, added by you'+(om?'; '+om.src:''),conf:'Medium',note:'Template curves, equal abundance'+(om?', with ocular media':''),lm:c.lm,custom:1}}

const PREYM=[
 {id:'kat',name:'Green katydid',p:548,wd:35,a:0.14,b:0.04,u:0.01,re:0},{id:'cat',name:'Green caterpillar',p:540,wd:45,a:0.12,b:0.05,u:0,re:0.35},
 {id:'moth',name:'Brown moth',p:700,wd:220,a:0.22,b:0.05,u:0.02,re:0},{id:'ant',name:'Black ant worker',p:600,wd:300,a:0,b:0.05,u:0.01,re:0},
 {id:'lady',name:'Red ladybird beetle',p:720,wd:70,a:0.6,b:0.04,u:0.02,re:0},{id:'orng',name:'Orange aposematic butterfly',p:680,wd:80,a:0.65,b:0.05,u:0.03,re:0},
 {id:'yel',name:'Yellow spider',p:640,wd:90,a:0.6,b:0.05,u:0,re:0},{id:'wUV',name:'White crab spider, UV-reflecting',p:550,wd:300,a:0,b:0.65,u:0.5,re:0},
 {id:'wNo',name:'White crab spider, UV-absorbing',p:550,wd:300,a:0,b:0.65,u:0,re:0},{id:'gry',name:'Grey lichen moth',p:550,wd:300,a:0,b:0.2,u:0.05,re:0}];
const preyR=q=>W.map(l=>Math.min(1,(q.b+q.a*g(l,q.p,q.wd))*sg(l,390,12)+q.u*g(l,350,25)+(q.re||0)*sg(l,705,12)));
const BGM=[['Green leaf',l=>0.04+0.12*g(l,550,30)+0.45*sg(l,705,12)],['Tree bark',l=>0.05+0.25*(l-300)/400],['Grey lichen on bark',l=>(0.17+0.06*(l-300)/400)*sg(l,380,15)+0.03],['Leaf-litter soil',l=>0.07+0.2*(l-300)/400],['Pale sand',l=>0.15+0.3*(l-300)/400],['Dry grass',l=>0.08+0.4*sg(l,560,40)],['Yellow flower, UV-absorbing',l=>0.05+0.65*sg(l,515,12)],['White flower, UV-absorbing',l=>0.08+0.7*sg(l,405,10)]];

let LIB={};
function buildLib(){LIB={};
 LIB['Modelled prey (CamoTwin)']=Object.fromEntries(PREYM.map(q=>[q.name,preyR(q)]));
 LIB['Modelled backgrounds (CamoTwin)']=Object.fromEntries(BGM.map(([n,f])=>[n,W.map(f)]));
 LIB['Measured leaf (pavo "green")']={'Green leaf background':D.bkg.green};
 for(const[k,v]of Object.entries(D.spectra))LIB[k]=v;
 for(const[g,o]of Object.entries(LIB2.lib||{}))LIB[g]=o;
 if(Object.keys(S.user).length)LIB['Your spectra']=S.user}
const key=(gname,n)=>gname+'||'+n;
const spec=k=>{const[a,b]=k.split('||');return LIB[a]?.[b]};
function fillLib(sel,cur){$(sel).innerHTML=Object.entries(LIB).map(([gn,o])=>`<optgroup label="${esc(gn)}">${Object.keys(o).map(n=>`<option value="${esc(key(gn,n))}">${esc(n.replace(/_/g,' '))}</option>`).join('')}</optgroup>`).join('');if(spec(cur))$(sel).value=cur}

const ILL=()=>({'Ideal (flat)':W.map(()=>1),'Blue sky (pavo)':D.illum.bluesky,'Daylight D65 (pavo)':D.illum.D65,'Forest shade (pavo)':D.illum.forestshade});

let S={rule:'max',pred:'bluetit',prey:key('Modelled prey (CamoTwin)','Green katydid'),bg:key('Measured leaf (pavo "green")','Green leaf background'),ill:'Daylight D65 (pavo)',wac:0.1,wch:{},sel:'one',seed:42,gens:120,aset:'Modelled prey (CamoTwin)',custom:[],user:{}};
try{const s=JSON.parse(localStorage.getItem('camotwin2')||localStorage.getItem('camotwin')||'{}');S={...S,...s}}catch(e){}
const persist=()=>{try{localStorage.setItem('camotwin2',JSON.stringify(S))}catch(e){}window.claude?.hot?.snapshot?.(()=>S)};

const eye=id=>EYES.find(e=>e.id===id)||EYES[0];
const wOf=E=>S.wch[E.id]??E.w;
const wacOf=E=>S.wacO?.[E.id]??E.wl??0.1;
const noiseOf=(E,f=1)=>E.wvec&&S.wch[E.id]==null?E.wvec.map(v=>v*f):weber(E.n,wOf(E)*f);
function dot(R,s,I){let t=0;for(let i=0;i<NW;i++)t+=R[i]*I[i]*s[i];return t}
function shift(a,d){if(!d)return a;return a.map((_,i)=>a[Math.max(0,Math.min(NW-1,i-d))])}
function rnl(f,e){const n=f.length;if(n<2)return 0;let num=0,den=0;
 for(let i=0;i<n;i++){let p=1;for(let k=0;k<n;k++)if(k!==i)p*=e[k];den+=p*p}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=1;for(let k=0;k<n;k++)if(k!==i&&k!==j)p*=e[k];num+=p*p*(f[i]-f[j])**2}
 return Math.sqrt(num/den)}
function weber(n,w){const s=n.reduce((a,b)=>a+b,0),r=n.map(x=>x/s),ref=r.at(-1);return r.map(x=>w*Math.sqrt(ref)/Math.sqrt(x))}
function model(E,B,opt={}){const I=ILL()[S.ill],cv=opt.sh?E.curves.map((c,i)=>shift(c,opt.sh[i])):E.curves,lum=E.lum;
 const e=noiseOf(E,opt.wf||1),wl=wacOf(E)*(opt.wl||1);
 const white=W.map(()=>1),cw=cv.map(s=>dot(white,s,I)),cb=cv.map(s=>dot(B,s,I)),lb=dot(B,lum,I);
 return{cv,I,cw,cb,eval(R){const c=cv.map(s=>dot(R,s,I)),f=c.map((v,i)=>Math.log(Math.max(v,1e-12)/Math.max(cb[i],1e-12)));
  return{c,dS:rnl(f,e),dL:Math.abs(Math.log(Math.max(dot(R,lum,I),1e-12)/Math.max(lb,1e-12)))/wl}}}}
const D2=r=>S.rule==='eu'?Math.hypot(r.dS,r.dL):S.rule==='col'?r.dS:S.rule==='lum'?r.dL:Math.max(r.dS,r.dL);
const RULES={max:'larger of ΔS and ΔL',eu:'√(ΔS²+ΔL²)',col:'ΔS only',lum:'ΔL only'};

function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
const normal=r=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(2*Math.PI*r());
function uncertainty(E,B,R){const r=rng(7),out=[];
 for(let k=0;k<200;k++){out.push(D2(model(E,B,{sh:E.curves.map(()=>Math.round(4*normal(r))),wf:Math.exp(0.2*normal(r)),wl:Math.exp(0.2*normal(r))}).eval(R)))}
 out.sort((a,b)=>a-b);return{lo:out[10],hi:out[189],p:out.filter(v=>v>1).length/out.length}}

const gam=v=>{v=Math.max(0,Math.min(1,v));return Math.round(255*(v<=0.0031308?12.92*v:1.055*v**(1/2.4)-0.055))};
function falseRGB(c,cw,k){const x=c.map((v,i)=>v/cw[i]*k),n=x.length;
 if(n===1)return[x[0],x[0],x[0]];if(n===2)return[x[1],(x[0]+x[1])/2,x[0]];if(n===3)return[x[2],x[1],x[0]];
 const rest=x.slice(0,n-2);return[x[n-1],x[n-2],rest.reduce((a,b)=>a+b,0)/rest.length]}
let HUM;
function humRGB(R,I,k){const[X,Y,Z]=HUM.map(s=>dot(R,s,I)),yw=dot(W.map(()=>1),HUM[1],I),x=X/yw*k,y=Y/yw*k,z=Z/yw*k;
 return[3.2406*x-1.5372*y-0.4986*z,-0.9689*x+1.8758*y+0.0415*z,0.0557*x-0.2040*y+1.0570*z]}
const css=a=>`rgb(${a.map(gam).join(',')})`;
const noise=[];{const r=rng(11);for(let i=0;i<70;i++)noise.push([r(),r(),0.05+r()*0.18,0.7+r()*0.6])}
function scene(cv,bgC,prC){const x=cv.getContext('2d'),w=cv.width,h=cv.height;
 x.fillStyle=css(bgC);x.fillRect(0,0,w,h);
 for(const[a,b,r,m]of noise){x.fillStyle=css(bgC.map(v=>v*m));x.beginPath();x.ellipse(a*w,b*h,r*w,r*h*0.6,a*3,0,7);x.fill()}
 const cx=w/2,cy=h/2;x.strokeStyle=css(prC.map(v=>v*0.8));x.lineWidth=3;
 for(let i=0;i<4;i++)for(const sd of[-1,1]){x.beginPath();x.moveTo(cx+sd*10,cy-8+i*6);x.quadraticCurveTo(cx+sd*(40+i*4),cy-30+i*16,cx+sd*(52+i*6),cy-6+i*20);x.stroke()}
 x.fillStyle=css(prC);x.beginPath();x.ellipse(cx,cy-12,16,13,0,0,7);x.fill();x.beginPath();x.ellipse(cx,cy+18,24,28,0,0,7);x.fill()}

const COLS=['#8a5cf6','#3b82f6','#14a34a','#d97706','#e11d48','#0891b2','#a16207','#be185d'];
function drawSpec(M,E){const svg=$('spec'),w=svg.clientWidth||600,h=230,p=28,
 X=l=>p+(l-300)/400*(w-p-8),Y=v=>h-p-Math.max(0,Math.min(1,v))*(h-p-10),
 line=(a,col,dash,wd)=>`<polyline fill="none" stroke="${col}" stroke-width="${wd||2}" ${dash?'stroke-dasharray="5 4"':''} points="${a.filter((_,i)=>i%2===0).map((v,i)=>X(W[i*2]).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}"/>`;
 let s='';for(const t of[300,400,500,600,700])s+=`<text x="${X(t)}" y="${h-8}" font-size="12" fill="var(--soft)" text-anchor="middle">${t}</text><line x1="${X(t)}" x2="${X(t)}" y1="10" y2="${h-p}" stroke="var(--line)"/>`;
 E.curves.forEach((a,i)=>{const m=Math.max(...a);s+=line(a.map(v=>v/m),COLS[i%8],0,1.5)});
 s+=line(spec(S.bg),'var(--soft)',1,2.5)+line(spec(S.prey),'var(--ink)',0,3);
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=s;
 $('leg').innerHTML=E.lm.map((l,i)=>`<span><i style="background:${COLS[i%8]}"></i>${Math.round(l)} nm</span>`).join('')+`<span><i style="background:var(--ink)"></i>prey</span><span><i style="background:var(--soft)"></i>background</span>`}

const nice=k=>k.split('||')[1].replace(/_/g,' ');
let M,last={};
function update(){
 const E=eye(S.pred),B=spec(S.bg),R=spec(S.prey);M=model(E,B);const r=M.eval(R),u=has('pD')?uncertainty(E,B,R):{lo:NaN,hi:NaN,p:NaN},d=D2(r);allModels();
 last={predator:E.name,prey:nice(S.prey),background:nice(S.bg),illuminant:S.ill,dS:r.dS,dL:r.dL,combined:d,ci90:[u.lo,u.hi],p_above_1JND:u.p,weber_colour:E.wvec&&S.wch[E.id]==null?E.wvec:wOf(E),weber_brightness:wacOf(E)};
 $('dS').textContent=r.dS.toFixed(2);$('dL').textContent=r.dL.toFixed(2);$('pD').textContent=Math.round(u.p*100)+'%';
 const by=r.dS>r.dL?'colour':'brightness';
 $('verdict').textContent=d<1?`Hidden: to a ${E.name.toLowerCase()}, the ${nice(S.prey)} should match the ${nice(S.bg)}.`:d<3?`Borderline: a ${E.name.toLowerCase()} could find the ${nice(S.prey)} on close inspection; ${by} gives it away more.`:`Conspicuous: a ${E.name.toLowerCase()} should spot the ${nice(S.prey)} easily, mainly by ${by}.`;
 $('ci').textContent=`Detectability (${RULES[S.rule]}) ${d.toFixed(2)} JND (90% range ${u.lo.toFixed(2)}–${u.hi.toFixed(2)}).${E.curves.length<2?' Only one pigment: brightness only.':''}`;
 $('ref').innerHTML=`<i>${esc(E.sci)}</i>. ${esc(E.ref)}. <span class="conf">${E.conf}</span> ${esc(E.note)}`;
 $('wch').value=E.wvec&&S.wch[E.id]==null?'':wOf(E);$('wch').placeholder=E.wvec?E.wvec.join(' / '):'';$('wac').value=wacOf(E);
 const k=0.5/Math.max(...M.cb.map((v,i)=>v/M.cw[i]));
 scene($('cvP'),falseRGB(M.cb,M.cw,k),falseRGB(r.c,M.cw,k));
 const hb=humRGB(B,M.I,1),hk=0.55/Math.max(...hb,1e-6);
 scene($('cvH'),humRGB(B,M.I,hk),humRGB(R,M.I,hk));
 $('pcap').textContent=`${E.name}, false colour`;
 if(has('spec'))drawSpec(M,E);if(has('bars'))drawWho();if(has('hbars'))drawHide();if(has('mat'))drawAtlas();if(has('pcP'))patUpdate();if(has('phOut'))photoRender();
 if(has('pop')){if(!evo.pop.length)resetEvo();else drawPop()}if(has('ctxLine'))ctxLine();persist()}

let MODS={};
function allModels(){MODS={};const B=spec(S.bg);for(const e of EYES)MODS[e.id]=model(e,B)}
function bars(id,rows,lab){const mx=Math.max(4,...rows.map(x=>x.d));
 $(id).innerHTML=rows.map(x=>`<div class="bar"><span>${esc(x.name)}</span><span class="tr"><i style="width:${(Math.min(x.d,mx)/mx*100).toFixed(1)}%;background:${x.d>1?'var(--uv)':'var(--ok)'}"></i><u style="left:${(1/mx*100).toFixed(1)}%"></u></span><span>${x.d.toFixed(1)} <span class="small">${x.t||''}</span></span></div>`).join('')}
function drawWho(){const R=spec(S.prey);
 $('whoT').textContent=`Who sees the ${nice(S.prey)}?`;
 bars('bars',EYES.map(e=>{const r=MODS[e.id].eval(R);return{name:e.name,d:D2(r),t:r.dS>r.dL?'colour':'bright'}}).sort((a,b)=>b.d-a.d))}
function drawHide(){const E=eye(S.pred),R=spec(S.prey),rows=[];
 for(const[gn,o]of Object.entries(LIB)){if(PREYGROUPS.test(gn))continue;
  for(const[n,B]of Object.entries(o))rows.push({name:n.replace(/_/g,' '),d:D2(model(E,B).eval(R))})}
 rows.sort((a,b)=>a.d-b.d);$('hideT').textContent=`Where could it hide from a ${E.name.toLowerCase()}?`;bars('hbars',rows.slice(0,12))}

let atlasRows=[];
function drawAtlas(){const set=LIB[S.aset]||LIB['Modelled prey (CamoTwin)'];
 atlasRows=Object.entries(set).map(([n,R])=>({name:n.replace(/_/g,' '),v:EYES.map(e=>D2(MODS[e.id].eval(R)))}));
 const col=v=>{const t=Math.min(1,Math.log10(1+v)/Math.log10(31));return v<1?'color-mix(in srgb, var(--ok) 35%, transparent)':`color-mix(in srgb, var(--uv) ${Math.round(18+70*t)}%, transparent)`};
 $('atlasNote').textContent=`Detectability (${RULES[S.rule]}, JND) of each spectrum against ${nice(S.bg)} under ${S.ill.toLowerCase()}. Green: below 1 JND.`;
 $('mat').innerHTML=`<thead><tr><th>Prey</th>${EYES.map(e=>`<th>${esc(e.name)}</th>`).join('')}</tr></thead><tbody>${atlasRows.map(r=>`<tr><td>${esc(r.name)}</td>${r.v.map(v=>`<td style="background:${col(v)}">${v<10?v.toFixed(1):v.toFixed(0)}</td>`).join('')}</tr>`).join('')}</tbody>`}

async function copy(text,msg){try{await navigator.clipboard.writeText(text);$(msg).textContent='Copied.'}catch(e){$(msg).textContent='Copying is blocked here; select the text and copy it instead.'}}

const evo={pop:[],hist:[],gen:0,timer:null,r:null};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const receivers=()=>S.sel==='one'?[S.pred]:EYES.filter(e=>S.sel==='all'||e.grp===S.sel).map(e=>e.id);
function score(q){const R=preyR(q),ids=receivers();let t=0;for(const id of ids)t+=D2(MODS[id].eval(R));q.d=t/Math.max(1,ids.length);q.c=M.eval(R).c;return q}
function clearEvo(){clearInterval(evo.timer);evo.timer=null;evo.pop=[];evo.hist=[];evo.gen=0;clearInterval(pevo.timer);pevo.timer=null;pevo.pop=[];pevo.gen=0;$('prun').textContent='Run 40 generations'}
function resetEvo(){clearInterval(evo.timer);evo.timer=null;$('run').textContent='Run';evo.pop=[];evo.hist=[];evo.gen=0;$('evoEnd').textContent='';
 if(!M)return;if(!receivers().length){$('evoStat').textContent='No receivers of that group in the comparison set.';return}
 const r=evo.r=rng(S.seed||1),u=(a,b)=>a+r()*(b-a);
 for(let i=0;i<40;i++)evo.pop.push(score({p:u(380,720),wd:u(30,250),a:u(0,0.7),b:u(0.02,0.5),u:u(0,0.5),re:u(0,0.5)}));log();drawPop();drawEvo()}
function log(){const ds=evo.pop.map(q=>q.d);evo.hist.push([ds.reduce((a,b)=>a+b,0)/ds.length,Math.min(...ds)]);
 const[m,b]=evo.hist.at(-1);$('evoStat').textContent=`Generation ${evo.gen}: mean detectability ${m.toFixed(2)} JND, best ${b.toFixed(2)} JND`}
function step(){const r=evo.r,u=(a,b)=>a+r()*(b-a),pop=evo.pop,eaten=new Set();
 while(eaten.size<20){const w=pop.map((q,i)=>eaten.has(i)?0:q.d**2+0.05),t=w.reduce((a,b)=>a+b,0);let x=r()*t,i=0;while((x-=w[i])>0&&i<pop.length-1)i++;eaten.add(i)}
 const surv=pop.filter((_,i)=>!eaten.has(i));
 evo.pop=surv.concat(surv.map(q=>score({p:cl(q.p+u(-15,15),380,720),wd:cl(q.wd+u(-15,15),25,300),a:cl(q.a+u(-0.04,0.04),0,0.8),b:cl(q.b+u(-0.03,0.03),0.01,0.8),u:cl(q.u+u(-0.03,0.03),0,0.6),re:cl(q.re+u(-0.03,0.03),0,0.6)})));
 evo.gen++;log();drawPop();drawEvo();if(evo.gen>=S.gens)summary()}
const best=()=>[...evo.pop].sort((a,c)=>a.d-c.d)[0];
function summary(){const b=best(),R=preyR(b);
 const seen=EYES.filter(e=>D2(MODS[e.id].eval(R))>1).map(e=>e.name);
 const hue=b.a<0.08?'achromatic':b.p<450?'violet–blue':b.p<500?'blue–green':b.p<570?'green':b.p<610?'yellow':'orange–red';
 $('evoEnd').textContent=`Best evolved prey: ${hue}, base reflectance ${b.b.toFixed(2)}, UV ${b.u.toFixed(2)}, far-red edge ${b.re.toFixed(2)}. Still above 1 JND for: ${seen.length?seen.join(', '):'no receiver in the set'}.`}
function drawPop(){if(!M)return;const k=0.5/Math.max(...M.cb.map((v,i)=>v/M.cw[i])),bg=css(falseRGB(M.cb,M.cw,k));
 $('pop').innerHTML=[...evo.pop].sort((a,b)=>a.d-b.d).map(q=>`<div style="background:${bg}" title="${q.d.toFixed(2)} JND"><i style="background:${css(falseRGB(q.c,M.cw,k))}"></i></div>`).join('')}
function drawEvo(){const svg=$('evoChart'),w=svg.clientWidth||500,h=200,p=30,H=evo.hist;if(!H.length){svg.innerHTML='';return}
 const mx=Math.max(1,...H.map(r=>r[0])),X=i=>p+i/S.gens*(w-p-8),Y=v=>h-p-Math.min(v,mx)/mx*(h-p-10),
 pl=(j,c)=>`<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${H.map((r,i)=>X(i).toFixed(1)+','+Y(r[j]).toFixed(1)).join(' ')}"/>`;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 svg.innerHTML=`<line x1="${p}" x2="${w-8}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="${p+4}" y="${Y(1)-4}" font-size="12" fill="var(--soft)">1 JND</text><text x="${p}" y="${h-8}" font-size="12" fill="var(--soft)">generation 0</text><text x="${w-8}" y="${h-8}" font-size="12" fill="var(--soft)" text-anchor="end">${S.gens}</text><text x="2" y="16" font-size="12" fill="var(--soft)">${mx.toFixed(0)}</text>`+pl(0,'var(--uv)')+pl(1,'var(--ok)')}

const AQUA=new Set(['Actinopteri','Malacostraca','Hyperoartia','Leptocardii','Sarcopterygii','Merostomata','Chondrichthyes','Cephalopoda']);
let pick=null;
function search(){const q=$('q').value.trim().toLowerCase();if(q.length<2){$('hits').innerHTML='';return}
 const hits=VP.filter(([sp,ph,c,lm])=>sp.toLowerCase().includes(q)&&(!$('multi').checked||lm.length>1)&&(!$('terr').checked||!AQUA.has(c))).slice(0,40);
 $('hits').innerHTML=hits.length?hits.map(([sp,ph,c,lm],i)=>`<button class="ghost" data-sp="${esc(sp)}"><b>${esc(sp)}</b><span class="small">${esc(c||'class not in VPOD')} · ${lm.map(Math.round).join(', ')} nm</span></button>`).join(''):'<p class="small">No match.</p>'}
function showEye(sp){const v=VP.find(x=>x[0]===sp);if(!v)return;pick=v;const[name,ph,c,lm,src,rod=[]]=v;
 $('eyeCard').hidden=false;
 $('eyeCard').innerHTML=`<h3><i>${esc(name)}</i></h3><p class="small">${esc([ph,c].filter(Boolean).join(', ')||'Taxonomy not recorded in VPOD')} · source: ${esc(src)}. Pigments marked rod come from VPOD's Rh1 gene family and start unticked. ${ph==='Chordata'&&!rod.some(Boolean)?'Vertebrate rods usually sit near 490–510 nm; untick one there if it is a rod.':''}</p>
 <div class="rc">${lm.map((l,i)=>`<label><input type="checkbox" id="pg${i}" ${rod[i]?'':'checked'}>${Math.round(l)} nm${rod[i]?' (rod)':''}</label>`).join('')}</div>
 <p class="small">${(()=>{const a=acFind(name);return a?`Acuity ${a[4]} cycles/degree (${esc(a[5])}; ${esc(a[6])}).`:'No acuity measurement in the database; a group default will be used.'})()}</p>
 ${(()=>{const o=omCurve(name);return o?`<label class="chk" style="margin-top:8px"><input type="checkbox" id="omChk" checked> Apply ${esc(o.src)}</label>`:c==='Aves'?'<p class="small">No ocular media data for this bird; lens filtering is not applied, so UV contrast may be overestimated.</p>':''})()}
 <div class="row"><label class="small" for="grp" style="flex:0 0 auto">Group</label><select id="grp" style="max-width:200px"><option value="inv">Invertebrate</option><option value="birds">Bird</option><option value="reptiles">Reptile</option><option value="mam">Mammal</option><option value="other">Other</option></select>
 <button id="useEye">Use as predator</button></div>`;
 $('grp').value=ph==='Arthropoda'?'inv':c==='Aves'?'birds':c==='Lepidosauria'||c==='Testudines'?'reptiles':c==='Mammalia'?'mam':'other';
 $('useEye').addEventListener('click',addEye)}
function addEye(){const[sp,ph,c,lm]=pick,sel=lm.filter((_,i)=>$('pg'+i).checked);if(!sel.length)return;const ac=acFind(sp),useOm=$('omChk').checked&&!!omCurve(sp);
 const id='u-'+sp.replace(/\W+/g,'-')+'-'+sel.map(Math.round).join('-')+(useOm?'-om':'');
 if(!S.custom.some(x=>x.id===id))S.custom.push({id,sp,cls:c,grp:$('grp').value,lm:sel,om:useOm,cpd:ac?.[4],cpdSrc:ac?`${ac[5]} (${ac[6]})`:null});
 buildEyes();fillPred();S.pred=id;$('pred').value=id;clearEvo();update();drawReg();
 $('added').textContent=`${sp} added. It now appears in every comparison, the atlas and community evolution. Added eyes are kept in this browser.`;
 location.hash='sim'}

function interp(pts){const sc=Math.max(...pts.map(p=>p[1]))>1.5?100:1;
 return W.map(l=>{if(l<=pts[0][0])return pts[0][1]/sc;if(l>=pts.at(-1)[0])return pts.at(-1)[1]/sc;let j=1;while(pts[j][0]<l)j++;const[a,b]=[pts[j-1],pts[j]],t=(l-a[0])/(b[0]-a[0]);return Math.max(0,(a[1]+t*(b[1]-a[1]))/sc)})}
function parseTable(txt,fname){const lines=txt.split(/\r?\n/).map(l=>l.trim()).filter(Boolean),sp=l=>l.split(/[,;\t]|\s{2,}|\s/).filter(x=>x!=='');
 let head=null,rows=[];for(const l of lines){const c=sp(l);if(c.every(x=>isFinite(+x)))rows.push(c.map(Number));else if(!rows.length)head=c}
 rows=rows.filter(r=>r.length>=2).sort((a,b)=>a[0]-b[0]);if(rows.length<3)return 0;
 const nc=Math.min(...rows.map(r=>r.length));let added=0;
 for(let j=1;j<nc;j++){const nm=(head&&head[j])||(fname?fname.replace(/\.\w+$/,''):'Spectrum')+(nc>2?' '+j:'');S.user[nm]=interp(rows.map(r=>[r[0],r[j]]));added++}
 const lo=rows[0][0];return{added,lo}}
function afterImport(res,src){if(!res){$('libMsg').textContent=`Could not read ${src}: need a wavelength column and at least three rows.`;return}
 buildLib();fillLib('prey',S.prey);fillLib('bg',S.bg);fillLib('pmark',PT.mark);fillLib('pbgB',PT.bgB);fillSets();persist();
 $('libMsg').textContent=`Added ${res.added} spectrum${res.added>1?'a':''} from ${src} to "Your spectra".${res.lo>320?` Data start at ${res.lo} nm, so UV below that is extrapolated and UV-based results are uncertain.`:''}`}

function fillPred(){const grp={birds:'Birds',reptiles:'Reptiles',inv:'Invertebrates',mam:'Mammals',other:'Other'};
 $('pred').innerHTML=Object.entries(grp).map(([k,v])=>{const es=EYES.filter(e=>e.grp===k);return es.length?`<optgroup label="${v}">${es.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}${e.custom?' (added)':''}</option>`).join('')}</optgroup>`:''}).join('');$('pred').value=S.pred}
function fillSets(){$('aset').innerHTML=Object.keys(LIB).map(k=>`<option>${esc(k)}</option>`).join('');$('aset').value=LIB[S.aset]?S.aset:'Modelled prey (CamoTwin)'}
function drawReg(){$('regT').innerHTML=`<thead><tr><th>Receiver</th><th>Receptors (peak nm)</th><th>Abundance</th><th>Acuity (c/deg)</th><th>Source</th><th>Confidence</th></tr></thead><tbody>${EYES.map(e=>`<tr><td>${esc(e.name)}<br><i class="small">${esc(e.sci)}</i></td><td>${e.lm.map(Math.round).join(', ')}</td><td>${e.n.join(':')}</td><td>${cpdOf(e)}<br><span class="small">${esc(e.cpdSrc||ACU_SRC[e.id]||'approximate')}</span></td><td>${esc(e.ref)}${e.note?'. '+esc(e.note):''}</td><td><span class="conf">${e.conf}</span></td></tr>`).join('')}</tbody>`}

function validate(){const sic=D.spectra['Sicalis citrina plumage (pavo data)'],ap=['s','m','l'].map(r=>D.sens['apis.'+r]),one=W.map(()=>1);
 const grp={};for(const[n,R]of Object.entries(sic)){const q=ap.map(s=>dot(R,s,one)),t=q.reduce((a,b)=>a+b,0);(grp[n.split('.').pop()]??=[]).push({q:q.map(v=>v/t),l:dot(R,ap[2],one)})}
 const gm=a=>Math.exp(a.reduce((s,v)=>s+Math.log(v),0)/a.length),G={};
 for(const[k,a]of Object.entries(grp))G[k]={q:[0,1,2].map(i=>gm(a.map(x=>x.q[i]))),l:gm(a.map(x=>x.l))};
 const e=weber([1,2,3],0.1),pav=[[4.5760,8.2510],[1.1340,0.0124],[5.6378,8.2387]];let ok=true;
 const rows=[['B','C'],['B','T'],['C','T']].map(([a,b],i)=>{const dS=rnl(G[a].q.map((v,j)=>Math.log(v/G[b].q[j])),e),dL=Math.abs(Math.log(G[a].l/G[b].l))/0.1;
  const m=Math.abs(dS-pav[i][0])<6e-5&&Math.abs(dL-pav[i][1])<6e-5;ok=ok&&m;return[`${a}–${b}`,pav[i][0],dS,pav[i][1],dL,m]});
 $('vt').innerHTML=`<thead><tr><th>Patch pair</th><th>ΔS pavo</th><th>ΔS CamoTwin</th><th>ΔL pavo</th><th>ΔL CamoTwin</th><th>Match</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1].toFixed(4)}</td><td>${r[2].toFixed(4)}</td><td>${r[3].toFixed(4)}</td><td>${r[4].toFixed(4)}</td><td>${r[5]?'Yes':'No'}</td></tr>`).join('')}</tbody>`;
 $('valid').textContent=ok?'Validated: colour model matches pavo and a published study; pattern metrics match micaToolbox':'Validation mismatch: see Methods';return ok}

/* ---- Exact ports of published methods ---- */
/* ImageJ-style Gaussian blur: kernel radius from accuracy 0.0002 (float images), out-of-image pixels = nearest edge pixel */
function gauss(a,w,h,sig){if(!(sig>0))return a;if(sig>40)return boxBlur(a,w,h,sig);
 const kr=Math.ceil(sig*Math.sqrt(-2*Math.log(0.0002)))+1,k=new Float64Array(kr);let s=0;
 for(let i=0;i<kr;i++){k[i]=Math.exp(-0.5*i*i/(sig*sig));s+=i?2*k[i]:k[i]}for(let i=0;i<kr;i++)k[i]/=s;
 const t=new Float32Array(a.length);
 for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++){let v=k[0]*a[o+x];for(let d=1;d<kr;d++){const l=x-d,r=x+d;v+=k[d]*(a[o+(l<0?0:l)]+a[o+(r>w-1?w-1:r)])}t[o+x]=v}}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=k[0]*t[y*w+x];for(let d=1;d<kr;d++){const u=y-d,b=y+d;v+=k[d]*(t[(u<0?0:u)*w+x]+t[(b>h-1?h-1:b)*w+x])}a[y*w+x]=v}
 return a}
function bbox(m,w,h){let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return{x0,y0,cw:x1-x0+1,ch:y1-y0+1}}
function sdIn(a,m){let n=0,s=0,q=0;for(let i=0;i<a.length;i++)if(m[i]){n++;s+=a[i];q+=a[i]*a[i]}return n>1?Math.sqrt(Math.max(0,(q-s*s/n)/(n-1))):0}
/* micaToolbox "Pattern Colour & Luminance Measurements", DoG method: ROI cropped to its bounding box, Gaussian blur inside the ROI only,
   scales from 2 px multiplied by sqrt(2), band energy = SD of (blur at scale i - blur at scale i+1) within the ROI */
const GSCALES=(()=>{const s=[2];while(s.at(-1)*Math.SQRT2<=32.001)s.push(s.at(-1)*Math.SQRT2);return s})();
function granularity(L,w,h,mask){const b=bbox(mask,w,h),C=new Float32Array(b.cw*b.ch),M=new Uint8Array(b.cw*b.ch);
 for(let y=0;y<b.ch;y++)for(let x=0;x<b.cw;x++){const i=(y+b.y0)*w+x+b.x0;C[y*b.cw+x]=L[i];M[y*b.cw+x]=mask[i]}
 const blurIn=s=>{const a=gauss(Float32Array.from(C),b.cw,b.ch,s);for(let i=0;i<a.length;i++)if(!M[i])a[i]=C[i];return a};
 let A=blurIn(GSCALES[0]);const E=[];
 for(let k=0;k<GSCALES.length-1;k++){const B=blurIn(GSCALES[k+1]),d=new Float32Array(A.length);for(let i=0;i<d.length;i++)d[i]=A[i]-B[i];E.push(sdIn(d,M));A=B}
 return E}
/* micaToolbox GabRat_Disruption.java (Troscianko et al. 2017): 4 angles, gamma 1, frequency 2 cycles per kernel width, phase pi/2 */
function gabKernels(sigma,nA=4,gamma=1,Fx=2){const sx=sigma,sy=sigma/gamma,L=Math.max(1,Math.max(sx,sy)),fs=Math.round(6*L+1),mid=Math.floor(fs/2)+1,psi=Math.PI/2,K=[];
 for(let i=0;i<nA;i++){const th=Math.PI/nA*i,k=new Float64Array(fs*fs);
  for(let y=0;y<fs;y++)for(let x=0;x<fs;x++){const xp=(x-mid+1)*Math.cos(th)+(y-mid+1)*Math.sin(th),yp=(y-mid+1)*Math.cos(th)-(x-mid+1)*Math.sin(th);
   k[y*fs+x]=1/(2*Math.PI*sx*sy)*Math.exp(-0.5*(xp*xp/(sx*sx)+yp*yp/(sy*sy)))*Math.cos(2*Math.PI*(Fx*xp)/fs+psi)}K.push(k)}
 return{K,fs,mid,nA}}
function gabrat(img,w,h,mask,sigma){const{K,fs,mid,nA}=gabKernels(sigma),b=bbox(mask,w,h),ed=new Uint8Array(w*h);
 const m=(x,y)=>mask[(y+b.y0)*w+x+b.x0];
 for(let y=0;y<b.ch-1;y++)for(let x=0;x<b.cw;x++){if(m(x,y)&&!m(x,y+1))ed[(y+b.y0)*w+x+b.x0]=1;if(m(x,y+1)&&!m(x,y))ed[(y+1+b.y0)*w+x+b.x0]=1}
 for(let y=0;y<b.ch;y++)for(let x=0;x<b.cw-1;x++){if(m(x,y)&&!m(x+1,y))ed[(y+b.y0)*w+x+b.x0]=1;if(m(x+1,y)&&!m(x,y))ed[(y+b.y0)*w+x+b.x0+1]=1}
 for(let y=0;y<b.ch;y++){if(m(0,y))ed[(y+b.y0)*w+b.x0]=1;if(m(b.cw-1,y))ed[(y+b.y0)*w+b.cw+b.x0-1]=1}
 for(let x=0;x<b.cw;x++){if(m(x,0))ed[b.y0*w+x+b.x0]=1;if(m(x,b.ch-1))ed[(b.ch+b.y0-1)*w+x+b.x0]=1}
 const pts=[];for(let y=b.y0;y<b.ch+b.y0;y++)for(let x=b.x0;x<b.cw+b.x0;x++)if(ed[y*w+x])pts.push([x,y]);
 let sum=0;
 for(const[xc,yc]of pts){const xf=xc-mid+1,yf=yc-mid+1,me=new Float64Array(nA),ie=new Float64Array(nA);
  for(let i=0;i<nA;i++){const k=K[i];let a=0,c=0;
   for(let y=0;y<fs;y++){const yy=yf+y;if(!(yy<h&&yy>0))continue;for(let x=0;x<fs;x++){const xx=xf+x;if(!(xx<w&&xx>0))continue;const kv=k[y*fs+x];a+=mask[yy*w+xx]*kv;c+=img[yy*w+xx]*kv}}
   me[i]=Math.abs(a);ie[i]=Math.abs(c)}
  let ang=0,best=0;for(let i=0;i<nA;i++)if(me[i]>best){best=me[i];ang=i}
  const orth=ang<nA/2?ang+nA/2:ang-nA/2;sum+=ie[orth]/(ie[orth]+ie[ang])}
 return pts.length?sum/pts.length:NaN}

/* ---------- Pattern lab ---------- */
const ACU={bluetit:5,'avg.uv':5,star:7,'avg.v':7,pfowl:20.6,ctenophorus:4,apis:0.26,musca:0.25,drosophila:0.08,habronattus:8,canis:12,'vp-catag':0.2,'vp-myrm':0.5,'vp-vesp':0.3,'vp-phid':8,'vp-anol':6,human:60};
const ACU_SRC={apis:'behavioural gratings, 0.25–0.34 c/deg (Srinivasan & Lehrer 1988)',canis:'mean in bright light, range 5.5–19.5 (Lind et al. 2017)',musca:'from a ~2° interommatidial angle, comparable to fruit flies (approximate)',pfowl:'Hart 2002 (checked)',human:'about 60 (Caves et al. 2018)',habronattus:'human is 5–10× sharper (checked)','vp-phid':'human is 5–10× sharper (checked)'};
const ACU_GRP={birds:5,reptiles:4,inv:0.3,mam:5,other:2};
let ACDB=[];const acFind=n=>ACDB.find(a=>a[0]===n||a[1]===n);
function acuFromDb(){const m=(arr)=>{const v=arr.filter(Boolean).map(a=>a[4]);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};
 const med=a=>{const v=a.map(x=>x[4]).sort((x,y)=>x-y);return v.length?v[Math.floor(v.length/2)]:null};
 const set=(id,val,src)=>{if(val!=null){ACU[id]=+val.toFixed(2);ACU_SRC[id]=src}};
 set('star',acFind('Sturnus vulgaris')?.[4],'Sturnus vulgaris, RGC density (Caves et al. 2024)');
 set('pfowl',acFind('Pavo cristatus')?.[4],'Pavo cristatus, RGC density (Caves et al. 2024)');
 set('bluetit',m([acFind('Poecile carolinensis'),acFind('Baeolophus bicolor')]),'mean of two Paridae relatives (Caves et al. 2024); blue tit itself not measured');
 set('avg.v',acFind('Gallus gallus')?.[4],'Gallus gallus, behaviour (Caves et al. 2024)');
 const pas=ACDB.filter(a=>a[6].includes('birds')&&['Passeriformes'].some(()=>true)&&a[3]==='Aves');
 set('avg.uv',med(ACDB.filter(a=>a[3]==='Aves'&&a[4]<20)),'median of small-eyed birds in Caves et al. 2024');
 set('adelpha',acFind('Heliconius erato cyrbia')?.[4],'Heliconius erato cyrbia, optomotor (Dryad 2z34tmpsk); same family, used as proxy')
 const FE={'vp-catag':[0.13,'Cataglyphis bicolor, Δφ 4.0° (Feller et al. 2021, Table 1)'],'vp-myrm':[0.29,'Myrmecia gulosa, Δφ 1.7°; same genus as M. croslandi (Feller et al. 2021, Table 1)'],'vp-vesp':[0.5,'Vespula vulgaris, Δφ 1.0° (Feller et al. 2021, Table 1)'],drosophila:[0.11,'Drosophila melanogaster, mean of 0.12 and 0.10 (Feller et al. 2021, Table 1)'],musca:[0.26,'Musca domestica, mean of 0.20 and 0.31 (Feller et al. 2021, Table 1)'],
  'vp-phid':[2.5,'principal-eye resolution about 0.2° in dendryphantine jumping spiders (Land 1969); Portia reaches about 12'],habronattus:[2.5,'principal-eye resolution about 0.2° in small jumping spiders (Land 1969)'],
  ctenophorus:[4,'not measured for Ctenophorus; set inside the range for other lizards, 2.05 (Podarcis, behaviour; Kawamoto et al.) to 6.8 (Tiliqua, retinal ganglion cells; New & Bull 2011)'],
  'vp-anol':[12.5,'central fovea, anatomical limit (Fleishman et al. 2020); behavioural threshold for colour patterns is 1.21 (Fleishman et al. 2017)']};
 for(const k in FE)set(k,FE[k][0],FE[k][1])}
const cpdOf=E=>S.cpd?.[E.id]??E.cpd??ACU[E.id]??ACU_GRP[E.grp]??1;
const PT={type:'disruptive',mark:'',cover:35,msize:3,len:15,bgB:'',bcover:30,grain:6,dist:30,seed:3,obj:'cp',gsig:0};
const CAL={b:3.489,se:0.177,gmed:0.322,glo:0.160,ghi:0.439,tmed:2.70,n:3819,deg:3/27.9};
function gabSigma(E,G,distCm){if(PT.gsig>0)return PT.gsig*G.w/160;const degPx=Math.atan(G.px/(distCm*10))*180/Math.PI;const s=CAL.deg*(60/cpdOf(E))/degPx;return Math.min(G.w/8,Math.max(1,s))}
const gabRaw=(E,G,distCm)=>CAL.deg*(60/cpdOf(E))/(Math.atan(G.px/(distCm*10))*180/Math.PI);

function vnoise(w,h,cell,r){const gw=Math.ceil(w/cell)+2,gh=Math.ceil(h/cell)+2,gr=new Float32Array(gw*gh).map(()=>r()),o=new Float32Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const fx=x/cell,fy=y/cell,ix=Math.floor(fx),iy=Math.floor(fy),tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),
  a=gr[iy*gw+ix],b=gr[iy*gw+ix+1],c=gr[(iy+1)*gw+ix],d=gr[(iy+1)*gw+ix+1];o[y*w+x]=(a+(b-a)*sx)+((c+(d-c)*sx)-(a+(b-a)*sx))*sy}return o}
function quantMask(vals,idx,cover){const v=idx.map(i=>vals[i]).sort((a,b)=>a-b),t=v[Math.min(v.length-1,Math.floor(v.length*cover))]??-1,m=new Uint8Array(vals.length);if(cover<=0)return m;for(const i of idx)if(vals[i]<t)m[i]=1;return m}
function geometry(P,w,h){const px=P.len*4/w,L=P.len/px,cx=w/2,cy=h/2,body=new Uint8Array(w*h),ring=new Uint8Array(w*h),ins=[],out=[];
 const inE=(x,y,ex,ey,rx,ry)=>((x-ex)/rx)**2+((y-ey)/ry)**2<=1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;
  if(inE(x,y,cx,cy-0.25*L,0.2*L,0.17*L)||inE(x,y,cx,cy+0.12*L,0.28*L,0.33*L)){body[i]=1;ins.push(i)}
  else{out.push(i);if(((x-cx)/(0.75*L))**2+((y-cy)/(0.85*L))**2<=1)ring[i]=1}}
 const r=rng(P.seed),bn=vnoise(w,h,Math.max(1.5,P.grain/px),r),bgB=quantMask(bn,out,P.bcover/100);
 const ms=Math.max(1,P.msize/px),mark=new Uint8Array(w*h);
 const edgeD=new Float32Array(w*h).fill(99);const ol=[];
 for(const i of ins){const x=i%w,y=(i/w)|0;if(!body[i-1]||!body[i+1]||!body[i-w]||!body[i+w])ol.push(i)}
 if(P.type!=='uniform'){const n=vnoise(w,h,ms,r),v=new Float32Array(w*h);
  for(const i of ins){const x=i%w,y=(i/w)|0;
   v[i]=P.type==='stripes'?((y/ms)%2<1?0:1)+0.001*x:P.type==='spots'?n[i]**3:P.type==='disruptive'?n[i]-Math.max(0,1-edgeD[i]/(ms*1.2))*0.8:n[i]}
  if(P.type==='stripes'){for(const i of ins)if(v[i]<1&&((((i/w)|0)/ms)%(2)<2*P.cover/100))mark[i]=1}
  else if(P.type==='spots'||P.type==='disruptive'){const dis=P.type==='disruptive',src=dis?ol:ins,rr=Math.max(0.8,dis?ms:ms/2),tgt=ins.length*P.cover/100;let got=0;
   for(let t=0;t<800&&got<tgt;t++){const c=src[Math.floor(r()*src.length)],cx0=c%w,cy0=(c/w)|0;
    for(let y=Math.floor(cy0-rr);y<=cy0+rr;y++)for(let x=Math.floor(cx0-rr);x<=cx0+rr;x++){if(x<0||y<0||x>=w||y>=h)continue;const i=y*w+x;if(body[i]&&!mark[i]&&(x-cx0)**2+(y-cy0)**2<=rr*rr){mark[i]=1;got++}}}}
  else{const mm=quantMask(v,ins,P.cover/100);for(const i of ins)mark[i]=mm[i]}}
 const sb=new Float32Array(w*h);for(let i=0;i<w*h;i++)sb[i]=body[i];boxBlur(sb,w,h,1.2);
 const outline=[];for(let k=0;k<ol.length;k+=2){const i=ol[k],x=i%w,y=(i/w)|0;if(x<2||y<2||x>w-3||y>h-3)continue;
  const gx=sb[i+1]-sb[i-1],gy=sb[i+w]-sb[i-w],g=Math.hypot(gx,gy)||1;outline.push([x,y,gx/g,gy/g])}
 return{w,h,px,body,ring,bgB,mark,outline}}
const _P=new Float64Array(4096);
function blur1(src,dst,n,stride,off,r){const P=_P,d=2*r+1;P[0]=0;for(let i=0;i<n;i++)P[i+1]=P[i]+src[off+i*stride];
 const a0=src[off],a1=src[off+(n-1)*stride];
 for(let x=0;x<n;x++){const lo=x-r,hi=x+r;let s=P[(hi>n-1?n-1:hi)+1]-P[lo<0?0:lo];if(lo<0)s-=lo*a0;if(hi>n-1)s+=(hi-n+1)*a1;dst[off+x*stride]=s/d}}
function boxBlur(a,w,h,sig){if(sig<0.3)return a;const r=Math.max(1,Math.round(Math.sqrt(12*sig*sig/3+1)/2-0.5)),t=new Float32Array(a.length);
 for(let pass=0;pass<3;pass++){for(let y=0;y<h;y++)blur1(a,t,w,1,y*w,r);for(let x=0;x<w;x++)blur1(t,a,h,w,x,r)}
 return a}
function patRender(E,G,specs,distCm){const I=ILL()[S.ill],ch=[...E.curves,E.lum],nC=ch.length;
 const cat=specs.map(R=>ch.map(s=>dot(R,s,I)));const N=G.w*G.h,img=ch.map(()=>new Float32Array(N));
 for(let i=0;i<N;i++){const k=G.body[i]?(G.mark[i]?1:0):(G.bgB[i]?3:2);for(let c=0;c<nC;c++)img[c][i]=cat[k][c]}
 const degPx=Math.atan(G.px/(distCm*10))*180/Math.PI,sig=(Math.sqrt(3.56/(2*Math.PI*Math.PI))/cpdOf(E))/degPx;
 for(const a of img)gauss(a,G.w,G.h,Math.min(sig,4*G.w));
 return{img,sig,degPx,dist:distCm,cw:E.curves.map(s=>dot(W.map(()=>1),s,I)),lw:dot(W.map(()=>1),E.lum,I)}}
function meanIn(a,m){let s=0,n=0;for(let i=0;i<a.length;i++)if(m[i]){s+=a[i];n++}return s/Math.max(1,n)}
function std(a,m){const mu=meanIn(a,m);let s=0,n=0;for(let i=0;i<a.length;i++)if(m[i]){s+=(a[i]-mu)**2;n++}return Math.sqrt(s/Math.max(1,n))}
function patMetrics(E,G,R,full=true){const n=E.curves.length,img=R.img;
 const fp=[],fr=[];for(let c=0;c<=n;c++){fp.push(meanIn(img[c],G.body));fr.push(meanIn(img[c],G.ring))}
 const dS=rnl(fp.slice(0,n).map((v,i)=>Math.log(v/fr[i])),noiseOf(E)),dL=Math.abs(Math.log(fp[n]/fr[n]))/wacOf(E);
 const out={dS,dL,sig:R.sig};out.D=D2(out);if(!full)return out;
 const L=img[n].map(v=>v/R.lw*100),Ep=granularity(L,G.w,G.h,G.body),Eb=granularity(L,G.w,G.h,G.ring);
 out.pd=Ep.reduce((s,v,i)=>s+Math.abs(v-Eb[i]),0);out.pdRel=out.pd/Math.max(1e-9,Eb.reduce((s,v)=>s+v,0));
 out.gsig=gabSigma(E,G,R.dist);out.gab=gabrat(L,G.w,G.h,G.body,out.gsig);return out}
function patSpecs(base){return[base||spec(S.prey),spec(PT.mark),spec(S.bg),spec(PT.bgB)]}
function drawPatCanvas(cv,E,G,R){const x=cv.getContext('2d'),im=x.createImageData(G.w,G.h),n=E.curves.length;
 const k=0.5/Math.max(...R.cw.map((c,i)=>meanIn(R.img[i],G.ring)/c));
 for(let i=0;i<G.w*G.h;i++){const rgb=falseRGB(R.img.slice(0,n).map(a=>a[i]),R.cw,k).map(gam);im.data.set([...rgb,255],i*4)}
 cv.width=G.w;cv.height=G.h;x.putImageData(im,0,0)}
function drawHumanPat(cv,G,specs){const I=ILL()[S.ill],hw=HUM.map(s=>dot(W.map(()=>1),s,I)),cols=specs.map(R=>humRGB(R,I,1));const k=0.55/Math.max(...cols[2],1e-6);
 const x=cv.getContext('2d'),im=x.createImageData(G.w,G.h);
 for(let i=0;i<G.w*G.h;i++){const c=cols[G.body[i]?(G.mark[i]?1:0):(G.bgB[i]?3:2)].map(v=>gam(v*k));im.data.set([...c,255],i*4)}
 cv.width=G.w;cv.height=G.h;x.putImageData(im,0,0)}

let GEO=null,patRows=[];
function patUpdate(){if(!spec(PT.mark)||!spec(PT.bgB))return;
 GEO=geometry(PT,160,100);const E=eye(S.pred),sp=patSpecs(),R=patRender(E,GEO,sp,PT.dist),m=patMetrics(E,GEO,R);
 drawHumanPat($('pcH'),GEO,sp);drawPatCanvas($('pcP'),E,GEO,R);
 $('pcCap').textContent=`${E.name} at ${fmtD(PT.dist)} (acuity ${cpdOf(E)} cycles/degree; blur ${R.sig.toFixed(1)} px)`;
 $('pmS').textContent=m.dS.toFixed(2);$('pmL').textContent=m.dL.toFixed(2);$('pmP').textContent=m.pd.toFixed(2);$('pmG').textContent=isFinite(m.gab)?m.gab.toFixed(3):'–';
 const inR=isFinite(m.gab)&&m.gab>=CAL.glo&&m.gab<=CAL.ghi,tr=Math.exp(CAL.b*(m.gab-CAL.gmed));
 $('pmCal').textContent=!isFinite(m.gab)?'':`Edge scale σ = ${m.gsig.toFixed(1)} px${PT.gsig>0?' (set by you)':' (human calibration scaled by acuity)'}. `+(PT.gsig<=0&&gabRaw(E,GEO,PT.dist)>GEO.w/8?`The calibrated edge scale (${gabRaw(E,GEO,PT.dist).toFixed(0)} px) exceeds the scene, so it is capped. `:'')+(m.gsig>GEO.w/16?'The edge filter is at least a quarter of the prey\'s length, so this receiver can barely judge the outline at this distance; treat GabRat and the search-time estimate with caution. ':'')+(inR?`In 3,819 human search trials (Troscianko et al. 2017), prey with this GabRat took about ${tr.toFixed(2)}× the median search time (${(CAL.tmed*tr).toFixed(1)} s against ${CAL.tmed.toFixed(1)} s).`:`This GabRat lies outside the range tested on human searchers (${CAL.glo.toFixed(2)}–${CAL.ghi.toFixed(2)}), so no search-time estimate is given.`);
 $('pmNote').textContent=`One pattern element (${PT.msize} mm) spans ${(Math.atan(PT.msize/(PT.dist*10))*180/Math.PI).toFixed(2)}°; this receiver resolves about ${(0.5/cpdOf(E)).toFixed(2)}° per line, so the markings are ${Math.atan(PT.msize/(PT.dist*10))*180/Math.PI>0.5/cpdOf(E)?'resolved':'blurred into an average colour'}.`;
 $('acu').value=cpdOf(E);
 patSweep(E,sp);patTable(sp)}
const fmtD=c=>c>=100?(c/100).toFixed(c>=1000?0:1)+' m':Math.round(c)+' cm';
function patSweep(E,sp){const ds=[5,10,20,40,80,160,320,640,1280],pts=ds.map(d=>{const m=patMetrics(E,GEO,patRender(E,GEO,sp,d),false);return[d,m.D]});
 let det=null;for(const[d,D]of pts)if(D>1)det=d;
 $('sweepT').textContent=det===null?'Below 1 JND at every distance tested.':det===1280?'Still above 1 JND at 12.8 m.':`Detectable (above 1 JND) up to about ${fmtD(det)}; beyond that it blends in.`;
 const svg=$('sweep'),w=svg.clientWidth||500,h=180,p=30,mx=Math.max(2,...pts.map(q=>q[1])),X=i=>p+i/(ds.length-1)*(w-p-10),Y=v=>h-p-Math.min(v,mx)/mx*(h-p-10);
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 svg.innerHTML=`<line x1="${p}" x2="${w-10}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="${p+4}" y="${Y(1)-4}" font-size="12" fill="var(--soft)">1 JND</text>`+
  ds.map((d,i)=>i%2===0?`<text x="${X(i)}" y="${h-8}" font-size="12" fill="var(--soft)" text-anchor="middle">${fmtD(d)}</text>`:'').join('')+
  `<polyline fill="none" stroke="var(--uv)" stroke-width="2.5" points="${pts.map((q,i)=>X(i)+','+Y(q[1])).join(' ')}"/>`+pts.map((q,i)=>`<circle cx="${X(i)}" cy="${Y(q[1])}" r="3.5" fill="var(--uv)"/>`).join('')+`<text x="2" y="16" font-size="12" fill="var(--soft)">${mx.toFixed(0)}</text>`}
function patTable(sp){patRows=EYES.map(E=>{const m=patMetrics(E,GEO,patRender(E,GEO,sp,PT.dist));return{E,m}});
 $('patT').innerHTML=`<thead><tr><th>Receiver</th><th>Acuity (c/deg)</th><th>ΔS</th><th>ΔL</th><th>PatternDiff</th><th>GabRat</th><th>Verdict</th></tr></thead><tbody>${patRows.sort((a,b)=>b.m.D-a.m.D).map(({E,m})=>`<tr><td>${esc(E.name)}</td><td>${cpdOf(E)}</td><td>${m.dS.toFixed(2)}</td><td>${m.dL.toFixed(2)}</td><td>${m.pd.toFixed(2)}</td><td>${isFinite(m.gab)?m.gab.toFixed(3):'–'}</td><td>${m.D<1?'Hidden':m.D<3?'Borderline':'Visible'}</td></tr>`).join('')}</tbody>`}

/* pattern evolution */
const pevo={pop:[],hist:[],gen:0,timer:null,r:null};const TYPES=['uniform','spots','stripes','mottle','disruptive'];
function pfit(q){const E=eye(S.pred),G=geometry({...PT,type:q.type,cover:q.cover,msize:q.msize,seed:PT.seed},96,60),sp=[preyR(q.b),preyR(q.m),spec(S.bg),spec(PT.bgB)],R=patRender(E,G,sp,PT.dist),m=patMetrics(E,G,R,true);q.R=R;
 q.m_=m;const gb=isFinite(m.gab)?m.gab:0.5;q.f=PT.obj==='c'?m.D:PT.obj==='cp'?m.D+5*m.pdRel:m.D+5*m.pdRel-3*gb;q.G=G;q.sp=sp;return q}
function randSpec(u){return{p:u(380,720),wd:u(30,250),a:u(0,0.7),b:u(0.02,0.5),u:u(0,0.5),re:u(0,0.5)}}
function mutSpec(s,u){return{p:cl(s.p+u(-15,15),380,720),wd:cl(s.wd+u(-15,15),25,300),a:cl(s.a+u(-0.04,0.04),0,0.8),b:cl(s.b+u(-0.03,0.03),0.01,0.8),u:cl(s.u+u(-0.03,0.03),0,0.6),re:cl(s.re+u(-0.03,0.03),0,0.6)}}
function pReset(){clearInterval(pevo.timer);pevo.timer=null;$('prun').textContent='Run 40 generations';const r=pevo.r=rng(PT.seed*97+1),u=(a,b)=>a+r()*(b-a);pevo.pop=[];pevo.hist=[];pevo.gen=0;
 for(let i=0;i<24;i++)pevo.pop.push(pfit({b:randSpec(u),m:randSpec(u),cover:u(10,60),msize:u(1,6),type:TYPES[Math.floor(r()*5)]}));plog();pdraw()}
function pstep(){const r=pevo.r,u=(a,b)=>a+r()*(b-a),pop=pevo.pop,eaten=new Set();
 while(eaten.size<12){const w=pop.map((q,i)=>eaten.has(i)?0:Math.max(0,q.f)**2+0.05),t=w.reduce((a,b)=>a+b,0);let x=r()*t,i=0;while((x-=w[i])>0&&i<pop.length-1)i++;eaten.add(i)}
 const sv=pop.filter((_,i)=>!eaten.has(i));pevo.pop=sv.concat(sv.map(q=>pfit({b:mutSpec(q.b,u),m:mutSpec(q.m,u),cover:cl(q.cover+u(-5,5),0,80),msize:cl(q.msize+u(-0.5,0.5),0.5,10),type:r()<0.05?TYPES[Math.floor(r()*5)]:q.type})));
 pevo.gen++;plog();pdraw()}
function plog(){const f=pevo.pop.map(q=>q.f);pevo.hist.push(Math.min(...f));const b=[...pevo.pop].sort((a,c)=>a.f-c.f)[0],tc={};for(const q of pevo.pop)tc[q.type]=(tc[q.type]||0)+1;
 $('pstat').textContent=`Generation ${pevo.gen}: best ${b.type}, colour contrast ${b.m_.D.toFixed(2)} JND, PatternDiff ${(b.m_.pd??0).toFixed(2)}, GabRat ${(b.m_.gab??0).toFixed(2)}. Population: ${Object.entries(tc).sort((a,c)=>c[1]-a[1]).map(([k,v])=>`${v} ${k}`).join(', ')}.`}
function pdraw(){const cv=$('pgrid'),x=cv.getContext('2d');cv.width=96*6;cv.height=60*4;const E=eye(S.pred);
 [...pevo.pop].sort((a,b)=>a.f-b.f).forEach((q,j)=>{const t=document.createElement('canvas');drawPatCanvas(t,E,q.G,q.R);x.drawImage(t,(j%6)*96,Math.floor(j/6)*60)})}

function patInit(){
 if(!spec(PT.mark))PT.mark=key('Modelled prey (CamoTwin)','Brown moth');if(!spec(PT.bgB))PT.bgB=key('Modelled backgrounds (CamoTwin)','Leaf-litter soil');
 fillLib('pmark',PT.mark);fillLib('pbgB',PT.bgB);
 for(const[k,v]of Object.entries({ptype:PT.type,pcover:PT.cover,pmsize:PT.msize,plen:PT.len,pbcov:PT.bcover,pgrain:PT.grain,pseed:PT.seed,pobj:PT.obj,pgsig:PT.gsig}))$(k).value=v;
 $('pdist').value=Math.log10(PT.dist);
 const num=new Set(['cover','msize','len','bcover','grain','seed','gsig']);
 for(const[id,k]of[['ptype','type'],['pmark','mark'],['pcover','cover'],['pmsize','msize'],['plen','len'],['pbgB','bgB'],['pbcov','bcover'],['pgrain','grain'],['pseed','seed'],['pobj','obj'],['pgsig','gsig']])
  $(id).addEventListener('change',e=>{PT[k]=num.has(k)?+e.target.value:e.target.value;patUpdate();if(k==='obj')pReset()});
 $('pdist').addEventListener('input',e=>{PT.dist=Math.round(10**+e.target.value);$('pdistV').textContent=fmtD(PT.dist)});
 $('pdist').addEventListener('change',()=>patUpdate());$('pdistV').textContent=fmtD(PT.dist);
 $('acu').addEventListener('change',e=>{const v=+e.target.value;if(v>0){(S.cpd??={})[S.pred]=v;patUpdate();persist()}});
 $('prun').addEventListener('click',()=>{if(pevo.timer){clearInterval(pevo.timer);pevo.timer=null;$('prun').textContent='Resume';return}
  if(!pevo.pop.length||pevo.gen>=40)pReset();$('prun').textContent='Pause';pevo.timer=setInterval(()=>{pstep();if(pevo.gen>=40){clearInterval(pevo.timer);pevo.timer=null;$('prun').textContent='Run again'}},60)});
 $('preset').addEventListener('click',pReset);
 $('cpPat').addEventListener('click',()=>copy([`# CamoTwin pattern table; pattern ${PT.type}; distance ${PT.dist} cm; prey ${nice(S.prey)}; marks ${nice(PT.mark)}; background ${nice(S.bg)} + ${nice(PT.bgB)}`,'receiver,acuity_cpd,dS,dL,PatternDiff,GabRat',...patRows.map(({E,m})=>`"${E.name}",${cpdOf(E)},${m.dS.toFixed(4)},${m.dL.toFixed(4)},${m.pd.toFixed(4)},${m.gab.toFixed(4)}`)].join('\n'),'cpPatMsg'));
 $('toLibP').addEventListener('click',()=>{if(!pevo.pop.length)return;const b=[...pevo.pop].sort((a,c)=>a.f-c.f)[0];
  PT.type=b.type;PT.cover=Math.round(b.cover);PT.msize=+b.msize.toFixed(1);S.user[`Pattern base, seed ${PT.seed}`]=preyR(b.b);S.user[`Pattern marks, seed ${PT.seed}`]=preyR(b.m);
  afterImport({added:2,lo:300},'the pattern run');S.prey=key('Your spectra',`Pattern base, seed ${PT.seed}`);PT.mark=key('Your spectra',`Pattern marks, seed ${PT.seed}`);patInit2();update()});
}
function patInit2(){fillLib('pmark',PT.mark);fillLib('pbgB',PT.bgB);$('prey').value=S.prey;for(const[k,v]of Object.entries({ptype:PT.type,pcover:PT.cover,pmsize:PT.msize}))$(k).value=v}

/* ---------- Photo mode: AcuityView-style blur of any photo ---------- */
const PH={src:'photos/caves_1.jpg',w:60,d:150,px:null,pw:0,phh:0};
const lin=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4};
function photoInit(){if(!has('phOut'))return;
 const sel=$('phDemo');sel.addEventListener('change',e=>{PH.src=e.target.value;loadPhoto()});
 $('phFile').addEventListener('change',e=>{const f=e.target.files[0];if(f){PH.src=URL.createObjectURL(f);loadPhoto()}});
 for(const[id,k]of[['phW','w'],['phD','d']]){$(id).value=PH[k];$(id).addEventListener('change',e=>{const v=+e.target.value;if(v>0){PH[k]=v;photoRender()}})}
 loadPhoto()}
function loadPhoto(){const im=new Image();im.onload=()=>{const s=Math.min(1,420/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data,px=[0,1,2].map(ch=>{const a=new Float32Array(w*h);for(let i=0;i<w*h;i++)a[i]=lin(d[i*4+ch]);return a});PH.px=px;PH.pw=w;PH.phh=h;
  const o=$('phIn');o.width=w;o.height=h;o.getContext('2d').drawImage(im,0,0,w,h);photoRender()};im.src=PH.src}
function blurPhoto(E,w,h){const degPx=Math.atan((PH.w/PH.pw)/PH.d)*180/Math.PI,sig=(Math.sqrt(3.56/(2*Math.PI*Math.PI))/cpdOf(E))/degPx;
 const out=PH.px.map(a=>gauss(Float32Array.from(a),PH.pw,PH.phh,Math.min(sig,4*PH.pw)));return{out,sig}}
function toCanvas(cv,ch,w,h){cv.width=w;cv.height=h;const x=cv.getContext('2d'),im=x.createImageData(w,h);for(let i=0;i<w*h;i++){im.data[i*4]=gam(ch[0][i]);im.data[i*4+1]=gam(ch[1][i]);im.data[i*4+2]=gam(ch[2][i]);im.data[i*4+3]=255}x.putImageData(im,0,0)}
function photoRender(){if(!PH.px||!has('phOut'))return;const E=eye(S.pred),{out,sig}=blurPhoto(E);toCanvas($('phOut'),out,PH.pw,PH.phh);
 const cyc=1/cpdOf(E),fine=2*PH.d*Math.tan(cyc/2*Math.PI/180);
 $('phCap').textContent=`${E.name} at ${fmtD(PH.d)}: acuity ${cpdOf(E)} cycles/degree, so detail smaller than about ${fine<1?(fine*10).toFixed(1)+' mm':fine.toFixed(1)+' cm'} merges. Blur σ = ${sig.toFixed(1)} px.`;
 if(has('phGrid')){$('phGrid').innerHTML=EYES.map((e,i)=>`<figure><canvas id="phg${i}"></canvas><figcaption>${esc(e.name)} <span class="small">${cpdOf(e)} c/deg</span></figcaption></figure>`).join('');EYES.forEach((e,i)=>toCanvas($('phg'+i),blurPhoto(e).out,PH.pw,PH.phh))}}
/* ---------- context line shared by pages ---------- */
function ctxLine(){$('ctxLine').innerHTML=`Predator <b>${esc(eye(S.pred).name)}</b> · prey <b>${esc(nice(S.prey))}</b> · background <b>${esc(nice(S.bg))}</b> · light <b>${esc(S.ill)}</b> <a href="simulator.html">change</a>`}
/* ---------- credits ---------- */
function credits(){const nn=Object.entries(LIB2.lib||{}).map(([g,o])=>`<li><b>${esc(g)}</b>: ${Object.keys(o).length} spectra</li>`).join('');if(has('libCounts'))$('libCounts').innerHTML=nn;
 if(!has('credits'))return;const c=LIB2.credits||{};
 const rows=[['Receiver curves, illuminants, example spectra','pavo 2 (Maia et al. 2019, Methods Ecol Evol); GPL ≥2','https://github.com/rmaia/pavo'],
 ['Visual pigments of about 1,500 species','VPOD v1.3; GPL-3','https://doi.org/10.5281/zenodo.19051998'],
 ['Bird acuity (94 species) and cross-taxa acuity','Caves, Fernández-Juricic & Kelley, J Exp Biol; Dryad doi:10.5061/dryad.bzkh189g3','https://doi.org/10.5061/dryad.bzkh189g3'],
 ['Butterfly acuity','Heliconius visual acuity; Dryad doi:10.5061/dryad.2z34tmpsk','https://doi.org/10.5061/dryad.2z34tmpsk'],
 ['Arthropod compound-eye acuity (385 species)','Feller et al. 2021, Arthropod Structure & Development 60:101002','https://doi.org/10.1016/j.asd.2020.101002'],
 ['Anolis acuity','Fleishman, Yeo & Perez 2017, J Exp Biol 220:2154; Fleishman, Prebish & Leal 2020, J Herpetol 54:355','https://doi.org/10.1242/jeb.150458'],
 ['Bird ocular media transmission (curves for 48 species, T50 for 71)','Olsson, Lind, Mitkus, Delhey & Kelber 2021, J Exp Biol 224:jeb243129, supplementary data','https://doi.org/10.1242/jeb.243129'],
 ['Human search times for calibration','Troscianko, Skelhorn & Stevens 2017, BMC Evol Biol 17:7; Open Research Exeter','http://hdl.handle.net/10871/24464'],
 ['Pattern and edge methods','micaToolbox (Troscianko & Stevens 2015); AcuityView (Caves & Johnsen 2018)','https://github.com/troscianko/micaToolbox'],
 ...[...new Set(Object.values(c))].map(t=>['Measured reflectance spectra',t,(t.match(/10\.\d+\/[^\s)]+/)||[''])[0]?'https://doi.org/'+t.match(/10\.\d+\/[^\s)]+/)[0].replace(/[.;,]$/,''):''])];
 $('credits').innerHTML=rows.map(([a,b,u])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${u?`<a href="${esc(u)}">Source</a>`:''}</td></tr>`).join('');}
const DBS=[
 ['Eyes, measured','pavo built-in visual systems','11 receivers with measured or modelled sensitivity curves, plus luminance receptors and illuminants. GPL ≥2.','https://github.com/rmaia/pavo'],
 ['Eyes, pigments','VPOD v1.3','In vivo and heterologous λmax for about 1,500 species; mutants and ancestral reconstructions removed. GPL-3.','https://doi.org/10.5281/zenodo.19051998'],
 ['Spectra, measured','pavo example data','36 Australian flowers, 21 Sicalis citrina plumage patches, 12 teal wing patches.','https://github.com/rmaia/pavo'],
 ['Light','pavo illuminants','Blue sky, D65 daylight and forest shade irradiance spectra.','https://github.com/rmaia/pavo'],
 ['Next to load','FReD','2,000+ flower and leaf spectra. Download CSVs and add them under "Bring your own spectra".','https://doi.org/10.1371/journal.pone.0014287'],
 ['Next to load','Natural objects, Argentina','532 spectra of bark, leaves, flowers, stones and animals (Sci Data 2025).','https://doi.org/10.1038/s41597-025-04675-9']
];

function start(d){
 if(d&&d.pred){S={...S,...d}}
 buildEyes();buildLib();HUM=['cie10_X','cie10_Y','cie10_Z'].map(k=>D.sens[k]);
 if(!EYES.some(e=>e.id===S.pred))S.pred='bluetit';if(!spec(S.prey))S.prey=key('Modelled prey (CamoTwin)','Green katydid');if(!spec(S.bg))S.bg=key('Measured leaf (pavo "green")','Green leaf background');if(!ILL()[S.ill])S.ill='Daylight D65 (pavo)';
 fillPred();fillLib('prey',S.prey);fillLib('bg',S.bg);$('ill').innerHTML=Object.keys(ILL()).map(k=>`<option>${k}</option>`).join('');$('ill').value=S.ill;fillSets();
 $('sel').value=S.sel;$('seed').value=S.seed;$('gens').value=S.gens;
 const nsp=Object.values(LIB).reduce((a,o)=>a+Object.keys(o).length,0);
 $('stats').innerHTML=[[EYES.length,'receivers ready'],[VP.length.toLocaleString(),'species in the eye builder'],[nsp.toLocaleString(),'measured and modelled spectra'],[ACDB.length,'species with measured acuity'],[(3819).toLocaleString(),'human capture trials for calibration']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('dbs').innerHTML=DBS.map(([t,n,dd,u])=>`<article><span class="small" style="color:var(--uv);font-weight:600">${t}</span><h3>${n}</h3><p>${dd}</p><a href="${u}">Open source</a></article>`).join('');
 if(has('pcP'))patInit();if(has('regT'))drawReg();validate();photoInit();credits();update();
 for(const k of['pred','prey','bg','ill'])$(k).addEventListener('change',e=>{S[k]=e.target.value;if(k!=='prey')clearEvo();update()});
 $('rule').value=S.rule;$('rule').addEventListener('change',e=>{S.rule=e.target.value;clearEvo();update()});
 $('wch').addEventListener('change',e=>{const v=+e.target.value;if(v>0){S.wch[S.pred]=v;clearEvo();update()}});
 $('wac').addEventListener('change',e=>{const v=+e.target.value;if(v>0){(S.wacO??={})[S.pred]=v;clearEvo();update()}});
 $('aset').addEventListener('change',e=>{S.aset=e.target.value;drawAtlas();persist()});
 $('cpAtlas').addEventListener('click',()=>copy([`# CamoTwin atlas; background: ${nice(S.bg)}; illuminant: ${S.ill}`,'prey,'+EYES.map(e=>`"${e.name}"`).join(','),...atlasRows.map(r=>`"${r.name}",`+r.v.map(v=>v.toFixed(4)).join(','))].join('\n'),'cpMsg'));
 $('cpRes').addEventListener('click',()=>copy(JSON.stringify(last,null,1),'cpResMsg'));
 $('run').addEventListener('click',()=>{if(evo.timer){clearInterval(evo.timer);evo.timer=null;$('run').textContent='Resume';return}
  if(evo.gen>=S.gens)resetEvo();$('run').textContent='Pause';
  evo.timer=setInterval(()=>{step();if(evo.gen>=S.gens){clearInterval(evo.timer);evo.timer=null;$('run').textContent='Run again'}},100)});
 $('reset').addEventListener('click',resetEvo);
 $('sel').addEventListener('change',e=>{S.sel=e.target.value;resetEvo();persist()});
 $('seed').addEventListener('change',e=>{S.seed=+e.target.value||1;resetEvo();persist()});
 $('gens').addEventListener('change',e=>{S.gens=cl(+e.target.value||60,10,500);e.target.value=S.gens;resetEvo();persist()});
 $('cpEvo').addEventListener('click',()=>copy([`# seed ${S.seed}; selection ${S.sel}; predator ${eye(S.pred).name}; background ${nice(S.bg)}`,'generation,mean_jnd,best_jnd',...evo.hist.map((r,i)=>`${i},${r[0].toFixed(4)},${r[1].toFixed(4)}`)].join('\n'),'evoStat'));
 $('toLib').addEventListener('click',()=>{if(!evo.pop.length)return;const n=`Evolved prey, seed ${S.seed}, gen ${evo.gen}`;S.user[n]=preyR(best());afterImport({added:1,lo:300},'the evolution run');S.prey=key('Your spectra',n);$('prey').value=S.prey;update()});
 $('q').addEventListener('input',search);$('multi').addEventListener('change',search);$('terr').addEventListener('change',search);
 $('hits').addEventListener('click',e=>{const b=e.target.closest('button[data-sp]');if(b)showEye(b.dataset.sp)});
 $('file').addEventListener('change',async e=>{for(const f of e.target.files){afterImport(parseTable(await f.text(),f.name),f.name)}});
 $('paste').addEventListener('click',()=>afterImport(parseTable($('csv').value,'Pasted'),'the pasted table'));
 const ro=new ResizeObserver(()=>{if(M){if(has('spec'))drawSpec(M,eye(S.pred));if(has('evoChart'))drawEvo();if(GEO&&has('sweep'))patSweep(eye(S.pred),patSpecs())}});for(const id of['spec','evoChart','sweep'])if(has(id))ro.observe($(id));
}

async function load(u){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);return r.json()}
Promise.all([load('pavo.json'),load('eyes.json'),load('lib.json'),load('acuity.json'),load('omt.json')]).then(([p,v,l,a,o])=>{D=p;VP=v;LIB2=l;ACDB=a;OMT=o;acuFromDb();
 window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{})})
 .catch(err=>{$('valid').textContent='Data files could not load: '+err.message});
}
