/* GeoQuest app */
{
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=Math.random;
const shuffle=(a,r=R)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mulberry=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const fmt=n=>Math.round(n).toLocaleString('en-US');
const rid=n=>Array.from({length:n},()=>'abcdefghijkmnpqrstuvwxyz23456789'[Math.floor(R()*32)]).join('');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ART=window.GQART;
const HOME='LB'; /* size comparisons are made against this country */
const IC={
 find:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
 flagmap:'<path d="M5 22V3M5 4h12l-2.2 4L17 12H5"/>',
 capital:'<path d="M3 21h18M5 21v-9M19 21v-9M9.5 21v-6h5v6M2 11l10-7 10 7z"/>',
 flags:'<path d="M4 21V4h9l-1.6 3L13 10H4M13 6h7l-1.6 3L20 12h-8.5"/>',
 water:'<path d="M2 7.5c3-3 5 3 8 0s5 3 8 0 3-1 4 0M2 13.5c3-3 5 3 8 0s5 3 8 0 3-1 4 0M2 19.5c3-3 5 3 8 0s5 3 8 0 3-1 4 0"/>',
 landmark:'<path d="M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>',
 mix:'<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M8 8h.01M16 16h.01M12 12h.01M16 8h.01M8 16h.01" stroke-width="3.2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 recenter:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3.8 6 3.8 9.5S15 18.5 12 21.5M12 2.5C9 5.5 8.2 8.5 8.2 12S9 18.5 12 21.5"/>',
 map:'<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4L15 6.5zM9 4v13.5M15 6.5V20"/>',
 snd:'<path d="M4 9.5v5h4l5 4v-13l-5 4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 mute:'<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',fwd:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 5v14M16 5v14"/>',ok:'<path d="M4 12.5l5 5L20 6.5"/>'};
const ic=(k,st='')=>`<svg class="i" viewBox="0 0 24 24" style="${st}" aria-hidden="true">${IC[k]}</svg>`;
const STAR='<path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" stroke-width="1.5" stroke-linejoin="round"/>';

/* ---------- constants ---------- */
const REG={W:'Whole world',AF:'Africa',AS:'Asia',EU:'Europe',NA:'North America',SA:'South America',OC:'Oceania'};
const LAND={AF:'#f4a940',AS:'#ec6f63',EU:'#9b8cf0',NA:'#57c48a',SA:'#f2d04b',OC:'#ff8fc0'};
const VIEW={W:{c:[18,15],a:2.5,b:[[-170,-56],[180,78]]},AF:{c:[2,18],a:1.55,b:[[-19,-36],[52,38]]},EU:{c:[52,15],a:1.0,b:[[-25,34],[45,71]]},AS:{c:[32,88],a:1.65,b:[[25,-11],[150,62]]},NA:{c:[40,-95],a:1.6,b:[[-168,6],[-52,74]]},SA:{c:[-20,-60],a:1.35,b:[[-82,-56],[-34,13]]},OC:{c:[-24,152],a:1.4,b:[[110,-48],[180,2]]}};
const MODES={find:['Find the Country','Spot it on the map','#ffc83d'],flagmap:['Flag Drop','Put the flag on the map','#ff6b57'],capital:['Capital Quiz','Name the capital city','#b3a7ff'],flags:['Flag Master','Which flag is which?','#57c48a'],water:['Water World','Rivers, lakes, seas, oceans','#4fc3f7'],landmark:['Landmark Hunt','Famous places on Earth','#ff8fc0'],mix:['Mixed Mission','A bit of everything','#f4a940']};
const LEARNT={find:'Countries',flagmap:'Countries & flags',capital:'Capitals',flags:'Flags',water:'Rivers, lakes & seas',landmark:'Landmarks'};
const LEVELS=[null,{n:'Explorer',t:30,tries:2,d:'Famous places · 30 s · 2 tries'},{n:'Adventurer',t:20,tries:2,d:'More places · 20 s · 2 tries'},{n:'Master',t:12,tries:1,d:'Everything · 12 s · 1 try'}];
const AVS=['🦊','🐼','🐯','🦁','🐸','🐵','🐧','🦉','🐙','🐢','🦄','🐬','🐨','🦒','🐘','🦜','🐳','🦖','🐲','🦅'];
const AVC=['#ff9a6b','#dfe6ee','#ffb347','#f4c542','#86df62','#d4a373','#9fd3f0','#c4a2f5','#ff8fc0','#6fdcb4','#f7b6ff','#6ec3ff','#c9d3dc','#ffd166','#b8c4d6','#7ee081','#7fb8ff','#9be15d','#ff7f7f','#e0b880'];
const avc=a=>AVC[Math.max(0,AVS.indexOf(a))];
const RANKS=[[0,'Rookie'],[200,'Scout'],[600,'Explorer'],[1500,'Navigator'],[3000,'Adventurer'],[6000,'Globetrotter'],[10000,'Geo Legend']];
const rankOf=xp=>{let i=0;while(i<RANKS.length-1&&xp>=RANKS[i+1][0])i++;return i};
const avRank=i=>i<8?0:1+Math.floor((i-8)/2); /* buddies 9+ unlock as you rank up */
const PK=['rivers','lakes','seas','landmarks'];
const ACH=[
 {id:'first',e:'🎒',n:'First steps',d:'Finish your first game'},
 {id:'perfect',e:'💯',n:'Perfect!',d:'Get every question right'},
 {id:'streak5',e:'🔥',n:'On fire',d:'5 right in a row'},
 {id:'streak10',e:'☄️',n:'Unstoppable',d:'10 right in a row'},
 {id:'speed',e:'⚡',n:'Lightning',d:'Right answer in under 3 seconds'},
 {id:'score1k',e:'🏆',n:'Big scorer',d:'1,000 points in one game'},
 {id:'score15',e:'👑',n:'Mega scorer',d:'1,500 points in one game'},
 {id:'master',e:'🎓',n:'Master',d:'3 stars on a Master level'},
 {id:'pass25',e:'📘',n:'Collector',d:'25 countries in your passport'},
 {id:'pass100',e:'🌍',n:'Globetrotter',d:'100 countries in your passport'},
 {id:'passall',e:'🌐',n:'World master',d:'Every country in your passport'},
 {id:'cont',e:'🗺️',n:'Continent expert',d:'Every country of one continent'},
 {id:'lm10',e:'🗼',n:'Sightseer',d:'10 landmarks in your passport'},
 {id:'water15',e:'🌊',n:'Water explorer',d:'15 rivers, lakes or seas'},
 {id:'daily3',e:'📅',n:'Habit',d:'Play 3 days in a row'},
 {id:'daily7',e:'🗓️',n:'Super habit',d:'Play 7 days in a row'},
 {id:'learn',e:'📖',n:'Curious mind',d:'Finish a Learn tour'},
 {id:'friends',e:'🤝',n:'Team player',d:'Play a challenge with friends'}];

/* ---------- store: several explorers can share one device ---------- */
let S={};try{S=JSON.parse(localStorage.getItem('gq1')||'{}')||{}}catch(e){}
const blankP=(name,av)=>({name,av,stars:{},xp:0,daily:{},miss:{},best:{},pass:{},ach:{},streak:{d:0,n:0},games:0});
if(!S.profiles||typeof S.profiles!=='object'){const id=rid(6);const p=Object.assign(blankP(S.name||'Explorer',S.av||'🦊'),{stars:S.stars||{},xp:S.xp||0,daily:S.daily||{},miss:S.miss||{}});S={view:S.view||'globe',snd:S.snd!==false,cur:id,profiles:{[id]:p}}}
for(const id in S.profiles)S.profiles[id]=Object.assign(blankP('Explorer','🦊'),S.profiles[id]);
if(!S.profiles[S.cur])S.cur=Object.keys(S.profiles)[0];
let U=S.profiles[S.cur];
const PID=rid(10);
const save=()=>{try{localStorage.setItem('gq1',JSON.stringify(S))}catch(e){}};
save();

/* ---------- data ---------- */
let C=[],CI={},WF=null,P=null;const FURL={};const PF={lakes:[],seas:[]};
const flag=(iso,cls='')=>CI[iso]?`<img class="${cls}" src="${FURL[iso]||''}" data-fl="${iso}" alt="">`:'';
function fillFlags(root=document){root.querySelectorAll('img[data-fl]').forEach(im=>{const u=FURL[im.dataset.fl];if(u&&im.getAttribute('src')!==u)im.src=u})}
const THE=new Set(['Philippines','Netherlands','United States','United Kingdom','Bahamas','Gambia','Maldives','Marshall Islands','Solomon Islands','Comoros','Seychelles','United Arab Emirates','Central African Republic','Dominican Republic','Republic of the Congo']);
const the=n=>THE.has(n)?'the '+n:n;

/* ---------- sound + speech ---------- */
let AC=null;
function snd(type){if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const seq={ok:[[660,.08],[880,.08],[1320,.18]],bad:[[220,.13],[150,.22]],tick:[[1100,.04]],win:[[523,.11],[659,.11],[784,.11],[1047,.35]],tap:[[700,.04]],hint:[[520,.06],[780,.1]]}[type];let t=AC.currentTime;
 for(const[f,d]of seq){const o=AC.createOscillator(),g=AC.createGain();o.type=type==='bad'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(type==='bad'?.08:.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9}}catch(e){}}
function speak(text,lang='en-GB'){try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.92;const v=ss.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(lang.slice(0,2)));if(v)u.voice=v;ss.speak(u)}catch(e){}}
const hush=()=>{try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}};
const canSpeak=()=>'speechSynthesis' in window;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;speak(b.dataset.say,b.dataset.lang||'en-GB')});

/* ---------- map view (globe + flat) ---------- */
const MV={mode:S.view==='flat'?'flat':'globe',hl:{},marks:[],rivers:[],polys:[],rings:[],region:'W',inter:false,hover:null,cb:null,k:1,G:null,tipOn:false,pickRivers:false};
const FS={};
function capCol(f){const p=f.properties;
 if(p.kind==='lake')return p.st==='hl'?'#ffe14d':p.st==='ok'?'#2fd08a':'#63c9f5';
 if(p.kind==='sea')return p.st==='hl'?'rgba(120,230,255,.85)':p.st==='ok'?'rgba(95,224,168,.85)':'rgba(170,230,255,.14)';
 const iso=p.iso;if(iso&&MV.hl[iso])return MV.hl[iso];if(p.name==='Antarctica')return '#e8f1f9';
 const c=iso&&CI[iso];if(MV.inter&&MV.hover&&iso&&MV.hover.properties.iso===iso)return '#fff1a8';
 if(!c)return '#b9c6d3';if(MV.region!=='W'&&!c.reg.includes(MV.region))return '#3b5d7e';return LAND[c.reg[0]]}
const polyAlt=f=>{const p=f.properties;if(p.kind==='lake')return .012;if(p.kind==='sea')return .0035;const iso=p.iso;return(MV.inter&&MV.hover&&iso&&MV.hover.properties.iso===iso)?.028:(iso&&MV.hl[iso])?.02:.007};
function riverPaths(){const out=[];for(const r of MV.rivers){const x=P.rivers[r.pi];if(!x)continue;const c=r.st==='hl'?['#ffcf33','#fffbe0']:r.st==='ok'?['#1fc27e','#e9fff4']:['#2fa9ea','#dff6ff'];const k=r.st==='n'?1:1.7;
 for(const s of x.g){out.push({p:s,col:c[0],w:3*k,dl:1,dg:0,dt:0,pi:r.pi});out.push({p:s,col:c[1],w:1.3*k,dl:.05,dg:.06,dt:4200,pi:r.pi})}}return out}
function initGlobe(){if(MV.G||typeof Globe==='undefined')return!!MV.G;
 try{const G=new Globe($('#globe'),{animateIn:true});
  G.backgroundColor('rgba(0,0,0,0)').showAtmosphere(true).atmosphereColor('#8fd3ff').atmosphereAltitude(.18)
   .polygonsData(WF.features).polygonCapColor(capCol).polygonSideColor(f=>f.properties.kind?'rgba(0,0,0,0)':'rgba(4,22,44,.55)').polygonStrokeColor(f=>f.properties.kind==='lake'?'#1d7fb8':f.properties.kind==='sea'?'rgba(255,255,255,.35)':'rgba(6,31,58,.55)').polygonAltitude(polyAlt).polygonsTransitionDuration(180)
   .onPolygonHover(f=>{if(f&&f.properties.kind)f=null;MV.hover=f;if(MV.inter)paint();setTip(f)})
   .onPolygonClick((f,e,c)=>MV.tap(c.lat,c.lng,f))
   .onGlobeClick(c=>MV.tap(c.lat,c.lng,null))
   .onPathClick((d,e,c)=>{if(c)MV.tap(c.lat,c.lng,null)})
   .pathsData([]).pathPoints('p').pathPointLat(p=>p[0]).pathPointLng(p=>p[1]).pathColor(d=>d.col).pathStroke(d=>d.w).pathPointAlt(.014).pathTransitionDuration(0)
   .pathDashLength(d=>d.dl).pathDashGap(d=>d.dg).pathDashAnimateTime(d=>d.dt)
   .ringsData([]).ringLat('lat').ringLng('lng').ringColor(()=>t=>`rgba(255,225,77,${1-t})`).ringMaxRadius(d=>d.r||3).ringPropagationSpeed(2.4).ringRepeatPeriod(1100).ringAltitude(.016)
   .htmlElementsData([]).htmlLat('lat').htmlLng('lng').htmlAltitude(.016).htmlElement(d=>d.el)
   .htmlElementVisibilityModifier((el,v)=>{el.style.opacity=v?'1':'0'});
  G.globeMaterial().color.set('#1a6fb5');
  G.controls().autoRotateSpeed=.55;
  MV.G=G;return true}catch(e){console.warn('Globe unavailable',e);return false}}
function initFlat(){if(FS.svg)return;
 const svg=d3.select('#flat');FS.svg=svg;
 FS.bg=svg.append('rect').attr('class','sea').on('click',ev=>{const [lng,lat]=FS.inv(ev);MV.tap(lat,lng,null)});
 FS.gz=svg.append('g');FS.gs=FS.gz.append('g');FS.gc=FS.gz.append('g');FS.gl=FS.gz.append('g');FS.gr=FS.gz.append('g');FS.gm=FS.gz.append('g');
 FS.proj=d3.geoMercator();FS.path=d3.geoPath(FS.proj);
 FS.inv=ev=>FS.proj.invert(d3.pointer(ev,FS.gz.node()));
 FS.cs=FS.gc.selectAll('path').data(WF.features.filter(f=>f.properties.name!=='Antarctica')).join('path').attr('class','cty')
  .on('click',(ev,f)=>{const [lng,lat]=FS.inv(ev);MV.tap(lat,lng,f)})
  .on('pointerenter',(ev,f)=>{if(ev.pointerType==='mouse'){MV.hover=f;if(MV.inter)paint();setTip(f)}})
  .on('pointerleave',(ev,f)=>{if(MV.hover===f){MV.hover=null;if(MV.inter)paint();setTip(null)}});
 FS.zoom=d3.zoom().scaleExtent([1,40]).on('zoom',ev=>{FS.gz.attr('transform',ev.transform);MV.k=ev.transform.k;FS.gm.selectAll('g.fm').attr('transform',d=>`translate(${d.x},${d.y}) scale(${1/MV.k})`)});
 svg.call(FS.zoom).on('dblclick.zoom',null);
 sizeFlat()}
function sizeFlat(){const el=$('#flat');const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;FS.w=w;FS.h=h;FS.bg.attr('width',w).attr('height',h);
 FS.proj.fitExtent([[6,6],[w-6,h-6]],{type:'MultiPoint',coordinates:[[-170,-56],[180,78]]});
 FS.zoom.extent([[0,0],[w,h]]).translateExtent([[-w*.3,-h*.3],[w*1.3,h*1.3]]);FS.cs.attr('d',FS.path);paint();drawFlat()}
function drawFlat(){if(!FS.svg)return;
 const polyEv=sel=>sel.on('click',(ev,f)=>{const [lng,lat]=FS.inv(ev);MV.tap(lat,lng,f)});
 FS.gs.selectAll('path').data(MV.polys.filter(f=>f.properties.kind==='sea')).join('path').attr('class','se').attr('d',FS.path).attr('fill',capCol).call(polyEv);
 FS.gl.selectAll('path').data(MV.polys.filter(f=>f.properties.kind==='lake')).join('path').attr('class','lk').attr('d',FS.path).attr('fill',capCol).call(polyEv);
 const ls=d=>FS.path({type:'LineString',coordinates:d.p.map(p=>[p[1],p[0]])});
 FS.gr.selectAll('path').data(riverPaths()).join('path').attr('class',d=>d.dg?'rf':'rb').attr('d',ls).attr('stroke',d=>d.col).attr('stroke-width',d=>d.dg?d.w*1.4:d.w*1.3);
 for(const d of MV.marks){const p=FS.proj([d.lng,d.lat]);d.x=p[0];d.y=p[1]}
 FS.gm.html(MV.marks.map(d=>{const st=d.st||'';
  if(d.type==='lm'){const big=st==='hl'||st==='ok';return`<g class="fm ${st}"><circle class="badge" r="${big?18:13}"/><use href="#art-${esc(d.ic)}" x="${big?-14:-10}" y="${big?-14:-10}" width="${big?28:20}" height="${big?28:20}"/>${d.label?`<text y="${big?-25:-19}">${esc(d.label)}</text>`:''}</g>`}
  if(d.type==='slab')return`<g class="fm slab ${st}"><text y="4">${esc(d.label)}</text></g>`;
  return`<g class="fm ${d.type==='micro'?'micro':d.type==='dot'?'lakedot':''} ${st}"><circle class="dot" r="${d.type==='micro'?5.5:7}"/>${d.label?`<text y="-14">${esc(d.label)}</text>`:''}</g>`}).join('')
  +MV.rings.map(r=>{const p=FS.proj([r.lng,r.lat]);return`<g class="fm"><circle class="ring${r.big?' big':''}" r="6"/>${r.big?'<circle class="ring big d2" r="6"/>':''}</g>`}).join(''));
 const rs=MV.rings.map(r=>{const p=FS.proj([r.lng,r.lat]);return{x:p[0],y:p[1]}});
 FS.gm.selectAll('g.fm').data(MV.marks.concat(rs)).attr('transform',d=>`translate(${d.x},${d.y}) scale(${1/MV.k})`)}
function paint(){if(MV.mode==='globe'&&MV.G)MV.G.polygonCapColor(f=>capCol(f)).polygonAltitude(f=>polyAlt(f));else if(FS.cs){FS.cs.attr('fill',capCol);FS.gs.selectAll('path').attr('fill',capCol);FS.gl.selectAll('path').attr('fill',capCol)}}
function overlays(polysChanged){if(MV.mode==='globe'&&MV.G){if(polysChanged)MV.G.polygonsData(WF.features.concat(MV.polys));MV.G.pathsData(riverPaths()).htmlElementsData(MV.marks.slice()).ringsData(MV.rings.slice())}else drawFlat()}
function prepMark(m){const el=document.createElement('div');const st=m.st||'';
 if(m.type==='lm'){el.className='mk lm '+st;el.innerHTML=`<b><svg viewBox="0 0 64 64"><use href="#art-${esc(m.ic)}"/></svg></b>`+(m.label?'<span></span>':'')}
 else if(m.type==='slab'){el.className='mk slab '+st;el.textContent=m.label}
 else{el.className='mk '+(m.type==='micro'?'micro ':m.type==='dot'?'lakedot ':'')+st;el.innerHTML='<i></i>'+(m.label?'<span></span>':'')}
 if(m.label&&m.type!=='slab')el.querySelector('span').textContent=m.label;m.el=el;return m}
MV.set=o=>{if(o.hl)MV.hl=o.hl;if(o.marks)MV.marks=o.marks.map(prepMark);if(o.rivers)MV.rivers=o.rivers;if(o.polys)MV.polys=o.polys;if(o.rings)MV.rings=o.rings;paint();overlays(!!o.polys)};
MV.scr=(lat,lng)=>{if(MV.mode==='globe'&&MV.G){const pov=MV.G.pointOfView();if(dist([pov.lat,pov.lng],[lat,lng])>8200)return null;const s=MV.G.getScreenCoords(lat,lng,.014);return s?[s.x,s.y]:null}
 if(!FS.svg)return null;return d3.zoomTransform(FS.svg.node()).apply(FS.proj([lng,lat]))};
function segDist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const l=dx*dx+dy*dy;let t=l?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l:0;t=clamp(t,0,1);return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
/* every tap on the map comes here: nearby landmarks, labels, dots and rivers win over the country underneath */
MV.tap=(lat,lng,feat)=>{if(!MV.cb||lat==null||isNaN(lat))return;const s=MV.scr(lat,lng);let best=null,bd=1e9;
 if(s){for(const m of MV.marks){if(!m.pick)continue;const q=MV.scr(m.lat,m.lng);if(!q)continue;const d=Math.hypot(q[0]-s[0],q[1]-s[1]);const lim=m.type==='micro'?16:m.type==='slab'?44:m.type==='lm'?28:22;if(d<lim&&d<bd){bd=d;best=m.pick}}
  if(MV.pickRivers)for(const r of MV.rivers){for(const seg of P.rivers[r.pi].g){let prev=null;for(const pt of seg){const q=MV.scr(pt[0],pt[1]);if(q&&prev){const d=segDist(s,prev,q);if(d<16&&d<bd){bd=d;best={pk:'rivers',pi:r.pi}}}prev=q}}}}
 const fp=feat&&feat.properties||{};
 if(fp.kind==='lake'&&(!best||best.pk==='rivers'))best={pk:fp.pk,pi:fp.pi};
 if(!best&&fp.kind)best={pk:fp.pk,pi:fp.pi};
 MV.cb(Object.assign({iso:best?(best.iso||null):(fp.kind?null:fp.iso||null),lat,lng},best||{}))};
MV.spin=on=>{if(MV.G)MV.G.controls().autoRotate=on};
MV.focus=(lat,lng,alt=1.4,ms=900,lift=0)=>{
 if(MV.mode==='globe'&&MV.G)MV.G.pointOfView({lat:clamp(lat-lift*alt*17,-80,80),lng,altitude:alt},ms);
 else if(FS.svg){const k=clamp(Math.pow(2.5/alt,1.7),1,40);const [x,y]=FS.proj([lng,lat]);FS.svg.transition().duration(ms).call(FS.zoom.transform,d3.zoomIdentity.translate(FS.w/2,FS.h*(.5-lift*.42)).scale(k).translate(-x,-y))}};
MV.view=(reg,ms=900)=>{const v=VIEW[reg]||VIEW.W;if(MV.mode==='globe')MV.focus(v.c[0],v.c[1],v.a*(innerWidth<600?1.35:1),ms);else if(FS.svg){
 const p0=FS.proj(v.b[0]),p1=FS.proj(v.b[1]);const k=clamp(.94*Math.min(FS.w/(p1[0]-p0[0]),FS.h/(p0[1]-p1[1])),1,40);
 FS.svg.transition().duration(ms).call(FS.zoom.transform,d3.zoomIdentity.translate(FS.w/2,FS.h/2).scale(k).translate(-(p0[0]+p1[0])/2,-(p0[1]+p1[1])/2))}};
MV.zoomBy=f=>{if(MV.mode==='globe'&&MV.G){const p=MV.G.pointOfView();MV.G.pointOfView({altitude:clamp(p.altitude*f,.25,4.5)},350)}else if(FS.svg)FS.svg.transition().duration(300).call(FS.zoom.scaleBy,1/f)};
MV.resize=()=>{if(MV.G){const el=$('#globe');MV.G.width(el.clientWidth).height(el.clientHeight)}if(FS.svg&&MV.mode==='flat')sizeFlat()};
MV.setMode=m=>{if(m==='globe'&&!initGlobe())m='flat';if(m==='flat')initFlat();MV.mode=m;S.view=m;save();
 $('#globe').style.display=m==='globe'?'block':'none';$('#flat').style.display=m==='flat'?'block':'none';
 if(m==='flat')sizeFlat();else MV.resize();paint();overlays(true);document.querySelectorAll('[data-act=view]').forEach(b=>b.innerHTML=ic(m==='globe'?'map':'globe'))};
function setTip(f){const t=$('#tip');if(!MV.tipOn||!f||!f.properties.iso||!CI[f.properties.iso]){t.hidden=true;return}t.textContent=CI[f.properties.iso].n;t.hidden=false}
function toolsHTML(){return`<button class="tb" data-act="view" aria-label="Switch globe or flat map">${ic(MV.mode==='globe'?'map':'globe')}</button><button class="tb" data-act="zin" aria-label="Zoom in">${ic('plus')}</button><button class="tb" data-act="zout" aria-label="Zoom out">${ic('minus')}</button><button class="tb" data-act="home" aria-label="Recenter">${ic('recenter')}</button><button class="tb" data-act="snd" aria-label="Sound on or off">${ic(S.snd?'snd':'mute')}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='view'){MV.setMode(MV.mode==='globe'?'flat':'globe');afterView()}
 if(a==='zin')MV.zoomBy(.7);if(a==='zout')MV.zoomBy(1.4);if(a==='home')MV.view(MV.region);
 if(a==='snd'){S.snd=!S.snd;save();if(!S.snd)hush();document.querySelectorAll('[data-act=snd]').forEach(x=>x.innerHTML=ic(S.snd?'snd':'mute'))}});
function afterView(){const sc=document.body.dataset.scr;if(sc==='game'&&GM&&GM.q)focusQ(GM.q,GM.revealed);else if(sc==='learn'&&LN)lnFocus();else if(sc==='explore'&&EX.sel)exFocus();else MV.view(MV.region,0)}
function countryAlt(c){return clamp(.38+Math.sqrt(c.area)/1500,.5,2.3)}
function placeFocus(pk,pi,lift=0){const x=P[pk][pi];if(pk==='rivers'){const all=x.g.flat();const la=all.map(a=>a[0]),ln=all.map(a=>a[1]);const span=Math.max(Math.max(...la)-Math.min(...la),Math.max(...ln)-Math.min(...ln));MV.focus((Math.max(...la)+Math.min(...la))/2,(Math.max(...ln)+Math.min(...ln))/2,clamp(.5+span/22,.7,2.2),900,lift)}
 else MV.focus(x.ll[0],x.ll[1],pk==='seas'?(x.k==='ocean'?2.4:1.5):pk==='lakes'?1.1:.9,900,lift)}
/* what to draw for one highlighted place */
function placeLayer(pk,pi,st){const o={rivers:[],polys:[],marks:[],rings:[]};const x=P[pk][pi];
 if(pk==='rivers')o.rivers.push({pi,st});
 else if(pk==='landmarks')o.marks.push({id:'lm'+pi,type:'lm',ic:x.ic,lat:x.ll[0],lng:x.ll[1],st,label:st==='ok'?x.n:'',pick:{pk,pi}});
 else{const f=PF[pk][pi];if(f)o.polys.push({...f,properties:{...f.properties,st}});
  if(pk==='seas')o.marks.push({id:'sl'+pi,type:'slab',lat:x.ll[0],lng:x.ll[1],label:st==='ok'?x.n:'?',st:'hl',pick:{pk,pi}});
  if(!f&&pk==='lakes')o.marks.push({id:'ld'+pi,type:'dot',lat:x.ll[0],lng:x.ll[1],st:st==='ok'?'ok':'hl',label:st==='ok'?x.n:'',pick:{pk,pi}});
  if(st==='hl'||!f)o.rings.push({lat:x.ll[0],lng:x.ll[1],r:x.k==='ocean'?14:pk==='seas'?6:3,big:x.k==='ocean'})}
 return o}
const merge=(...ls)=>({rivers:ls.flatMap(l=>l.rivers||[]),polys:ls.flatMap(l=>l.polys||[]),marks:ls.flatMap(l=>l.marks||[]),rings:ls.flatMap(l=>l.rings||[])});

/* ---------- photos: free-licence pictures from Wikimedia Commons, with credit ---------- */
const PH={mem:{},pend:{}};
try{PH.mem=JSON.parse(localStorage.getItem('gqimg')||'{}')||{}}catch(e){}
const savePH=()=>{try{localStorage.setItem('gqimg',JSON.stringify(PH.mem))}catch(e){}};
const BADIMG=/map|locator|location|basin|course|drainage|watershed|relief|diagram|logo|flag|coat_of|seal|satellite|\.svg|\.png|\.gif|\.tiff?$/i;
const WAPI='https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query';
const fj=u=>fetch(u).then(r=>{if(!r.ok)throw new Error('http');return r.json()});
const htmlText=h=>{try{return(new DOMParser().parseFromString(String(h||''),'text/html').body.textContent||'').replace(/\s+/g,' ').trim()}catch(e){return''}};
async function fileInfo(file){const name=String(file).replace(/^File:/,'');
 const r=await fj(WAPI+'&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=960&titles='+encodeURIComponent('File:'+name));
 const pg=r.query&&r.query.pages&&r.query.pages[0];const ii=pg&&pg.imageinfo&&pg.imageinfo[0];if(!ii||!/jpe?g/i.test(ii.mime||''))return null;
 const m=ii.extmetadata||{};const lic=htmlText(m.LicenseShortName&&m.LicenseShortName.value);
 if(m.NonFree||!/cc|public domain|^pd|gfdl|attribution/i.test(lic))return null;
 const u=ii.thumburl||ii.url;if(!/^https:\/\/upload\.wikimedia\.org\//.test(u))return null;
 return{u,a:htmlText(m.Artist&&m.Artist.value).slice(0,70),l:lic.slice(0,40),d:/^https:\/\//.test(ii.descriptionurl||'')?ii.descriptionurl:''}}
async function findPhoto(title){
 const r=await fj(WAPI+'&prop=pageprops&ppprop=page_image_free&redirects=1&titles='+encodeURIComponent(title));
 const pg=r.query&&r.query.pages&&r.query.pages[0];const f=pg&&pg.pageprops&&pg.pageprops.page_image_free;
 if(f&&!BADIMG.test(f)){const i=await fileInfo(f);if(i)return i}
 const ml=await fj('https://en.wikipedia.org/api/rest_v1/page/media-list/'+encodeURIComponent(title));
 for(const it of(ml.items||[]).slice(0,14)){if(it.type!=='image'||!it.title||BADIMG.test(it.title))continue;const i=await fileInfo(it.title);if(i)return i}
 return null}
function photo(pk,pi){const x=P[pk]&&P[pk][pi];const t=x&&x.w;if(!t)return Promise.resolve(null);const c=PH.mem[t];
 if(c&&(c.u||Date.now()-c.ts<7*864e5))return Promise.resolve(c.u?c:null);
 if(PH.pend[t])return PH.pend[t];
 if(window.claude||navigator.onLine===false)return Promise.resolve(null);
 return PH.pend[t]=findPhoto(t).then(i=>{PH.mem[t]=i?{...i,ts:Date.now()}:{ts:Date.now()};savePH();delete PH.pend[t];return i},()=>{delete PH.pend[t];return null})}
function credit(i){return i?`Photo: ${esc(i.a||'Unknown')} · ${esc(i.l)}${i.d?` · <a href="${esc(i.d)}" target="_blank" rel="noopener">Wikimedia Commons</a>`:''}`:''}
function hydratePhotos(root){root.querySelectorAll('[data-ph]').forEach(el=>{const [pk,pi]=el.dataset.ph.split(':');photo(pk,+pi).then(i=>{if(!i||!el.isConnected)return;
 const im=new Image();im.className='ph';im.alt=P[pk][+pi].n;im.onload=()=>{const old=el.querySelector('svg:not(.i)');if(old)old.replaceWith(im);else if(!el.querySelector('img.ph'))el.prepend(im)};im.src=i.u;
 const cr=root.querySelector(`[data-cr="${pk}:${pi}"]`);if(cr)cr.innerHTML=credit(i)})})}
function openPhoto(pk,pi){const x=P[pk][pi];const lb=$('#lb');const c=PH.mem[x.w];
 lb.innerHTML=`<div><h3>${esc(x.n)}</h3>${c&&c.u?`<img src="${esc(c.u)}" alt="${esc(x.n)}"><p>${credit(c)}</p>`:pk==='landmarks'?ART.postcard(x.ic,'pcard'):ART.water(pk,'pcard')}<p>Tap anywhere to close</p></div>`;lb.classList.add('on')}
$('#lb').addEventListener('click',e=>{if(e.target.closest('a'))return;$('#lb').classList.remove('on')});
document.addEventListener('click',e=>{const m=e.target.closest('button[data-ph]');if(!m)return;const [pk,pi]=m.dataset.ph.split(':');openPhoto(pk,+pi)});

/* ---------- rewards: passport stamps, badges, streaks, high scores ---------- */
const BQ=[];let bqOn=false;
function grant(id){if(!U||U.ach[id])return;U.ach[id]=Date.now();save();const a=ACH.find(x=>x.id===id);if(a){BQ.push(a);GM&&(GM.newAch=(GM.newAch||[]).concat(a));nextBadge()}}
function nextBadge(){if(bqOn||!BQ.length)return;bqOn=true;const a=BQ.shift();const el=$('#bpop');el.innerHTML=`<span class="e">${a.e}</span><span><b>Badge unlocked!</b><span>${esc(a.n)}</span></span>`;el.classList.add('on');snd('win');
 setTimeout(()=>{el.classList.remove('on');setTimeout(()=>{bqOn=false;nextBadge()},450)},1900)}
const stampKey=inf=>inf.c?'c:'+inf.c:'p:'+inf.pk+':'+inf.pi;
function stamp(inf){const k=stampKey(inf);if(U.pass[k])return false;U.pass[k]=1;return true}
function passCount(){let c=0,l=0,w=0;for(const k in U.pass){if(k.startsWith('c:'))c++;else if(k.startsWith('p:landmarks'))l++;else w++}return{c,l,w}}
function checkPassAch(){const p=passCount();if(p.c>=25)grant('pass25');if(p.c>=100)grant('pass100');if(p.c>=C.length)grant('passall');if(p.l>=10)grant('lm10');if(p.w>=15)grant('water15');
 for(const g of['AF','AS','EU','NA','SA','OC']){const cs=C.filter(c=>c.reg[0]===g);if(cs.length&&cs.every(c=>U.pass['c:'+c.iso])){grant('cont');break}}}
function daySeed(off=0){const d=new Date(Date.now()+off*864e5);return+(d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0'))}
const dateSeed=()=>daySeed(0);
function streakNow(){const s=U.streak;return s.d===daySeed(0)||s.d===daySeed(-1)?s.n:0}
function tickStreak(){const t=daySeed(0);if(U.streak.d===t)return 0;U.streak.n=U.streak.d===daySeed(-1)?U.streak.n+1:1;U.streak.d=t;if(U.streak.n>=3)grant('daily3');if(U.streak.n>=7)grant('daily7');return 50}
const bestKey=g=>g.kind==='daily'?`daily|${g.cfg.seed}`:g.kind==='solo'?`solo|${g.cfg.mode}|${g.cfg.region}|${g.cfg.level}`:null;
const bestLabel=g=>g.kind==='daily'?'Daily challenge':`${MODES[g.cfg.mode][0]} · ${REG[g.cfg.region]} · ${LEVELS[g.cfg.level].n}`;

/* ---------- screens ---------- */
function show(n){document.body.dataset.scr=n;document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+n));
 requestAnimationFrame(()=>{MV.resize();if(n==='home'||n==='setup'||n==='online'){MV.inter=false;MV.cb=null;MV.tipOn=false;MV.pickRivers=false;MV.set({hl:{},marks:[],rivers:[],polys:[],rings:[]});MV.spin(true)}})}
function goHome(){hush();stopTimer();stopLearn();closeCover();if(NET.r)netLeave();GM=null;MV.region='W';renderHome();show('home');setTimeout(()=>MV.view('W'),50)}
function totalStars(){return Object.values(U.stars).reduce((a,b)=>a+b,0)}
function renderHome(){const r=rankOf(U.xp),lo=RANKS[r][0],hi=RANKS[r+1]?.[0];const sk=streakNow();
 $('#meBtn').innerHTML=`<span class="av" style="--c:${avc(U.av)}">${esc(U.av)}</span><span style="flex:1"><b>${esc(U.name)}</b><small>${RANKS[r][1]} · ${fmt(U.xp)} XP${sk?` · <span class="streak">🔥 ${sk} day${sk>1?'s':''}</span>`:''}</small><span class="xp"><i style="width:${hi?((U.xp-lo)/(hi-lo)*100):100}%"></i></span></span><span class="st">★ ${totalStars()}</span>`;
 const dd=U.daily&&U.daily.d===dateSeed()?U.daily.best:null;$('#dailySub').textContent=dd!=null?`Today: ${fmt(dd)}`:'Same for everyone';
 const nm=P?Object.keys(U.miss).filter(k=>missItem(k)).length:0;$('#goPractice').hidden=!nm;$('#practiceSub').textContent=`${nm} question${nm>1?'s':''} you missed before. Get them right to clear them!`;
 if(P){const p=passCount();$('#bookSub').textContent=`${p.c}/${C.length} flags · ${Object.keys(U.ach).length}/${ACH.length} badges`}}

/* ---------- explorers (profiles) ---------- */
function openProfile(){let av=U.av;let delArm=false;const c=$('#cover');const ids=Object.keys(S.profiles);
 const draw=()=>{const r=rankOf(U.xp);
  c.innerHTML=`<div class="card" style="text-align:left"><h2>Who's playing?</h2><div class="plist" style="margin:10px 0 6px">${ids.map(id=>{const p=S.profiles[id];return`<button class="pl ${id===S.cur?'cur':''}" data-pid="${id}"><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span><b>${esc(p.name)}</b><small>${RANKS[rankOf(p.xp)][1]} · ★ ${Object.values(p.stars).reduce((a,b)=>a+b,0)}</small></button>`}).join('')}</div>
  ${ids.length<6?'<button class="chip" id="pfAdd">+ New explorer</button>':''}
  <div class="sect">Edit ${esc(U.name)}</div><input class="field" id="pfName" maxlength="14" value="${esc(U.name)}" aria-label="Name">
  <div class="avs">${AVS.map((a,i)=>{const lock=avRank(i)>r;return`<button class="${a===av?'on':''} ${lock?'lock':''}" data-av="${a}" ${lock?`data-need="${RANKS[avRank(i)][1]}"`:''} aria-label="Buddy">${a}</button>`}).join('')}</div>
  <p class="note" id="pfNote">Rank up to unlock more buddies!</p>
  <div class="btns"><button class="btn pri" id="pfSave">Save</button>${ids.length>1?`<button class="btn" id="pfDel">${delArm?'Tap again to delete '+esc(U.name):'Delete this explorer'}</button>`:''}</div></div>`;
  c.querySelectorAll('[data-pid]').forEach(b=>b.onclick=()=>{S.cur=b.dataset.pid;U=S.profiles[S.cur];av=U.av;delArm=false;save();renderHome();draw()});
  c.querySelector('.avs').onclick=e=>{const b=e.target.closest('[data-av]');if(!b)return;if(b.dataset.need){$('#pfNote').textContent=`Reach ${b.dataset.need} rank to unlock this buddy!`;return}av=b.dataset.av;c.querySelectorAll('[data-av]').forEach(x=>x.classList.toggle('on',x===b))};
  if($('#pfAdd'))$('#pfAdd').onclick=()=>{const id=rid(6);S.profiles[id]=blankP('Explorer '+(ids.length+1),AVS[ids.length%8]);ids.push(id);S.cur=id;U=S.profiles[id];av=U.av;save();draw();$('#pfName').select()};
  $('#pfSave').onclick=()=>{U.name=cleanName($('#pfName').value)||'Explorer';U.av=av;save();closeCover();renderHome()};
  if($('#pfDel'))$('#pfDel').onclick=()=>{if(!delArm){delArm=true;draw();return}delete S.profiles[S.cur];ids.splice(ids.indexOf(S.cur),1);S.cur=ids[0];U=S.profiles[S.cur];av=U.av;delArm=false;save();renderHome();draw()}};
 c.classList.add('on');draw()}
function closeCover(){const c=$('#cover');c.classList.remove('on');c.innerHTML=''}
const cleanName=x=>String(x||'').replace(/[^\p{L}\p{N} _.'-]/gu,'').trim().slice(0,14);

/* ---------- passport, badges, hall of fame ---------- */
function openBook(tab){const c=$('#cover');
 const tabs=[['pass','Passport'],['badges','Badges'],['hall','Hall of fame']];
 const body={pass:()=>{const p=passCount();let h=`<div class="pbar"><i style="width:${p.c/C.length*100}%"></i></div><p class="note">${p.c} of ${C.length} countries collected. Answer a question right to stamp it!</p>`;
   for(const g of['AF','AS','EU','NA','SA','OC']){const cs=C.filter(c=>c.reg[0]===g);const n=cs.filter(c=>U.pass['c:'+c.iso]).length;h+=`<div class="sect">${REG[g]} · ${n}/${cs.length}</div><div class="fgrid">${cs.map(c=>`<div class="${U.pass['c:'+c.iso]?'':'no'}">${flag(c.iso)}${U.pass['c:'+c.iso]?esc(c.n):'?'}</div>`).join('')}</div>`}
   h+=`<div class="sect">Landmarks · ${p.l}/${P.landmarks.length}</div><div class="fgrid">${P.landmarks.map((x,i)=>{const ok=U.pass['p:landmarks:'+i];return`<div class="${ok?'':'no'}"><svg viewBox="0 0 64 64"><use href="#art-${esc(x.ic)}"/></svg>${ok?esc(x.n):'?'}</div>`}).join('')}</div>`;
   for(const k of['rivers','lakes','seas']){const n=P[k].filter((x,i)=>U.pass[`p:${k}:${i}`]).length;h+=`<div class="sect">${{rivers:'Rivers',lakes:'Lakes',seas:'Seas & oceans'}[k]} · ${n}/${P[k].length}</div><div class="wl">${P[k].map((x,i)=>`<span class="${U.pass[`p:${k}:${i}`]?'':'no'}">${U.pass[`p:${k}:${i}`]?esc(x.n):'???'}</span>`).join('')}</div>`}
   return h},
  badges:()=>`<p class="note" style="margin-bottom:10px">${Object.keys(U.ach).length} of ${ACH.length} badges</p><div class="bgrid">${ACH.map(a=>`<div class="${U.ach[a.id]?'':'no'}"><span class="e">${a.e}</span><span><b>${esc(a.n)}</b><small>${esc(a.d)}</small></span></div>`).join('')}</div>`,
  hall:()=>{const ps=Object.values(S.profiles).sort((a,b)=>b.xp-a.xp);const recs=[];for(const p of Object.values(S.profiles))for(const[k,v]of Object.entries(p.best||{}))recs.push({p,v});recs.sort((a,b)=>b.v.s-a.v.s);
   return`<div class="sect">Explorers on this device</div><div class="hof">${ps.map((p,i)=>`<div class="pl ${p===U?'cur':''}"><span class="rank">${i+1}</span><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span><b>${esc(p.name)}<small>${RANKS[rankOf(p.xp)][1]} · ★ ${Object.values(p.stars).reduce((a,b)=>a+b,0)} · ${Object.keys(p.pass).filter(k=>k.startsWith('c:')).length} flags · ${Object.keys(p.ach).length} badges</small></b><small>${fmt(p.xp)} XP</small></div>`).join('')}</div>
   <div class="sect">Top scores</div>${recs.length?`<div class="hof">${recs.slice(0,12).map((r,i)=>`<div class="pl"><span class="rank">${i+1}</span><span class="av sm" style="--c:${avc(r.p.av)}">${esc(r.p.av)}</span><b>${fmt(r.v.s)}<small>${esc(r.p.name)} · ${esc(r.v.l||'')}</small></b></div>`).join('')}</div>`:'<p class="note">No scores yet. Play a game to get on the board!</p>'}`}};
 const draw=t=>{c.innerHTML=`<div class="card book"><div class="bh"><h2>${esc(U.name)}'s ${t==='hall'?'Hall of fame':t==='badges'?'badges':'passport'}</h2><button class="tb" id="bkX" aria-label="Close">${ic('x')}</button><div class="tabs chips">${tabs.map(([k,v])=>`<button class="chip ${k===t?'on':''}" data-bt="${k}">${v}</button>`).join('')}</div></div><div class="bb">${body[t]()}</div></div>`;
  $('#bkX').onclick=closeCover;c.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>draw(b.dataset.bt));fillFlags(c)};
 c.classList.add('on');draw(tab||'pass')}

/* ---------- setup ---------- */
const SET={mode:'find',region:'W',level:1,n:10,kind:'solo',players:null};
const skey=(m,g,l)=>`${m}.${g}.${l}`;
const unlocked=(m,g,l)=>l===1||(U.stars[skey(m,g,l-1)]||0)>=2;
function setupWidgets(cfg,opts){const lockOn=opts.locks;
 let h=`<div class="sect">${opts.learn?'What do you want to learn?':'Choose a game'}</div><div class="modes">${Object.entries(MODES).filter(([k])=>!(opts.learn&&k==='mix')).map(([k,v])=>`<button class="mode ${cfg.mode===k?'on':''}" data-mode="${k}" style="--c:${v[2]}"><span class="ic">${ic(k)}</span><span><b>${opts.learn?LEARNT[k]:v[0]}</b><small>${v[1]}</small></span></button>`).join('')}</div>
 <div class="sect">Where in the world?</div><div class="chips">${Object.entries(REG).map(([k,v])=>`<button class="chip ${cfg.region===k?'on':''}" data-reg="${k}">${v}</button>`).join('')}</div>
 <div class="sect">Level</div><div class="lv">${[1,2,3].map(l=>{const ok=!lockOn||unlocked(cfg.mode,cfg.region,l);const st=U.stars[skey(cfg.mode,cfg.region,l)]||0;
  return`<button class="lvb ${cfg.level===l?'on':''}" data-lv="${l}" ${ok?'':'disabled'}><b>${ok?'':'🔒 '}${LEVELS[l].n}</b><span class="sts">${lockOn?'★'.repeat(st)+'☆'.repeat(3-st):''}</span><small>${ok?(opts.learn?['','The famous ones','More to discover','Everything'][l]:LEVELS[l].d):'Get 2★ on '+LEVELS[l-1].n}</small></button>`}).join('')}</div>`;
 if(opts.count)h+=`<div class="sect">Questions${opts.count==='each'?' per player':''}</div><div class="chips">${[5,10,15].map(n=>`<button class="chip ${cfg.n===n?'on':''}" data-n="${n}">${n}</button>`).join('')}</div>`;
 return h}
function bindWidgets(root,cfg,redraw){root.onclick=e=>{const t=e.target.closest('[data-mode],[data-reg],[data-lv],[data-n]');if(!t||t.disabled)return;
 if(t.dataset.mode)cfg.mode=t.dataset.mode;if(t.dataset.reg){cfg.region=t.dataset.reg;MV.region=cfg.region;paint();MV.view(cfg.region)}if(t.dataset.lv)cfg.level=+t.dataset.lv;if(t.dataset.n)cfg.n=+t.dataset.n;
 if(redraw.locks&&!unlocked(cfg.mode,cfg.region,cfg.level))cfg.level=1;snd('tap');redraw()}}
function openSetup(kind){SET.kind=kind;if(kind==='pass'&&!SET.players){const ps=Object.values(S.profiles);SET.players=ps.length>=2?ps.slice(0,6).map(p=>({name:p.name,av:p.av})):[{name:U.name,av:U.av},{name:'Player 2',av:'🐼'}]}
 if(kind==='learn'&&SET.mode==='mix')SET.mode='find';
 if(kind==='solo'&&!unlocked(SET.mode,SET.region,SET.level))SET.level=1;renderSetup();show('setup');MV.region=SET.region;setTimeout(()=>MV.view(SET.region),60)}
function renderSetup(){const box=$('#setupBox');const pass=SET.kind==='pass',learn=SET.kind==='learn';
 let h=`<button class="back" id="stBack">${ic('back')} Back</button><h2 style="font-size:30px">${pass?'Pass &amp; Play':learn?'Learn':'Solo adventure'}</h2><p class="note" style="margin:4px 0 0">${pass?'2 to 6 players take turns on this device. Highest score wins!':learn?'A guided tour: the map flies to each place and tells you about it. Then quiz yourself.':'Earn stars to unlock harder levels. Tip: try “Learn these first”!'}</p>`;
 if(pass){h+=`<div class="sect">Players</div><div class="plist">${SET.players.map((p,i)=>`<div class="pl"><button class="av sm" data-pav="${i}" style="--c:${avc(p.av)}" aria-label="Change buddy">${esc(p.av)}</button><input class="field" style="min-height:42px" data-pname="${i}" maxlength="14" value="${esc(p.name)}" aria-label="Player ${i+1} name">${SET.players.length>2?`<button class="x" data-prm="${i}" aria-label="Remove player">${ic('x')}</button>`:''}</div>`).join('')}</div>${SET.players.length<6?`<button class="chip" id="pAdd" style="margin-top:8px">+ Add player</button>`:''}`}
 const wopts={locks:!pass&&!learn,count:pass?'each':false,learn};
 h+=`<div id="stW">${setupWidgets(SET,wopts)}</div><div class="gap"></div>${learn?'<button class="btn pri" id="stGo">Start the tour</button>':`<div class="btns"><button class="btn pri" id="stGo">Start ${MODES[SET.mode][0]}</button>${pass?'':'<button class="btn" id="stLearn">Learn these first</button>'}</div>`}`;
 box.innerHTML=h;
 const redraw=()=>{$('#stW').innerHTML=setupWidgets(SET,wopts);if(!learn)$('#stGo').textContent='Start '+MODES[SET.mode][0]};redraw.locks=wopts.locks;
 bindWidgets($('#stW'),SET,redraw);
 $('#stBack').onclick=goHome;
 if(pass){box.querySelectorAll('[data-pname]').forEach(inp=>inp.oninput=()=>{SET.players[+inp.dataset.pname].name=inp.value});
  box.querySelectorAll('[data-pav]').forEach(b=>b.onclick=()=>{const p=SET.players[+b.dataset.pav];p.av=AVS[(AVS.indexOf(p.av)+1)%AVS.length];b.textContent=p.av;b.style.setProperty('--c',avc(p.av))});
  box.querySelectorAll('[data-prm]').forEach(b=>b.onclick=()=>{SET.players.splice(+b.dataset.prm,1);renderSetup()});
  const add=$('#pAdd');if(add)add.onclick=()=>{SET.players.push({name:'Player '+(SET.players.length+1),av:AVS.find(a=>!SET.players.some(p=>p.av===a))||'🐢'});renderSetup()}}
 if($('#stLearn'))$('#stLearn').onclick=()=>startLearn({mode:SET.mode==='mix'?'find':SET.mode,region:SET.region,level:SET.level});
 $('#stGo').onclick=()=>{const cfg={mode:SET.mode,region:SET.region,level:SET.level,n:pass?SET.n:10};
  if(learn)return startLearn(cfg);
  if(pass)startGame(cfg,'pass',SET.players.map((p,i)=>({name:cleanName(p.name)||'Player '+(i+1),av:p.av,s:0,c:0})));else startGame(cfg,'solo')}}

/* ---------- question engine ---------- */
function poolC(reg,lv,ok){let p=[];for(let l=lv;l<=3;l++){p=C.filter(c=>(reg==='W'||c.reg.includes(reg))&&c.tier<=l&&(!ok||ok(c)));if(p.length>=10)break}return p}
function poolP(kinds,reg,lv){let p=[];for(let l=lv;l<=3;l++){p=[];for(const k of kinds)P[k].forEach((x,i)=>{if((reg==='W'||x.reg.includes(reg))&&x.t<=l)p.push({k,i,x})});if(p.length>=8)break}
 if(p.length<4){p=[];for(const k of kinds)P[k].forEach((x,i)=>p.push({k,i,x}))}return p}
function pickPref(list,pref,n,r){const a=shuffle(list,r);return a.filter(pref).concat(a.filter(x=>!pref(x))).slice(0,n)}
function distract(c,n,r,key){const near=shuffle(C.filter(x=>x!==c&&x.reg.some(g=>c.reg.includes(g))),r);const out=[];const seen=new Set([key?c[key]:c.n]);
 for(const x of near.concat(shuffle(C,r))){const v=key?x[key]:x.n;if(x===c||!v||seen.has(v)||(key==='cap'&&x.noCap))continue;seen.add(v);out.push(x);if(out.length===n)break}return out}
function mkQ(m,item,r,lv){
 if(m==='find')return{m,k:'map',lab:'Find this country on the map',pr:item.n,tg:[item.iso],inf:{c:item.iso}};
 if(m==='flagmap')return{m,k:'map',lab:'Flag Drop',pr:'Where does this flag fly?',fl:item.iso,tg:[item.iso],inf:{c:item.iso}};
 if(m==='capital'){const all=shuffle([item,...distract(item,3,r,'cap')],r);
  if(r()<.65)return{m,k:'mc',v:'cap',lab:'Capital Quiz',pr:`What is the capital of ${the(item.n)}?`,opts:all.map(x=>({t:x.cap,c:x.iso})),ans:all.indexOf(item),hl:item.iso,inf:{c:item.iso}};
  return{m,k:'mc',v:'capr',lab:'Capital Quiz',pr:`${item.cap} is the capital of…`,opts:all.map(x=>({t:x.n,f:x.iso,c:x.iso})),ans:all.indexOf(item),inf:{c:item.iso}}}
 if(m==='flags'){const all=shuffle([item,...distract(item,3,r)],r);
  if(r()<.5)return{m,k:'mc',v:'fl2n',lab:'Flag Master',pr:'Which country flies this flag?',fl:item.iso,opts:all.map(x=>({t:x.n,c:x.iso})),ans:all.indexOf(item),inf:{c:item.iso}};
  return{m,k:'mc',v:'n2fl',lab:'Flag Master',pr:`Which flag belongs to ${the(item.n)}?`,opts:all.map(x=>({f:x.iso,c:x.iso})),ans:all.indexOf(item),hl:item.iso,inf:{c:item.iso}}}
 if(m==='water'){const{k,i,x}=item;
  if(k==='rivers'&&lv>=2&&r()<.4){const yes=CI[x.via[Math.floor(r()*x.via.length)]];const no=pickPref(C.filter(c=>!x.via.includes(c.iso)&&c.tier<=2),c=>c.reg.some(g=>x.reg.includes(g)),3,r);const all=shuffle([yes,...no],r);
   return{m,k:'mc',v:'via',lab:'Water World',pr:`The ${x.n} flows through which country?`,opts:all.map(c=>({t:c.n,f:c.iso,c:c.iso})),ans:all.indexOf(yes),pk:k,pi:i,inf:{pk:k,pi:i}}}
  const ocean=k==='seas'&&x.k==='ocean';const same=P[k].map((y,j)=>[y,j]).filter(([y])=>y!==x&&(k!=='seas'||(y.k==='ocean')===ocean));
  const all=shuffle([[x,i],...pickPref(same,([y])=>y.reg.some(g=>x.reg.includes(g)),3,r)],r);
  const pr={rivers:'Which river is glowing on the map?',lakes:'Which lake is glowing on the map?',seas:ocean?'Which ocean is marked on the map?':'Which sea is glowing on the map?'}[k];
  return{m,k:'mc',v:'wname',lab:'Water World',pr,opts:all.map(([y,j])=>({t:y.n,pk:k,pi:j})),ans:all.findIndex(([y])=>y===x),pk:k,pi:i,inf:{pk:k,pi:i}}}
 if(m==='landmark'){const{i,x}=item;
  if(lv<=2&&r()<.35){const same=P.landmarks.map((y,j)=>[y,j]).filter(([y])=>y!==x);const all=shuffle([[x,i],...shuffle(same,r).slice(0,3)],r);
   return{m,k:'mc',v:'lmname',lab:'Landmark Hunt',pr:'Which famous place is this?',pic:x.ic,opts:all.map(([y,j])=>({t:y.n,pk:'landmarks',pi:j})),ans:all.findIndex(([y])=>y===x),inf:{pk:'landmarks',pi:i}}}
  return{m,k:'map',lab:'Landmark Hunt · tap the country it’s in',pr:x.n,pic:x.ic,tg:x.iso.slice(),inf:{pk:'landmarks',pi:i}}}}
const MIXM=['find','flagmap','capital','flags','water','landmark'];
function genQs(cfg,r){const qs=[],used=new Set(),pools={},idx={};
 const get=m=>pools[m]||(pools[m]=m==='water'?shuffle(poolP(['rivers','lakes','seas'],cfg.region,cfg.level),r):m==='landmark'?shuffle(poolP(['landmarks'],cfg.region,cfg.level),r):shuffle(poolC(cfg.region,cfg.level,m==='capital'?c=>c.cap&&!c.noCap:null),r));
 for(let i=0;i<cfg.n;i++){const m=cfg.mode==='mix'?MIXM[Math.floor(r()*MIXM.length)]:cfg.mode;const pool=get(m);idx[m]=idx[m]||0;let item,t=0;
  do{item=pool[idx[m]++%pool.length];t++}while(used.has(item.iso||item.k+item.i)&&t<pool.length);used.add(item.iso||item.k+item.i);qs.push(mkQ(m,item,r,cfg.level))}
 return qs}
function dist(a,b){const toR=Math.PI/180;const dLat=(b[0]-a[0])*toR,dLng=(b[1]-a[1])*toR;const h=Math.sin(dLat/2)**2+Math.cos(a[0]*toR)*Math.cos(b[0]*toR)*Math.sin(dLng/2)**2;return 12742*Math.asin(Math.sqrt(h))}
function checkQ(q,a){if(q.k==='mc')return a===q.ans;if(!a)return false;if(a.iso&&q.tg.includes(a.iso))return true;
 if(a.lat==null||isNaN(a.lat))return false;return q.tg.some(t=>{const c=CI[t];return c&&c.area<30000&&dist([a.lat,a.lng],c.ll)<320})}
function targetLL(q){if(q.inf.pk==='landmarks')return P.landmarks[q.inf.pi].ll;const c=CI[q.tg[0]];return c?c.ll:[0,0]}
function dirHint(from,to){let dLng=to[1]-from[1];if(dLng>180)dLng-=360;if(dLng<-180)dLng+=360;const dLat=to[0]-from[0];const ang=Math.atan2(dLat,dLng*Math.cos((from[0]+to[0])/2*Math.PI/180))*180/Math.PI;
 const dirs=[['east','→'],['north-east','↗'],['north','↑'],['north-west','↖'],['west','←'],['south-west','↙'],['south','↓'],['south-east','↘']];const d=dirs[((Math.round(ang/45)%8)+8)%8];const km=dist(from,to);return`Go ${d[0]} ${d[1]}${km>300?` · about ${fmt(Math.round(km/100)*100)} km away`:''}`}
/* missed questions are remembered for "Practise tricky ones" */
const qKey=q=>q.inf.c?`${q.m}|c|${q.inf.c}`:`${q.m}|p|${q.inf.pk}|${q.inf.pi}`;
function missItem(k){const p=k.split('|');if(!MODES[p[0]]||!P)return null;if(p[1]==='c')return CI[p[2]]?{m:p[0],item:CI[p[2]]}:null;const x=P[p[2]]&&P[p[2]][+p[3]];return x?{m:p[0],item:{k:p[2],i:+p[3],x}}:null}
function practiceQs(){const ks=Object.keys(U.miss).filter(missItem).sort((a,b)=>U.miss[b]-U.miss[a]).slice(0,10);return shuffle(ks).map(k=>{const it=missItem(k);return mkQ(it.m,it.item,R,2)})}

/* ---------- hints & explanations ---------- */
function nbText(c){const nb=c.nb.map(i=>CI[i]).filter(Boolean).sort((a,b)=>a.tier-b.tier).slice(0,2).map(x=>x.n);return nb.length?` and borders ${nb.join(' and ')}`:c.land?'':'. It’s an island country'}
function clueFor(q){const c=q.inf.c&&CI[q.inf.c];
 if(q.m==='find'||q.m==='flagmap')return`It’s in ${REG[c.reg[0]]}${nbText(c)}.`;
 if(q.v==='cap')return`The capital starts with “${c.cap[0]}” and has ${c.cap.replace(/[^\p{L}]/gu,'').length} letters.`;
 if(q.v==='capr'||q.v==='fl2n')return`It’s in ${REG[c.reg[0]]} and starts with “${c.n[0]}”.`;
 if(q.v==='n2fl')return`${c.n} is in ${REG[c.reg[0]]}${nbText(c)}.`;
 const x=P[q.inf.pk][q.inf.pi];
 if(q.v==='via')return`This river is in ${REG[x.reg[0]]}.`;
 if(q.inf.pk==='rivers')return`It flows through ${x.via.map(i=>CI[i].n).slice(0,2).join(' and ')}.`;
 if(q.inf.pk==='landmarks'){const k=CI[x.iso[0]];return q.k==='map'?`It’s in ${REG[k.reg[0]]}. The country starts with “${k.n[0]}”.`:`You’ll find it in ${k.n}.`}
 return`It starts with “${x.n.replace(/^(Lake |Great )/,'')[0]}”.`}
function useHint(){if(!GM||GM.lock||GM.hinted||GM.kind==='online')return;GM.hinted=true;$('#hintB').disabled=true;snd('hint');const q=GM.q;
 const cl=$('#qclue');cl.textContent='💡 '+clueFor(q)+' (Points are halved.)';cl.hidden=false;
 if(q.k==='mc'){const wrong=shuffle(q.opts.map((o,i)=>i).filter(i=>i!==q.ans)).slice(0,2);const bs=document.querySelectorAll('#opts .opt');wrong.forEach(i=>bs[i]&&bs[i].classList.add('gone'))}
 else{const c=q.inf.c?CI[q.inf.c]:CI[q.tg[0]];if(c)MV.view(c.reg[0],800)}}
$('#hintB').onclick=useHint;
function whyText(q,a){if(q.k==='map'){if(!a)return'';if(a.iso&&CI[a.iso]){const c=CI[a.iso];return`You tapped ${c.n}, in ${REG[c.reg[0]]}.`}return a.lat!=null?'You tapped the sea.':''}
 if(!Number.isInteger(a)||a===q.ans)return'';const o=q.opts[a];if(!o)return'';
 if(q.v==='cap'){const c=CI[o.c];return c?`${o.t} is the capital of ${the(c.n)}.`:''}
 if(q.v==='capr'){const c=CI[o.c];return c&&!c.noCap?`The capital of ${the(c.n)} is ${c.cap}.`:''}
 if(q.v==='fl2n'){const c=CI[o.c];return c?`${c.n} has a different flag (it’s in ${REG[c.reg[0]]}).`:''}
 if(q.v==='n2fl'){const c=CI[o.c];return c?`The flag you picked belongs to ${the(c.n)}.`:''}
 if(q.v==='via'){const c=CI[o.c];const x=P[q.inf.pk][q.inf.pi];return c?`The ${x.n} doesn’t flow through ${c.n}.`:''}
 if(o.pk&&P[o.pk]&&P[o.pk][o.pi]){const y=P[o.pk][o.pi];if(o.pk==='rivers')return`The ${y.n} flows through ${y.via.map(i=>CI[i].n).slice(0,3).join(', ')}.`;return o.pk==='landmarks'?`The ${y.n.replace(/^The /,'')} is in ${y.iso.map(i=>CI[i].n).join(' & ')}.`:`${y.n} is ${o.pk==='seas'?'near':'in'} ${y.reg.map(g=>REG[g]).join(', ').replace(/, ([^,]*)$/,' and $1')}.`}return''}

/* ---------- game ---------- */
let GM=null,TT=null;
function startGame(cfg,kind,players,qs){const r=cfg.seed?mulberry(cfg.seed):R;const total=kind==='pass'?cfg.n*players.length:cfg.n;
 GM={cfg,kind,qs:qs||genQs({...cfg,n:total},r),i:0,score:0,ok:0,streak:0,best:0,log:[],players:players||null,lv:LEVELS[cfg.level],stamps:0,newAch:[],recordTold:false};
 const bk=bestKey(GM);GM.prevBest=bk&&U.best[bk]?U.best[bk].s:0;
 startHud();setTimeout(nextQ,450)}
function startHud(){closeCover();hideSheet();stopLearn();show('game');$('#tools').innerHTML=toolsHTML();MV.region=GM.cfg.region;MV.spin(false);MV.pickRivers=false;MV.tipOn=false;MV.set({hl:{},marks:[],rivers:[],polys:[],rings:[]});MV.view(GM.cfg.region,700);renderChips();$('#hintB').hidden=GM.kind==='online'}
function curP(){return GM.kind==='pass'?GM.players[GM.i%GM.players.length]:null}
const ownsProfile=()=>GM&&GM.kind!=='pass';
function nextQ(){hideSheet();if(!GM)return;if(GM.i>=GM.qs.length)return endGame();const q=GM.qs[GM.i];
 if(GM.kind==='pass'){const p=curP();renderChips();showCover(p,()=>playQ(q))}else playQ(q)}
function showCover(p,go){const c=$('#cover');const round=Math.floor(GM.i/GM.players.length)+1;
 c.innerHTML=`<div class="card"><div class="av xl" style="--c:${avc(p.av)}">${esc(p.av)}</div><h2>${esc(p.name)}'s turn!</h2><p>Pass the device. Question ${round} of ${GM.cfg.n}.</p><button class="btn pri" id="cvGo">I'm ready!</button></div>`;c.classList.add('on');$('#cvGo').onclick=()=>{closeCover();snd('tap');go()}}
function playQ(q,deadline){GM.q=q;GM.tries=0;GM.lock=false;GM.revealed=false;GM.hinted=false;GM.limit=GM.lv.t*1000;GM.t0=Date.now();GM.dl=deadline||Date.now()+GM.limit;renderQ(q);runTimer()}
function microMarks(reg){return C.filter(c=>!c.poly&&(reg==='W'||c.reg.includes(reg))).map(c=>({id:'c'+c.iso,type:'micro',iso:c.iso,lat:c.ll[0],lng:c.ll[1],pick:{iso:c.iso}}))}
function renderQ(q){
 const n=GM.qs?GM.qs.length:GM.n;const per=GM.kind==='pass'?GM.cfg.n:n;const qi=GM.kind==='pass'?Math.floor(GM.i/GM.players.length):GM.i;
 $('#qn').textContent=`${qi+1} / ${per}`;$('#qlab').textContent=q.lab||'';$('#qpr').textContent=q.pr||'';$('#qclue').hidden=true;$('#hintB').disabled=false;
 const fl=$('#qflag');if(q.fl&&CI[q.fl]){fl.src=FURL[q.fl]||'';fl.dataset.fl=q.fl;fl.hidden=false}else{fl.hidden=true;delete fl.dataset.fl}
 const pic=$('#qpic');if(q.pic&&ART.A[q.pic]){const li=q.inf&&q.inf.pk==='landmarks'?q.inf.pi:-1;pic.innerHTML=`<span class="qpic" ${li>=0?`data-ph="landmarks:${li}"`:''}>${ART.postcard(q.pic,'qpic')}</span>`;pic.hidden=false;hydratePhotos(pic)}else{pic.hidden=true;pic.innerHTML=''}
 updScore();
 const hl={};if(q.hl&&CI[q.hl])hl[q.hl]='#ffe14d';
 let L={rivers:[],polys:[],marks:[],rings:[]};
 if(q.pk&&q.pk!=='landmarks')L=placeLayer(q.pk,q.pi,'hl');
 if(q.k==='map')L.marks.push(...microMarks(GM.cfg.region));
 MV.inter=q.k==='map';MV.cb=q.k==='map'?onMapTap:null;MV.hover=null;MV.pickRivers=false;MV.set({hl,...L});focusQ(q,false);
 const o=$('#opts'),h=$('#hint');
 if(q.k==='mc'){o.hidden=false;h.hidden=true;o.innerHTML=q.opts.map((x,i)=>`<button class="opt ${x.f&&!x.t?'fo':''}" data-i="${i}" aria-label="${x.t?esc(x.t):'Flag option '+(i+1)}">${x.f?flag(x.f):''}${x.t?`<span>${esc(x.t)}</span>`:''}</button>`).join('')}
 else{o.hidden=true;o.innerHTML='';h.hidden=false;h.className='hint pe';h.textContent=q.m==='landmark'?'Tap the country where you would find it':'Tap the country on the map · pinch to zoom'}}
function focusQ(q,rev){
 if(q.pk&&q.pk!=='landmarks'){placeFocus(q.pk,q.pi,rev?.5:0);return}
 if(rev){if(q.inf.pk==='landmarks'){const x=P.landmarks[q.inf.pi];MV.focus(x.ll[0],x.ll[1],1,900,.5)}else if(q.inf.c){const c=CI[q.inf.c];MV.focus(c.ll[0],c.ll[1],countryAlt(c),900,.5)}return}
 if(q.hl&&CI[q.hl]){const c=CI[q.hl];MV.focus(c.ll[0],c.ll[1],countryAlt(c)*1.4,900);return}
 MV.view(GM.cfg.region,700)}
function multOf(st){return st>=6?2:st>=3?1.5:1}
function updScore(){const p=curP();const sc=p?p.s:GM.kind==='online'?(NET.myScore||0):GM.score;$('#sc').textContent=fmt(sc)+' pts';
 const st=p?p.k||0:GM.streak;$('#stk').textContent=st>=2?`🔥 ${st}${multOf(st)>1?' ·×'+multOf(st):''}`:'';
 $('#best').textContent=!p&&GM.prevBest?`Best ${fmt(GM.prevBest)}`:''}
function runTimer(){cancelAnimationFrame(TT);let last=null;const bar=$('#tbar i');const f=()=>{if(!GM||GM.lock)return;const left=GM.dl-Date.now();const fr=clamp(left/GM.limit,0,1);bar.style.width=fr*100+'%';bar.classList.toggle('low',fr<.25);
 const s=Math.ceil(left/1000);if(s<=3&&s>0&&s!==last){last=s;snd('tick')}if(left<=0){onTimeout();return}TT=requestAnimationFrame(f)};TT=requestAnimationFrame(f)}
function stopTimer(){cancelAnimationFrame(TT)}
function onTimeout(){if(GM.kind==='online'){GM.lock=true;$('#hint').hidden=false;$('#hint').textContent="Time's up! Waiting for results…";return}finish(false,null,true)}
function toast(t,ok){const e=$('#toast');e.textContent=t;e.className='toast'+(ok?'':' bad');void e.offsetWidth;e.classList.add('go')}
function combo(t){const e=$('#combo');e.textContent=t;e.className='combo';void e.offsetWidth;e.classList.add('go')}
function onMapTap(a){if(!GM||GM.lock)return;snd('tap');
 if(GM.kind==='online')return netAnswer({iso:a.iso,lat:+(+a.lat).toFixed(2),lng:+(+a.lng).toFixed(2)});
 const q=GM.q;if(checkQ(q,a))return finish(true,a);
 GM.tries++;
 if(GM.tries<GM.lv.tries){snd('bad');const nm=a.iso&&CI[a.iso]?`That's ${CI[a.iso].n}.`:"That's the sea!";const h=$('#hint');h.className='hint pe warn';h.textContent=`${nm} ${dirHint([a.lat,a.lng],targetLL(q))}`;
  if(a.iso){MV.hl[a.iso]='#ff4d5e';paint();setTimeout(()=>{if(GM&&!GM.lock&&MV.hl[a.iso]==='#ff4d5e'){delete MV.hl[a.iso];paint()}},1100)}}
 else finish(false,a)}
$('#opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||!GM||GM.lock)return;const i=+b.dataset.i;snd('tap');
 if(GM.kind==='online'){b.classList.add('pick');return netAnswer(i)}
 if(i!==GM.q.ans)b.classList.add('bad');finish(i===GM.q.ans,i)});
/* scoring: 100 (50 on a 2nd try) + up to 50 for speed, ×1.5 from 3 in a row, ×2 from 6, +20 lightning bonus, hints halve it */
function points(ok,tries,left,limit,streak,hinted,fast){if(!ok)return 0;let p=Math.round(((tries?50:100)+Math.round(50*clamp(left/limit,0,1)))*multOf(streak))+(fast?20:0);return hinted?Math.round(p/2):p}
function finish(ok,a,timeout){GM.lock=true;stopTimer();const q=GM.q;const left=GM.dl-Date.now();const p=curP();const fast=ok&&!GM.tries&&Date.now()-GM.t0<3000;
 let pts=0,newStamp=false;
 if(p){p.k=ok?(p.k||0)+1:0;pts=points(ok,GM.tries,left,GM.limit,p.k,GM.hinted,fast);p.s+=pts;if(ok)p.c++}
 else{GM.streak=ok?GM.streak+1:0;GM.best=Math.max(GM.best,GM.streak);pts=points(ok,GM.tries,left,GM.limit,GM.streak,GM.hinted,fast);GM.score+=pts;if(ok)GM.ok++}
 if(ownsProfile()){const key=qKey(q);if(ok&&GM.kind==='practice')delete U.miss[key];else if(!ok)U.miss[key]=(U.miss[key]||0)+1;
  if(ok){newStamp=stamp(q.inf);if(newStamp){GM.stamps++;checkPassAch()}if(GM.streak===5)grant('streak5');if(GM.streak===10)grant('streak10');if(fast)grant('speed')}save()}
 const st=p?p.k:GM.streak;
 GM.log.push({q,ok});snd(ok?'ok':'bad');toast(ok?`+${pts}`:timeout?"Time's up!":'Not quite!',ok);
 if(ok&&(st===3||st===6))setTimeout(()=>combo(st===6?'COMBO ×2!':'COMBO ×1.5!'),350);else if(fast)setTimeout(()=>combo('⚡ Lightning +20'),350);
 if(!p&&GM.prevBest&&!GM.recordTold&&GM.score>GM.prevBest){GM.recordTold=true;setTimeout(()=>combo('🏆 NEW RECORD!'),900)}
 updScore();renderChips();reveal(q,ok,a,pts,{next:true,newStamp})}
function reveal(q,ok,a,pts,o){GM.revealed=true;$('#hint').hidden=true;
 const hl={};const marks=MV.marks.filter(m=>m.type==='micro').map(m=>({...m,el:null,st:q.tg&&q.tg.includes(m.iso)?'ok':a&&a.iso===m.iso?'bad':''}));let L={rivers:[],polys:[],marks:[],rings:[]};
 if(q.k==='map'){q.tg.forEach(t=>hl[t]='#2fd08a');if(a&&a.iso&&!q.tg.includes(a.iso))hl[a.iso]='#ff4d5e'}
 if(q.k==='mc'){document.querySelectorAll('#opts .opt').forEach((b,i)=>{b.disabled=true;b.classList.remove('gone');if(i===q.ans)b.classList.add('ok')});if(q.inf.c)hl[q.inf.c]='#2fd08a'}
 if(q.inf.pk)L=placeLayer(q.inf.pk,q.inf.pi,'ok');
 MV.inter=false;MV.cb=null;MV.set({hl,...L,marks:marks.concat(L.marks)});focusQ(q,true);
 const ans=q.k==='mc'?(q.opts[q.ans].t||(q.inf.c&&CI[q.inf.c]?.n)||''):(q.inf.pk==='landmarks'?P.landmarks[q.inf.pi].iso.map(i=>CI[i]?.n).join(' or '):CI[q.tg[0]]?.n);
 const why=ok?'':whyText(q,a);
 const top=ok?`<div class="verd ok">${ic('ok')} Correct! +${pts}${o.newStamp?' <span class="newst">📘 New passport stamp!</span>':''}</div>`:`<div class="verd bad">${ic('x')} It was ${esc(ans)}${why?` <span class="why">${esc(why)}</span>`:''}</div>`;
 const last=GM.i+1>=(GM.qs?GM.qs.length:GM.n);
 const foot=o.next?`<button class="btn pri" id="nextB">${last?'See results':'Next question'} ${ic('fwd','width:20px;height:20px')}</button>`:`<span class="wait">${esc(o.wait||'Next question coming up…')}</span>`;
 const sh=$('#sheet');fillSheet(sh,q.inf,{top,foot});
 const open=()=>{sh.classList.add('on');if(q.k==='mc')$('#opts').hidden=true};if(q.k==='mc')setTimeout(()=>{if(GM&&GM.q===q)open()},900);else open();
 if(o.next)$('#nextB').onclick=()=>{hush();GM.i++;nextQ()}}
function hideSheet(){$('#sheet').classList.remove('on')}
function renderChips(list){const el=$('#pchips');if(!GM){el.innerHTML='';return}
 if(GM.kind==='pass'){const cur=curP();el.innerHTML=GM.players.map(p=>`<span class="pc ${p===cur?'now':''}"><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span>${esc(p.name)} · ${fmt(p.s)}</span>`).join('');return}
 if(GM.kind==='online'&&list){el.innerHTML=list.map(p=>`<span class="pc ${p.ok===true?'ok':p.ok===false?'bad':(!p.a&&NET.ph==='q')?'wait':''}"><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span>${esc(p.nm)}${p.p===PID?' (you)':''} · ${fmt(p.s)}${p.ok===true?' ✓':p.ok===false?' ✗':''}</span>`).join('');return}
 el.innerHTML=''}
function starsSVG(n){return`<div class="stars3">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<n?'on':'off'}">${STAR}</svg>`).join('')}</div>`}
const place=(list,p)=>list.filter(x=>x.s>p.s).length;
function endGame(){stopTimer();hideSheet();const c=$('#cover');
 if(GM.kind==='pass'){const pl=GM.players.slice().sort((a,b)=>b.s-a.s);snd('win');confetti();
  c.innerHTML=`<div class="card"><div class="av xl" style="--c:${avc(pl[0].av)}">${esc(pl[0].av)}</div><h2>${pl[1]&&pl[1].s===pl[0].s?'It’s a tie!':esc(pl[0].name)+' wins!'}</h2><p>${GM.cfg.n} questions each · ${MODES[GM.cfg.mode][0]} · ${REG[GM.cfg.region]}</p><div class="pod">${pl.map(p=>`<div class="pl"><span class="rank">${place(pl,p)+1}</span><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span><b>${esc(p.name)}</b><small>${p.c} right · ${fmt(p.s)} pts</small></div>`).join('')}</div>${missHTML()}<div class="btns"><button class="btn pri" id="enAgain">Rematch</button><button class="btn" id="enHome">Home</button></div></div>`;
  c.classList.add('on');$('#enAgain').onclick=()=>startGame(GM.cfg,'pass',GM.players.map(p=>({name:p.name,av:p.av,s:0,c:0})));$('#enHome').onclick=goHome;return}
 const n=GM.qs.length,fr=GM.ok/n,stars=fr>=.9?3:fr>=.7?2:fr>=.5?1:0;
 const bonus=tickStreak();const xp=Math.round(GM.score/10)+bonus;const r0=rankOf(U.xp);U.xp+=xp;const r1=rankOf(U.xp);U.games++;
 grant('first');if(GM.ok===n)grant('perfect');if(GM.score>=1000)grant('score1k');if(GM.score>=1500)grant('score15');
 let extra='';const k=skey(GM.cfg.mode,GM.cfg.region,GM.cfg.level);
 if(GM.kind==='solo'){const prev=U.stars[k]||0;U.stars[k]=Math.max(prev,stars);if(GM.cfg.level===3&&stars===3)grant('master');if(prev<2&&stars>=2&&GM.cfg.level<3)extra+=`<p class="fun">🔓 You unlocked ${LEVELS[GM.cfg.level+1].n} level!</p>`}
 if(GM.kind==='daily'){const sd=GM.cfg.seed;const best=U.daily&&U.daily.d===sd?U.daily.best:0;U.daily={d:sd,best:Math.max(best,GM.score)}}
 if(GM.kind==='practice'){const left=Object.keys(U.miss).filter(missItem).length;extra+=`<p>${GM.ok} cleared! ${left?left+' tricky ones left.':'You cleared them all!'}</p>`}
 const bk=bestKey(GM);let hs='';if(bk&&GM.score>0&&GM.score>GM.prevBest){U.best[bk]={s:GM.score,d:Date.now(),l:bestLabel(GM)};hs=GM.prevBest?`<div class="hs">🏆 NEW HIGH SCORE! (old: ${fmt(GM.prevBest)})</div>`:`<div class="hs">🏆 First record set!</div>`}
 else if(bk&&GM.prevBest)hs=`<p>Your record: ${fmt(GM.prevBest)}. So close!</p>`;
 save();if(stars===3||(hs&&GM.prevBest))confetti();snd(stars>=2||hs?'win':'ok');
 const title=['Keep exploring!','Good try!','Great job!','Legendary!'][stars];const sk=streakNow();
 const gains=[`+${fmt(xp)} XP`,GM.stamps?`📘 +${GM.stamps} stamp${GM.stamps>1?'s':''}`:'',bonus?`🎁 Daily bonus +${bonus} XP`:'',sk?`🔥 ${sk}-day streak`:''].filter(Boolean);
 const nb=(GM.newAch||[]);BQ.length=0;
 c.innerHTML=`<div class="card"><h2>${title}</h2>${starsSVG(stars)}<div class="score">${fmt(GM.score)}</div>${hs}<div class="stats"><span>✓ ${GM.ok} / ${n} correct</span><span>🔥 Best streak ${GM.best}</span></div><div class="gain">${gains.map(g=>`<span>${g}</span>`).join('')}</div>${nb.length?`<div class="gain">${nb.map(a=>`<span>${a.e} ${esc(a.n)}</span>`).join('')}</div>`:''}${r1>r0?`<p class="fun">⬆ New rank: ${RANKS[r1][1]}!${AVS.some((a,i)=>avRank(i)===r1)?' New buddies unlocked!':''}</p>`:''}${extra}${missHTML()}<div class="btns">${GM.kind==='daily'?`<button class="btn pri" id="enShare">Copy my score to share</button>`:GM.kind==='practice'?'':`<button class="btn pri" id="enAgain">Play again</button>`}${GM.log.some(l=>!l.ok)?`<button class="btn" id="enStudy">Study what I missed</button>`:''}${GM.kind==='solo'&&GM.cfg.level<3&&unlocked(GM.cfg.mode,GM.cfg.region,GM.cfg.level+1)?`<button class="btn" id="enNext">Try ${LEVELS[GM.cfg.level+1].n} level</button>`:''}<button class="btn" id="enHome">Home</button></div></div>`;
 c.classList.add('on');$('#enHome').onclick=goHome;
 if($('#enAgain'))$('#enAgain').onclick=()=>startGame(GM.cfg,GM.kind);
 if($('#enStudy'))$('#enStudy').onclick=()=>{const items=GM.log.filter(l=>!l.ok).map(l=>l.q.inf);startLearn({mode:GM.cfg.mode==='mix'?'find':GM.cfg.mode,region:GM.cfg.region,level:GM.cfg.level},items)};
 if($('#enNext'))$('#enNext').onclick=()=>{SET.level=GM.cfg.level+1;startGame({...GM.cfg,level:GM.cfg.level+1},'solo')};
 if($('#enShare'))$('#enShare').onclick=()=>copyText(`🌍 GeoQuest Daily ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'})}: ${fmt(GM.score)} pts, ${GM.ok}/${n} correct ${'⭐'.repeat(stars)}`,$('#enShare'))}
function missHTML(){const m=GM.log.filter(l=>!l.ok);if(!m.length)return'';
 return`<div class="miss"><h3>Learn these for next time</h3><ul>${m.slice(0,8).map(({q})=>{if(q.inf.c){const c=CI[q.inf.c];return`<li>${flag(c.iso)}${esc(c.n)}<small>${c.noCap?'':'Capital: '+esc(c.cap)}</small></li>`}const x=P[q.inf.pk][q.inf.pi];return`<li>${q.inf.pk==='landmarks'?`<svg viewBox="0 0 64 64" style="width:22px;height:22px;flex:none"><use href="#art-${esc(x.ic)}"/></svg>`:ic('water','width:18px;height:18px')}${esc(x.n)}<small>${q.inf.pk==='landmarks'?esc(x.iso.map(i=>CI[i].n).join(' / ')):esc(x.reg.map(g=>REG[g]).join(' / '))}</small></li>`}).join('')}</ul></div>`}
function copyText(t,btn){const ok=()=>{const o=btn.textContent;btn.textContent='Copied!';setTimeout(()=>btn.textContent=o,1600)};
 const fallback=()=>{const i=document.createElement('input');i.className='field';i.value=t;i.readOnly=true;btn.after(i);i.select()};
 try{navigator.clipboard.writeText(t).then(ok,fallback)}catch(e){fallback()}}
$('#quit').onclick=()=>{hush();if(GM&&GM.kind==='online'){goOnlineMenu();return}goHome()};

/* ---------- info cards (compact: everything fits, buttons always visible) ---------- */
function popText(n){if(!n)return'';if(n>=1e9)return(n/1e9).toFixed(1).replace(/\.0$/,'')+' billion';if(n>=1e6)return(n>=1e7?Math.round(n/1e6):(n/1e6).toFixed(1).replace(/\.0$/,''))+' million';if(n>=1e4)return fmt(Math.round(n/1000)*1000);return fmt(n)}
function sizeText(c){const h=CI[HOME];if(!h)return'';if(c.iso===HOME)return'home sweet home!';const r=c.area/h.area;
 if(r>=1.5)return`${r>=20?fmt(Math.round(r/5)*5):Math.round(r)}× ${h.n}`;if(r>=.67)return`about the size of ${h.n}`;return`${h.n} is ${Math.round(1/r)}× bigger`}
function namesHTML(x){const b=[];if(x.fr)b.push(`<button data-say="${esc(x.fr)}" data-lang="fr-FR" aria-label="French name, tap to hear"><em>FR</em>${esc(x.fr)}</button>`);if(x.ar)b.push(`<button data-say="${esc(x.ar)}" data-lang="ar-SA" aria-label="Arabic name, tap to hear"><em>AR</em><span class="ar">${esc(x.ar)}</span></button>`);return b.length?`<div class="names">${b.join('')}</div>`:''}
function sayText(inf){if(inf.c){const c=CI[inf.c];if(!c)return'';return`${c.n}. ${c.noCap?'':'Its capital is '+c.cap+'. '}It is in ${c.reg.map(g=>REG[g]).join(' and ')}. ${c.pop?'About '+popText(c.pop)+' people live there. ':''}People there speak ${c.lang.join(', ')}.`}
 const x=P[inf.pk]&&P[inf.pk][inf.pi];return x?`${x.n}. ${x.f}`:''}
function cardHTML(inf,opt={}){
 if(inf.c){const c=CI[inf.c];if(!c)return'';const nb=c.nb.map(i=>CI[i]).filter(Boolean);
  const tiles=[['Capital',c.noCap?null:esc(c.cap)],['Continent',esc(c.reg.map(g=>REG[g]).join(' & '))],['People',c.pop?`${popText(c.pop)}${c.dem?`<small>${esc(c.dem)}</small>`:''}`:null],['Size',`${fmt(c.area)} km²<small>${esc(sizeText(c))}</small>`],['Languages',esc(c.lang.slice(0,2).join(', '))],['Money',esc(c.cur)]].filter(t=>t[1]);
  const nbl=nb.length?`<div class="nbl">Neighbours:${nb.slice(0,6).map(n=>opt.nav?`<button data-go="${n.iso}">${flag(n.iso)}${esc(n.n)}</button>`:`<span class="n">${flag(n.iso)}${esc(n.n)}</span>`).join('')}${nb.length>6?` +${nb.length-6}`:''}</div>`:'';
  const fun=c.land?'Landlocked: no coastline at all!':nb.length===0?'An island country: no land borders.':'';
  return`<div class="ch">${flag(c.iso,'fl')}<div><h3>${esc(c.n)}</h3>${c.off!==c.n?`<p class="sub">${esc(c.off)}</p>`:''}${namesHTML(c)}</div></div><div class="kv">${tiles.map(t=>`<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div>${nbl}${fun?`<p class="fun">${fun}</p>`:''}`}
 if(inf.pk){const x=P[inf.pk]&&P[inf.pk][inf.pi];if(!x)return'';
  const kind=inf.pk==='rivers'?`River · ${fmt(x.km)} km long`:inf.pk==='lakes'?'Lake':inf.pk==='seas'?(x.k==='ocean'?'Ocean':'Sea'):'Landmark';
  const art=inf.pk==='landmarks'?ART.postcard(x.ic):ART.water(inf.pk);
  const fl=(x.via||x.iso||[]).filter(i=>CI[i]);
  return`<div class="ch"><button class="med" data-ph="${inf.pk}:${inf.pi}" aria-label="See the photo bigger">${art}<span class="zoom">${ic('plus')}</span></button><div><h3>${esc(x.n)}</h3><p class="sub">${esc(kind)}</p>${namesHTML(x)}</div></div><p class="fx">${esc(x.f)}</p>${fl.length?`<div class="nbl">${inf.pk==='rivers'?'Flows through:':'In:'}${fl.map(i=>`<span class="n">${flag(i)}${esc(CI[i].n)}</span>`).join('')}</div>`:''}<p class="cr" data-cr="${inf.pk}:${inf.pi}"></p>`}
 return''}
function fillSheet(el,inf,o){const say=canSpeak()?sayText(inf):'';
 el.innerHTML=`<div class="sbody">${o.top||''}${cardHTML(inf,o)}</div><div class="sfoot">${say?`<button class="lis" data-say="${esc(say)}" aria-label="Listen">${ic('snd')}</button>`:''}${o.foot||''}</div>`;
 el.querySelector('.sbody').scrollTop=0;hydratePhotos(el)}

/* ---------- confetti ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=$('#fx'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
 const cols=['#ffc83d','#ff6b57','#2fd08a','#4fc3f7','#b3a7ff','#ff8fc0'];const ps=Array.from({length:140},()=>({x:innerWidth/2+(R()-.5)*120,y:innerHeight*.35,vx:(R()-.5)*14,vy:-R()*14-4,s:6+R()*6,c:cols[Math.floor(R()*6)],r:R()*6,vr:(R()-.5)*.3}));
 const t0=performance.now();const step=t=>{x.clearRect(0,0,cv.width,cv.height);for(const p of ps){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}
  if(t-t0<2800)requestAnimationFrame(step);else x.clearRect(0,0,cv.width,cv.height)};requestAnimationFrame(step)}

/* ---------- atlas (explore) ---------- */
const EX={layers:{landmarks:true,rivers:true,lakes:true,seas:true},sel:null};
function openExplore(){GM=null;stopLearn();show('explore');MV.spin(false);MV.region='W';MV.inter=true;MV.tipOn=true;MV.pickRivers=true;
 MV.cb=a=>{if(a.pk)exPlace(a.pk,a.pi);else if(a.iso&&CI[a.iso])exCountry(a.iso)};
 $('#exTools').innerHTML=toolsHTML();renderLayers();EX.sel=null;$('#exSheet').classList.remove('on');exDraw();MV.view('W')}
function renderLayers(){const L={landmarks:'Landmarks',rivers:'Rivers',lakes:'Lakes',seas:'Seas & oceans'};$('#exLayers').innerHTML=Object.entries(L).map(([k,v])=>`<button class="chip ${EX.layers[k]?'on':''}" data-ly="${k}">${v}</button>`).join('')}
$('#exLayers').onclick=e=>{const b=e.target.closest('[data-ly]');if(!b)return;EX.layers[b.dataset.ly]=!EX.layers[b.dataset.ly];renderLayers();exDraw()};
function exDraw(){const sel=EX.sel;const L=[{marks:microMarks('W')}];const st=(pk,pi)=>sel&&sel.pk===pk&&sel.pi===pi?'hl':'n';
 if(EX.layers.rivers)P.rivers.forEach((x,i)=>L.push({rivers:[{pi:i,st:st('rivers',i)}]}));
 if(EX.layers.lakes)P.lakes.forEach((x,i)=>{const f=PF.lakes[i];L.push({polys:f?[{...f,properties:{...f.properties,st:st('lakes',i)}}]:[],marks:f?[]:[{id:'ld'+i,type:'dot',lat:x.ll[0],lng:x.ll[1],st:st('lakes',i)==='hl'?'hl':'',pick:{pk:'lakes',pi:i}}]})});
 if(EX.layers.seas)P.seas.forEach((x,i)=>{const f=PF.seas[i];L.push({polys:f?[{...f,properties:{...f.properties,st:st('seas',i)}}]:[],marks:[{id:'sl'+i,type:'slab',lat:x.ll[0],lng:x.ll[1],label:x.n,st:st('seas',i)==='hl'?'hl':'',pick:{pk:'seas',pi:i}}]})});
 if(EX.layers.landmarks)P.landmarks.forEach((x,i)=>L.push({marks:[{id:'lm'+i,type:'lm',ic:x.ic,lat:x.ll[0],lng:x.ll[1],st:st('landmarks',i)==='hl'?'hl':'',label:st('landmarks',i)==='hl'?x.n:'',pick:{pk:'landmarks',pi:i}}]}));
 if(sel&&sel.pk&&!EX.layers[sel.pk])L.push(placeLayer(sel.pk,sel.pi,'hl'));
 const m=merge(...L);if(sel&&sel.pk&&(sel.pk==='lakes'||sel.pk==='seas')&&EX.layers[sel.pk])m.rings.push({lat:P[sel.pk][sel.pi].ll[0],lng:P[sel.pk][sel.pi].ll[1],r:sel.pk==='seas'?6:3});
 MV.set({hl:sel&&sel.c?{[sel.c]:'#ffe14d'}:{},...m})}
function exSheet(inf){const s=$('#exSheet');fillSheet(s,inf,{nav:true,foot:`<button class="btn dark" id="exX">${ic('x','width:20px;height:20px')} Close</button>`});s.classList.add('on');$('#exX').onclick=()=>{hush();s.classList.remove('on');EX.sel=null;exDraw()}}
function exFocus(){const s=EX.sel;if(!s)return;if(s.c){const c=CI[s.c];MV.focus(c.ll[0],c.ll[1],countryAlt(c),900,.5)}else placeFocus(s.pk,s.pi,.5)}
function exCountry(iso){snd('tap');EX.sel={c:iso};exDraw();exFocus();exSheet({c:iso})}
function exPlace(pk,pi){snd('tap');EX.sel={pk,pi};exDraw();exFocus();exSheet({pk,pi})}
$('#exSheet').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&CI[b.dataset.go])exCountry(b.dataset.go)});
$('#exBack').onclick=()=>{$('#exSheet').classList.remove('on');goHome()};
function findAny(v){v=v.trim().toLowerCase();if(!v)return null;const eq=s=>s&&s.toLowerCase()===v;const sw=s=>s&&s.toLowerCase().startsWith(v);
 for(const t of[eq,sw]){const c=C.find(x=>t(x.n)||t(x.fr)||t(x.ar));if(c)return{c:c.iso};for(const k of PK){const i=P[k].findIndex(x=>t(x.n)||t(x.fr)||t(x.ar));if(i>=0)return{pk:k,pi:i}}}return null}
const exFind=e=>{const f=findAny(e.target.value);if(!f)return;if(f.c)exCountry(f.c);else exPlace(f.pk,f.pi);e.target.blur()};
$('#exSearch').addEventListener('change',exFind);
$('#exSearch').addEventListener('input',e=>{const v=e.target.value.trim().toLowerCase();if(C.some(x=>x.n.toLowerCase()===v)||PK.some(k=>P[k].some(x=>x.n.toLowerCase()===v)))exFind(e)});

/* ---------- learn (guided tour) ---------- */
let LN=null,LNT=null;
function learnItems(cfg){if(cfg.mode==='water')return poolP(['rivers','lakes','seas'],cfg.region,cfg.level).map(o=>({pk:o.k,pi:o.i,ll:o.k==='rivers'?o.x.g[0][Math.floor(o.x.g[0].length/2)]:o.x.ll}));
 if(cfg.mode==='landmark')return poolP(['landmarks'],cfg.region,cfg.level).map(o=>({pk:'landmarks',pi:o.i,ll:o.x.ll}));
 return poolC(cfg.region,cfg.level,cfg.mode==='capital'?c=>c.cap&&!c.noCap:null).map(c=>({c:c.iso,ll:c.ll}))}
function startLearn(cfg,items){stopTimer();closeCover();hideSheet();GM=null;
 const seen=new Set();let list=items?items.filter(i=>{const k=i.c||i.pk+i.pi;if(seen.has(k))return false;seen.add(k);return true}).map(i=>({...i,ll:i.c?CI[i.c].ll:(P[i.pk][i.pi].ll||P[i.pk][i.pi].g[0][0])})):learnItems(cfg);
 if(!items)list=list.sort((a,b)=>a.ll[1]-b.ll[1]).slice(0,40);
 LN={cfg,list,i:0,auto:false,custom:!!items};MV.region=cfg.region;MV.inter=false;MV.cb=null;MV.pickRivers=false;MV.tipOn=false;MV.spin(false);
 $('#lnTitle').textContent=items?'Study what you missed':`${LEARNT[cfg.mode]||'Countries'} · ${REG[cfg.region]}`;$('#lnTools').innerHTML=toolsHTML();show('learn');lnShow()}
function lnFocus(){const it=LN.list[LN.i];if(it.c){const c=CI[it.c];MV.focus(c.ll[0],c.ll[1],countryAlt(c)*1.15,1100,.45)}else placeFocus(it.pk,it.pi,.45)}
function lnShow(){if(!LN)return;const it=LN.list[LN.i];$('#lnProg').textContent=`${LN.i+1} / ${LN.list.length}`;
 if(it.c)MV.set({hl:{[it.c]:'#ffe14d'},rivers:[],polys:[],marks:[],rings:[]});else MV.set({hl:{},...placeLayer(it.pk,it.pi,'hl')});lnFocus();
 const last=LN.i===LN.list.length-1;if(last)grant('learn');
 fillSheet($('#lnSheet'),it,{foot:`<button class="btn sq" id="lnPrev" aria-label="Previous" ${LN.i?'':'disabled'}>${ic('back')}</button><button class="btn ${last?'pri':'dark'}" id="lnAuto">${last?'Quiz me!':LN.auto?ic('pause')+' Pause':ic('play')+' Auto tour'}</button><button class="btn sq" id="lnNext" aria-label="Next" ${last?'disabled':''}>${ic('fwd')}</button>`});
 $('#lnPrev').onclick=()=>{LN.auto=false;clearTimeout(LNT);hush();LN.i=Math.max(0,LN.i-1);lnShow()};
 $('#lnNext').onclick=()=>{LN.auto=false;clearTimeout(LNT);hush();LN.i=Math.min(LN.list.length-1,LN.i+1);lnShow()};
 $('#lnAuto').onclick=()=>{if(last){const qs=lnQuiz();const cfg={...LN.cfg,n:qs.length};stopLearn();return startGame(cfg,'solo',null,qs)}LN.auto=!LN.auto;if(!LN.auto)hush();lnShow()};
 clearTimeout(LNT);if(LN.auto&&!last){const say=$('#lnSheet .lis');if(say&&S.snd)speak(say.dataset.say);LNT=setTimeout(()=>{if(LN&&LN.auto){LN.i++;lnShow()}},9000)}}
function lnQuiz(){const m=LN.cfg.mode;const its=shuffle(LN.list).slice(0,10);return its.map(it=>{if(it.c){const mm=['water','landmark','mix'].includes(m)?'find':m;return mkQ(mm,CI[it.c],R,LN.cfg.level)}return mkQ(it.pk==='landmarks'?'landmark':'water',{k:it.pk,i:it.pi,x:P[it.pk][it.pi]},R,1)})}
function stopLearn(){clearTimeout(LNT);if(LN){LN=null;hush()}}
$('#lnBack').onclick=()=>{stopLearn();goHome()};

/* ---------- online: Claude room capability, or direct device-to-device (PeerJS) ---------- */
const NET={room:undefined,r:null,code:'',host:false,unsub:[],timers:[],ph:'lobby',pl:{},order:[],ans:{},qs:null,qi:-1,cfg:{mode:'find',region:'W',level:1,n:10},view:'menu',lastQi:-1,revQi:-1,hostPeer:null,myAns:null,resend:null,myScore:0,endShown:false,st:null,err:'',kind:''};
const PJ_PREFIX='gq-pr83-';const PJO=()=>Object.assign({debug:0},window.GQ_PEER_OPTS||{});
function pjHost(name){return new Promise((res,rej)=>{let done=false;const peer=new Peer(PJ_PREFIX+name,PJO());const conns=new Map(),ev={},pl=[];let pres={};
 const snap=()=>[{peer:'host',sameTab:true,isMe:true,presence:pres}].concat([...conns.values()].filter(c=>c.open).map(c=>({peer:c.peer,sameTab:false,isMe:false,presence:c._pres||{}})));
 const fire=j=>{const s=snap();pl.forEach(f=>f({peers:s,joined:j||[],left:[],updated:[]}))};
 const Rm={emit:async(t,d)=>{for(const c of conns.values())if(c.open)try{c.send({t:'ev',topic:t,data:d})}catch(e){}},
  on:(t,f)=>{(ev[t]=ev[t]||[]).push(f);return()=>{ev[t]=(ev[t]||[]).filter(x=>x!==f)}},presence:async p=>{pres={...pres,...p};fire()},
  peers:snap,onPeers:f=>{pl.push(f);setTimeout(()=>f({peers:snap(),joined:snap(),left:[],updated:[]}),0);return()=>{}},leave:async()=>{try{peer.destroy()}catch(e){}}};
 peer.on('open',()=>{done=true;res(Rm)});peer.on('error',e=>{if(!done){done=true;try{peer.destroy()}catch(x){}rej(e)}});
 peer.on('connection',c=>{c.on('open',()=>{conns.set(c.peer,c);fire([{peer:c.peer}])});
  c.on('data',m=>{if(!m||typeof m!=='object')return;if(m.t==='pres'){c._pres=m.p&&typeof m.p==='object'?m.p:{};fire([{peer:c.peer}])}else if(m.t==='ev'&&typeof m.topic==='string')(ev[m.topic]||[]).forEach(f=>f({topic:m.topic,data:m.data,peer:c.peer,sameTab:false,isMe:false}))});
  c.on('close',()=>{conns.delete(c.peer);fire()})});
 setTimeout(()=>{if(!done){done=true;try{peer.destroy()}catch(e){}rej(new Error('timeout'))}},12000)})}
function pjGuest(name){return new Promise((res,rej)=>{let done=false;const peer=new Peer(PJO());const ev={},pl=[];let pres={},c=null;
 const snap=()=>{const a=[{peer:'me',sameTab:true,isMe:true,presence:pres}];if(c&&c.open)a.push({peer:'host',sameTab:false,isMe:false,presence:{host:true}});return a};
 const fire=()=>{const s=snap();pl.forEach(f=>f({peers:s,joined:[],left:[],updated:[]}))};
 const Rm={emit:async(t,d)=>{if(c&&c.open)c.send({t:'ev',topic:t,data:d})},on:(t,f)=>{(ev[t]=ev[t]||[]).push(f);return()=>{}},
  presence:async p=>{pres={...pres,...p};if(c&&c.open)c.send({t:'pres',p:pres})},peers:snap,onPeers:f=>{pl.push(f);setTimeout(()=>f({peers:snap(),joined:snap(),left:[],updated:[]}),0);return()=>{}},leave:async()=>{try{peer.destroy()}catch(e){}}};
 peer.on('open',()=>{c=peer.connect(PJ_PREFIX+name,{reliable:true});c.on('open',()=>{done=true;fire();res(Rm)});
  c.on('data',m=>{if(m&&m.t==='ev'&&typeof m.topic==='string')(ev[m.topic]||[]).forEach(f=>f({topic:m.topic,data:m.data,peer:'host',sameTab:false,isMe:false}))});c.on('close',fire)});
 peer.on('error',e=>{if(!done){done=true;try{peer.destroy()}catch(x){}rej(e)}});setTimeout(()=>{if(!done){done=true;try{peer.destroy()}catch(e){}rej(new Error('timeout'))}},12000)})}
async function getRoom(){if(NET.room!==undefined)return NET.room;NET.room=null;
 try{if(window.claude&&typeof window.claude.use==='function'){const r=await window.claude.use('room');if(r){NET.room={join:n=>r.join(n)};NET.kind='claude';return NET.room}}}catch(e){}
 if(typeof Peer!=='undefined'){NET.room={join:(n,host)=>host?pjHost(n):pjGuest(n)};NET.kind='p2p'}return NET.room}
const cleanAv=a=>AVS.includes(a)?a:'🙂';
function goOnlineMenu(){stopTimer();closeCover();hideSheet();if(NET.r)netLeave();GM=null;NET.view='menu';renderOnline();show('online')}
async function netLeave(){NET.unsub.forEach(u=>{try{u()}catch(e){}});NET.unsub=[];NET.timers.forEach(clearInterval);NET.timers=[];clearInterval(NET.resend);const r=NET.r;NET.r=null;NET.host=false;NET.hostPeer=null;try{r&&await r.leave()}catch(e){}}
function renderOnline(){const b=$('#onlineBox');let h=`<button class="back" id="onBack">${ic('back')} Back</button>`;
 if(NET.view==='menu'){h+=`<h2 style="font-size:30px">Play with friends</h2><p class="note" style="margin:6px 0 14px">Start a challenge and share the 4-letter code. Up to 6 players, everyone answers the same questions live.</p>
  <button class="big pri" id="onHost"><span class="ic">${ic('plus')}</span><span><b>Create a challenge</b><small>You pick the game and press start</small></span></button>
  <div class="sect">Got a code?</div><div style="display:flex;gap:8px"><input class="field" id="onCode" maxlength="4" placeholder="ABCD" style="text-transform:uppercase;letter-spacing:6px;font:700 22px Fredoka;text-align:center" autocomplete="off" aria-label="Challenge code"><button class="btn pri" id="onJoin" style="width:auto">Join</button></div>
  <p class="note" id="onErr" style="color:#ffb3b3;margin-top:8px">${esc(NET.err)}</p>
  <p class="note" style="margin-top:14px">Friends open GeoQuest on their own phone or tablet, tap “Play with friends” and type the code. Devices connect directly over the internet and share only nicknames. Some school or office Wi-Fi blocks this; if it won't connect, use Pass &amp; Play.</p>`}
 else if(NET.view==='host'){const pl=NET.order.map(p=>NET.pl[p]).filter(p=>!p.gone);
  h+=`<h2 style="font-size:28px;margin-bottom:10px">Your challenge code</h2><div class="code">${esc(NET.code)}</div><button class="chip" id="onCopy" style="margin:10px 0 4px">Copy invite message</button>
  <div class="sect">Players (${pl.length}/6)</div><div class="plist">${pl.map(p=>`<div class="pl"><span class="av sm" style="--c:${avc(p.av)}">${esc(p.av)}</span><b>${esc(p.nm)}${p.pid===PID?' (you, host)':''}</b></div>`).join('')}${pl.length<2?'<p class="note">Waiting for friends to join with the code…</p>':''}</div>
  <div id="onW">${setupWidgets(NET.cfg,{locks:false,count:'all'})}</div><div class="gap"></div><button class="btn pri" id="onStart">Start for ${pl.length} player${pl.length>1?'s':''}</button>`}
 else if(NET.view==='guest'){const st=NET.st;const pl=st?st.pl:[];const cfg=st&&st.cfg;
  h+=`<h2 style="font-size:28px;margin-bottom:10px">Joined challenge</h2><div class="code">${esc(NET.code)}</div>
  <div class="sect">Players (${pl.length}/6)</div><div class="plist">${pl.map(p=>`<div class="pl"><span class="av sm" style="--c:${avc(cleanAv(p.av))}">${esc(cleanAv(p.av))}</span><b>${esc(cleanName(p.nm)||'Player')}${p.p===PID?' (you)':''}</b></div>`).join('')}</div>
  ${cfg&&MODES[cfg.mode]?`<div class="sect">Game</div><p style="font:600 18px Fredoka;margin:0">${MODES[cfg.mode][0]} · ${esc(REG[cfg.region]||'')} · ${LEVELS[cfg.level]?LEVELS[cfg.level].n:''} · ${+cfg.n||10} questions</p>`:''}
  <p class="note" style="margin-top:14px">${st?'Waiting for the host to start…':'Connecting to the challenge…'}</p>`}
 b.innerHTML=h;$('#onBack').onclick=()=>{if(NET.view==='menu')goHome();else goOnlineMenu()};
 if(NET.view==='menu'){$('#onHost').onclick=hostCreate;const go=()=>{const v=$('#onCode').value.toUpperCase().replace(/[^A-Z]/g,'');if(v.length===4)joinGame(v);else{NET.err='Enter the 4-letter code.';renderOnline()}};$('#onJoin').onclick=go;$('#onCode').onkeydown=e=>{if(e.key==='Enter')go()}}
 if(NET.view==='host'){const redraw=()=>{$('#onW').innerHTML=setupWidgets(NET.cfg,{locks:false,count:'all'});netBcast()};bindWidgets($('#onW'),NET.cfg,redraw);
  $('#onCopy').onclick=()=>copyText(`Join my GeoQuest challenge! Open GeoQuest${NET.kind==='p2p'&&location.protocol==='https:'?' ('+location.href.split('#')[0]+')':''}, tap "Play with friends" and enter code ${NET.code}`,$('#onCopy'));$('#onStart').onclick=hostStart}}
function unavailable(msg){NET.err=msg||'Couldn’t connect. Check the internet connection, or try Pass & Play!';NET.view='menu';renderOnline()}
async function hostCreate(){NET.err='';$('#onHost').disabled=true;const room=await getRoom();if(!room)return unavailable();
 NET.code=Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(R()*23)]).join('');
 try{NET.r=await room.join('gq-'+NET.code.toLowerCase(),true)}catch(e){return unavailable()}
 NET.host=true;NET.ph='lobby';NET.pl={[PID]:{pid:PID,nm:U.name,av:U.av,s:0,c:0}};NET.order=[PID];NET.ans={};NET.qs=null;NET.qi=-1;NET.view='host';
 NET.r.presence({pid:PID,nm:U.name,av:U.av,host:true}).catch(()=>{});
 NET.unsub.push(NET.r.onPeers(hostPeers,()=>{}),NET.r.on('an',m=>{if(!m.sameTab)hostAns(m.data)},()=>{}));
 NET.timers.push(setInterval(netBcast,1500),setInterval(hostTick,250));renderOnline()}
function hostPeers(ch){const live=new Set();
 for(const p of ch.peers){if(p.sameTab)continue;const pr=p.presence||{};const pid=typeof pr.pid==='string'?pr.pid.slice(0,16):null;if(!pid||pr.host)continue;live.add(pid);
  if(!NET.order.includes(pid)){if(NET.order.filter(x=>!NET.pl[x].gone).length>=6)continue;NET.order.push(pid);NET.pl[pid]=NET.pl[pid]||{pid,s:0,c:0}}
  Object.assign(NET.pl[pid],{nm:cleanName(pr.nm)||'Player',av:cleanAv(pr.av),gone:false})}
 for(const pid of NET.order)if(pid!==PID&&!live.has(pid))NET.pl[pid].gone=true;
 if(NET.ph==='lobby'){NET.order=NET.order.filter(p=>!NET.pl[p].gone)}
 if(ch.joined.length)netBcast();if(NET.view==='host'&&NET.ph==='lobby'&&document.body.dataset.scr==='online')renderOnline()}
function plList(){return NET.order.filter(p=>!NET.pl[p].gone||NET.ph!=='lobby').map(pid=>{const p=NET.pl[pid],a=NET.ans[pid];return{p:pid,nm:p.nm,av:p.av,s:p.s,a:!!a,ok:NET.ph==='rev'?(a?a.ok:false):null,pt:NET.ph==='rev'&&a?a.pt:0}})}
function netBcast(){if(!NET.host||!NET.r)return;const q=(NET.ph==='q'||NET.ph==='rev')?NET.qs[NET.qi]:null;
 const msg={ph:NET.ph,cfg:NET.cfg,qi:NET.qi,n:NET.qs?NET.qs.length:0,q,left:NET.ph==='q'?Math.max(0,NET.dl-Date.now()):0,pl:plList()};
 NET.r.emit('st',msg).catch(()=>{});if(GM&&GM.kind==='online')renderChips(msg.pl)}
function hostStart(){NET.qs=genQs(NET.cfg,R);NET.order=NET.order.filter(p=>!NET.pl[p].gone);NET.order.forEach(p=>{NET.pl[p].s=0;NET.pl[p].c=0});NET.endShown=false;
 GM={kind:'online',cfg:{...NET.cfg},qs:NET.qs,i:0,lv:LEVELS[NET.cfg.level],log:[],score:0};startHud();hostQ(0)}
function hostQ(i){hideSheet();NET.ph='q';NET.qi=i;NET.ans={};NET.limit=LEVELS[NET.cfg.level].t*1000;NET.dl=Date.now()+NET.limit;GM.i=i;playQ(NET.qs[i],NET.dl);netBcast()}
function record(pid,a){const q=NET.qs[NET.qi];let ok;
 if(q.k==='mc')ok=Number.isInteger(a)&&a===q.ans;else ok=a&&typeof a==='object'?checkQ(q,{iso:CI[a.iso]?a.iso:null,lat:+a.lat,lng:+a.lng}):false;
 const pt=points(ok,0,NET.dl-Date.now(),NET.limit,0);NET.ans[pid]={ok,pt,a};NET.pl[pid].s+=pt;if(ok)NET.pl[pid].c++;netBcast()}
function hostAns(d){if(!d||typeof d!=='object')return;const pid=d.p;if(!NET.pl[pid]||NET.ph!=='q'||d.qi!==NET.qi||NET.ans[pid])return;record(pid,d.a)}
function hostTick(){if(!NET.host)return;const act=NET.order.filter(p=>!NET.pl[p].gone);
 if(NET.ph==='q'&&(act.every(p=>NET.ans[p])||Date.now()>NET.dl+500)){NET.ph='rev';NET.revAt=Date.now();netBcast();localReveal(NET.qs[NET.qi],NET.ans[PID],plList())}
 else if(NET.ph==='rev'&&Date.now()>NET.revAt+8000){if(NET.qi+1<NET.qs.length)hostQ(NET.qi+1);else{NET.ph='end';netBcast();onlineEnd(plList())}}}
function netAnswer(a){if(!GM||GM.lock)return;GM.lock=true;stopTimer();const h=$('#hint');h.hidden=false;h.className='hint pe';h.textContent='Locked in! Waiting for the others…';
 if(a&&typeof a==='object'&&a.iso){MV.hl={...MV.hl,[a.iso]:'#ffe14d'};paint()}
 if(NET.host){NET.myAns={a};record(PID,a);return}
 NET.myAns={p:PID,qi:NET.lastQi,a};const send=()=>{if(NET.r)NET.r.emit('an',NET.myAns).catch(()=>{})};send();clearInterval(NET.resend);NET.resend=setInterval(send,1200)}
function localReveal(q,res,pl){const ok=!!(res&&res.ok);const pts=res?res.pt:0;NET.myScore=(pl.find(p=>p.p===PID)||{}).s||0;
 if(GM.lock===false){GM.lock=true;stopTimer()}snd(ok?'ok':'bad');toast(ok?`+${pts}`:res?'Not quite!':"Time's up!",ok);updScore();renderChips(pl);
 const last=(GM.i+1)>=(GM.qs?GM.qs.length:GM.n);const a=res&&res.a!=null?res.a:null;reveal(q,ok,a,pts,{wait:last?'Final results coming up…':'Next question coming up…'});
 if(q.k==='mc'&&Number.isInteger(a)&&a!==q.ans){const b=document.querySelectorAll('#opts .opt')[a];if(b)b.classList.add('bad')}}
function onlineEnd(pl){if(NET.endShown)return;NET.endShown=true;grant('friends');stopTimer();hideSheet();const s=pl.slice().sort((a,b)=>b.s-a.s);const me=s.findIndex(p=>p.p===PID);snd('win');if(me===0)confetti();
 U.xp+=Math.round(((pl.find(p=>p.p===PID)||{}).s||0)/10);save();const c=$('#cover');
 c.innerHTML=`<div class="card"><div class="av xl" style="--c:${avc(cleanAv(s[0].av))}">${esc(cleanAv(s[0].av))}</div><h2>${s[1]&&s[1].s===s[0].s?'It’s a tie!':esc(cleanName(s[0].nm)||'Player')+' wins!'}</h2><p>${me>=0?`You came ${['1st','2nd','3rd','4th','5th','6th'][place(s,s[me])]}!`:''}</p><div class="pod">${s.map(p=>`<div class="pl"><span class="rank">${place(s,p)+1}</span><span class="av sm" style="--c:${avc(cleanAv(p.av))}">${esc(cleanAv(p.av))}</span><b>${esc(cleanName(p.nm)||'Player')}${p.p===PID?' (you)':''}</b><small>${fmt(+p.s||0)} pts</small></div>`).join('')}</div>
 <div class="btns">${NET.host?'<button class="btn pri" id="enLobby">Back to lobby</button>':'<p class="note">The host can start a new round. Stay here!</p>'}<button class="btn" id="enHome">Leave</button></div></div>`;c.classList.add('on');
 $('#enHome').onclick=goOnlineMenu;if($('#enLobby'))$('#enLobby').onclick=()=>{closeCover();NET.ph='lobby';NET.qi=-1;NET.view='host';GM=null;netBcast();renderOnline();show('online')}}
async function joinGame(code){NET.err='';$('#onJoin').disabled=true;const room=await getRoom();if(!room)return unavailable();
 try{NET.r=await room.join('gq-'+code.toLowerCase(),false)}catch(e){return unavailable(e&&e.type==='peer-unavailable'?`No challenge found with code ${code}. Check the code and try again.`:null)}
 NET.host=false;NET.code=code;NET.st=null;NET.lastQi=-1;NET.revQi=-1;NET.hostPeer=null;NET.endShown=false;NET.view='guest';NET.myScore=0;renderOnline();show('online');
 NET.r.presence({pid:PID,nm:U.name,av:U.av,host:false}).catch(()=>{});
 NET.unsub.push(NET.r.on('st',m=>{if(m.sameTab)return;if(NET.hostPeer&&m.peer!==NET.hostPeer)return;NET.hostPeer=m.peer;guestState(m.data)},()=>{}),
  NET.r.onPeers(ch=>{if(NET.hostPeer&&!ch.peers.some(p=>p.peer===NET.hostPeer)){setTimeout(()=>{if(NET.r&&!NET.r.peers().some(p=>p.peer===NET.hostPeer)){NET.err='The host left the challenge.';goOnlineMenu()}},3000)}},()=>{}));
 setTimeout(()=>{if(NET.r&&!NET.st&&NET.code===code&&!NET.host){NET.err=`No challenge found with code ${code}. Check the code and try again.`;goOnlineMenu()}},9000)}
function sanQ(q){if(!q||typeof q!=='object')return null;const s=v=>v==null?'':String(v).slice(0,90);const okP=(pk,pi)=>PK.includes(pk)&&P[pk][pi|0];const pk=okP(q.pk,q.pi)?q.pk:null;
 const inf=q.inf&&CI[q.inf.c]?{c:q.inf.c}:q.inf&&okP(q.inf.pk,q.inf.pi)?{pk:q.inf.pk,pi:q.inf.pi|0}:{};
 return{m:MODES[q.m]?q.m:'find',k:q.k==='map'?'map':'mc',v:s(q.v),lab:s(q.lab),pr:s(q.pr),fl:CI[q.fl]?q.fl:null,hl:CI[q.hl]?q.hl:null,pic:ART.A[q.pic]?q.pic:null,pk,pi:q.pi|0,ans:q.ans|0,
  opts:Array.isArray(q.opts)?q.opts.slice(0,4).map(o=>({t:o&&o.t!=null?s(o.t):'',f:o&&CI[o.f]?o.f:null,c:o&&CI[o.c]?o.c:null,pk:o&&okP(o.pk,o.pi)?o.pk:null,pi:o?o.pi|0:0})):[],tg:Array.isArray(q.tg)?q.tg.filter(i=>CI[i]):[],inf}}
function guestState(d){if(!d||typeof d!=='object')return;NET.st=d;NET.ph=d.ph;const pl=Array.isArray(d.pl)?d.pl.slice(0,6).map(p=>({p:String(p.p||''),nm:cleanName(p.nm)||'Player',av:cleanAv(p.av),s:+p.s||0,a:!!p.a,ok:p.ok===true?true:p.ok===false?false:null,pt:+p.pt||0})):[];d.pl=pl;
 const lv=LEVELS[d.cfg&&d.cfg.level]||LEVELS[1];const me=pl.find(p=>p.p===PID);NET.myScore=me?me.s:0;
 if(d.ph==='lobby'){NET.endShown=false;if(GM){GM=null;stopTimer();hideSheet();closeCover()}NET.view='guest';if(document.body.dataset.scr!=='online')show('online');renderOnline();return}
 const ensure=()=>{if(!GM||GM.kind!=='online'){GM={kind:'online',cfg:{...d.cfg,region:REG[d.cfg&&d.cfg.region]?d.cfg.region:'W'},lv,n:+d.n||10,i:0,log:[],score:0};startHud()}GM.n=+d.n||10};
 if(d.ph==='q'){ensure();if(d.qi!==NET.lastQi){const q=sanQ(d.q);if(!q)return;NET.lastQi=d.qi;NET.myAns=null;clearInterval(NET.resend);GM.i=d.qi|0;hideSheet();playQ(q,Date.now()+clamp(+d.left||0,0,lv.t*1000))}
  if(me&&me.a)clearInterval(NET.resend);renderChips(pl);return}
 if(d.ph==='rev'){ensure();if(d.qi!==NET.revQi){NET.revQi=d.qi;clearInterval(NET.resend);if(d.qi!==NET.lastQi){const q=sanQ(d.q);if(!q)return;NET.lastQi=d.qi;GM.i=d.qi|0;playQ(q,Date.now())}
  const ok=me?me.ok===true:false;const res=NET.myAns?{ok,pt:me?me.pt:0,a:NET.myAns.a}:null;localReveal(GM.q,res,pl)}return}
 if(d.ph==='end'){clearInterval(NET.resend);onlineEnd(pl)}}

/* ---------- home wiring ---------- */
$('#meBtn').onclick=openProfile;
$('#goSolo').onclick=()=>openSetup('solo');
$('#goPass').onclick=()=>openSetup('pass');
$('#goLearn').onclick=()=>openSetup('learn');
$('#goBook').onclick=()=>openBook('pass');
$('#goHall').onclick=()=>openBook('hall');
$('#goPractice').onclick=()=>{const qs=practiceQs();if(qs.length)startGame({mode:'mix',region:'W',level:2,n:qs.length},'practice',null,qs)};
$('#goOnline').onclick=()=>{NET.err='';goOnlineMenu()};
$('#goDaily').onclick=()=>startGame({mode:'mix',region:'W',level:2,n:10,seed:dateSeed()},'daily');
$('#goExplore').onclick=openExplore;
addEventListener('resize',()=>MV.resize());

/* install as an app */
let instEv=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;$('#installBtn').hidden=false});
$('#installBtn').onclick=async()=>{if(!instEv)return;instEv.prompt();try{await instEv.userChoice}catch(e){}instEv=null;$('#installBtn').hidden=true};
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(!standalone&&!window.claude&&/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)$('#iosTip').hidden=false;
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!window.claude){navigator.serviceWorker.register('sw.js').catch(()=>{})}

/* ---------- boot ---------- */
(async()=>{
 try{
  $('#artdefs').innerHTML='<defs>'+Object.entries(ART.A).map(([k,v])=>`<symbol id="art-${k}" viewBox="0 0 64 64">${v}</symbol>`).join('')+'</defs>';
  const j=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
  const [cs,wf,pl]=await Promise.all([j('data/countries.json'),j('data/world.json'),j('data/places.json')]);
  C=cs;C.forEach(c=>CI[c.iso]=c);WF=wf;P=pl;
  for(const k of['lakes','seas'])PF[k]=P[k].map((x,i)=>x.geo?{type:'Feature',properties:{kind:k==='lakes'?'lake':'sea',pk:k,pi:i,st:'n'},geometry:x.geo}:null);
  $('#exList').innerHTML=C.map(c=>`<option value="${esc(c.n)}">`).join('')+PK.flatMap(k=>P[k].map(x=>`<option value="${esc(x.n)}">`)).join('');
  if(typeof d3==='undefined')throw new Error('Map library failed to load');
  MV.setMode(MV.mode);renderHome();MV.spin(true);MV.view('W',0);
  $('#load').remove();
  j('data/flags.json').then(fl=>{for(const[k,v]of Object.entries(fl))FURL[k]=URL.createObjectURL(new Blob([v],{type:'image/svg+xml'}));fillFlags()}).catch(()=>{});
  getRoom().then(r=>{const s=$('#onlineSub');if(!r)s.textContent='Needs an internet connection';else if(NET.kind==='p2p')s.textContent='Live challenge for up to 6 players';});
 }catch(e){console.error(e);$('#load').innerHTML='<div style="padding:24px">Couldn’t load the world map. Check your connection and reload the page.</div>'}
})();
new MutationObserver(()=>fillFlags()).observe(document.body,{childList:true,subtree:true});
if(location.hostname==='localhost')window.__gq={MV,get P(){return P},get CI(){return CI},EX,get GM(){return GM}};
}
