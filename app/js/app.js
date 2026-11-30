/* ANATOMIA 360° app. Content comes from content.json (built by tools/build.py). */
/* ============================== DATA ============================== */
const IC = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  dict:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-4a2 2 0 0 0-2 2"/><path d="M20 5v13h-6"/></svg>',
  mod:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v6M8 10l4 2 4-2M10 21l2-7 2 7"/></svg>',
  brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/></svg>',
  path:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/></svg>',
  quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8h3M14 14h3"/></svg>',
  plexus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h4l4 4h3M3 12h8l3-3M11 12l3 3h3M14 9l3-3h4M17 15l4 3M17 15h4"/></svg>',
  stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/></svg>',
  starOn:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/></svg>',
  speak:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
};

const KIND_LABEL={izom:['Izom','Muskel'],izulet:['Ízület','Led'],ideg:['Ideg','Nerv'],brain:['Agyterület','Hjärnområde'],pathway:['Pálya','Bana'],
  topic:['Élettan','Fysiologi'],condition:['Kórkép','Tillstånd'],exercise:['Gyakorlat','Övning'],reflex:['Reflex','Reflex']};
const kindLabel=k=>{const l=KIND_LABEL[k]||[k,k];return u(l[0],l[1])};
// field order for the generic datasheet kinds (first three become the key-fact tiles)
const GENERIC_ORDER={brain:['location','function','lesion','parts','connections','bloodSupply','examination','clinicalRelevance'],
  pathway:['origin','course','termination','decussation','function','lesion','examination','clinicalRelevance'],
  topic:['definition','mechanism','physiotherapyRelevance','regulation','normalValues','clinicalRelevance','examination'],
  condition:['definition','symptoms','treatment','causes','examination','diagnosis','prognosis','redFlags'],
  exercise:['startPosition','execution','purpose','dosage','progression','regression','commonErrors','precautions'],
  reflex:['examination','grading','normalAge','lesion','clinicalRelevance']};
const GENERIC_TINT={brain:'nerve',pathway:'nerve',topic:'accent',condition:'bone',exercise:'joint',reflex:'nerve'};
const CAT = {
  alap:{label:'Alapfogalmak',cls:'',color:'var(--accent)'},
  csont:{label:'Csontok',cls:'bone',color:'var(--bone)'},
  izulet:{label:'Ízületek',cls:'joint',color:'var(--joint)'},
  izom:{label:'Izmok',cls:'muscle',color:'var(--muscle)'},
  ideg:{label:'Idegrendszer',cls:'nerve',color:'var(--nerve)'},
  elettan:{label:'Élettan',cls:'',color:'var(--ink-3)'},
  brain:{label:'',cls:'nerve',color:'var(--nerve)'},pathway:{label:'',cls:'nerve',color:'var(--nerve)'},topic:{label:'',cls:'',color:'var(--accent)'},
  condition:{label:'',cls:'bone',color:'var(--bone)'},exercise:{label:'',cls:'joint',color:'var(--joint)'},reflex:{label:'',cls:'nerve',color:'var(--nerve)'}
};

// Trilingual terminology [hu, sv, la, cat, synonyms]
let TERMS;

// Muscle / joint / nerve datasheets for the shoulder module
let SHEETS;
let SHEET_ORDER;

// 12 cranial nerves
let CN;
const CN_TYPE={S:['Érző','nerve'],M:['Mozgató','muscle'],'M+P':['Mozgató + paraszimpatikus','joint'],Kevert:['Kevert','bone']};

// KI 1FY26 programme (official names & credits from KI; topics marked by source)
let KI;

// Question bank. topic: vall | agyideg | term | neuro
let Q;
let TOPICS;
const INTERVALS=[1,3,7,14,30];

/* ============================== STATE ============================== */
const store={
  get(k,d){try{const v=localStorage.getItem('a360:'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('a360:'+k,JSON.stringify(v))}catch(e){}}
};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const DAY=864e5;
let favs=new Set(store.get('favs',[]));
let srs=store.get('srs',{});
const saveSrs=()=>store.set('srs',srs);
// Scheduling uses FSRS (app/js/fsrs.js). Each record: {s, d, last, due, ok, no, first, box}.
// "box" (0–4) is kept as a display level derived from stability, so older code and exports still work.
function migrateSrs(){ // progress saved with the old fixed 1-3-7-14-30 day boxes
  let n=0;Object.values(srs).forEach(r=>{if(r&&typeof r==='object'&&!r.s&&typeof r.box==='number'){
    r.s=FSRS.fromBox(r.box);r.d=5;r.last=r.last||Math.max(0,(r.due||today())-FSRS.interval(r.s)*DAY);n++}});
  if(n)saveSrs();
}
migrateSrs();
// due questions, most-forgotten first
const dueList=()=>{const now=Date.now();return Q.filter(q=>{const r=srs[q.id];return r&&r.due<=today()})
  .sort((a,b)=>FSRS.retrievability(srs[a.id],now)-FSRS.retrievability(srs[b.id],now))};
function grade(id,ok){
  const r=srs[id]||{ok:0,no:0,first:Date.now()};
  if(ok)r.ok++;else r.no++;
  const nx=FSRS.review(r.s?{s:r.s,d:r.d,last:r.last}:null,ok,Date.now());
  r.s=nx.s;r.d=nx.d;r.last=nx.last;r.due=today()+nx.days*DAY;r.box=FSRS.level(r.s);
  if(!r.first)r.first=Date.now();
  srs[id]=r;saveSrs();
}

/* ============================== HELPERS ============================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const triRaw=(hu,sv,la)=>{const H=`<div><span class="lbl">HU</span><span class="v">${hu}</span></div>`,S=`<div><span class="lbl">SV</span><span class="v">${sv}</span></div>`,L=`<div><span class="lbl">LA</span><span class="v la">${la}</span></div>`;
  return `<div class="tri">${lang==='la'?L+H+S:H+S+L}</div>`};
const tri=(hu,sv,la)=>triRaw(esc(hu),esc(sv),esc(la));
/* Swedish content (AI-translated, pending expert review) */




let SV={sheets:{},layers:{},lesions:{},pxRoots:[],pxBranches:[],cn:{},q:{},ki:[]};
let lang=store.get('lang','both');
const LBL_SV={'Elhelyezkedés':'Läge','Vérellátás':'Kärlförsörjning','Szinergisták':'Synergister','Antagonisták':'Antagonister','Érintett ízület':'Berörd led','Palpáció':'Palpation','Klinikai teszt':'Kliniskt test','Klinikai jelentőség':'Klinisk betydelse','Ízületi tok':'Ledkapsel','Szalagok':'Ligament','Stabilizáló struktúrák':'Stabiliserande strukturer','Mozgások':'Rörelser','Mozgató izmok':'Verkande muskler','Beidegzés':'Innervation','Funkcionális szerep':'Funktionell roll','Vizsgálati módszerek':'Undersökningsmetoder','Gyakori kompenzációk':'Vanliga kompensationer','Klinikai összefüggések':'Kliniska samband','Lefutás':'Förlopp','Vizsgálat':'Undersökning','Tipikus sérülési hely':'Typisk skadelokalisation','Kiesési tünetek':'Bortfallssymtom','Magok':'Kärnor','Agytörzsi eredés':'Utgång från hjärnstammen','Klinikai vizsgálat':'Klinisk undersökning','Sérülési tünetek':'Skadesymtom','Funkció':'Funktion','Kilépés a koponyából':'Utträde ur skallen','Beidegzett izmok, szervek':'Innerverade muskler och organ','Origo':'Ursprung · origo','Insertio':'Fäste · insertio','Innervatio':'Innervation','Actio':'Funktion · actio','Alkotó csontok':'Ingående ben','Ízülettípus':'Ledtyp','Eredés · gyökök':'Ursprung · rötter','Motoros':'Motorisk','Szenzoros':'Sensorisk','Gyök':'Rot','Dermatóma':'Dermatom','Myotóma (kulcsmozgás)':'Myotom (nyckelrörelse)','Reflex':'Reflex','Ered':'Utgår från','Ideg':'Nerv','Ellátott terület':'Försörjt område'};
// text pair -> HTML for the current language mode (values escaped)
function bi(hu,sv){
  if(lang==='hu'||!sv||sv===hu)return esc(hu);
  if(lang==='sv')return `<span lang="sv">${esc(sv)}</span>`;
  return `<span class="bi"><span class="bi-hu">${esc(hu)}</span><span class="bi-sv" lang="sv">${esc(sv)}</span></span>`;
}
// short UI label pair (inline)
const u=(hu,sv)=>lang==='sv'&&sv?sv:hu;
let CAT_SV;
let TOPICS_SV;
const CNT_SV={S:'Sensorisk',M:'Motorisk','M+P':'Motorisk + parasympatisk',Kevert:'Blandad'};
const GRP_SV={'Tanulás':'Lärande','Modulok':'Moduler','Gyakorlás':'Övning'};
let LINK_SV;
const topicName=k=>k==='3d'?u('3D-felismerés','3D-igenkänning'):u(TOPICS[k],TOPICS_SV[k]);
const cnType=k=>u(CN_TYPE[k][0],CNT_SV[k]);
function lb(hu,sv){sv=sv||LBL_SV[hu];if(lang==='hu'||!sv)return esc(hu);if(lang==='sv')return esc(sv);return `${esc(hu)} <span class="h2-sv">· ${esc(sv)}</span>`}
function H1(hu,sv,la){if(lang==='la'&&la)return `<h1 class="la" style="font-family:var(--f-latin);font-weight:600;font-stretch:100%">${esc(la)}</h1><p class="h1-sv">${esc(hu)} · <span lang="sv">${esc(sv)}</span></p>`;if(lang==='hu')return `<h1>${esc(hu)}</h1>`;if(lang==='sv')return `<h1 lang="sv">${esc(sv)}</h1>`;return `<h1>${esc(hu)}</h1><p class="h1-sv" lang="sv">${esc(sv)}</p>`}
function biHtml(hu,sv){
  if(lang==='hu'||!sv)return hu;
  if(lang==='sv')return `<div lang="sv" style="display:flex;flex-direction:column;gap:12px">${sv}</div>`;
  return `<div class="bi-cols"><div><span class="lang-tag">MAGYAR</span>${hu}</div><div lang="sv"><span class="lang-tag sv">SVENSKA</span>${sv}</div></div>`;
}
const layerHtml=(mod,k)=>{const l=(MOD_LESSONS[mod]||{})[k]||{hu:'',sv:''};return biHtml(l.hu,l.sv)};
function langSwitch(){return [['hu','HU'],['both','HU+SV'],['sv','SV'],['la','LA']].map(([k,l])=>`<button data-lang-set="${k}" aria-pressed="${lang===k}">${l}</button>`).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang-set]');if(!b)return;lang=b.dataset.langSet;store.set('lang',lang);
  render()});
const K=(lbl,v,c)=>`<div class="fact" style="--c:var(--${c})"><span class="eyebrow">${lbl}</span><p>${esc(v)}</p></div>`;
function arcPath(cx,cy,r,a0,a1){const pt=a=>{const t=(a-90)*Math.PI/180;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]};
  const [x0,y0]=pt(a0),[x1,y1]=pt(a1);return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}
const PILLAR_COLORS=['muscle','nerve','accent','joint','bone'];
function pillarProgress(){
  const frac=(qs,min)=>qs.length?qs.filter(q=>srs[q.id]&&srs[q.id].box>=min).length/qs.length:0;
  return [
    [u('Anatómia és fiziológia','Anatomi och fysiologi'),frac(Q.filter(q=>q.topic==='term'||(MODS[q.topic]&&MODS[q.topic].region!=='nervous')),2)],
    [u('Neuroanatómia','Neuroanatomi'),frac(Q.filter(q=>['agyideg','plexus','neuro'].includes(q.topic)),1)],
    [u('KI-útvonal (tartalommal)','KI-studieväg (med innehåll)'),KI.filter(c=>c.links).length/KI.length],
    [u('Konduktori, rehab.','Konduktiv pedagogik, rehab.'),0],
    [u('Interaktív (látott kérdés)','Interaktivt (sedda frågor)'),frac(Q,0)]
  ];
}
function heroDial(due){
  const P=pillarProgress();let g='';
  P.forEach(([l,f],i)=>{const a0=i*72+5,a1=a0+62,c=PILLAR_COLORS[i];
    g+=`<path d="${arcPath(100,100,78,a0,a1)}" fill="none" stroke="var(--surface-2)" stroke-width="16"/>`;
    if(f>0)g+=`<path d="${arcPath(100,100,78,a0,a0+Math.max(2,62*f))}" fill="none" stroke="var(--${c})" stroke-width="16"/>`;});
  return `<div class="dialcard"><svg viewBox="0 0 200 200" role="img" aria-label="${u('Haladás az öt pillérben','Framsteg i de fem pelarna')}; ${due} ${u('esedékes kérdés','frågor att repetera')}">${g}
    <text x="100" y="104" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="46" fill="var(--ink)">${due}</text>
    <text x="100" y="126" text-anchor="middle" font-size="12" fill="var(--ink-3)">${u('esedékes ma','att repetera idag')}</text></svg>
    <div class="dial-legend">${P.map(([l,f],i)=>`<div><i style="background:var(--${PILLAR_COLORS[i]})"></i><span>${l}</span><b class="tnum">${Math.round(f*100)}%</b></div>`).join('')}</div></div>`;
}
(function(){const m=document.getElementById('mark');if(!m)return;let g='';
  PILLAR_COLORS.forEach((c,i)=>{g+=`<path d="${arcPath(19,19,14,i*72+8,i*72+64)}" fill="none" stroke="var(--${c})" stroke-width="5" stroke-linecap="round"/>`});
  m.innerHTML=`<svg viewBox="0 0 38 38" width="38" height="38">${g}</svg>`})();

// Capabilities (optional; page works without them)
let sampleFn=null, ttsApi=null;
if(window.claude&&window.claude.use){
  window.claude.use('sample').then(s=>{sampleFn=s;document.querySelectorAll('[data-needs-ai]').forEach(el=>el.hidden=!s);document.querySelectorAll('[data-no-ai]').forEach(el=>el.hidden=!!s)}).catch(()=>{});
  window.claude.use('tts').then(t=>{ttsApi=t}).catch(()=>{});
}
function speak(text,lang){
  if(ttsApi){ttsApi.speak(text,{language:lang}).catch(()=>fallbackSpeak(text,lang));return}
  fallbackSpeak(text,lang);
}
function fallbackSpeak(text,lang){
  try{const u=new SpeechSynthesisUtterance(text);u.lang=lang==='sv'?'sv-SE':'hu-HU';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
}

/* ============================== NAV (2026-11 redesign) ==============================
   Five top-level sections; the learning library is grouped into five areas. */
const AREAS=[
  {id:'anatomia',hu:'Anatómia',sv:'Anatomi',regions:['upper-limb','lower-limb','trunk','head-neck'],topics:['term']},
  {id:'ideg',hu:'Idegrendszer',sv:'Nervsystemet',regions:['nervous'],topics:['agyideg','neuro']},
  {id:'elettan',hu:'Élettan',sv:'Fysiologi',regions:['physiology'],topics:[]},
  {id:'klinikum',hu:'Klinika és rehabilitáció',sv:'Klinik och rehabilitering',regions:['neurorehab','orthopaedics'],topics:[]},
  {id:'gyakorlat',hu:'Mozgás és gyakorlatok',sv:'Rörelse och övningar',regions:['movement','exercise'],topics:[]}];
const areaOfRegion=r=>AREAS.find(a=>a.regions.includes(r));
const areaOfModule=id=>MODS[id]?areaOfRegion(MODS[id].region):null;
const modulesOfArea=a=>Object.values(MODS).filter(m=>a.regions.includes(m.region)).sort((x,y)=>a.regions.indexOf(x.region)-a.regions.indexOf(y.region)||x.order-y.order);
const SECTIONS=[['attekintes','Kezdőlap','Startsida',IC.home],['tananyag','Tananyag','Kursinnehåll',IC.mod],['szotar','Szótár','Ordlista',IC.dict],['kviz','Kvíz','Quiz',IC.quiz],['haladas','Haladás','Framsteg',IC.stats]];
// which section and area a route belongs to
function routeContext(key){
  if(key.startsWith('a-')){const m=STRUCT_MODULE[key.slice(2)];return {section:'tananyag',area:areaOfModule(m),module:m}}
  if(key.startsWith('modul-')){const m=key.slice(6);return {section:'tananyag',area:areaOfModule(m),module:m}}
  if(key==='plexus')return {section:'tananyag',area:AREAS[1],module:'plexus'};
  if(key==='agyidegek')return {section:'tananyag',area:AREAS[1],module:'agyidegek'};
  if(key==='gyokterkep')return {section:'tananyag',area:AREAS[1],module:'gyokterkep'};
  if(key==='meres'||key.startsWith('meres-'))return {section:'tananyag',area:AREAS[3],module:'meres'};
  if(key==='esetek'||key.startsWith('eset-'))return {section:'tananyag',area:AREAS[3],module:'esetek'};
  if(key==='nyomatek'||key==='jaras'||key==='tartas')return {section:'tananyag',area:AREAS[4],module:key};
  if(key==='lezio')return {section:'tananyag',area:AREAS[1],module:'lezio'};
  if(key==='vizsga'||key.startsWith('vizsga-'))return {section:'kviz'};
  if(key==='tananyag'||key==='ki-utvonal')return {section:'tananyag'};
  if(key==='statisztika'||key==='haladas')return {section:'haladas'};
  return {section:key};
}
let openArea=null;
function navLabel(hu,sv){return esc(lang==='sv'?sv:hu)}
function renderNav(cur){
  const due=dueList().length,ctx=routeContext(cur);
  if(ctx.area)openArea=ctx.area.id;
  $('#langRail').innerHTML=langSwitch();
  $('#railFoot').textContent=u('Oktatási célú vázlat, szakmai ellenőrzésre vár.','Utkast för utbildning, väntar på fackgranskning.');
  const modLink=(href,title,latin,isCur)=>`<a class="sub" href="#${href}" ${isCur?'aria-current="page"':''}>${lang==='la'?`<span class="la">${esc(latin)}</span>`:navLabel(title.hu,title.sv)}</a>`;
  const areas=AREAS.map(a=>{
    const open=openArea===a.id;
    let inner='';
    if(open){
      const mods=modulesOfArea(a);let lastReg=null;
      inner=mods.map(m=>{const head=a.regions.length>1&&m.region!==lastReg?`<div class="subgrp">${esc(u(REGIONS[m.region].hu,REGIONS[m.region].sv))}</div>`:'';lastReg=m.region;
        return head+modLink(moduleRoute(m.id),m.navLabel||m.title,m.latin,ctx.module===m.id)}).join('');
      if(a.id==='klinikum')inner=modLink('esetek',{hu:'Klinikai esetek',sv:'Kliniska fall'},'casus clinici',ctx.module==='esetek')+modLink('meres',{hu:'Mérőeszközök',sv:'Utfallsmått'},'instrumenta mensurae',ctx.module==='meres')+inner;
      if(a.id==='gyakorlat')inner=modLink('nyomatek',{hu:'Forgatónyomaték és emelők',sv:'Kraftmoment och hävstänger'},'momentum virium',ctx.module==='nyomatek')+modLink('jaras',{hu:'A járásciklus',sv:'Gångcykeln'},'cyclus gressus',ctx.module==='jaras')+modLink('tartas',{hu:'Testtartás és mozgáselemzés',sv:'Hållning och rörelseanalys'},'analysis posturae et motus',ctx.module==='tartas')+inner;
      if(a.id==='ideg')inner+=modLink('agyidegek',{hu:'A 12 agyideg',sv:'De tolv kranialnerverna'},'nervi craniales',ctx.module==='agyidegek')+modLink('gyokterkep',{hu:'Gyökök térképe',sv:'Rotkarta'},'dermatomata et myotomata',ctx.module==='gyokterkep')+modLink('lezio',{hu:'Lézió-szimulátor',sv:'Lesionssimulator'},'simulatio laesionum',ctx.module==='lezio');
    }
    return `<button class="area${open?' open':''}" data-area="${a.id}" aria-expanded="${open}">${navLabel(a.hu,a.sv)}<span class="chev">${open?'−':'+'}</span></button>${open?`<div class="area-list">${inner}</div>`:''}`;
  }).join('');
  $('#nav').innerHTML=SECTIONS.map(([id,hu,sv,ic])=>`<a href="#${id}" ${ctx.section===id?'aria-current="page"':''}>${ic}<span class="lbl">${navLabel(hu,sv)}</span>${id==='kviz'&&due?`<span class="due-pill tnum">${due}</span>`:''}</a>`+
    (id==='tananyag'?`<div class="areas">${areas}</div>`:'')).join('');
  $('#nav').querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>{openArea=openArea===b.dataset.area?null:b.dataset.area;renderNav(cur)});
  $('#tabbar').innerHTML=SECTIONS.map(([id,hu,sv,ic])=>`<a href="#${id}" ${ctx.section===id?'aria-current="page"':''}>${ic}<span>${navLabel(hu,sv)}</span>${id==='kviz'&&due?`<span class="due-pill tnum">${due}</span>`:''}</a>`).join('');
  const gs=$('#gsearch');if(gs)gs.placeholder=u('Keresés: izom, ideg, fogalom…','Sök: muskel, nerv, begrepp…');
}
function crumbs(parts){ // parts: [[label, href|null], ...]
  return `<nav class="crumbs" aria-label="${u('Hely','Plats')}">${parts.map(([l,h],i)=>h&&i<parts.length-1?`<a href="#${h}">${l}</a>`:`<span>${l}</span>`).join('<span class="sep">›</span>')}</nav>`;
}
function moduleCrumbs(modId,extra){
  const a=areaOfModule(modId)||(modId==='agyidegek'?AREAS[1]:null),m=MODS[modId];
  const parts=[[esc(u('Tananyag','Kursinnehåll')),'tananyag']];
  if(a)parts.push([esc(u(a.hu,a.sv)),'tananyag']);
  if(m)parts.push([esc(lang==='la'?m.latin:u(m.title.hu,m.title.sv)),moduleRoute(modId)]);
  else if(modId==='agyidegek')parts.push([esc(u('A 12 agyideg','De tolv kranialnerverna')),'agyidegek']);
  if(extra)parts.push([extra,null]);
  return crumbs(parts);
}

/* --- global search over datasheets, modules, cranial nerves and dictionary terms --- */
let SEARCH=[];
function buildSearch(){
  SEARCH=[];
  Object.entries(SHEETS).forEach(([id,s])=>SEARCH.push({t:'sheet',id,la:s.la,hu:s.hu,sv:s.sv,kind:s.kind,href:'#a-'+id}));
  Object.values(MODS).forEach(m=>SEARCH.push({t:'module',id:m.id,la:m.latin,hu:m.title.hu,sv:m.title.sv,href:'#'+moduleRoute(m.id)}));
  SEARCH.push({t:'module',id:'esetek',la:'casus clinici',hu:'Klinikai esetek',sv:'Kliniska fall',syn:'eset beteg patient fall klinikai',href:'#esetek'});
  SEARCH.push({t:'module',id:'meres',la:'instrumenta mensurae',hu:'Mérőeszközök: Berg, TUG, 6MWT, 10MWT, Ashworth',sv:'Utfallsmått: Berg, TUG, 6MWT, 10MWT, Ashworth',syn:'Berg TUG 6MWT 10MWT Ashworth mérés teszt test',href:'#meres'});
  SEARCH.push({t:'module',id:'tartas',la:'analysis posturae et motus',hu:'Testtartás- és mozgáselemzés',sv:'Hållnings- och rörelseanalys',syn:'testtartás tartás posture hållning függővonal lodlinje kyphosis lordosis scoliosis Janda Kendall guggolás knäböj valgus Trendelenburg megfigyelés observation',href:'#tartas'});
  SEARCH.push({t:'module',id:'jaras',la:'cyclus gressus',hu:'A járásciklus',sv:'Gångcykeln',syn:'járás gait gång steppage támaszfázis lendítőfázis ståfas svingfas',href:'#jaras'});
  SEARCH.push({t:'module',id:'nyomatek',la:'momentum virium et vectes',hu:'Forgatónyomaték és emelők',sv:'Kraftmoment och hävstänger',syn:'nyomaték emelő erőkar torque lever hävarm momentarm biomechanika',href:'#nyomatek'});
  SEARCH.push({t:'module',id:'lezio',la:'simulatio laesionum',hu:'Lézió-szimulátor',sv:'Lesionssimulator',syn:'Brown-Séquard Wallenberg capsula interna cauda equina gerincvelő-sérülés',href:'#lezio'});
  SEARCH.push({t:'module',id:'gyokterkep',la:'dermatomata et myotomata',hu:'Gyökök térképe: dermatóma, myotóma',sv:'Rotkarta: dermatom, myotom',syn:'ASIA ISNCSCI radiculopathia gyök',href:'#gyokterkep'});
  CN.forEach(c=>SEARCH.push({t:'cn',id:c.n,la:c.la,hu:c.hu,sv:c.sv,href:'#agyidegek'}));
  TERMS.forEach(t=>SEARCH.push({t:'term',id:t.id,la:t[2],hu:t[0],sv:t[1],syn:t[4],href:'#szotar'}));
  SEARCH.forEach(e=>{e.key=[e.la,e.hu,e.sv,e.syn||''].map(fold)});
}
function searchFor(q){
  const f=fold(q.trim());if(f.length<2)return [];
  const rank={sheet:0,module:1,cn:2,term:3},seen=new Set(),out=[];
  SEARCH.map(e=>{let sc=99;e.key.forEach(k=>{if(!k)return;if(k===f)sc=Math.min(sc,0);else if(k.startsWith(f))sc=Math.min(sc,1);else if(k.split(/[\s.\-–(),]+/).some(w=>w.startsWith(f)))sc=Math.min(sc,2);else if(k.includes(f))sc=Math.min(sc,3)});return [sc*10+rank[e.t],e]})
    .filter(([sc])=>sc<99*10).sort((a,b)=>a[0]-b[0]).forEach(([,e])=>{const k=e.t==='term'?'t:'+fold(e.la+e.hu):e.t+e.id;if(!seen.has(k)){seen.add(k);out.push(e)}});
  return out.slice(0,14);
}
const SEARCH_KIND={module:['Modul','Modul'],cn:['Agyideg','Kranialnerv'],term:['Szótár','Ordlista']};
function searchHtml(id){return `<div class="gsearch-wrap"><label class="search gsearch" for="${id}">${IC.search}<input id="${id}" type="search" autocomplete="off" placeholder="${u('Keresés: izom, ideg, fogalom…','Sök: muskel, nerv, begrepp…')}"></label><div class="gresults" hidden></div></div>`}
function bindSearch(input){
  if(!input||input.dataset.bound)return;input.dataset.bound='1';
  const box=input.closest('.gsearch-wrap').querySelector('.gresults');
  const show=()=>{const res=searchFor(input.value);
    if(!input.value.trim()){box.hidden=true;return}
    box.innerHTML=res.length?res.map((e,i)=>{const k=e.t==='sheet'?kindLabel(e.kind):u(...SEARCH_KIND[e.t]);
      return `<a href="${e.href}" data-i="${i}"><span class="la">${esc(e.la&&e.la!=='—'?e.la:e.hu)}</span><span class="small muted">${esc(lang==='sv'?e.sv:e.hu)}${lang==='both'||lang==='la'?' · '+esc(e.sv):''}</span><span class="chip">${esc(k)}</span></a>`}).join('')
      :`<p class="small muted" style="padding:10px 12px">${u('Nincs találat.','Inga träffar.')}</p>`;
    box.hidden=false;
    if(input.closest('.rail')){const r=input.closest('.gsearch').getBoundingClientRect();Object.assign(box.style,{position:'fixed',left:r.left+'px',top:(r.bottom+4)+'px',width:Math.min(440,innerWidth-r.left-16)+'px'})}
    box.querySelectorAll('a').forEach(a=>a.onclick=()=>{const e=res[+a.dataset.i];if(e.t==='cn')cnSel=e.id;if(e.t==='term'){dictState.q=e.hu;dictState.cat='all'}input.value='';box.hidden=true;if(location.hash===e.href)render()})};
  input.addEventListener('input',show);input.addEventListener('focus',show);
  input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value='';box.hidden=true}if(e.key==='Enter'){const a=box.querySelector('a');if(a){a.click();location.hash=a.getAttribute('href')}}});
  document.addEventListener('click',e=>{if(!e.target.closest('.gsearch-wrap'))box.hidden=true});
}

/* --- Tananyag (library) --- */
function moduleProgress(m){const qs=Q.filter(q=>q.topic===m.id);return [qs.length,qs.filter(q=>srs[q.id]).length]}
function moduleRow(href,title,latin,n,qn,seen){
  return `<a class="mrow" href="#${href}"><span class="mrow-main"><span class="mrow-title">${esc(lang==='la'?latin:title)}</span><span class="small muted la">${esc(lang==='la'?title:latin)}</span></span>
    <span class="small muted tnum mrow-meta">${n} ${u('adatlap','faktablad')} · ${qn} ${u('kérdés','frågor')}</span><span class="bar mrow-bar"><i style="width:${qn?Math.round(seen/qn*100):0}%"></i></span><span class="chev">›</span></a>`;
}
function modCard(href,title,latin,n,qn,seen,region,has3d){
  return `<a class="mcard" href="#${href}" style="--c:var(--${REGION_TINT[region]||'accent'});--cs:var(--${(REGION_TINT[region]||'accent')}-soft)"><span class="mcard-ic">${REGION_IC[region]||''}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?latin:title)}</b><span class="small muted la">${esc(lang==='la'?title:latin)}</span>
    <span class="small muted tnum">${n} ${u('adatlap','faktablad')} · ${qn} ${u('kérdés','frågor')}</span></span>${has3d?'<span class="tag3d">3D</span>':''}
    <span class="bar"><i style="width:${qn?Math.round(seen/qn*100):0}%"></i></span></a>`;
}
function toolCard(){return `<a class="mcard tool" href="#gyokterkep" style="--c:var(--nerve);--cs:var(--nerve-soft)"><span class="mcard-ic">${REGION_IC.nervous}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'dermatomata et myotomata':u('Gyökök térképe','Rotkarta'))}</b><span class="small muted la">${esc(lang==='la'?u('Gyökök térképe','Rotkarta'):'dermatomata et myotomata')}</span>
    <span class="small muted">${u('Interaktív testtérkép · lézió-kereső','Interaktiv kroppskarta · lesionssökare')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function csCardLib(){return `<a class="mcard tool" href="#esetek" style="--c:var(--good);--cs:var(--good-soft)"><span class="mcard-ic">${REGION_IC.neurorehab}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'casus clinici':u('Klinikai esetek','Kliniska fall'))}</b><span class="small muted la">${esc(lang==='la'?u('Klinikai esetek','Kliniska fall'):'casus clinici')}</span>
    <span class="small muted tnum">${CASES.length} ${u('eset · anamnézistől a tervig','fall · från anamnes till plan')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function msCardLib(){return `<a class="mcard tool" href="#meres" style="--c:var(--good);--cs:var(--good-soft)"><span class="mcard-ic">${REGION_IC.neurorehab}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'instrumenta mensurae':u('Mérőeszközök','Utfallsmått'))}</b><span class="small muted la">${esc(lang==='la'?u('Mérőeszközök','Utfallsmått'):'instrumenta mensurae')}</span>
    <span class="small muted">${MEASURES.map(m=>m.abbr).join(' · ')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function psCardLib(){return `<a class="mcard tool" href="#tartas" style="--c:var(--accent);--cs:var(--accent-soft)"><span class="mcard-ic">${REGION_IC.movement}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'analysis posturae et motus':u('Testtartás- és mozgáselemzés','Hållnings- och rörelseanalys'))}</b><span class="small muted la">${esc(lang==='la'?u('Testtartás- és mozgáselemzés','Hållnings- och rörelseanalys'):'analysis posturae et motus')}</span>
    <span class="small muted">${u('Ellenőrzőlisták · Janda- és Kendall-mintázatok · gyakorlás','Checklistor · Janda- och Kendallmönster · övning')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function gaCardLib(){return `<a class="mcard tool" href="#jaras" style="--c:var(--accent);--cs:var(--accent-soft)"><span class="mcard-ic">${REGION_IC.exercise}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'cyclus gressus':u('A járásciklus','Gångcykeln'))}</b><span class="small muted la">${esc(lang==='la'?u('A járásciklus','Gångcykeln'):'cyclus gressus')}</span>
    <span class="small muted">${u('Animáció · ízületi szögek · izomaktivitás 3D-ben','Animation · ledvinklar · muskelaktivitet i 3D')}</span></span><span class="tag3d">3D</span></a>`}
function tqCard(){return `<a class="mcard tool" href="#nyomatek" style="--c:var(--accent);--cs:var(--accent-soft)"><span class="mcard-ic">${REGION_IC.movement}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'momentum virium et vectes':u('Forgatónyomaték és emelők','Kraftmoment och hävstänger'))}</b><span class="small muted la">${esc(lang==='la'?u('Forgatónyomaték és emelők','Kraftmoment och hävstänger'):'momentum virium et vectes')}</span>
    <span class="small muted">${u('Interaktív kalkulátor · számolási feladatok','Interaktiv kalkylator · räkneuppgifter')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function lzCard(){return `<a class="mcard tool" href="#lezio" style="--c:var(--nerve);--cs:var(--nerve-soft)"><span class="mcard-ic">${REGION_IC.nervous}</span>
    <span class="mcard-main"><b>${esc(lang==='la'?'simulatio laesionum':u('Lézió-szimulátor','Lesionssimulator'))}</b><span class="small muted la">${esc(lang==='la'?u('Lézió-szimulátor','Lesionssimulator'):'simulatio laesionum')}</span>
    <span class="small muted">${u('Pályák, kiesések, reflexek · gyakorlás','Banor, bortfall, reflexer · övning')}</span></span><span class="tag3d tool-tag">${u('Eszköz','Verktyg')}</span></a>`}
function viewLibrary(){
  return `<header class="page-head">${H1('Tananyag','Kursinnehåll','materia studii')}<p class="muted">${u('Válassz területet és modult. Minden modulban adatlapok, három szintű tananyag és kvíz van.','Välj område och modul. Varje modul har faktablad, kursinnehåll på tre nivåer och quiz.')}</p>
    <div class="only-mobile">${searchHtml('lsearch')}</div>
    <p class="small"><a href="#ki-utvonal">${u('Vagy a KI-kurzusok szerint →','Eller efter KI-kurserna →')}</a></p></header>
  ${AREAS.map(a=>{
    const mods=modulesOfArea(a);let lastReg=null;
    const rows=mods.map(m=>{const [qn,seen]=moduleProgress(m);const head=a.regions.length>1&&m.region!==lastReg?`<h3 class="eyebrow list-head">${esc(u(REGIONS[m.region].hu,REGIONS[m.region].sv))}</h3>`:'';lastReg=m.region;
      return (head?'</div>'+head+'<div class="mgrid">':'')+modCard(moduleRoute(m.id),u(m.title.hu,m.title.sv),m.latin,m.structures.length,qn,seen,m.region,!!MOD3D[m.id])}).join('');
    const extra=a.id==='ideg'?(()=>{const qs=Q.filter(q=>q.topic==='agyideg');return modCard('agyidegek',u('A 12 agyideg','De tolv kranialnerverna'),'nervi craniales',CN.length,qs.length,qs.filter(q=>srs[q.id]).length,'head-neck',false)})()+toolCard()+lzCard():a.id==='gyakorlat'?tqCard()+gaCardLib()+psCardLib():a.id==='klinikum'?csCardLib()+msCardLib():'';
    return `<section class="card list-card" id="area-${a.id}"><h2 class="area-h"><span class="area-ic" style="--c:var(--${REGION_TINT[a.regions[0]]||'accent'})">${REGION_IC[a.regions[0]]}</span>${lb(a.hu,a.sv)}</h2><div class="mgrid">${rows}${extra}</div></section>`.replace('<div class="mgrid"></div>','');
  }).join('')}`;
}
function bindLibrary(){bindSearch($('#lsearch'))}

/* --- Module page: tabs (datasheets / lessons / quiz) --- */
const CUSTOM_MODULE_VIEWS={plexus:'plexus'};
const moduleRoute=id=>CUSTOM_MODULE_VIEWS[id]||'modul-'+id;
const genState={};
function modStateFor(id){return genState[id]||(genState[id]={layer:'alap',tab:'list'})}
const SV_=d=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const REGION_IC={
  'upper-limb':SV_('<path d="M14 6c-3 6-3 13 0 19l6 7c2 2 3 5 3 8v2"/><path d="M22 6c1 6 2 11 5 15l6 6c2 2 2 5 0 7l-4 4"/><path d="M33 27l5-3c2-1 4 1 3 3l-5 7"/>'),
  'lower-limb':SV_('<path d="M18 4c-2 8-1 15 1 21l1 10-1 6c0 2 1 3 3 3h14c2 0 2-3 0-4l-8-3-1-12c1-7 1-14-1-21"/><circle cx="21" cy="25" r="3"/>'),
  trunk:SV_('<rect x="18" y="4" width="12" height="6" rx="2"/><rect x="17" y="13" width="14" height="6" rx="2"/><rect x="16" y="22" width="16" height="6" rx="2"/><rect x="16" y="31" width="16" height="6" rx="2"/><path d="M19 40l5 4 5-4"/>'),
  'head-neck':SV_('<path d="M30 42v-6c5-2 8-7 8-13 0-8-6-15-14-15S10 14 10 22c0 3 1 5 2 7l-2 5h4v4c0 2 2 4 4 4h2"/><path d="M24 18c3 0 5 2 5 5"/>'),
  nervous:SV_('<path d="M24 9c-3-4-10-3-11 2-5 0-7 6-4 9-3 3-1 9 4 9 0 5 7 8 11 4 4 4 11 1 11-4 5 0 7-6 4-9 3-3 1-9-4-9-1-5-8-6-11-2z"/><path d="M24 9v24M18 17c2 0 4 2 4 4M30 17c-2 0-4 2-4 4M16 27c2-1 5 0 6 2"/><path d="M24 33v10"/>'),
  physiology:SV_('<path d="M24 41S8 31 8 19c0-5 4-9 9-9 3 0 5 2 7 4 2-2 4-4 7-4 5 0 9 4 9 9 0 12-16 22-16 22z"/><path d="M10 24h8l3-6 4 12 3-6h10"/>'),
  orthopaedics:SV_('<path d="M15 9c-3-3-8 0-6 4-4 0-5 6-1 7l3 1 15 15 1 3c1 4 7 3 7-1 4 2 7-3 4-6l-3-1L20 16l-1-3c-1-2-2-3-4-4z"/>'),
  neurorehab:SV_('<circle cx="24" cy="8" r="4"/><path d="M24 13v13M16 18h16M24 26l-6 14M24 26l6 14"/><path d="M8 40h32"/><path d="M36 22c3 2 4 6 2 9"/>'),
  movement:SV_('<path d="M6 34h36"/><path d="M20 34l4-8 4 8z"/><path d="M10 34V22M38 34V14"/><path d="M10 22l-3 5h6zM38 14l-4 6h8z"/>'),
  exercise:SV_('<circle cx="28" cy="8" r="4"/><path d="M20 44l5-12 6 5v7M25 32l2-11-8 2-4 7M27 21l6 6 7-2"/>')
};
const REGION_TINT={'upper-limb':'muscle','lower-limb':'bone','trunk':'joint','head-neck':'joint',nervous:'nerve',physiology:'accent',orthopaedics:'bone',exercise:'joint',movement:'accent',neurorehab:'good'};
function sheetBtn(k,pressed){const s=SHEETS[k],seg=s.kind==='reflex'&&s.fields.segment;return `<a class="srow" href="#a-${esc(k)}" data-k="${esc(k)}"><span class="dot" style="background:${CAT[s.kind].color}"></span><span class="srow-main"><span class="la">${esc(s.la)}</span><span class="small muted">${esc(s.hu)} · ${esc(s.sv)}</span></span><span class="srow-tags">${seg?`<span class="seg-badge tnum">${esc(seg.hu)}</span>`:''}${MODEL_OF[k]?'<span class="tag3d" title="3D">3D</span>':''}<span class="chip">${esc(kindLabel(s.kind))}</span></span><span class="chev">›</span></a>`}
function sheetList(groups){return `<div class="stack" id="genBtns">${groups.map(g=>`<div class="stack" style="gap:6px"><h3 class="eyebrow list-head">${lb(g.title.hu,g.title.sv)}</h3><div class="slist">${g.structures.map(k=>SHEETS[k]?sheetBtn(k):'').join('')}</div></div>`).join('')}</div>`}
function viewModule(id){
  const m=MODS[id],st=modStateFor(id);
  const qn=Q.filter(q=>q.topic===id).length;
  const groups=m.structureGroups&&m.structureGroups.length?m.structureGroups:[{title:{hu:'Adatlapok',sv:'Faktablad'},structures:m.structures}];
  const tabs=[['list',u('Adatlapok','Faktablad')+` (${m.structures.length})`],['lesson',u('Tananyag','Kursinnehåll')],['quiz',u('Kvíz','Quiz')+` (${qn})`]];
  let body='';
  if(st.tab==='list')body=sheetList(groups);
  if(st.tab==='lesson')body=`<div class="row"><div class="seg" id="genLayers">${[['alap',u('Kezdő','Grund')],['egyetem',u('Egyetemi','Universitet')],['klinika',u('Klinikai','Klinik')]].map(([k,l])=>`<button data-l="${k}" aria-pressed="${st.layer===k}">${l}</button>`).join('')}</div></div><div class="layer-body" id="genLayerBody">${layerHtml(id,st.layer)}</div>`;
  if(st.tab==='quiz')body=`<p class="muted">${u(`${qn} kérdés ebből a modulból, magyarázattal.`,`${qn} frågor från den här modulen, med förklaringar.`)}</p><div class="row"><button class="btn primary" id="modQuiz" ${qn?'':'disabled'}>${u('Kvíz indítása','Starta quiz')}</button></div>`;
  const m3=MOD3D[id];
  const head=`${moduleCrumbs(id)}<header class="page-head mod-hero" style="--c:var(--${REGION_TINT[m.region]||'accent'})"><span class="mod-ic">${REGION_IC[m.region]||''}</span><div class="stack" style="gap:4px">${H1(m.title.hu,m.title.sv,m.latin)}<p class="small muted">${esc(m.kiCourses.join(' · '))} · ${esc(u(m.termName.hu,m.termName.sv))} · <span class="la">${esc(m.termName.la)}</span></p></div></header>`;
  const TL={gyokterkep:[u('Gyökök térképe','Rotkarta'),u('Dermatómák, kulcsizmok és reflexek egy testtérképen, lézió-keresővel','Dermatom, nyckelmuskler och reflexer på en kroppskarta, med lesionssökare')],
    esetek:[u('Klinikai esetek','Kliniska fall'),u('Anamnézistől a tervig, döntésekkel és magyarázattal','Från anamnes till plan, med beslut och förklaringar')],
    meres:[u('Mérőeszközök','Utfallsmått'),u('Berg, TUG, 10MWT, 6MWT, Ashworth: pontozás és értelmezés','Berg, TUG, 10MWT, 6MWT, Ashworth: poängsättning och tolkning')],
    nyomatek:[u('Forgatónyomaték és emelők','Kraftmoment och hävstänger'),u('Interaktív kalkulátor és számolási feladatok lépésenkénti megoldással','Interaktiv kalkylator och räkneuppgifter med lösning steg för steg')],
    tartas:[u('Testtartás- és mozgáselemzés','Hållnings- och rörelseanalys'),u('Ellenőrzőlista álló testtartáshoz és mozgásfeladatokhoz, mintázatokkal','Checklista för stående hållning och rörelseuppgifter, med mönster')],
    jaras:[u('A járásciklus','Gångcykeln'),u('Animáció ízületi szögekkel és izomaktivitással, 3D-ben','Animation med ledvinklar och muskelaktivitet, i 3D')],
    lezio:[u('Lézió-szimulátor','Lesionssimulator'),u('Válassz sérülést: mely pályák szakadnak meg, és milyen kiesés lesz','Välj en skada: vilka banor avbryts och vilket bortfall blir det')]};
  const TOOLS_FOR={neurorehab:['esetek','meres','lezio'],'orto-also':['esetek','meres','tartas'],'orto-felso-gerinc':['esetek','tartas'],biomechanika:['nyomatek','jaras','tartas'],periferias:['gyokterkep','lezio'],reflexek:['gyokterkep','lezio'],gerinc:['gyokterkep'],'kisagy-agytorzs':['lezio','gyokterkep'],palyak:['lezio'],nagyagy:['lezio']};
  const tool=(TOOLS_FOR[id]||[]).length?`<div class="tool-links">${TOOLS_FOR[id].map(k=>`<a class="tool-link" href="#${k}"><span class="tool-link-ic">${REGION_IC.nervous}</span><span><b>${TL[k][0]}</b><span class="small muted">${TL[k][1]}</span></span><span class="chev">›</span></a>`).join('')}</div>`:'';
  const main=tool+`<div class="tabs" role="tablist" id="modTabs">${tabs.map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${st.tab===k}">${l}</button>`).join('')}</div>
  <section class="card">${body}</section>`;
  if(!m3)return head+main;
  return `${head}<div class="mod-grid"><div class="stack">${main}</div><aside class="mod-3d" id="mod3d">${v3dPanel(m3.model,lb('A modul 3D-ben','Modulen i 3D'))}<p class="small muted only-desk">${u('Vidd az egeret egy adatlap fölé: a 3D-modell kiemeli.','Håll muspekaren över ett faktablad så markeras det i 3D-modellen.')}</p></aside></div>`;
}
function bindModule(id){
  const st=modStateFor(id);
  store.set('last',{t:'module',id});
  $('#modTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;st.tab=b.dataset.tab;render()};
  const gl=$('#genLayers');if(gl)gl.onclick=e=>{const b=e.target.closest('button');if(!b)return;st.layer=b.dataset.l;
    document.querySelectorAll('#genLayers button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#genLayerBody').innerHTML=layerHtml(id,st.layer)};
  const mq=$('#modQuiz');if(mq)mq.onclick=()=>{quizState=newQuiz(shuffle(Q.filter(q=>q.topic===id)).map(q=>q.id),'gyak');location.hash='kviz'};
  const m3=MOD3D[id],box=$('#mod3d');
  if(m3&&box){
    mount3d(box,null,{model:m3.model,sel:m3.sel,label:MODS[id].latin});
    const list=$('#genBtns');
    if(list){let t=null;
      list.addEventListener('mouseover',e=>{const r=e.target.closest('[data-k]');if(!r||!viewer)return;const k=r.dataset.k,sel=EX3D[k]||k;
        if(MODEL_OF[k]===m3.model&&viewer.has([].concat(sel)[0])){clearTimeout(t);viewer.highlight(sel,true);const l=box.querySelector('.v3d-label');if(l)l.textContent=SHEETS[k].la}});
      list.addEventListener('mouseleave',()=>{t=setTimeout(()=>{if(!viewer)return;viewer.highlight(m3.sel,true);const l=box.querySelector('.v3d-label');if(l)l.textContent=MODS[id].latin},250)});
    }
  }
}
function viewHub(){return viewLibrary()}

/* --- Datasheet page --- */
function viewSheet(id){
  const s=SHEETS[id];if(!s)return `<p>${u('Nincs ilyen adatlap.','Faktabladet finns inte.')}</p>`;
  const mid=STRUCT_MODULE[id],m=MODS[mid],list=m?m.structures.filter(k=>SHEETS[k]):[],i=list.indexOf(id);
  const prev=i>0?list[i-1]:null,next=i>=0&&i<list.length-1?list[i+1]:null;
  const nav=`<div class="pager">${prev?`<a class="btn" href="#a-${esc(prev)}">‹ <span class="la">${esc(SHEETS[prev].la)}</span></a>`:'<span></span>'}<span class="small muted tnum">${i+1} / ${list.length}</span>${next?`<a class="btn" href="#a-${esc(next)}"><span class="la">${esc(SHEETS[next].la)}</span> ›</a>`:'<span></span>'}</div>`;
  return `${moduleCrumbs(mid,`<span class="la">${esc(s.la)}</span>`)}<header class="page-head"><span class="chip">${esc(kindLabel(s.kind))}</span>
    <h1 class="la sheet-title">${esc(s.la)}</h1><p class="h1-sv">${esc(s.hu)} · <span lang="sv">${esc(s.sv)}</span></p></header>
    ${nav}<section class="card" id="sheetPage"></section>${nav}`;
}
function bindSheet(id){if(!SHEETS[id])return;store.set('last',{t:'sheet',id});renderSheetInto($('#sheetPage'),id)}

/* ============================== VIEWS ============================== */
/* ============================== STUDY PLAN ==============================
   A plan = a KI course and/or modules plus an exam date. Each day it proposes the due reviews plus
   enough new questions to see everything ~2 days before the exam; weakest topics come first. */
let plan=store.get('plan',null); // {course:'1FY053'|'', modules:[ids], exam:'YYYY-MM-DD'|''}
function planModules(p){p=p||plan;if(!p)return [];const set=new Set(p.modules||[]);
  if(p.course)Object.values(MODS).forEach(m=>{if((m.kiCourses||[]).includes(p.course))set.add(m.id)});
  return [...set].filter(id=>MODS[id])}
function topicAccuracy(){const acc={},n={};
  Q.forEach(q=>{const r=srs[q.id];if(!r)return;acc[q.topic]=(acc[q.topic]||0)+(r.ok||0);n[q.topic]=(n[q.topic]||0)+(r.ok||0)+(r.no||0)});
  Object.keys(acc).forEach(t=>{acc[t]=n[t]?acc[t]/n[t]:null});return acc}
function planStatus(){
  if(!plan)return null;
  const mods=planModules(),qs=Q.filter(q=>mods.includes(q.topic)),unseen=qs.filter(q=>!srs[q.id]);
  const exam=plan.exam?new Date(plan.exam+'T00:00:00').getTime():null;
  const daysLeft=exam?Math.ceil((exam-today())/DAY):null;
  const perDay=daysLeft!=null&&daysLeft>0?Math.min(40,Math.max(5,Math.ceil(unseen.length/Math.max(1,daysLeft-2)))):10;
  const newToday=Object.values(srs).filter(r=>r&&r.first>=today()).length;
  const acc=topicAccuracy(),weight=t=>acc[t]==null?0.6:acc[t];
  const nextNew=unseen.slice().sort((a,b)=>weight(a.topic)-weight(b.topic)||mods.indexOf(a.topic)-mods.indexOf(b.topic)).slice(0,Math.max(0,perDay-newToday));
  const weak=Object.entries(acc).filter(([t,a])=>a!=null&&mods.includes(t)).sort((a,b)=>a[1]-b[1]).slice(0,2).map(([t])=>t);
  return {mods,total:qs.length,seen:qs.length-unseen.length,unseen:unseen.length,daysLeft,perDay,newToday,nextNew,weak};
}
function startTodayPlan(){const st=planStatus();const ids=[...new Set([...dueList().map(q=>q.id),...(st?st.nextNew.map(q=>q.id):[])])];
  if(!ids.length)return;quizState=newQuiz(ids,'ism');location.hash='kviz'}
function planCard(){
  const due=dueList().length,st=planStatus();
  if(!st)return `<div class="card home-card"><span class="eyebrow">${u('Mai ismétlés','Dagens repetition')}</span><span class="big-num">${due}</span><span class="small muted">${u('esedékes kérdés','frågor att repetera')}</span>
    <button class="btn primary" data-today ${due?'':'disabled'}>${u('Ismétlés indítása','Starta repetition')}</button><a class="small" href="#haladas">${u('Tanulási terv beállítása vizsgadátummal →','Ställ in en studieplan med tentadatum →')}</a></div>`;
  const n=due+st.nextNew.length,what=plan.course||u(`${st.mods.length} modul`,`${st.mods.length} moduler`);
  const when=st.daysLeft==null?'':st.daysLeft>0?u(`vizsga ${st.daysLeft} nap múlva`,`tenta om ${st.daysLeft} dagar`):st.daysLeft===0?u('vizsga ma','tenta idag'):u('a vizsga elmúlt','tentan har varit');
  return `<div class="card home-card"><span class="eyebrow">${u('Mai terv','Dagens plan')} · ${esc(what)}${when?' · '+when:''}</span><span class="big-num">${n}</span>
    <span class="small muted">${due} ${u('ismétlés','repetitioner')} + ${st.nextNew.length} ${u('új kérdés','nya frågor')} · ${u('látott','sedda')} ${st.seen}/${st.total}</span>
    <span class="bar"><i style="width:${st.total?Math.round(st.seen/st.total*100):0}%"></i></span>
    <button class="btn primary" data-today ${n?'':'disabled'}>${n?u('Mai terv indítása','Starta dagens plan'):u('Mára kész vagy','Klart för idag')}</button></div>`;
}
function planSettingsHtml(){
  const p=plan||{course:'',modules:[],exam:''};
  const courses=[...new Set(Object.values(MODS).flatMap(m=>m.kiCourses||[]))].sort();
  const cname=c=>{const k=KI.find(x=>x.code===c);return k?`${c} ${k.name}`:c};
  const st=planStatus();
  return `<section class="card stack" id="plan"><h2>${lb('Tanulási terv','Studieplan')}</h2>
    <p class="small muted">${u('Válassz kurzust vagy modulokat és a vizsga dátumát. A kezdőlapon minden nap kapsz egy tervet: az esedékes ismétléseket és annyi új kérdést, hogy a vizsga előtt mindent láss. A gyengébb témák kerülnek előre.','Välj kurs eller moduler och tentadatum. På startsidan får du varje dag en plan: repetitionerna som är aktuella och så många nya frågor att du hinner se allt före tentan. Svagare ämnen kommer först.')}</p>
    <label class="stack" style="gap:4px"><span class="small"><b>${u('KI-kurzus','KI-kurs')}</b></span><select id="planCourse"><option value="">${u('— nincs —','— ingen —')}</option>${courses.map(c=>`<option value="${esc(c)}" ${p.course===c?'selected':''}>${esc(cname(c))}</option>`).join('')}</select></label>
    <details><summary class="small"><b>${u('További modulok','Fler moduler')}</b> (${(p.modules||[]).length})</summary><div class="plan-mods">${AREAS.map(a=>`<div><span class="eyebrow">${esc(u(a.hu,a.sv))}</span>${modulesOfArea(a).map(m=>`<label class="small"><input type="checkbox" value="${m.id}" ${(p.modules||[]).includes(m.id)?'checked':''}> ${esc(u(m.title.hu,m.title.sv))}</label>`).join('')}</div>`).join('')}</div></details>
    <label class="stack" style="gap:4px;max-width:220px"><span class="small"><b>${u('Vizsga dátuma','Tentadatum')}</b></span><input type="date" id="planExam" value="${esc(p.exam||'')}"></label>
    <div class="row"><button class="btn primary" id="planSave">${u('Terv mentése','Spara plan')}</button>${plan?`<button class="btn ghost" id="planClear">${u('Terv törlése','Ta bort plan')}</button>`:''}<span class="small muted" id="planMsg" role="status"></span></div>
    ${st?`<p class="small">${u(`A tervben ${st.total} kérdés van (${st.mods.length} modul), ebből ${st.seen} látott. Napi ${st.perDay} új kérdés.`,`Planen har ${st.total} frågor (${st.mods.length} moduler), varav ${st.seen} sedda. ${st.perDay} nya frågor per dag.`)}${st.weak.length?' '+u('Gyengébb témák: ','Svagare ämnen: ')+st.weak.map(t=>esc(topicName(t))).join(', ')+'.':''}</p>`:''}
  </section>`;
}
function bindPlanSettings(){
  const sv=$('#planSave');if(!sv)return;
  sv.onclick=()=>{const p={course:$('#planCourse').value,modules:[...document.querySelectorAll('.plan-mods input:checked')].map(i=>i.value),exam:$('#planExam').value};
    if(!p.course&&!p.modules.length){$('#planMsg').textContent=u('Válassz kurzust vagy legalább egy modult.','Välj en kurs eller minst en modul.');return}
    plan=p;store.set('plan',plan);render();};
  const cl=$('#planClear');if(cl)cl.onclick=()=>{plan=null;store.set('plan',null);render()};
}
function viewHome(){
  const due=dueList().length,last=store.get('last',null);
  let cont='';
  if(last&&last.t==='sheet'&&SHEETS[last.id]){const sh=SHEETS[last.id];cont=`<a class="card home-card" href="#a-${esc(last.id)}"><span class="eyebrow">${u('Folytatás','Fortsätt')}</span><span class="la" style="font-size:1.25rem">${esc(sh.la)}</span><span class="small muted">${esc(sh.hu)} · ${esc(sh.sv)}</span></a>`}
  else if(last&&last.t==='module'&&MODS[last.id]){const m=MODS[last.id];cont=`<a class="card home-card" href="#${moduleRoute(m.id)}"><span class="eyebrow">${u('Folytatás','Fortsätt')}</span><b style="font-size:1.15rem">${esc(u(m.title.hu,m.title.sv))}</b><span class="small muted la">${esc(m.latin)}</span></a>`}
  else {const m=modulesOfArea(AREAS[0])[0];if(m)cont=`<a class="card home-card" href="#${moduleRoute(m.id)}"><span class="eyebrow">${u('Kezdd itt','Börja här')}</span><b style="font-size:1.15rem">${esc(u(m.title.hu,m.title.sv))}</b><span class="small muted la">${esc(m.latin)}</span></a>`}
  const areaCard=a=>{const mods=modulesOfArea(a),qs=Q.filter(q=>mods.some(m=>m.id===q.topic)||a.topics.includes(q.topic)),seen=qs.filter(q=>srs[q.id]).length,n=mods.reduce((x,m)=>x+m.structures.length,0)+(a.id==='ideg'?CN.length:0);
    return `<a class="card home-card area-card" href="#tananyag" data-goarea="${a.id}" style="--c:var(--${REGION_TINT[a.regions[0]]||'accent'})"><span class="area-ic">${REGION_IC[a.regions[0]]}</span><b style="font-size:1.1rem">${esc(u(a.hu,a.sv))}</b><span class="small muted">${mods.length+(a.id==='ideg'?1:0)} ${u('modul','moduler')} · ${n} ${u('adatlap','faktablad')} · ${qs.length} ${u('kérdés','frågor')}</span><span class="bar"><i style="width:${qs.length?Math.round(seen/qs.length*100):0}%"></i></span></a>`};
  return `<header class="page-head"><h1>Anatomia 360°</h1><p class="muted">${u('Anatómia, élettan, idegrendszer és gyógytorna magyarul, svédül és latinul, a KI fizioterapeuta-programjához igazítva.','Anatomi, fysiologi, nervsystem och fysioterapi på ungerska, svenska och latin, anpassat till fysioterapeutprogrammet vid KI.')}</p>
    <div class="only-mobile">${searchHtml('hsearch')}</div></header>
  <div class="home-grid">${cont}
    ${planCard()}
    <a class="card home-card" href="#kviz"><span class="eyebrow">3D</span><b>${u('Mi világít? 3D-felismerés','Vad lyser? 3D-igenkänning')}</b><span class="small muted">${u('Nevezd meg a kiemelt struktúrát a 3D-modellen.','Namnge den markerade strukturen i 3D-modellen.')}</span></a>
  </div>
  <section class="stack"><h2>${lb('Területek','Områden')}</h2><div class="area-cards">${AREAS.map(areaCard).join('')}</div></section>
  <p class="small muted">${u('Minden tartalom oktatási célú vázlat, szakmai ellenőrzésre vár.','Allt innehåll är utkast för utbildning och väntar på fackgranskning.')} <a href="#szotar">${u('Szótár','Ordlista')}</a> · <a href="#ki-utvonal">${u('KI-kurzusok','KI-kurser')}</a> · <a href="#haladas">${u('Haladás','Framsteg')}</a></p>`;
}
function bindHome(){
  bindSearch($('#hsearch'));
  document.querySelectorAll('[data-today]').forEach(b=>b.onclick=startTodayPlan);
  document.querySelectorAll('[data-goarea]').forEach(a=>a.addEventListener('click',()=>{openArea=a.dataset.goarea;setTimeout(()=>{const el=document.getElementById('area-'+a.dataset.goarea);if(el)el.scrollIntoView({block:'start'})},60)}));
}

let dictState={q:'',cat:'all',fav:false};
function viewDict(){
  return `
  <div class="mod-head plate" data-wm="terminologia"><span class="eyebrow">${u('8. fejezet · Háromnyelvű terminológia','Kapitel 8 · Trespråkig terminologi')}</span>${H1('Szótár','Ordlista')}
  <p class="muted">${u('Keress bármelyik nyelven; a találat mindhárom alakot mutatja.','Sök på valfritt språk; träffen visar alla tre formerna.')} ${TERMS.length} ${u('fogalom','begrepp')}.</p></div>
  <label class="search" for="dq">${IC.search}<input id="dq" type="search" placeholder="${u('pl. axelled, deltaizom, cerebellum','t.ex. axelled, deltaizom, cerebellum')}" value="${esc(dictState.q)}" autocomplete="off"></label>
  <div class="row">
    <div class="seg" id="dcat">${[['all',u('Mind','Alla')],...Object.entries(CAT).map(([k,v])=>[k,u(v.label,CAT_SV[k])])].map(([k,l])=>`<button data-c="${k}" aria-pressed="${dictState.cat===k}">${l}</button>`).join('')}</div>
    <button class="btn ${dictState.fav?'primary':''}" id="dfav" aria-pressed="${dictState.fav}">${IC.starOn.replace('<svg','<svg width="16" height="16"')} ${u('Kedvencek','Favoriter')}</button>
  </div>
  <div class="terms" id="dlist"></div>
  <p class="note">${u('A latin alakok a Terminologia Anatomica szerintiek. A svéd és magyar megfelelőket szakmai lektorálás előtt ellenőrizni kell (15. fejezet).','De latinska formerna följer Terminologia Anatomica. De svenska och ungerska motsvarigheterna ska kontrolleras vid fackgranskning (kapitel 15).')}</p>`;
}
function hl(text,q){
  if(!q)return esc(text);
  const f=fold(text),fq=fold(q),i=f.indexOf(fq);
  if(i<0)return esc(text);
  return esc(text.slice(0,i))+'<mark>'+esc(text.slice(i,i+q.length))+'</mark>'+esc(text.slice(i+q.length));
}
function renderDictList(){
  const q=dictState.q.trim(),fq=fold(q);
  const rows=TERMS.filter(t=>(dictState.cat==='all'||t[3]===dictState.cat)&&(!dictState.fav||favs.has(t.id))&&(!fq||[t[0],t[1],t[2],t[4]].some(x=>fold(x).includes(fq))));
  $('#dlist').innerHTML=rows.length?rows.map(t=>`
    <div class="term"><span class="stripe" style="background:${CAT[t[3]].color}"></span>
      <div style="min-width:0">${triRaw(hl(t[0],q),hl(t[1],q),hl(t[2],q))}
        ${t[4]&&lang!=='sv'?`<div class="syn">${u('Szinonima, rövidítés:','Synonym, förkortning:')} ${hl(t[4],q)}</div>`:''}</div>
      <div class="acts">
        <button class="icon-btn" data-say="${esc(t[0])}" data-lang="hu" title="${u('Magyar kiejtés','Ungerskt uttal')}" aria-label="${esc(t[0])} ${u('kiejtése magyarul','uttal på ungerska')}">${IC.speak}<span class="small" style="font-weight:700">HU</span></button>
        <button class="icon-btn" data-say="${esc(t[1])}" data-lang="sv" title="${u('Svéd kiejtés','Svenskt uttal')}" aria-label="${esc(t[1])} ${u('kiejtése svédül','uttal på svenska')}">${IC.speak}<span class="small" style="font-weight:700">SV</span></button>
        <button class="icon-btn ${favs.has(t.id)?'on':''}" data-fav="${t.id}" aria-pressed="${favs.has(t.id)}" aria-label="${u('Kedvencekhez','Lägg till i favoriter')}">${favs.has(t.id)?IC.starOn:IC.star}</button>
      </div></div>`).join(''):`<div class="term"><span></span><p class="muted">${u('Nincs találat erre:','Inga träffar för:')} „${esc(q)}”. ${u('Próbáld a latin vagy a svéd alakot.','Prova den latinska eller ungerska formen.')}</p><span></span></div>`;
}
function bindDict(){
  renderDictList();
  $('#dq').addEventListener('input',e=>{dictState.q=e.target.value;renderDictList()});
  $('#dcat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dictState.cat=b.dataset.c;
    document.querySelectorAll('#dcat button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderDictList()});
  $('#dfav').addEventListener('click',e=>{dictState.fav=!dictState.fav;e.currentTarget.classList.toggle('primary',dictState.fav);e.currentTarget.setAttribute('aria-pressed',dictState.fav);renderDictList()});
  $('#dlist').addEventListener('click',e=>{
    const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say,s.dataset.lang);return}
    const f=e.target.closest('[data-fav]');if(f){const id=f.dataset.fav;favs.has(id)?favs.delete(id):favs.add(id);store.set('favs',[...favs]);renderDictList()}
  });
}

/* --- Shoulder module --- */
let modState={layer:'alap',sheet:'m.deltoideus'};
let LAYERS;
function viewShoulder(){
  return `
  <div class="mod-head plate muscle" data-wm="cingulum pectorale"><span class="eyebrow">1FY053 Anatomi · 1FY055 Rörelsevetenskap · ${u('Pillér','Pelare')} 1</span>
    ${H1('Vállöv és vállízület','Skuldergördel och axelled','cingulum pectorale et articulatio humeri')}${tri('vállöv','skuldergördel','cingulum pectorale')}</div>
  <section class="card stack">
    <div class="row" style="justify-content:space-between"><h2>${lb('Tananyag','Kursinnehåll')}</h2>
      <div class="seg" id="layers">${[['alap',u('Kezdő','Grund')],['egyetem',u('Egyetemi','Universitet')],['klinika',u('Klinikai','Klinik')]].map(([k,l])=>`<button data-l="${k}" aria-pressed="${modState.layer===k}">${l}</button>`).join('')}</div></div>
    <div class="layer-body" id="layerBody">${layerHtml('vall',modState.layer)}</div>
  </section>
  <section class="stack">
    <h2>${lb('Adatlapok','Faktablad')}</h2>
    <div class="sheets" id="sheetBtns">${SHEET_ORDER.map(k=>{const s=SHEETS[k];return `<button class="sheet-btn" data-s="${k}" aria-pressed="${modState.sheet===k}"><span class="chip ${CAT[s.kind].cls}"><span class="dot" style="background:${CAT[s.kind].color}"></span>${kindLabel(s.kind)}</span><span class="la">${esc(s.la)}</span><span class="small muted">${esc(s.hu)} · ${esc(s.sv)}</span></button>`}).join('')}</div>
    <div class="card" id="sheet"></div>
  </section>`;
}
function romSvg(label,deg){
  // half-dial: 0° at the left horizontal, 180° at the right; arc drawn to scale
  const r=56,cx=70,cy=70,a=Math.PI*(1-deg/180);
  const x=cx+r*Math.cos(a),y=cy-r*Math.sin(a);
  const large=0;
  return `<figure><svg viewBox="0 0 140 92" role="img" aria-label="${esc(label)}: 0–${deg}°">
    <path d="M14 70 A56 56 0 0 1 126 70" fill="none" stroke="var(--surface-2)" stroke-width="10" stroke-linecap="round"/>
    <path d="M14 70 A56 56 0 ${large} 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="var(--joint)" stroke-width="10" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink-2)" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="3" fill="var(--ink)"/>
    <text x="${cx}" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)" font-family="Archivo, sans-serif">${deg}°</text>
    <text x="8" y="86" font-size="9" fill="var(--ink-3)">0°</text><text x="114" y="86" font-size="9" fill="var(--ink-3)">180°</text>
  </svg><figcaption>${esc(label)}</figcaption></figure>`;
}
function renderSheet(){renderSheetInto($('#sheet'),modState.sheet)}
/* Reflex arc: schematic (receptor → afferent → centre → efferent → effector) plus the five steps. */
function reflexArcHtml(s){
  const F=s.fields,L=k=>{const l=(FIELD_LABELS.reflex||{})[k]||{hu:k,sv:k};return lb(l.hu,l.sv)};
  const cls=REFLEX_CLASSES[s.reflexClass],seg=F.segment;
  const short=[['receptor','Receptor','Receptor'],['afferent','Afferens','Afferent'],['center','Központ','Centrum'],['efferent','Efferens','Efferent'],['effector','Effektor','Effektor']];
  const pts=[[54,150],[170,72],[320,40],[470,72],[586,150]];
  const svg=`<svg class="rx-svg" viewBox="0 0 640 200" role="img" aria-label="${u('Reflexív','Reflexbåge')}">
    <defs><marker id="rxa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muscle)"/></marker></defs>
    <path class="rx-aff" d="M54 150 C 90 70, 230 36, 300 40" />
    <path class="rx-eff" d="M340 40 C 410 36, 550 70, 580 144" marker-end="url(#rxa)"/>
    <path class="rx-pulse" d="M54 150 C 90 70, 230 36, 300 40 L340 40 C 410 36, 550 70, 580 144"/>
    <rect x="270" y="14" width="100" height="52" rx="26" class="rx-cord"/>
    <text x="320" y="46" text-anchor="middle" class="rx-seg">${esc(seg?seg.hu:u('központ','centrum'))}</text>
    ${pts.map(([x,y],i)=>i===2?'':`<circle cx="${x}" cy="${y}" r="13" class="rx-node n${i}"/><text x="${x}" y="${y+5}" text-anchor="middle" class="rx-num">${i+1}</text>`).join('')}
    <text x="320" y="86" text-anchor="middle" class="rx-lbl">3 · ${esc(u(short[2][1],short[2][2]))}</text>
    ${pts.map(([x,y],i)=>i===2?'':`<text x="${x}" y="${i===0||i===4?y+34:y+34}" text-anchor="middle" class="rx-lbl">${esc(u(short[i][1],short[i][2]))}</text>`).join('')}
  </svg>`;
  return `<div class="row rx-tags">${cls?`<span class="chip nerve">${esc(u(cls.hu,cls.sv))}</span>`:''}${seg?`<span class="seg-badge tnum">${esc(seg.hu)}</span>`:''}</div>
  <figure class="rx-arc">${svg}<figcaption class="small muted">${u('A reflexív öt eleme','Reflexbågens fem delar')}</figcaption></figure>
  <ol class="rx-steps">${short.map(([k],i)=>`<li class="n${i}"><span class="rx-i">${i+1}</span><div><span class="eyebrow">${L(k)}</span><p>${bi(F[k].hu,F[k].sv)}</p></div></li>`).join('')}</ol>
  <div class="fact rx-resp" style="--c:var(--muscle)"><span class="eyebrow">${L('response')}</span><p>${bi(F.response.hu,F.response.sv)}</p></div>`;
}
function renderSheetInto(el,key){
  const s=SHEETS[key];
  const sv=SV.sheets[key]||{};
  const F=(dt,k)=>s[k]?`<dt>${lb(dt)}</dt><dd>${bi(s[k],sv[k])}</dd>`:'';
  const KF=(l,k,c)=>`<div class="fact" style="--c:var(--${c})"><span class="eyebrow">${lb(l)}</span><p>${bi(s[k],sv[k])}</p></div>`;
  let body='';
  if(s.kind==='izom') body=`<div class="facts" style="--n:2">${KF('Origo','origo','bone')}${KF('Insertio','insertio','bone')}${KF('Innervatio','innervatio','nerve')}${KF('Actio','actio','muscle')}</div><dl class="fields">${F('Elhelyezkedés','loc')}${F('Vérellátás','ver')}${F('Szinergisták','syn')}${F('Antagonisták','ant')}${F('Érintett ízület','izulet')}${F('Palpáció','palp')}${F('Klinikai teszt','teszt')}${F('Klinikai jelentőség','klin')}</dl>`;
  if(s.kind==='izulet') body=`<div class="facts" style="--n:2">${KF('Alkotó csontok','csontok','bone')}${KF('Ízülettípus','tipus','joint')}</div><dl class="fields">${F('Ízületi tok','tok')}${F('Szalagok','szalag')}${F('Stabilizáló struktúrák','stab')}${F('Mozgások','mozgas')}</dl>
    ${s.rom&&s.rom.length?`<div class="stack"><h3>${lb('Mozgásterjedelem (aktív ROM, tájékoztató normálértékek)','Rörelseomfång (aktivt ROM, ungefärliga normalvärden)')}</h3><div class="rom">${s.rom.map(([l,d],i)=>romSvg(lang==='sv'&&sv.rom?sv.rom[i]:(lang==='both'&&sv.rom?l+' · '+sv.rom[i]:l),d)).join('')}</div><p class="small muted">${u('A normálértékek forrásonként eltérnek (pl. AAOS); goniometriás mérésnél mindig az ép oldallal hasonlíts.','Normalvärdena skiljer sig mellan källor (t.ex. AAOS); jämför alltid med den friska sidan vid goniometri.')}</p></div>`:''}
    <dl class="fields">${F('Mozgató izmok','izmok')}${F('Beidegzés','beidegzes')}${F('Funkcionális szerep','funkcio')}${F('Vizsgálati módszerek','vizsg')}${F('Gyakori kompenzációk','komp')}${F('Klinikai összefüggések','klin')}</dl>`;
  if(s.kind==='ideg') body=`<div class="facts">${KF('Eredés · gyökök','eredes','nerve')}${KF('Motoros','motor','muscle')}${KF('Szenzoros','szenz','joint')}</div><dl class="fields">${F('Lefutás','lefutas')}${F('Vizsgálat','vizsg')}${F('Tipikus sérülési hely','serules')}${F('Kiesési tünetek','tunetek')}</dl>`;
  if(s.generic){
    const order=GENERIC_ORDER[s.kind].filter(k=>s.fields[k]);
    const L=k=>{const l=(FIELD_LABELS[s.kind]||{})[k]||{hu:k,sv:k};return lb(l.hu,l.sv)};
    const tiles=order.slice(0,3),rest=order.slice(3);
    const long=tiles.some(k=>(s.fields[k].hu||"").length>180);
    body=`<div class="facts" style="--n:${long?1:tiles.length===3?3:2}">${tiles.map(k=>`<div class="fact" style="--c:var(--${GENERIC_TINT[s.kind]})"><span class="eyebrow">${L(k)}</span><p>${bi(s.fields[k].hu,s.fields[k].sv)}</p></div>`).join('')}</div>
      <dl class="fields">${rest.map(k=>`<dt>${L(k)}</dt><dd>${bi(s.fields[k].hu,s.fields[k].sv)}</dd>`).join('')}</dl>`;
    if(s.kind==='exercise'){
      const et=EXERCISE_TYPES[s.exerciseType];
      body=`<div class="row">${et?`<span class="chip joint">${esc(u(et.hu,et.sv))}</span>`:''}<span class="small muted">${u('Célzott struktúrák:','Målstrukturer:')}</span>${s.targets.map(t=>SHEETS[t]?`<a class="chip ${CAT[SHEETS[t].kind].cls}" href="#a-${esc(t)}"><span class="la">${esc(SHEETS[t].la)}</span></a>`:'').join('')}</div>`+body;
    }
    if(s.kind==='reflex')body=reflexArcHtml(s)+body;
  }
  const exs=(EXERCISES_FOR[key]||[]).filter(id=>SHEETS[id]);
  if(exs.length)body+=`<section class="stack"><h3>${lb('Gyakorlatok ehhez','Övningar för detta')}</h3><div class="row">${exs.map(id=>{const e=SHEETS[id],et=EXERCISE_TYPES[e.exerciseType];return `<a class="chip joint" href="#a-${esc(id)}">${esc(lang==='sv'?e.sv:e.hu)}${et?` · ${esc(u(et.hu,et.sv))}`:''}</a>`}).join('')}</div></section>`;
  const rxs=(REFLEXES_FOR[key]||[]).filter(id=>SHEETS[id]);
  if(rxs.length)body+=`<section class="stack"><h3>${lb('Reflexek ennél az izomnál','Reflexer i denna muskel')}</h3><div class="row">${rxs.map(id=>{const r=SHEETS[id],seg=r.fields.segment;return `<a class="chip nerve" href="#a-${esc(id)}"><span class="la">${esc(r.la)}</span>${seg?` · ${esc(seg.hu)}`:''}</a>`}).join('')}</div></section>`;
  {const cs=CASES.filter(c=>c.links.includes(key));if(cs.length)body+=`<section class="stack"><h3>${lb('Klinikai esetek','Kliniska fall')}</h3><div class="row rm-chips">${cs.map(c=>`<a class="chip rm-chip" href="#eset-${esc(c.id)}">${esc(u(c.title.hu,c.title.sv))}</a>`).join('')}</div></section>`}
  const qs=Q.filter(q=>q.link&&q.link[1]===key);
  const main=`${reviewBadge(key)}${tri(s.hu,s.sv,s.la)}${body}
    ${qs.length?`<div class="row"><span class="small muted">${u('Kapcsolódó kérdések','Relaterade frågor')}: ${qs.length}</span><button class="btn" id="sheetQuiz">${u('Gyakorold ezt az adatlapot','Öva på detta faktablad')}</button></div>`:''}
    ${tutorHtml(s.la)}`;
  const v3=v3dHtml(key);
  el.innerHTML=MODEL_OF[key]?`<div class="sheet-grid"><aside class="sheet-3d">${v3}</aside><div class="sheet">${main}</div></div>`:`<div class="sheet">${v3}${main}</div>`;
  if(qs.length)$('#sheetQuiz').onclick=()=>{quizState=newQuiz(qs.map(q=>q.id),'gyak');location.hash='kviz'};
  bindTutor(()=>`Adatlap: ${s.la} (${s.hu} / ${s.sv}). Tartalom: ${JSON.stringify(s)}`);
  mount3d(el,key);
}
function bindShoulder(){
  renderSheet();
  $('#layers').onclick=e=>{const b=e.target.closest('button');if(!b)return;modState.layer=b.dataset.l;
    document.querySelectorAll('#layers button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#layerBody').innerHTML=layerHtml('vall',modState.layer)};
  $('#sheetBtns').onclick=e=>{const b=e.target.closest('button');if(!b)return;modState.sheet=b.dataset.s;
    document.querySelectorAll('#sheetBtns button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderSheet()};
}

/* --- Plexus brachialis --- */
let plexSel='n.medianus', plexLesion=null;
const PX={
  root:{C5:[70,82],C6:[70,142],C7:[70,202],C8:[70,262],T1:[70,322]},
  trunk:{sup:[210,112],mid:[210,202],inf:[210,292]},
  div:{supA:[335,92],supP:[335,132],midA:[335,184],midP:[335,220],infA:[335,274],infP:[335,312]},
  cord:{lat:[475,122],med:[475,252],post:[475,338]},
  term:{'n.musculocutaneus':[640,82],'n.medianus':[640,187],'n.ulnaris':[640,262],'n.axillaris':[640,322],'n.radialis':[640,372]}
};
const PX_TRUNK_ROOTS={sup:['C5','C6'],mid:['C7'],inf:['C8','T1']};
const PX_CORD_DIVS={lat:['supA','midA'],med:['infA'],post:['supP','midP','infP']};
const PX_LEVELS={'n.musculocutaneus':['C5','C6','C7'],'n.axillaris':['C5','C6'],'n.radialis':['C5','C6','C7','C8','T1'],'n.medianus':['C6','C7','C8','T1'],'n.ulnaris':['C8','T1']};
const PX_CORDS={'n.musculocutaneus':['lat'],'n.medianus':['lat','med'],'n.ulnaris':['med'],'n.axillaris':['post'],'n.radialis':['post']};
const PX_EDGES=[
  ...Object.entries(PX_TRUNK_ROOTS).flatMap(([t,rs])=>rs.map(r=>['root',r,'trunk',t])),
  ...['sup','mid','inf'].flatMap(t=>[['trunk',t,'div',t+'A'],['trunk',t,'div',t+'P']]),
  ...Object.entries(PX_CORD_DIVS).flatMap(([c,ds])=>ds.map(d=>['div',d,'cord',c])),
  ['cord','lat','term','n.musculocutaneus'],['cord','lat','term','n.medianus'],['cord','med','term','n.medianus'],['cord','med','term','n.ulnaris'],['cord','post','term','n.axillaris'],['cord','post','term','n.radialis']
];
let PX_LESIONS;
function pxPath(a,b){const [x1,y1]=a,[x2,y2]=b,m=(x1+x2)/2;return `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`}
function pxActive(){
  const on={root:new Set(),trunk:new Set(),div:new Set(),cord:new Set(),term:new Set()};
  if(plexLesion){const L=PX_LESIONS[plexLesion];L.roots.forEach(r=>on.root.add(r));L.trunks.forEach(t=>on.trunk.add(t));return on}
  const t=plexSel;if(!PX_LEVELS[t])return on;
  on.term.add(t);PX_LEVELS[t].forEach(r=>on.root.add(r));
  PX_CORDS[t].forEach(c=>{on.cord.add(c);PX_CORD_DIVS[c].forEach(d=>{const tr=d.slice(0,3);if(PX_TRUNK_ROOTS[tr].some(r=>on.root.has(r))){on.div.add(d);on.trunk.add(tr)}})});
  return on;
}
function plexusSvg(){
  const on=pxActive(),cls=plexLesion?'les':'on';
  const edgeOn=(ka,a,kb,b)=>{
    if(plexLesion)return (ka==='root'&&on.root.has(a)&&on.trunk.has(b))||(ka==='trunk'&&on.trunk.has(a));
    return on[ka].has(a)&&on[kb].has(b);
  };
  const heads=[['RADICES',70],['TRUNCI',210],['DIVISIONES',335],['FASCICULI',475],['RAMI TERMINALES',640]];
  const TL={sup:'superior',mid:'medius',inf:'inferior'},CL={lat:'lateralis',med:'medialis',post:'posterior'};
  let g='';
  heads.forEach(([h,x])=>g+=`<text class="px-head" x="${x}" y="34" text-anchor="${x===640?'start':'middle'}" dx="${x===640?-6:0}">${h}</text>`);
  PX_EDGES.forEach(([ka,a,kb,b])=>{const post=(ka==='div'&&a.endsWith('P'))||(kb==='div'&&b.endsWith('P'));
    g+=`<path class="px-edge${post?' post':''}${edgeOn(ka,a,kb,b)?' '+cls:''}" d="${pxPath(PX[ka][a],PX[kb][b])}"/>`});
  Object.entries(PX.root).forEach(([k,[x,y]])=>g+=`<circle class="px-node${on.root.has(k)?' '+cls:''}" cx="${x}" cy="${y}" r="7"/><text class="px-lbl" x="${x-16}" y="${y+4}" text-anchor="end" style="font-weight:700">${k}</text>`);
  Object.entries(PX.trunk).forEach(([k,[x,y]])=>g+=`<circle class="px-node${on.trunk.has(k)?' '+cls:''}" cx="${x}" cy="${y}" r="7"/><text class="px-lbl" x="${x}" y="${y-13}" text-anchor="middle">${TL[k]}</text>`);
  Object.entries(PX.div).forEach(([k,[x,y]])=>g+=`<circle class="px-node${on.div.has(k)?' '+cls:''}" cx="${x}" cy="${y}" r="4.5"/>`);
  Object.entries(PX.cord).forEach(([k,[x,y]])=>g+=`<circle class="px-node${on.cord.has(k)?' '+cls:''}" cx="${x}" cy="${y}" r="7"/><text class="px-lbl" x="${x}" y="${y-13}" text-anchor="middle">${CL[k]}</text>`);
  Object.entries(PX.term).forEach(([k,[x,y]])=>g+=`<g class="px-term${on.term.has(k)?' on':''}" data-t="${k}" role="button" tabindex="0" aria-label="${esc(SHEETS[k].la)}"><rect x="${x-10}" y="${y-14}" width="160" height="28" fill="transparent"/><circle class="px-node${on.term.has(k)?' on':''}" cx="${x}" cy="${y}" r="7"/><text x="${x+14}" y="${y+5}">${esc(SHEETS[k].la)}</text></g>`);
  return `<svg viewBox="0 0 800 400" role="img" aria-label="${u('A plexus brachialis vázlata: gyökök, törzsek, divisiók, kötegek és végágak','Schema över plexus brachialis: rötter, primärsträngar, divisioner, sekundärsträngar och ändgrenar')}">${g}</svg>`;
}
let PX_ROOTS;
let PX_BRANCHES;
let PX_LAYERS;
let plexLayer='alap';
function viewPlexus(){
  return `
  ${moduleCrumbs('plexus')}<div class="mod-head plate nerve" data-wm="plexus brachialis"><span class="eyebrow">1FY053 Anatomi · 1FY056 Undersökningsmetodik · ${u('Pillér','Pelare')} 2</span>
    ${H1('Plexus brachialis','Plexus brachialis · armplexus','plexus brachialis')}${tri('karfonat','armplexus','plexus brachialis')}</div>
  <section class="card stack">
    <div class="row" style="justify-content:space-between"><h2>${lb('Szerkezet','Struktur')}</h2>
      <div class="seg" id="pxMode"><button data-m="" aria-pressed="${!plexLesion}">${u('Végágak','Ändgrenar')}</button>${Object.entries(PX_LESIONS).map(([k,l])=>`<button data-m="${k}" aria-pressed="${plexLesion===k}">${u(l.label,(SV.lesions[k]||{}).label)}</button>`).join('')}</div></div>
    <p class="small muted" id="pxHint"></p>
    <div class="diagram" id="pxSvg"></div>
    <div class="legend"><span><svg viewBox="0 0 32 8"><path d="M0 4h32" stroke="var(--nerve)" stroke-width="3"/></svg> ${u('elülső osztódás (hajlítók)','främre division (flexorer)')}</span><span><svg viewBox="0 0 32 8"><path d="M0 4h32" stroke="var(--nerve)" stroke-width="3" stroke-dasharray="6 4"/></svg> ${u('hátsó osztódás (feszítők)','bakre division (extensorer)')}</span></div>
    <div id="pxLesion"></div>
  </section>
  <section class="card stack">
    <div class="row" style="justify-content:space-between"><h2>${lb('Tananyag','Kursinnehåll')}</h2>
      <div class="seg" id="pxLayers">${[['alap',u('Kezdő','Grund')],['egyetem',u('Egyetemi','Universitet')],['klinika',u('Klinikai','Klinik')]].map(([k,l])=>`<button data-l="${k}" aria-pressed="${plexLayer===k}">${l}</button>`).join('')}</div></div>
    <div class="layer-body" id="pxLayerBody">${layerHtml('plexus',plexLayer)}</div>
  </section>
  <section class="stack">
    <h2>${lb('Végágak adatlapjai','Faktablad för ändgrenarna')}</h2>
    <div class="sheets" id="pxBtns">${Object.keys(PX.term).map(k=>{const s=SHEETS[k];return `<button class="sheet-btn" data-s="${k}" aria-pressed="${plexSel===k}"><span class="chip nerve"><span class="dot" style="background:var(--nerve)"></span>${kindLabel('ideg')}</span><span class="la">${esc(s.la)}</span><span class="small muted">${esc(s.hu)} · ${esc(s.sv)}</span></button>`}).join('')}</div>
    <div class="card" id="pxSheet"></div>
  </section>
  <section class="card stack"><h2>${lb('Gyökvizsgálat: dermatóma, myotóma, reflex','Rotundersökning: dermatom, myotom, reflex')}</h2>
    <div class="tbl"><table><thead><tr><th>${lb('Gyök')}</th><th>${lb('Dermatóma')}</th><th>${lb('Myotóma (kulcsmozgás)')}</th><th>${lb('Reflex')}</th></tr></thead><tbody>${PX_ROOTS.map((r,i)=>`<tr>${r.map((c,j)=>`<td>${j?bi(c,(SV.pxRoots[i]||[])[j]):esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="small muted">${u('A dermatóma-térképek forrásonként eltérnek, és a szomszédos szelvények átfednek. Mindig az ép oldallal hasonlíts.','Dermatomkartor skiljer sig mellan källor, och angränsande segment överlappar. Jämför alltid med den friska sidan.')}</p><p class="small"><a href="#gyokterkep">${u('Minden gyök egy testtérképen: Gyökök térképe →','Alla rötter på en kroppskarta: Rotkarta →')}</a></p></section>
  <section class="card stack"><h2>${lb('Proximális ágak','Proximala grenar')}</h2>
    <div class="tbl"><table><thead><tr><th>${lb('Ered')}</th><th>${lb('Ideg')}</th><th>${lb('Ellátott terület')}</th></tr></thead><tbody>${PX_BRANCHES.map((r,i)=>{const v=SV.pxBranches[i]||[];return `<tr><td>${bi(r[0],v[0])}</td><td class="la">${esc(r[1])}</td><td>${bi(r[2],v[2])}</td></tr>`}).join('')}</tbody></table></div></section>`;
}
function renderPlexusDiagram(){
  $('#pxSvg').innerHTML=plexusSvg();
  $('#pxHint').textContent=plexLesion?u('A pirossal jelölt gyökök és törzs sérült.','De rödmarkerade rötterna och primärsträngen är skadade.'):u('Kattints egy végágra: kiemelődik az útja a gyököktől, és megnyílik az adatlapja.','Klicka på en ändgren: dess väg från rötterna markeras och faktabladet öppnas.');
  $('#pxLesion').innerHTML=plexLesion?`<div class="lesion"><h3>${bi(PX_LESIONS[plexLesion].label,(SV.lesions[plexLesion]||{}).label)}</h3><div>${bi(PX_LESIONS[plexLesion].text,(SV.lesions[plexLesion]||{}).text)}</div></div>`:'';
  document.querySelectorAll('#pxMode button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m||null)===plexLesion));
}
function selectPlexusNerve(k,scroll){
  plexSel=k;plexLesion=null;renderPlexusDiagram();
  document.querySelectorAll('#pxBtns button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===k));
  renderSheetInto($('#pxSheet'),k);
  if(scroll)$('#pxSheet').scrollIntoView({behavior:'smooth',block:'start'});
}
function bindPlexus(){
  renderPlexusDiagram();renderSheetInto($('#pxSheet'),plexSel);
  $('#pxSvg').addEventListener('click',e=>{const g=e.target.closest('[data-t]');if(g)selectPlexusNerve(g.dataset.t,true)});
  $('#pxSvg').addEventListener('keydown',e=>{const g=e.target.closest('[data-t]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectPlexusNerve(g.dataset.t,true)}});
  $('#pxMode').onclick=e=>{const b=e.target.closest('button');if(!b)return;plexLesion=b.dataset.m||null;renderPlexusDiagram()};
  $('#pxBtns').onclick=e=>{const b=e.target.closest('button');if(b)selectPlexusNerve(b.dataset.s,false)};
  $('#pxLayers').onclick=e=>{const b=e.target.closest('button');if(!b)return;plexLayer=b.dataset.l;
    document.querySelectorAll('#pxLayers button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pxLayerBody').innerHTML=layerHtml('plexus',plexLayer)};
}

/* --- AI tutor --- */
function tutorHtml(topic){
  return `<div class="tutor"><div class="row" style="justify-content:space-between"><h3>${u('AI-tanár','AI-lärare')}</h3><span class="chip">${esc(topic)}</span></div>
   <div data-needs-ai ${sampleFn?'':'hidden'} class="stack">
    <div class="suggest-q">${(lang==='sv'?['Förklara enkelt','Ge ett kliniskt fall','Förhör mig','Vad heter det på ungerska?']:['Magyarázd el egyszerűen','Adj egy klinikai esetet','Kérdezz ki belőle','Hogyan mondják ezt svédül a klinikán?']).map(s=>`<button type="button" data-sq="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <form id="tutorForm"><input id="tutorIn" placeholder="${u('Kérdezz erről a témáról…','Fråga om det här ämnet…')}" autocomplete="off"><button class="btn primary" type="submit">${u('Kérdezem','Fråga')}</button></form>
    <div class="ans" id="tutorAns" hidden></div></div>
   <p data-no-ai ${sampleFn?'hidden':''} class="small muted">${u('Az AI-tanár ebben a változatban még nem érhető el; a fejlesztési terv 7. szakaszában kerül be.','AI-läraren finns inte i den här versionen än; den kommer i fas 7 av utvecklingsplanen.')}</p></div>`;
}
let tutorAbort=null;
function bindTutor(ctx){
  const form=$('#tutorForm');if(!form)return;
  const ask=async(question)=>{
    if(!sampleFn||!question.trim())return;
    const out=$('#tutorAns');out.hidden=false;out.textContent=u('Gondolkodom…','Tänker…');
    if(tutorAbort)tutorAbort.abort();tutorAbort=new AbortController();
    const prompt=`Te egy türelmes anatómia- és fizioterápia-oktató vagy egy gyógytornász-hallgató számára, aki a Karolinska Institutet programjára készül. ${lang==='sv'?'Válaszolj svédül':lang==='both'?'Válaszolj magyarul, majd ugyanezt svédül is':'Válaszolj magyarul'}, tömören (nyelvenként legfeljebb 180 szó), sima szövegként (markdown nélkül). Az anatómiai kifejezéseknél add meg a latin és a svéd alakot is zárójelben. Ha klinikai kérdésről van szó, jelezd, hogy oktatási célú a válasz. Ha a hallgató kikérdezést kér, tegyél fel 3 kérdést, a válaszokat ne áruld el.\n\nKontextus:\n${ctx()}\n\nA hallgató kérdése: ${question}`;
    try{
      const r=await sampleFn(prompt,{signal:tutorAbort.signal,modelTier:'default',cache:false,onText:({text})=>{out.textContent=text}});
      out.textContent=r.text;
    }catch(e){
      if(e&&e.name==='AbortError')return;
      out.textContent=e&&e.code==='rate_limited'?u('Most túl sok a kérés. Próbáld újra egy perc múlva.','För många frågor just nu. Försök igen om en minut.'):e&&e.code==='not_granted'?u('Az AI-tanár nincs engedélyezve ezen az oldalon.','AI-läraren är inte tillåten på den här sidan.'):u('Nem sikerült választ kapni. Próbáld újra.','Kunde inte få något svar. Försök igen.');
    }
  };
  form.onsubmit=e=>{e.preventDefault();ask($('#tutorIn').value)};
  document.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{$('#tutorIn').value=b.dataset.sq;ask(b.dataset.sq)});
}

/* --- Cranial nerves --- */
let cnSel='VII';
function viewCN(){
  return `
  ${moduleCrumbs('agyidegek')}<div class="mod-head plate nerve" data-wm="nervi craniales"><span class="eyebrow">${u('5.3 · Neuroanatómia','5.3 · Neuroanatomi')} · ${u('Pillér','Pelare')} 2</span>${H1('A 12 agyideg','De tolv kranialnerverna','nervi craniales')}
  <p class="muted">${u('Minden agyideghez ugyanaz a sablon: név három nyelven, magok, eredés, kilépés, funkció, beidegzett struktúrák, vizsgálat és kiesési tünetek.','Samma mall för varje kranialnerv: namn på tre språk, kärnor, utgång, utträde, funktion, innerverade strukturer, undersökning och bortfallssymtom.')}</p>
  <div class="typekey">${Object.entries(CN_TYPE).map(([k,[l,c]])=>`<span class="chip ${c}">${cnType(k)}</span>`).join('')}</div></div>
  <div class="cn-list" id="cnList">${CN.map(c=>`<button class="cn" data-n="${c.n}" style="--c:var(--${CN_TYPE[c.type][1]});--cs:var(--${CN_TYPE[c.type][1]}-soft)" aria-pressed="${cnSel===c.n}"><span class="row" style="justify-content:space-between"><span class="num">${c.n}</span><span class="chip ${CN_TYPE[c.type][1]}">${cnType(c.type).split(' ')[0]}</span></span><span class="la">${esc(c.la)}</span><span class="small muted">${lang==='sv'?esc(c.sv):lang==='both'?esc(c.hu)+' · '+esc(c.sv):esc(c.hu)}</span></button>`).join('')}</div>
  <div class="card" id="cnSheet"></div>`;
}
function renderCN(){
  const c=CN.find(x=>x.n===cnSel);
  const sv=SV.cn[c.n]||{};
  const F=(dt,k)=>`<dt>${lb(dt)}</dt><dd>${bi(c[k],sv[k])}</dd>`;
  const KF=(l,k,col)=>`<div class="fact" style="--c:var(--${col})"><span class="eyebrow">${lb(l)}</span><p>${bi(c[k],sv[k])}</p></div>`;
  const qs=Q.filter(q=>q.link&&q.link[0]==='#agyidegek'&&q.link[1]===c.n);
  $('#cnSheet').innerHTML=`<div class="sheet"><div class="row" style="justify-content:space-between"><h2>${lb(c.n+'. agyideg','Kranialnerv '+c.n)}</h2><span class="chip ${CN_TYPE[c.type][1]}">${cnType(c.type)}</span></div>
   ${reviewBadge('cn.'+c.n)}${tri(c.hu,c.sv,c.la)}
   <div class="facts">${KF('Funkció','fn','nerve')}${KF('Kilépés a koponyából','kilep','bone')}${KF('Beidegzett izmok, szervek','izom','muscle')}</div><dl class="fields">${F('Magok','nuc')}${F('Agytörzsi eredés','ered')}${F('Klinikai vizsgálat','teszt')}${F('Sérülési tünetek','lez')}</dl>
   ${qs.length?`<div class="row"><span class="small muted">${u('Kapcsolódó kérdések','Relaterade frågor')}: ${qs.length}</span><button class="btn" id="cnQuiz">${u('Gyakorold','Öva')}</button></div>`:''}
   ${tutorHtml(c.la)}</div>`;
  if(qs.length)$('#cnQuiz').onclick=()=>{quizState=newQuiz(qs.map(q=>q.id),'gyak');location.hash='kviz'};
  bindTutor(()=>`Agyideg ${c.n}: ${c.la}. Adatok: ${JSON.stringify(c)}`);
}
function bindCN(){
  renderCN();
  $('#cnList').onclick=e=>{const b=e.target.closest('button');if(!b)return;cnSel=b.dataset.n;
    document.querySelectorAll('#cnList button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderCN();
    $('#cnSheet').scrollIntoView({behavior:'smooth',block:'start'})};
}

/* --- KI path --- */
function viewKI(){
  const sems=[1,2,3,4,5,6];
  return `
  <div class="mod-head plate joint" data-wm="180 hp"><span class="eyebrow">${u('12. fejezet','Kapitel 12')} · ${u('Pillér','Pelare')} 3</span>${H1('KI Fysioterapeutprogrammet','Fysioterapeutprogrammet vid Karolinska Institutet')}
  <p class="muted">${u('1FY26 tantervi változat, 2026 őszétől (HT26). 180 hp, hat félév. A kurzusnevek és kreditek a KI hivatalos adatai; a témalisták jelölése mutatja, melyik származik kursplanból és melyik az app saját javaslata.','Studieplanversion 1FY26, från hösten 2026 (HT26). 180 hp, sex terminer. Kursnamn och högskolepoäng är KI:s officiella uppgifter; märkningen visar vilka ämneslistor som kommer från kursplanen och vilka som är appens egna förslag.')}</p>
  <div class="row"><span class="chip official">${u('KI kursplan alapján','Enligt KI:s kursplan')}</span><span class="chip suggest">${u('App-javaslat, kursplan még nem jelent meg','Appens förslag, kursplanen är inte publicerad än')}</span></div></div>
  <div class="card">${sems.map(s=>{const cs=KI.filter(c=>c.s===s);const hp=cs.reduce((a,c)=>a+c.hp,0);
    return `<div class="sem"><div class="sem-h"><span class="eyebrow">${u('Félév','Termin')}</span><b>${s}</b><span class="small muted tnum">${String(hp).replace('.',',')} hp</span></div>
    <div class="stack">${cs.map(c=>`<div class="course"><div class="top"><div style="min-width:0"><span class="code">${c.code||u('kód később','kod senare')}</span><h3>${esc(c.name)}</h3></div><span class="tnum" style="font-weight:700">${String(c.hp).replace('.',',')} hp</span></div>
      <div class="row"><span class="chip ${c.src==='ki'?'official':'suggest'}">${c.src==='ki'?u('KI kursplan alapján','Enligt KI:s kursplan'):u('App-javaslat','Appens förslag')}</span></div>
      <ul>${c.topics.map((t,j)=>`<li>${bi(t,(SV.ki[KI.indexOf(c)]||[])[j])}</li>`).join('')}</ul>
      ${c.links||(c.code&&exCourseTopics(c.code).length)?`<div class="row">${(c.links||[]).map(([h,l])=>`<a href="${h}">${esc(u(l,LINK_SV[l]))} →</a>`).join('')}${c.code&&exCourseTopics(c.code).length?`<a href="#vizsga-${c.code}"><b>${u('Próbavizsga','Övningstenta')} →</b></a>`:''}</div>`:''}</div>`).join('')}</div></div>`}).join('')}</div>
  <p class="small muted">${u('Hivatalos kiindulópont:','Officiell utgångspunkt:')} <a href="https://utbildning.ki.se/bli-student/program-och-kurser/fysioterapeutprogrammet" style="color:var(--accent)">utbildning.ki.se – Fysioterapeutprogrammet</a>. ${u('A KI a kurzusterveket fokozatosan teszi közzé; megjelenésükkor a javasolt témákat frissíteni kell.','KI publicerar kursplanerna successivt; när de kommer ska de föreslagna ämnena uppdateras.')}</p>`;
}

/* --- Quiz --- */
let quizState=null;
function newQuiz(ids,mode){
  return {ids,mode,i:0,res:[],answered:false,start:Date.now(),limit:mode==='vizsga'?ids.length*45:0,order:null,matchOpts:null};
}
function viewQuiz(){
  if(!quizState)return quizStart();
  if(quizState.i>=quizState.ids.length)return quizDone();
  return `<div class="mod-head"><span class="eyebrow">${quizState.mode==='vizsga'?u('Vizsgaszimuláció','Tentasimulering'):quizState.mode==='ism'?u('Ismétlés','Repetition'):u('Gyakorlás','Övning')}</span>
    <div class="row" style="justify-content:space-between"><h1>${u('Kérdés','Fråga')} ${quizState.i+1} / ${quizState.ids.length}</h1>${quizState.limit?`<span class="timer" id="timer"></span>`:''}</div>
    <div class="progress">${quizState.ids.map((_,k)=>`<i class="${k<quizState.res.length?(quizState.res[k]?'ok':'no'):k===quizState.i?'cur':''}"></i>`).join('')}</div></div>
    <div class="card q-card" id="qcard"></div>`;
}
function quizStart(){
  const due=dueList();
  const cnt=t=>Q.filter(q=>q.topic===t).length;
  const topicArea=t=>MODS[t]?areaOfModule(t):AREAS.find(a=>a.topics.includes(t));
  const areaBlocks=AREAS.map(a=>{
    const ts=Object.keys(TOPICS).filter(t=>topicArea(t)===a&&cnt(t));
    const n=ts.reduce((x,t)=>x+cnt(t),0);
    return `<details class="qarea"><summary>${esc(u(a.hu,a.sv))} <span class="muted tnum">· ${n} ${u('kérdés','frågor')}</span></summary><div class="stack">
      <button class="btn" data-start="area" data-area="${a.id}"><b>${u('Vegyes kérdések a területről','Blandade frågor från området')}</b><span class="muted tnum" style="margin-left:auto">${Math.min(15,n)}</span></button>
      ${ts.map(t=>`<button class="btn" data-start="gyak" data-topic="${t}">${esc(topicName(t))}<span class="muted tnum" style="margin-left:auto">${cnt(t)}</span></button>`).join('')}</div></details>`}).join('');
  return `<header class="page-head">${H1('Kvíz','Quiz','examen')}<p class="muted">${u('Minden válasz után megtudod, miért helyes, miért hibásak a többi lehetőségek, és melyik adatlaphoz kapcsolódik.','Efter varje svar får du veta varför det är rätt, varför de andra alternativen är fel och vilket faktablad frågan hör till.')}</p></header>
   <div class="home-grid">
    <div class="card stack"><span class="eyebrow">${u('Ismétlés','Repetition')}</span><span class="big-num">${due.length}</span><p class="small muted">${u('kérdés esedékes ma (hibázott és lejárt kérdések).','frågor att repetera idag (felbesvarade och förfallna).')}</p><button class="btn primary" data-start="ism" ${due.length?'':'disabled'}>${u('Ismétlés indítása','Starta repetition')}</button></div>
    <div class="card stack"><span class="eyebrow">3D</span><h3>${u('Mi világít?','Vad lyser?')}</h3><p class="small muted">${u('10 kérdés: nevezd meg a 3D-modellen kiemelt struktúrát.','10 frågor: namnge strukturen som är markerad i 3D-modellen.')}</p><button class="btn" data-start="v3d">${u('3D-kvíz indítása','Starta 3D-quiz')}</button></div>
    <div class="card stack"><span class="eyebrow">${u('Vizsgaszimuláció','Tentasimulering')}</span><h3>${u('KI-kurzusonként, időre','Per KI-kurs, på tid')}</h3><p class="small muted">${u('10–40 kérdés a kurzus moduljaiból, visszalépéssel és megjelöléssel; eredmény modulonként.','10–40 frågor från kursens moduler, med bakåtnavigering och flaggor; resultat per modul.')}</p><a class="btn" href="#vizsga">${u('Vizsga beállítása','Ställ in tentan')}</a></div>
   </div>
   <section class="card stack"><h2>${lb('Gyakorlás területenként','Övning per område')}</h2>${areaBlocks}</section>`;
}
function bindQuizStart(){
  document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{
    const m=b.dataset.start;let ids;
    if(m==='ism')ids=dueList().map(q=>q.id);
    else if(m==='v3d'){store.set('v3d',true);ids=makeV3dQuestions(10)}
    else if(m==='area'){const a=AREAS.find(x=>x.id===b.dataset.area);ids=shuffle(Q.filter(q=>(MODS[q.topic]?areaOfModule(q.topic):AREAS.find(x=>x.topics.includes(q.topic)))===a)).slice(0,15).map(q=>q.id)}
    else if(m==='vizsga')ids=shuffle(Q).slice(0,10).map(q=>q.id);
    else ids=shuffle(Q.filter(q=>q.topic===b.dataset.topic)).map(q=>q.id);
    quizState=newQuiz(ids,m);render();
  });
}
let timerInt=null;
function bindQuiz(){
  if(!quizState){bindQuizStart();return}
  if(quizState.i>=quizState.ids.length){bindDone();return}
  renderQ();
  clearInterval(timerInt);
  if(quizState.limit){
    const tick=()=>{const left=quizState.limit-Math.floor((Date.now()-quizState.start)/1000);const el=$('#timer');if(!el){clearInterval(timerInt);return}
      if(left<=0){clearInterval(timerInt);while(quizState.res.length<quizState.ids.length){grade(quizState.ids[quizState.res.length],false);quizState.res.push(false)}quizState.i=quizState.ids.length;render();return}
      el.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`};
    tick();timerInt=setInterval(tick,1000);
  }
}
// generated "name the highlighted structure" questions (not stored in content)
const DYN_Q={};
const getQ=id=>Q.find(x=>x.id===id)||DYN_Q[id];
function makeV3dQuestions(n){
  const pool=Object.keys(MODEL_OF).filter(id=>SHEETS[id]&&/^(m|art|br)\./.test(id));
  return shuffle(pool).slice(0,n).map(sid=>{
    const model=MODEL_OF[sid].id,pre=sid.split('.')[0];
    const same=shuffle(pool.filter(x=>x!==sid&&MODEL_OF[x].id===model&&x.split('.')[0]===pre));
    const opts=shuffle([sid,...same.slice(0,3)]);
    const L=(x,l)=>`${SHEETS[x].la} (${l==='sv'?SHEETS[x].sv:SHEETS[x].hu})`;
    const id='v3d-'+sid;
    DYN_Q[id]={id,topic:'3d',type:'mc',v3d:{model,sid},q:'Melyik struktúra világít a 3D-képen?',a:opts.indexOf(sid),
      opts:opts.map(x=>[L(x,'hu'),x===sid?'':'Ez egy másik struktúra; a kiemelt rész nem ez.']),
      exp:`A kiemelt struktúra: ${SHEETS[sid].la} (${SHEETS[sid].hu}).`,link:['#'+moduleRoute(STRUCT_MODULE[sid]),sid]};
    SV.q[id]={q:'Vilken struktur är markerad i 3D-bilden?',opts:opts.map(x=>[L(x,'sv'),x===sid?'':'Det här är en annan struktur; den markerade delen är inte denna.']),
      exp:`Den markerade strukturen: ${SHEETS[sid].la} (${SHEETS[sid].sv}).`};
    return id;
  });
}
async function loadViewerMod(){
  return viewerMod=viewerMod||await import(new URL('js/viewer3d.js?v='+encodeURIComponent((document.querySelector('meta[name=build]')||{}).content||'dev'),document.baseURI).href);
}
let quizViewer=null;
function renderQ(){
  const q=getQ(quizState.ids[quizState.i]);
  const exam=quizState.mode==='vizsga';
  const svq=SV.q[q.id]||{};
  let body='';
  if(q.type==='mc'){
    if(!quizState.order)quizState.order=shuffle(q.opts.map((_,k)=>k));
    body=`<div class="opts" id="opts">${quizState.order.map((k,n)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[n]}</span><span>${bi(q.opts[k][0],((svq.opts||[])[k]||[])[0])}<span class="why" hidden></span></span></button>`).join('')}</div>`;
  }else if(q.type==='tf'){
    body=`<div class="opts" id="opts"><button class="opt" data-k="true"><span class="k">I</span><span>${bi('Igaz','Sant')}</span></button><button class="opt" data-k="false"><span class="k">H</span><span>${bi('Hamis','Falskt')}</span></button></div>`;
  }else if(q.type==='match'){
    if(!quizState.matchOpts)quizState.matchOpts=[shuffle([...new Set(q.rows.map(r=>r[1]))]),shuffle([...new Set(q.rows.map(r=>r[2]))])];
    const heads=lang==='sv'?(svq.heads||(q.topic==='agyideg'?['NUMMER','UNGERSKA','SVENSKA']:['UNGERSKA','SVENSKA','LATIN'])):(q.heads||(q.topic==='agyideg'?['SORSZÁM','MAGYAR','SVENSKA']:['MAGYAR','SVENSKA','LATINA']));
    body=`<div class="match" id="match"><span class="head">${heads[0]}</span><span class="head">${heads[1]}</span><span class="head c3">${heads[2]}</span>
      ${q.rows.map((r,ri)=>`<div class="fixed">${esc(r[0])}</div>
        <select id="m${ri}a" aria-label="${esc(r[0])} – ${heads[1]}"><option value="">${u('Válassz…','Välj…')}</option>${quizState.matchOpts[0].map(o=>`<option>${esc(o)}</option>`).join('')}</select>
        <select id="m${ri}b" class="c3" aria-label="${esc(r[0])} – ${heads[2]}"><option value="">${u('Válassz…','Välj…')}</option>${quizState.matchOpts[1].map(o=>`<option>${esc(o)}</option>`).join('')}</select>`).join('')}</div>
      <div class="row"><button class="btn primary" id="check">${u('Ellenőrzés','Kontrollera')}</button></div>`;
  }else if(q.type==='order'){
    if(!quizState.order){do{quizState.order=shuffle(q.items.map((_,k)=>k))}while(quizState.order.every((v,k)=>v===k))}
    body=`<div class="order"><ol id="olist">${quizState.order.map((k,n)=>`<li data-k="${k}"><span class="lab">${bi(q.items[k],(svq.items||[])[k])}</span><button class="icon-btn" data-mv="-1" aria-label="${u('Fel','Upp')}" ${n===0?'disabled':''}>${IC.up}</button><button class="icon-btn" data-mv="1" aria-label="${u('Le','Ned')}" ${n===q.items.length-1?'disabled':''}>${IC.down}</button></li>`).join('')}</ol></div>
      <div class="row"><button class="btn primary" id="check">${u('Ellenőrzés','Kontrollera')}</button></div>`;
  }
  const tl=(lang==='sv'?{mc:'Flerval',tf:'Sant eller falskt',match:'Matchning',order:'Ordningsföljd'}:{mc:'Feleletválasztás',tf:'Igaz vagy hamis',match:'Párosítás',order:'Sorrend'})[q.type];
  $('#qcard').innerHTML=`<div class="q-meta"><span class="chip">${topicName(q.topic)}</span><span class="row" style="gap:6px">${q.v3d?'':reviewBadge(q.id)}<span class="small muted">${tl}</span></span></div>
    <div class="q-text">${bi(q.q,svq.q)}</div>${q.v3d?'<div class="v3d" id="quiz3d"><p class="muted small v3d-intro">'+u('3D-modell betöltése…','Läser in 3D-modell…')+'</p></div>':''}${body}<div id="fb"></div>`;
  if(q.v3d){
    if(quizViewer){quizViewer.dispose();quizViewer=null}
    const box=$('#quiz3d'),qid=q.id;
    loadViewerMod().then(mod=>mod.mountViewer(box,{modelId:q.v3d.model,structure:q.v3d.sid})).then(v=>{
      if(!document.body.contains(box)||getQ(quizState.ids[quizState.i])!==DYN_Q[qid]){v.dispose();return}quizViewer=v;
    }).catch(()=>{box.innerHTML=`<p class="small muted v3d-intro">${u('A 3D nézet nem tölthető be ezen az eszközön.','3D-vyn kan inte läsas in på den här enheten.')}</p>`});
  }

  const finish=(ok)=>{
    quizState.answered=true;grade(q.id,ok);quizState.res.push(ok);
    if(exam){next();return}
    const lk=q.link;
    $('#fb').innerHTML=`<div class="feedback ${ok?'ok':'no'}"><h3>${ok?lb('Helyes válasz','Rätt svar'):lb('Nem ez a helyes válasz','Inte rätt svar')}</h3><div>${bi(q.exp,svq.exp)}</div>
      <div class="row" style="justify-content:space-between"><span class="small muted">${ok?u('Következő ismétlés: ','Nästa repetition om ')+Math.max(1,Math.round((srs[q.id].due-today())/DAY))+u(' nap múlva',' dagar'):u('Holnap újra előkerül.','Kommer tillbaka i morgon.')}</span>
      <div class="row">${lk?`<a class="btn ghost" href="${lk[1]&&SHEETS[lk[1]]?'#a-'+esc(lk[1]):lk[0]}" data-open="${lk[1]}">${u('Tananyag megnyitása','Öppna kursinnehållet')}</a>`:''}<button class="btn primary" id="nextQ">${quizState.i+1<quizState.ids.length?u('Következő kérdés','Nästa fråga'):u('Eredmény','Resultat')}</button></div></div>
      ${!ok?`<div data-needs-ai ${sampleFn?'':'hidden'}><button class="btn" id="explain">${u('Magyarázd el másképp (AI-tanár)','Förklara på ett annat sätt (AI-lärare)')}</button><div class="ans tutor" id="explainOut" hidden style="white-space:pre-wrap"></div></div>`:''}</div>`;
    $('#nextQ').onclick=next;$('#nextQ').focus();
    const op=document.querySelector('[data-open]');if(op)op.onclick=()=>{if(lk[0].startsWith('#modul-')&&SHEETS[lk[1]])modStateFor(lk[0].slice(7)).sheet=lk[1];if(lk[0]==='#vall'&&SHEETS[lk[1]])modState.sheet=lk[1];if(lk[0]==='#agyidegek'&&lk[1])cnSel=lk[1];if(lk[0]==='#plexus'&&SHEETS[lk[1]])plexSel=lk[1]};
    const ex=$('#explain');if(ex)ex.onclick=async()=>{
      const out=$('#explainOut');out.hidden=false;out.textContent=u('Gondolkodom…','Tänker…');ex.disabled=true;
      try{const r=await sampleFn(`Egy gyógytornász-hallgató hibásan válaszolt erre a kérdésre. Magyarázd el másképp, ${lang==='sv'?'svédül':lang==='both'?'magyarul, majd svédül is':'magyarul'}, nyelvenként legfeljebb 120 szóban, sima szövegként, egy szemléletes hasonlattal vagy emlékeztetővel. Add meg a kulcsfogalmak latin és svéd alakját.\nKérdés: ${q.q}\nHelyes magyarázat: ${q.exp}`,{modelTier:'quick',onText:({text})=>{out.textContent=text}});out.textContent=r.text}
      catch(e){out.textContent=u('Nem sikerült választ kapni. Próbáld újra később.','Kunde inte få något svar. Försök igen senare.');ex.disabled=false}};
  };

  if(q.type==='mc'||q.type==='tf'){
    $('#opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||quizState.answered)return;
      const pick=b.dataset.k;const right=q.type==='mc'?String(q.a):String(q.a);
      document.querySelectorAll('#opts .opt').forEach(o=>{o.disabled=true;
        if(o.dataset.k===right)o.classList.add('right');else if(o===b)o.classList.add('wrong');
        if(q.type==='mc'&&!exam){const w=q.opts[+o.dataset.k][1];const why=o.querySelector('.why');if(w&&(o===b||o.dataset.k!==right)){why.innerHTML=lb('Miért nem:','Varför inte:')+' '+bi(w,((svq.opts||[])[+o.dataset.k]||[])[1]);why.hidden=false}}});
      finish(pick===right)};
  }else if(q.type==='match'){
    $('#check').onclick=()=>{let ok=true;q.rows.forEach((r,ri)=>{[['a',1],['b',2]].forEach(([s,c])=>{const el=$('#m'+ri+s);const good=el.value===r[c];ok=ok&&good;el.classList.add(good?'right':'wrong');el.disabled=true;
        if(!good&&!exam){const o=[...el.options].find(x=>x.value===r[c]);if(o){el.value=r[c];el.title='Helyes: '+r[c]}}})});
      $('#check').remove();finish(ok)};
  }else if(q.type==='order'){
    $('#olist').onclick=e=>{const b=e.target.closest('[data-mv]');if(!b)return;const li=b.closest('li');const idx=[...li.parentNode.children].indexOf(li);const j=idx+(+b.dataset.mv);
      const o=quizState.order;[o[idx],o[j]]=[o[j],o[idx]];renderQ()};
    $('#check').onclick=()=>{let ok=true;[...$('#olist').children].forEach((li,n)=>{const g=+li.dataset.k===n;ok=ok&&g;li.classList.add(g?'right':'wrong');li.querySelectorAll('button').forEach(x=>x.disabled=true)});
      if(!ok&&!exam){const p=document.createElement('p');p.className='small';p.textContent='Helyes sorrend: '+q.items.map(x=>x.split(' (')[0]).join(' → ');$('#olist').after(p)}
      $('#check').remove();finish(ok)};
  }
}
function next(){quizState.i++;quizState.answered=false;quizState.order=null;quizState.matchOpts=null;render()}
function quizDone(){
  clearInterval(timerInt);
  const n=quizState.res.length,ok=quizState.res.filter(Boolean).length,pct=n?Math.round(ok/n*100):0;
  const wrong=quizState.ids.filter((_,k)=>!quizState.res[k]).map(getQ);
  return `<div class="mod-head"><span class="eyebrow">${quizState.mode==='vizsga'?u('Vizsgaszimuláció','Tentasimulering'):u('Kör vége','Omgången klar')}</span><h1>${ok} / ${n} ${u('helyes','rätt')} · ${pct}%</h1>
    <p class="muted">${pct>=80?u('Erős eredmény. A helyes kérdések hosszabb időközzel jönnek vissza.','Starkt resultat. Rätt besvarade frågor kommer tillbaka med längre mellanrum.'):pct>=50?u('Jó alap. A hibázott kérdések holnap újra előkerülnek.','Bra grund. Felbesvarade frågor kommer tillbaka i morgon.'):u('Érdemes visszamenni a tananyaghoz, mielőtt újra próbálod.','Gå gärna tillbaka till kursinnehållet innan du försöker igen.')}</p></div>
    ${wrong.length?`<section class="stack"><h2>${lb('Átnézendő','Att gå igenom')}</h2>${wrong.map(q=>`<div class="card stack"><span class="chip">${topicName(q.topic)}</span><b>${bi(q.q,(SV.q[q.id]||{}).q)}</b><div class="small">${bi(q.exp,(SV.q[q.id]||{}).exp)}</div></div>`).join('')}</section>`:''}
    <div class="row"><button class="btn primary" id="again">${u('Új kör','Ny omgång')}</button><a class="btn" href="#statisztika">${u('Statisztika','Statistik')}</a></div>`;
}
function bindDone(){$('#again').onclick=()=>{quizState=null;render()}}

/* --- Exam simulation per KI course (Phase 7) ---
   A course's questions come from the modules whose kiCourses include it (plus a few non-module quiz topics).
   Questions are drawn in proportion to each module's share of the pool, answered without feedback, can be revisited
   and flagged, and are scored when the student submits or the time runs out. The running exam survives a reload. */
const EX_TOPIC_COURSES={agyideg:['1FY053','1FY056'],neuro:['1FY053','1FY056'],term:['1FY053']};
const exTopicCourses=t=>MODS[t]?(MODS[t].kiCourses||[]):(EX_TOPIC_COURSES[t]||[]);
const exPool=topics=>Q.filter(q=>topics.includes(q.topic));
function exCourseTopics(code){return [...new Set(Q.map(q=>q.topic))].filter(t=>exTopicCourses(t).includes(code))}
const exCourses=()=>KI.filter(c=>c.code&&exCourseTopics(c.code).length);
let exState=store.get('examRun',null)||{phase:'setup',course:null,topics:null,n:20,sec:60,pass:60};
const exSave=()=>store.set('examRun',exState.phase==='run'?exState:{phase:'setup',course:exState.course,topics:exState.topics,n:exState.n,sec:exState.sec,pass:exState.pass});
function exDraw(topics,n){ // stratified: each topic gets its share of n (at least one when n allows)
  const by={};exPool(topics).forEach(q=>(by[q.topic]=by[q.topic]||[]).push(q.id));
  const ts=Object.keys(by),tot=ts.reduce((a,t)=>a+by[t].length,0);n=Math.min(n,tot);
  const want={};let left=n;
  ts.forEach(t=>{want[t]=Math.min(by[t].length,Math.floor(n*by[t].length/tot));left-=want[t]});
  shuffle(ts).forEach(t=>{if(left>0&&want[t]===0&&by[t].length){want[t]++;left--}});
  while(left>0){const t=ts.filter(t=>want[t]<by[t].length).sort((a,b)=>(want[a]/by[a].length)-(want[b]/by[b].length))[0];if(!t)break;want[t]++;left--}
  return shuffle(ts.flatMap(t=>shuffle(by[t]).slice(0,want[t])));
}
function exStart(){
  const st=exState,ids=exDraw(st.topics,st.n),view={};
  ids.forEach(id=>{const q=getQ(id);if(q.type==='mc')view[id]=shuffle(q.opts.map((_,k)=>k));
    if(q.type==='order'){let o;do{o=shuffle(q.items.map((_,k)=>k))}while(o.every((v,k)=>v===k));view[id]=o}
    if(q.type==='match')view[id]=[shuffle([...new Set(q.rows.map(r=>r[1]))]),shuffle([...new Set(q.rows.map(r=>r[2]))])]});
  Object.assign(st,{phase:'run',ids,view,ans:{},flag:[],cur:0,start:Date.now(),limit:st.sec?ids.length*st.sec:0,graded:false});exSave();
}
function exAnswered(id){const a=exState.ans[id];if(a==null)return false;const q=getQ(id);
  if(q.type==='match')return q.rows.every((_,ri)=>a[ri]&&a[ri][0]&&a[ri][1]);return true}
function exCorrect(id){const q=getQ(id),a=exState.ans[id];if(a==null)return false;
  if(q.type==='mc'||q.type==='tf')return String(a)===String(q.a);
  if(q.type==='match')return q.rows.every((r,ri)=>a[ri]&&a[ri][0]===r[1]&&a[ri][1]===r[2]);
  if(q.type==='order')return a.every((v,k)=>v===k);return false}
function exSubmit(){
  const st=exState;if(st.phase!=='run')return;clearInterval(timerInt);
  const res=st.ids.map(exCorrect),ok=res.filter(Boolean).length,pct=Math.round(ok/st.ids.length*100);
  st.ids.forEach((id,k)=>grade(id,res[k]));
  const used=Math.round((Date.now()-st.start)/1000);
  Object.assign(st,{phase:'done',res,ok,pct,used});
  const h=store.get('exams',[]);h.unshift({d:Date.now(),c:st.course||'',n:st.ids.length,ok,pct,pass:st.pass,t:used});store.set('exams',h.slice(0,50));
  store.set('examRun',{phase:'setup',course:st.course,topics:st.topics,n:st.n,sec:st.sec,pass:st.pass});
}
const exFmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const exCourseName=code=>{const c=KI.find(x=>x.code===code);return c?`${c.code} ${c.name}`:u('Saját válogatás','Eget urval')};
function exSetup(){
  const st=exState,cs=exCourses();
  if(!st.course&&!st.topics){const pc=plan&&plan.course&&cs.find(c=>c.code===plan.course);st.course=(pc||cs[0]).code}
  if(!st.topics)st.topics=exCourseTopics(st.course);
  const pool=exPool(st.topics).length,hist=store.get('exams',[]);
  const allTopics=[...new Set(Q.map(q=>q.topic))].filter(t=>exTopicCourses(t).length);
  const opt=(id,vals,cur,lab)=>`<div class="seg" data-opt="${id}">${vals.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
  const total=Math.min(st.n,pool)*st.sec;
  return `<header class="page-head">${H1('Vizsgaszimuláció','Tentasimulering','examen simulatum')}
    <p class="muted">${u('Válassz KI-kurzust: a kérdések a kurzushoz tartozó modulokból jönnek, arányosan. Időre dolgozol, visszaléphetsz és megjelölhetsz kérdéseket; a megoldásokat és a modulonkénti eredményt a beadás után látod.','Välj en KI-kurs: frågorna kommer proportionellt från kursens moduler. Du skriver på tid, kan gå tillbaka och flagga frågor; lösningarna och resultatet per modul visas efter inlämning.')}</p></header>
  <section class="card stack"><h2>${lb('1. Kurzus','1. Kurs')}</h2>
    <div class="ex-courses">${cs.map(c=>{const n=exPool(exCourseTopics(c.code)).length;return `<button type="button" class="ex-course" data-c="${c.code}" aria-pressed="${st.course===c.code}">
      <span class="code">${c.code}</span><b>${esc(c.name)}</b><span class="small muted tnum">${u('Félév','Termin')} ${c.s} · ${String(c.hp).replace('.',',')} hp · ${n} ${u('kérdés','frågor')}</span></button>`}).join('')}
      <button type="button" class="ex-course" data-c="" aria-pressed="${!st.course}"><span class="code">+</span><b>${u('Saját válogatás','Eget urval')}</b><span class="small muted">${u('Modulok szabadon','Valfria moduler')}</span></button></div>
    <details class="ex-topics" ${st.course?'':'open'}><summary>${u('Modulok','Moduler')} · <span class="tnum">${st.topics.length}</span> ${u('kiválasztva','valda')} · <span class="tnum">${pool}</span> ${u('kérdés','frågor')}</summary>
      <div class="ex-tgrid">${allTopics.map(t=>`<label class="row small"><input type="checkbox" data-t="${t}" ${st.topics.includes(t)?'checked':''}> ${esc(topicName(t))} <span class="muted tnum">${Q.filter(q=>q.topic===t).length}</span></label>`).join('')}</div></details></section>
  <section class="card stack"><h2>${lb('2. Beállítások','2. Inställningar')}</h2>
    <div class="ex-opts"><div><span class="eyebrow">${u('Kérdések száma','Antal frågor')}</span>${opt('n',[[10,'10'],[20,'20'],[30,'30'],[40,'40']],st.n)}</div>
      <div><span class="eyebrow">${u('Idő kérdésenként','Tid per fråga')}</span>${opt('sec',[[45,'45 s'],[60,'60 s'],[90,'90 s'],[0,u('nincs limit','ingen gräns')]],st.sec)}</div>
      <div><span class="eyebrow">${u('Megfelelt határ','Gräns för godkänt')}</span>${opt('pass',[[50,'50 %'],[60,'60 %'],[70,'70 %']],st.pass)}</div></div>
    <p class="small muted">${u('A határ gyakorlási cél; a valódi vizsga követelményeit a kurzus értékelési kritériumai (betygskriterier) adják meg.','Gränsen är ett övningsmål; den riktiga tentans krav står i kursens betygskriterier.')}</p>
    <div class="row" style="gap:12px;align-items:center;flex-wrap:wrap"><button class="btn primary" id="exGo" ${pool?'':'disabled'}>${u('Vizsga indítása','Starta tentan')}</button>
      <span class="small muted tnum">${Math.min(st.n,pool)} ${u('kérdés','frågor')}${st.sec?` · ${exFmt(total)} ${u('perc','min')}`:''}</span></div></section>
  ${hist.length?`<section class="card stack"><h2>${lb('Korábbi vizsgák','Tidigare tentor')}</h2>${exTrend(hist)}<div class="tbl"><table class="ex-hist"><thead><tr><th>${u('Dátum','Datum')}</th><th>${u('Kurzus','Kurs')}</th><th>${u('Eredmény','Resultat')}</th><th>${u('Idő','Tid')}</th></tr></thead><tbody>
    ${hist.slice(0,10).map(h=>`<tr><td class="tnum">${new Date(h.d).toLocaleDateString(lang==='sv'?'sv-SE':'hu-HU')}</td><td>${esc(h.c||u('Saját','Eget'))}</td><td class="tnum"><span class="ex-pf ${h.pct>=h.pass?'ok':'no'}">${h.pct} %</span> ${h.ok}/${h.n}</td><td class="tnum">${exFmt(h.t)}</td></tr>`).join('')}</tbody></table></div></section>`:''}`;
}
function exTrend(hist){
  const h=hist.slice(0,12).reverse();if(h.length<2)return '';
  const W=320,H=70,x=i=>10+i*(W-20)/(h.length-1),y=p=>H-8-p/100*(H-16);
  return `<svg class="ex-trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="${u('Eredmények időrendben','Resultat över tid')}"><line class="ex-pass" x1="10" x2="${W-10}" y1="${y(h[h.length-1].pass)}" y2="${y(h[h.length-1].pass)}"/>
    <polyline points="${h.map((e,i)=>`${x(i)},${y(e.pct)}`).join(' ')}"/>${h.map((e,i)=>`<circle class="${e.pct>=e.pass?'ok':'no'}" cx="${x(i)}" cy="${y(e.pct)}" r="3.5"><title>${e.pct} %</title></circle>`).join('')}</svg>`;
}
function exQHtml(q,review){
  const st=exState,a=st.ans[q.id],svq=SV.q[q.id]||{},v=st.view[q.id];
  if(q.type==='mc')return `<div class="opts">${v.map((k,n)=>{const pick=String(a)===String(k),right=k===q.a,w=q.opts[k][1];
    return `<button class="opt${review?(right?' right':pick?' wrong':''):pick?' picked':''}" data-a="${k}" ${review?'disabled':''} aria-pressed="${pick}"><span class="k">${'ABCD'[n]}</span><span>${bi(q.opts[k][0],((svq.opts||[])[k]||[])[0])}${review&&pick&&!right&&w?`<span class="why">${lb('Miért nem:','Varför inte:')} ${bi(w,((svq.opts||[])[k]||[])[1])}</span>`:''}</span></button>`}).join('')}</div>`;
  if(q.type==='tf')return `<div class="opts">${[['true','I',bi('Igaz','Sant')],['false','H',bi('Hamis','Falskt')]].map(([k,l,t])=>{const pick=String(a)===k,right=String(q.a)===k;
    return `<button class="opt${review?(right?' right':pick?' wrong':''):pick?' picked':''}" data-a="${k}" ${review?'disabled':''} aria-pressed="${pick}"><span class="k">${l}</span><span>${t}</span></button>`}).join('')}</div>`;
  if(q.type==='match'){const heads=lang==='sv'?(svq.heads||(q.topic==='agyideg'?['NUMMER','UNGERSKA','SVENSKA']:['UNGERSKA','SVENSKA','LATIN'])):(q.heads||(q.topic==='agyideg'?['SORSZÁM','MAGYAR','SVENSKA']:['MAGYAR','SVENSKA','LATINA']));
    const sel=(ri,c,opts)=>{const cur=(a&&a[ri]&&a[ri][c])||'',good=cur===q.rows[ri][c+1];
      return review?`<span class="ex-mcell ${good?'right':'wrong'}">${esc(cur||'–')}${good?'':` <b>→ ${esc(q.rows[ri][c+1])}</b>`}</span>`
        :`<select data-r="${ri}" data-c="${c}" aria-label="${esc(q.rows[ri][0])} – ${heads[c+1]}"><option value="">${u('Válassz…','Välj…')}</option>${opts.map(o=>`<option ${o===cur?'selected':''}>${esc(o)}</option>`).join('')}</select>`};
    return `<div class="match"><span class="head">${heads[0]}</span><span class="head">${heads[1]}</span><span class="head c3">${heads[2]}</span>
      ${q.rows.map((r,ri)=>`<div class="fixed">${esc(r[0])}</div>${sel(ri,0,v[0])}<span class="c3">${sel(ri,1,v[1])}</span>`).join('')}</div>`}
  if(q.type==='order'){const o=a||v;
    return `<div class="order"><ol>${o.map((k,n)=>`<li data-k="${k}" class="${review?(k===n?'right':'wrong'):''}"><span class="lab">${bi(q.items[k],(svq.items||[])[k])}</span>${review?'':`<button class="icon-btn" data-mv="-1" data-i="${n}" aria-label="${u('Fel','Upp')}" ${n===0?'disabled':''}>${IC.up}</button><button class="icon-btn" data-mv="1" data-i="${n}" aria-label="${u('Le','Ned')}" ${n===o.length-1?'disabled':''}>${IC.down}</button>`}</li>`).join('')}</ol></div>
      ${review&&!o.every((v,k)=>v===k)?`<p class="small">${u('Helyes sorrend','Rätt ordning')}: ${q.items.map(x=>esc(x.split(' (')[0])).join(' → ')}</p>`:''}`}
  return '';
}
function exRun(){
  const st=exState,q=getQ(st.ids[st.cur]),svq=SV.q[q.id]||{},nA=st.ids.filter(exAnswered).length;
  return `<div class="mod-head"><span class="eyebrow">${u('Vizsgaszimuláció','Tentasimulering')} · ${esc(exCourseName(st.course))}</span>
    <div class="row" style="justify-content:space-between;gap:10px"><h1>${u('Kérdés','Fråga')} ${st.cur+1} / ${st.ids.length}</h1>${st.limit?`<span class="timer" id="exTimer"></span>`:''}</div>
    <div class="ex-nav" id="exNav">${st.ids.map((id,k)=>`<button type="button" data-go="${k}" class="${exAnswered(id)?'done':''}${st.flag.includes(id)?' flag':''}" aria-current="${k===st.cur}" aria-label="${u('Kérdés','Fråga')} ${k+1}">${k+1}</button>`).join('')}</div></div>
  <div class="card q-card" id="exCard"><div class="q-meta"><span class="chip">${topicName(q.topic)}</span><button class="btn ghost ex-flag" type="button" id="exFlag" aria-pressed="${st.flag.includes(q.id)}">${st.flag.includes(q.id)?u('Megjelölve ⚑','Flaggad ⚑'):u('Megjelölés későbbre','Flagga för senare')}</button></div>
    <div class="q-text">${bi(q.q,svq.q)}</div>${exQHtml(q,false)}</div>
  <div class="row ex-bar"><button class="btn" id="exPrev" ${st.cur?'':'disabled'}>← ${u('Előző','Föregående')}</button>
    ${st.cur<st.ids.length-1?`<button class="btn primary" id="exNext">${u('Következő','Nästa')} →</button>`:''}
    <span class="small muted tnum" style="margin-left:auto">${nA} / ${st.ids.length} ${u('megválaszolva','besvarade')}</span><button class="btn${st.cur===st.ids.length-1?' primary':''}" id="exSubmit">${u('Beadás','Lämna in')}</button></div>`;
}
function exDone(){
  const st=exState,passed=st.pct>=st.pass,by={};
  st.ids.forEach((id,k)=>{const t=getQ(id).topic;(by[t]=by[t]||[0,0])[1]++;if(st.res[k])by[t][0]++});
  const rows=Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);
  const wrong=st.ids.filter((_,k)=>!st.res[k]);
  return `<div class="mod-head"><span class="eyebrow">${u('Vizsgaszimuláció','Tentasimulering')} · ${esc(exCourseName(st.course))}</span>
    <div class="ex-score ${passed?'ok':'no'}"><b class="tnum">${st.pct} %</b><span>${passed?u('Megfelelt','Godkänt'):u('Nem felelt meg','Inte godkänt')} · ${st.ok} / ${st.ids.length} ${u('helyes','rätt')} · ${u('határ','gräns')} ${st.pass} % · ${u('idő','tid')} ${exFmt(st.used)}</span></div></div>
  <section class="card stack"><h2>${lb('Eredmény modulonként','Resultat per modul')}</h2><p class="small muted">${u('A leggyengébb modul van felül.','Den svagaste modulen står överst.')}</p>
    <div class="ex-bars">${rows.map(([t,[o,n]])=>`<div class="ex-brow"><a href="${MODS[t]?'#'+moduleRoute(t):'#kviz'}">${esc(topicName(t))}</a><span class="ex-bar-t"><i class="${o/n>=st.pass/100?'ok':'no'}" style="width:${Math.round(o/n*100)}%"></i></span><span class="tnum small">${o}/${n}</span></div>`).join('')}</div>
    <div class="row" style="gap:8px;flex-wrap:wrap">${wrong.length?`<button class="btn primary" id="exPractice">${u('Hibázott kérdések gyakorlása','Öva på felbesvarade frågor')} (${wrong.length})</button>`:''}<button class="btn" id="exNew">${u('Új vizsga','Ny tenta')}</button><a class="btn ghost" href="#haladas">${u('Haladás','Framsteg')}</a></div></section>
  <section class="stack"><h2>${lb('Megoldások','Lösningar')}</h2>${st.ids.map((id,k)=>{const q=getQ(id),svq=SV.q[id]||{},ok=st.res[k];
    return `<details class="card ex-rev ${ok?'ok':'no'}" ${ok?'':'open'}><summary><span class="ex-mark">${ok?'✓':'✗'}</span><span class="tnum muted">${k+1}.</span> <span>${bi(q.q,svq.q)}</span></summary>
      <div class="stack" style="margin-top:10px"><span class="chip">${topicName(q.topic)}</span>${exQHtml(q,true)}<div class="small ex-exp">${bi(q.exp,svq.exp)}</div>
      ${q.link&&q.link[1]&&SHEETS[q.link[1]]?`<a class="small" href="#a-${esc(q.link[1])}">${u('Adatlap','Faktablad')}: <span class="la">${esc(SHEETS[q.link[1]].la)}</span> →</a>`:''}</div></details>`}).join('')}</section>`;
}
function exStatsCard(){
  const h=store.get('exams',[]),last=h[0];
  return `<section class="card stack ex-stat"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><h2>${lb('Vizsgaszimulációk','Tentasimuleringar')}</h2><a class="btn" href="#vizsga">${h.length?u('Új vizsga','Ny tenta'):u('Első vizsga','Första tentan')} →</a></div>
    ${last?`<p class="small">${u('Utolsó','Senaste')}: <b>${esc(last.c||u('Saját válogatás','Eget urval'))}</b> · <span class="ex-pf ${last.pct>=last.pass?'ok':'no'}">${last.pct} %</span> · ${new Date(last.d).toLocaleDateString(lang==='sv'?'sv-SE':'hu-HU')} · ${h.length} ${u('vizsga összesen','tentor totalt')}</p>${exTrend(h)}`
      :`<p class="small muted">${u('Próbálj ki egy időre szóló vizsgát a KI-kurzusod kérdéseiből; az eredmények itt jelennek meg.','Prova en tenta på tid med frågor från din KI-kurs; resultaten visas här.')}</p>`}</section>`;
}
function viewExam(){
  const id=(location.hash||'').slice(1),code=id.startsWith('vizsga-')?id.slice(7):null;
  if(code&&exState.phase!=='run'){exState.phase='setup';exState.course=code;exState.topics=exCourseTopics(code)}
  if(exState.phase==='run'&&exState.limit&&Date.now()-exState.start>=exState.limit*1000)exSubmit();
  return exState.phase==='run'?exRun():exState.phase==='done'?exDone():exSetup();
}
function bindExam(){
  const st=exState;clearInterval(timerInt);
  if(st.phase==='setup'){
    document.querySelectorAll('.ex-course').forEach(b=>b.onclick=()=>{st.course=b.dataset.c||null;if(st.course)st.topics=exCourseTopics(st.course);exSave();render()});
    document.querySelectorAll('.ex-topics [data-t]').forEach(c=>c.onchange=()=>{st.topics=[...document.querySelectorAll('.ex-topics [data-t]:checked')].map(x=>x.dataset.t);st.course=null;exSave();const y=scrollY;render();scrollTo(0,y);const d=$('.ex-topics');if(d)d.open=true});
    document.querySelectorAll('[data-opt]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;st[g.dataset.opt]=+b.dataset.v;exSave();const y=scrollY;render();scrollTo(0,y)});
    $('#exGo').onclick=()=>{exStart();if(location.hash!=='#vizsga')location.hash='vizsga';else render();scrollTo(0,0)};
    return;
  }
  if(st.phase==='done'){
    const p=$('#exPractice');if(p)p.onclick=()=>{quizState=newQuiz(st.ids.filter((_,k)=>!st.res[k]),'gyak');location.hash='kviz'};
    $('#exNew').onclick=()=>{st.phase='setup';exSave();render();scrollTo(0,0)};
    return;
  }
  const q=getQ(st.ids[st.cur]),card=$('#exCard'),save=()=>{exSave();$('#exNav').querySelectorAll('[data-go]').forEach((b,k)=>b.classList.toggle('done',exAnswered(st.ids[k])))};
  const go=k=>{st.cur=k;exSave();render();scrollTo(0,0)};
  card.onclick=e=>{const b=e.target.closest('[data-a]');if(b){st.ans[q.id]=q.type==='mc'?+b.dataset.a:b.dataset.a;card.querySelectorAll('[data-a]').forEach(x=>{x.classList.toggle('picked',x===b);x.setAttribute('aria-pressed',x===b)});save();return}
    const m=e.target.closest('[data-mv]');if(m){const o=(st.ans[q.id]||st.view[q.id]).slice(),i=+m.dataset.i,j=i+(+m.dataset.mv);[o[i],o[j]]=[o[j],o[i]];st.ans[q.id]=o;save();render()}};
  card.onchange=e=>{const s=e.target.closest('select[data-r]');if(!s)return;const a=st.ans[q.id]||{};const r=+s.dataset.r;a[r]=a[r]||['',''];a[r][+s.dataset.c]=s.value;st.ans[q.id]=a;save()};
  $('#exFlag').onclick=()=>{const i=st.flag.indexOf(q.id);if(i<0)st.flag.push(q.id);else st.flag.splice(i,1);exSave();render()};
  $('#exNav').onclick=e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)};
  $('#exPrev').onclick=()=>go(st.cur-1);const nx=$('#exNext');if(nx)nx.onclick=()=>go(st.cur+1);
  $('#exSubmit').onclick=()=>{const open=st.ids.length-st.ids.filter(exAnswered).length,fl=st.flag.length;
    if((open||fl)&&!confirm(u(`${open} kérdés megválaszolatlan, ${fl} megjelölve. Biztosan beadod?`,`${open} frågor obesvarade, ${fl} flaggade. Vill du lämna in?`)))return;exSubmit();render();scrollTo(0,0)};
  const cur=$('#exNav [aria-current="true"]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'nearest'});
  if(st.limit){const tick=()=>{const el=$('#exTimer');if(!el||st.phase!=='run'){clearInterval(timerInt);return}const left=st.limit-Math.floor((Date.now()-st.start)/1000);
      if(left<=0){clearInterval(timerInt);exSubmit();render();scrollTo(0,0);return}el.textContent=exFmt(left);el.classList.toggle('low',left<=60)};tick();timerInt=setInterval(tick,1000)}
}

/* --- Stats --- */
function viewStats(){
  const rs=Q.map(q=>[q,srs[q.id]]).filter(x=>x[1]);
  const ok=rs.reduce((a,[,r])=>a+r.ok,0),no=rs.reduce((a,[,r])=>a+r.no,0);
  const topic=Object.entries(TOPICS).map(([k,l])=>{const t=rs.filter(([q])=>q.topic===k);const o=t.reduce((a,[,r])=>a+r.ok,0),w=t.reduce((a,[,r])=>a+r.no,0);return [topicName(k),o+w?Math.round(o/(o+w)*100):null,t.length,Q.filter(q=>q.topic===k).length]});
  const ranked=topic.filter(t=>t[1]!=null).sort((a,b)=>a[1]-b[1]);
  return `<div class="mod-head plate" data-wm="progressus">${H1('Haladás','Framsteg','progressus')}<p class="small"><a href="#ki-utvonal">${u('KI-kurzusútvonal (1FY26) →','KI-studieväg (1FY26) →')}</a></p></div>${planSettingsHtml()}${exStatsCard()}<div>
   ${srs._example?`<p class="note">${u('Példaadatok láthatók. Az első megválaszolt kérdés után a saját eredményeid jelennek meg.','Exempeldata visas. Efter din första besvarade fråga visas dina egna resultat.')}</p>`:''}</div>
   <div class="kpis">
    <div class="kpi"><span class="eyebrow">${u('Pontosság','Träffsäkerhet')}</span><b>${ok+no?Math.round(ok/(ok+no)*100):0}%</b><span class="small muted">${ok} ${u('helyes','rätt')}, ${no} ${u('hibás','fel')}</span></div>
    <div class="kpi"><span class="eyebrow">${u('Látott kérdések','Sedda frågor')}</span><b>${rs.length}<span class="muted" style="font-size:1rem"> / ${Q.length}</span></b></div>
    <div class="kpi"><span class="eyebrow">${u('Megszilárdult','Befästa')}</span><b>${rs.filter(([,r])=>r.box>=2).length}</b><span class="small muted">${u('emlékezeti stabilitás legalább 3 nap','minnesstabilitet minst 3 dagar')}</span></div>
    <div class="kpi"><span class="eyebrow">${u('Ma esedékes','Att repetera idag')}</span><b>${dueList().length}</b></div>
   </div>
   <section class="card stack"><h2>${lb('Témakörök','Ämnen')}</h2><div>${topic.map(([l,p,s,t])=>`<div class="topic-row"><span>${l}<br><span class="small muted">${s}/${t} ${u('kérdés látva','frågor sedda')}</span></span><div class="bar"><i style="width:${p??0}%;background:${p==null?'var(--surface-2)':p>=75?'var(--good)':p>=50?'var(--nerve)':'var(--bad)'}"></i></div><span class="tnum" style="text-align:right;font-weight:700">${p==null?'–':p+'%'}</span></div>`).join('')}</div>
    ${ranked.length?`<p class="small muted">${u('Fejlesztendő:','Att förbättra:')} <b>${ranked[0][0]}</b>${ranked.length>1?` · ${u('Legerősebb:','Starkast:')} <b>${ranked[ranked.length-1][0]}</b>`:''}</p>`:''}</section>
   <section class="card stack"><h2>${lb('Emlékezeti stabilitás','Minnesstabilitet')}</h2><p class="small muted">${u('Hány napig emlékszel biztosan (90%) az egyes kérdésekre. Az ütemező (FSRS) ehhez igazítja az ismétlést.','Hur många dagar du säkert (90 %) minns varje fråga. Schemaläggaren (FSRS) anpassar repetitionen efter det.')}</p><div class="sched">${['< 1','1–3','3–7','7–21','21+'].map((d,i)=>`<div><b>${rs.filter(([,r])=>r.box===i).length}</b><span class="small muted">${d} ${u('nap','dagar')}</span></div>`).join('')}</div></section>
   ${transferHtml()}
   <div class="row"><button class="btn" id="reset">${u('Előrehaladás törlése','Radera framsteg')}</button><span class="small muted" id="resetMsg"></span></div>`;
}
function bindStats(){
  bindPlanSettings();
  bindTransfer();
  const b=$('#reset');let armed=false;
  b.onclick=()=>{if(!armed){armed=true;b.textContent=u('Biztosan törlöd? Kattints újra','Är du säker? Klicka igen');$('#resetMsg').textContent=u('Ez a kvízeredményeket és a kedvenceket is törli ebben a böngészőben.','Detta raderar även quizresultat och favoriter i den här webbläsaren.');return}
    srs={};saveSrs();favs=new Set();store.set('favs',[]);render()};
}

/* ============================== ROOT MAP (dermatomes, myotomes, reflexes) ==============================
   Phase 2: interactive body map built on the ISNCSCI key sensory points and key muscles (content/segments.json).
   Modes: explore a root · lesion finder (mark findings, rank the roots) · practice (name the root). */
let SEGS=[],SEG_BY={};
const rmState={mode:'explore',sel:'C6',find:{s:{},m:{},r:{}},case:null,score:[0,0],answered:null};
const segRegion=r=>r[0]==='C'?'nerve':r[0]==='T'?'joint':r[0]==='L'?'muscle':'bone';
const RM_REFLEXES=['rx.bicipitalis','rx.brachioradialis','rx.tricipitalis','rx.patellaris','rx.tendinis-calcanei'];
// figure: viewer-left limb; the right half is mirrored. Front view: viewer-left = patient's right. Back view: viewer-left = patient's left.
const RM_OUTLINE=[[91,55],[90,66],[72,70],[61,76],[55,98],[49,146],[43,160],[35,230],[27,242],[24,268],[30,290],[39,293],[45,278],[45,244],[44,234],[54,164],[59,150],[66,104],[69,124],[73,168],[67,206],[67,262],[71,318],[71,352],[76,406],[70,428],[72,440],[86,442],[93,434],[92,406],[96,352],[98,316],[99,252],[100,230]];
function rmPath(){ // smooth closed outline: left half + mirrored right half (Catmull-Rom → cubic Bézier)
  const L=RM_OUTLINE,P=[...L,...L.slice(0,-1).reverse().map(([x,y])=>[200-x,y])].filter((p,i,a)=>i===0||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]),n=P.length;
  let d=`M${P[0][0]} ${P[0][1]}`;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
    d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0]} ${p2[1]}`}
  return d+'Z';
}
let RM_PATH='';
function rmFigure(back,plain){
  RM_PATH=RM_PATH||rmPath();
  const sel=!plain&&rmState.mode==='explore'&&SEG_BY[rmState.sel],band=sel&&/^T([3-9]|1[0-2])$/.test(sel.root)?sel.sensory.xy[1]:null,cid='rmclip'+(back?'b':'f');
  return `<defs><clipPath id="${cid}"><path d="${RM_PATH||rmPath()}"/></clipPath></defs><g class="rm-body"><path d="${RM_PATH}"/>${band!==null?`<rect class="rm-band ${segRegion(sel.root)}" clip-path="url(#${cid})" x="40" y="${band-6}" width="120" height="12"/>`:''}<ellipse cx="100" cy="32" rx="18" ry="22"/>
    ${back?'<path class="rm-line" d="M100 64 V206"/><path class="rm-line" d="M74 226 Q88 236 99 228 M101 228 Q112 236 126 226"/><path class="rm-line" d="M72 92 Q80 112 88 116 M128 92 Q120 112 112 116"/>'
      :'<path class="rm-line" d="M74 74 Q88 80 97 76 M103 76 Q112 80 126 74"/><circle class="rm-line" cx="100" cy="176" r="1.8"/><path class="rm-line" d="M74 200 Q86 212 98 226 M126 200 Q114 212 102 226"/>'}</g>`;
}
function rmPoints(back){
  const side=(x)=>back?(x<100?'L':'R'):(x<100?'R':'L');
  return SEGS.filter(s=>(s.sensory.view==='back')===back).map(s=>{
    const [x,y]=s.sensory.xy,xs=Math.abs(x-100)<4?[x]:[x,200-x];
    return xs.map(px=>{const sd=side(px),f=rmState.find.s[s.root+sd];
      const on=rmState.mode==='explore'?s.root===rmState.sel:rmState.mode==='practice'?rmCaseHas('s',s.root,sd):!!f;
      return `<g class="rm-pt ${segRegion(s.root)}${on?' on':''}${rmState.mode==='lesion'&&f?' bad':''}" data-root="${s.root}" data-side="${sd}" tabindex="0" role="button" aria-label="${s.root} ${sd}">
        ${on?`<circle class="rm-halo" cx="${px}" cy="${y}" r="13"/>`:''}<circle class="rm-hit" cx="${px}" cy="${y}" r="10"/><circle cx="${px}" cy="${y}" r="${on?5.5:4}"/>${rmState.mode==='practice'?'':`<text x="${px+(px<100?-8:8)}" y="${y+3.5}" text-anchor="${px<100?'end':'start'}">${s.root}</text>`}</g>`}).join('')}).join('');
}
function rmSvg(){
  const lab=(x,t)=>`<text class="rm-cap" x="${x}" y="470" text-anchor="middle">${esc(t)}</text>`;
  const sideL=(x,t)=>`<text class="rm-side" x="${x}" y="16" text-anchor="middle">${t}</text>`;
  const R=u('J','H'),L=u('B','V');
  return `<svg class="rm-svg" viewBox="0 0 430 480" role="img" aria-label="${u('Dermatóma-térkép elölről és hátulról','Dermatomkarta framifrån och bakifrån')}">
    <g>${rmFigure(false)}${rmPoints(false)}${sideL(18,R)}${sideL(182,L)}${lab(100,u('Elölről','Framifrån'))}</g>
    <g transform="translate(230 0)">${rmFigure(true)}${rmPoints(true)}${sideL(18,L)}${sideL(182,R)}${lab(100,u('Hátulról','Bakifrån'))}</g></svg>`;
}
function rmStrip(active,check){
  const grp=[['C',u('Nyaki','Cervikala')],['T',u('Háti','Torakala')],['L',u('Ágyéki','Lumbala')],['S',u('Keresztcsonti','Sakrala')]];
  return `<div class="rm-strip">${grp.map(([g,l])=>`<div class="rm-grp ${segRegion(g)}"><span class="eyebrow">${esc(l)}</span><div class="rm-roots">${SEGS.filter(s=>s.root[0]===g).map(s=>`<button type="button" data-root="${s.root}" aria-pressed="${active===s.root}" class="${check&&check[s.root]||''}">${s.root}</button>`).join('')}</div></div>`).join('')}</div>`;
}
const rmChip=id=>SHEETS[id]?`<a class="chip rm-chip" href="#a-${esc(id)}"><span class="la">${esc(SHEETS[id].la)}</span>${SHEETS[id].fields&&SHEETS[id].fields.segment?` <span class="seg-badge tnum">${esc(SHEETS[id].fields.segment.hu)}</span>`:''}</a>`:'';
function rmRootCard(s){
  const my=s.myotome;
  return `<div class="rm-card ${segRegion(s.root)}"><div class="row" style="gap:10px;align-items:center"><span class="rm-badge">${s.root}</span>
      <div><b>${u('Dermatóma','Dermatom')}</b><div class="muted">${bi(s.sensory.area.hu,s.sensory.area.sv)}</div></div></div>
    <dl class="rm-dl"><dt>${lb('Kulcs-érzőpont','Nyckelpunkt för sensibilitet')}</dt><dd>${bi(s.sensory.point.hu,s.sensory.point.sv)}</dd>
    ${my?`<dt>${lb(my.key?'Kulcsizom (myotóma)':'Myotóma','Nyckelmuskel (myotom)')}</dt><dd>${bi(my.text.hu,my.text.sv)}${my.muscles.length?`<div class="row rm-chips">${my.muscles.map(rmChip).join('')}</div>`:''}</dd>`:''}
    ${s.reflexes.length?`<dt>${lb('Reflex','Reflex')}</dt><dd><div class="row rm-chips">${s.reflexes.map(rmChip).join('')}</div></dd>`:''}</dl>
    ${draftBadge(s.id)}</div>`;
}
const draftBadge=id=>REVIEW[id]&&REVIEW[id].status!=='reviewed'?`<p class="small muted">${u('Vázlat · szakmai ellenőrzésre vár','Utkast · väntar på granskning')}</p>`:'';
// lesion finder: score each root by the findings it explains, per side
function rmRank(){
  const f=rmState.find,out=[];
  ['R','L'].forEach(sd=>SEGS.forEach(s=>{
    const why=[];let sc=0;
    if(f.s[s.root+sd]){sc+=2;why.push(u('érzés','sensibilitet'))}
    if(s.myotome&&s.myotome.key&&f.m[s.root+sd]){sc+=2;why.push(u('kulcsizom','nyckelmuskel'))}
    s.reflexes.forEach(x=>{if(f.r[x+sd]){sc+=1;why.push(SHEETS[x].la)}});
    if(sc)out.push({root:s.root,side:sd,sc,why});
  }));
  return out.sort((a,b)=>b.sc-a.sc).slice(0,4);
}
function rmCordLevel(sd){ // most caudal root with normal sensation when everything below is abnormal
  const marked=SEGS.map(s=>!!rmState.find.s[s.root+sd]);
  const first=marked.indexOf(true);if(first<1)return null;
  const below=marked.slice(first);if(below.length<4||below.filter(Boolean).length<below.length*0.8)return null;
  return SEGS[first-1].root;
}
function rmCaseHas(t,root,sd){const c=rmState.case;if(!c)return false;return c.side===sd&&(t==='s'?c.root===root:false)}
function rmNewCase(){
  const pool=SEGS.filter(s=>s.myotome&&s.myotome.key);
  const s=pool[Math.floor(Math.random()*pool.length)];
  rmState.case={root:s.root,side:Math.random()<.5?'R':'L'};rmState.answered=null;
}
function rmPanel(){
  const st=rmState,sideName=sd=>sd==='R'?u('jobb','höger'):u('bal','vänster');
  if(st.mode==='explore'){const s=SEG_BY[st.sel];return `${rmRootCard(s)}${s.myotome&&s.myotome.muscles.some(m=>MODEL_OF[m])?`<div id="rm3d">${v3dPanel(MODEL_OF[s.myotome.muscles.find(m=>MODEL_OF[m])],lb('Kulcsizom 3D-ben','Nyckelmuskel i 3D'))}</div>`:''}`}
  if(st.mode==='lesion'){
    const keys=SEGS.filter(s=>s.myotome&&s.myotome.key);
    const tog=(t,k,label)=>['R','L'].map(sd=>`<button type="button" class="rm-tog" data-t="${t}" data-k="${k}" data-side="${sd}" aria-pressed="${!!st.find[t][k+sd]}">${sd==='R'?u('J','H'):u('B','V')}</button>`).join('')+`<span>${label}</span>`;
    const rank=rmRank(),cord=['R','L'].map(sd=>[sd,rmCordLevel(sd)]).filter(x=>x[1]);
    return `<div class="stack"><p class="small muted">${u('Jelöld a leleteket: koppints a testtérképen a csökkent vagy hiányzó érzésű pontokra, és jelöld a gyenge kulcsizmokat és a csökkent reflexeket. A J/B gomb az oldal.','Markera fynden: tryck på kartans punkter med nedsatt eller upphävd sensibilitet och markera svaga nyckelmuskler och nedsatta reflexer. H/V är sidan.')}</p>
      <div><h3 class="eyebrow">${u('Gyenge kulcsizom','Svag nyckelmuskel')}</h3><div class="rm-togs">${keys.map(s=>`<div class="rm-togrow">${tog('m',s.root,`<b>${s.root}</b> ${esc(u(s.myotome.text.hu,s.myotome.text.sv).replace(/\s*\(.*\)$/,''))}`)}</div>`).join('')}</div></div>
      <div><h3 class="eyebrow">${u('Csökkent / hiányzó reflex','Nedsatt / utsläckt reflex')}</h3><div class="rm-togs">${RM_REFLEXES.map(x=>`<div class="rm-togrow">${tog('r',x,`<span class="la">${esc(SHEETS[x].la)}</span>`)}</div>`).join('')}</div></div>
      <div class="rm-result" role="status"><h3>${lb('Legvalószínűbb gyök','Mest sannolik rot')}</h3>
        ${cord.length?'':rank.length?`<ol>${rank.map((r,i)=>`<li${i?'':' class="top"'}><span class="rm-badge sm ${segRegion(r.root)}">${r.root}</span> ${sideName(r.side)} · <span class="small muted">${r.why.map(esc).join(', ')}</span> <button type="button" class="linkish" data-goto="${r.root}">${u('Megnézem','Visa')}</button></li>`).join('')}</ol>`:`<p class="small muted">${u('Még nincs jelölt lelet.','Inga fynd markerade än.')}</p>`}
        ${cord.map(([sd,l])=>`<p class="rm-cord">${u(`A ${sideName(sd)} oldalon egy szint alatt minden pont érintett: ez gerincvelői (nem gyöki) mintázat. Érző szint: <b>${l}</b> (a legalsó ép szegmens).`,`På ${sideName(sd)} sida är alla punkter under en nivå påverkade: ett ryggmärgsmönster, inte ett rotmönster. Sensorisk nivå: <b>${l}</b> (lägsta normala segment).`)}</p>`).join('')}
        <p class="small muted">${u('Egyszerűsített pontozás oktatási célra; a gyöki tünetek átfednek, a klinikai döntéshez teljes vizsgálat kell.','Förenklad poängsättning för undervisning; rotsymtom överlappar, och kliniska beslut kräver en fullständig undersökning.')}</p>
        <button type="button" class="btn ghost" id="rmClear">${u('Leletek törlése','Rensa fynd')}</button></div></div>`;
  }
  // practice
  if(!st.case)rmNewCase();
  const c=st.case,s=SEG_BY[c.root],sd=sideName(c.side);
  const rx=s.reflexes.filter(x=>RM_REFLEXES.includes(x));
  return `<div class="stack"><div class="rm-case"><span class="eyebrow">${u('Eset','Fall')} · ${st.score[0]}/${st.score[1]}</span>
      <p>${u(`Bal vagy jobb oldali gyöki tünetek. A ${sd} oldalon:`,`Rotsymtom på ena sidan. På ${sd} sida:`)}</p>
      <ul><li>${u('csökkent érzés a térképen jelölt ponton','nedsatt sensibilitet i punkten som är markerad på kartan')}</li>
      <li>${u('gyengeség','svaghet')}: ${bi(s.myotome.text.hu.replace(/\s*\(.*\)$/,''),s.myotome.text.sv.replace(/\s*\(.*\)$/,''))}</li>
      ${rx.length?`<li>${u('csökkent reflex','nedsatt reflex')}: <span class="la">${rx.map(x=>esc(SHEETS[x].la)).join(', ')}</span></li>`:''}</ul>
      <p><b>${u('Melyik gyök sérült? Válaszd ki lent.','Vilken rot är skadad? Välj nedan.')}</b></p></div>
    ${st.answered?`<div class="rm-fb ${st.answered===c.root?'good':'bad'}">${st.answered===c.root?u('Helyes!','Rätt!'):u(`Nem: ez ${c.root} volt.`,`Nej: det var ${c.root}.`)}</div>${rmRootCard(s)}<button type="button" class="btn primary" id="rmNext">${u('Következő eset','Nästa fall')}</button>`:''}</div>`;
}
function viewRootMap(){
  const modes=[['explore',u('Felfedezés','Utforska')],['lesion',u('Lézió-kereső','Lesionssökare')],['practice',u('Gyakorlás','Öva')]];
  const ans=rmState.mode==='practice'&&rmState.answered?{[rmState.case.root]:'ok',...(rmState.answered!==rmState.case.root?{[rmState.answered]:'no'}:{})}:null;
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Idegrendszer','Nervsystemet')),'tananyag'],[esc(u('Gyökök térképe','Rotkarta')),null]])}
  <header class="page-head mod-hero" style="--c:var(--nerve)"><span class="mod-ic">${REGION_IC.nervous}</span><div class="stack" style="gap:4px">${H1('Gyökök térképe: dermatóma, myotóma, reflex','Rotkarta: dermatom, myotom, reflex','dermatomata et myotomata')}
    <p class="muted">${u('Minden gerincvelői gyök kulcs-érzőpontja, kulcsizma és reflexe egy testtérképen. Válaszd ki a gyököt, keresd meg a léziót a leletekből, vagy gyakorolj.','Varje spinalrots nyckelpunkt för sensibilitet, nyckelmuskel och reflex på en kroppskarta. Välj en rot, hitta lesionen utifrån fynden eller öva.')}</p></div></header>
  <div class="tabs" role="tablist" id="rmModes">${modes.map(([k,l])=>`<button role="tab" data-mode="${k}" aria-selected="${rmState.mode===k}">${l}</button>`).join('')}</div>
  ${rmStrip(rmState.mode==='explore'?rmState.sel:null,ans)}
  <div class="rm-grid"><section class="card rm-map">${rmSvg()}<p class="small muted">${bi(BUNDLE.segments.source.hu,BUNDLE.segments.source.sv)}</p></section>
    <section class="card rm-side" id="rmPanel">${rmPanel()}</section></div>`;
}
let rm3dModel=null;
function bindRootMap(){
  const st=rmState,rer=()=>{const y=scrollY;render();scrollTo(0,y)};
  $('#rmModes').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;st.mode=b.dataset.mode;rer()};
  document.querySelectorAll('.rm-strip [data-root]').forEach(b=>b.onclick=()=>{
    if(st.mode==='practice'){if(st.answered)return;st.answered=b.dataset.root;st.score[1]++;if(st.answered===st.case.root)st.score[0]++;rer();return}
    st.mode='explore';st.sel=b.dataset.root;rer()});
  const pick=g=>{const r=g.dataset.root,sd=g.dataset.side;
    if(st.mode==='explore'){st.sel=r;rer()}
    else if(st.mode==='lesion'){const k=r+sd;st.find.s[k]?delete st.find.s[k]:st.find.s[k]=1;rer()}};
  document.querySelectorAll('.rm-pt').forEach(g=>{g.onclick=()=>pick(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g)}}});
  document.querySelectorAll('.rm-tog').forEach(b=>b.onclick=()=>{const t=b.dataset.t,k=b.dataset.k+b.dataset.side;st.find[t][k]?delete st.find[t][k]:st.find[t][k]=1;rer()});
  const cl=$('#rmClear');if(cl)cl.onclick=()=>{st.find={s:{},m:{},r:{}};rer()};
  document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{st.mode='explore';st.sel=b.dataset.goto;rer()});
  const nx=$('#rmNext');if(nx)nx.onclick=()=>{rmNewCase();rer()};
  const box=$('#rm3d');
  if(box){const s=SEG_BY[st.sel],ms=s.myotome.muscles.filter(m=>MODEL_OF[m]),m=MODEL_OF[ms[0]];
    mount3d(box,null,{model:m,sel:ms.filter(x=>MODEL_OF[x]===m),label:`${s.root} · ${ms.map(x=>SHEETS[x].la).join(', ')}`})}
}

/* ============================== LESION SIMULATOR ==============================
   Phase 2: pick a lesion (content/lesions.json) with side and level; a simple deficit model shows the cut tracts
   on a neuraxis diagram and the deficits on the root-map body figure. Modalities: m = motor (umn/lmn),
   dc = vibration and position sense (dorsal columns), st = pain and temperature (spinothalamic). 0 normal, 1 reduced, 2 lost. */
let LESIONS=[],LZ_BY={};
const lzState={mode:'sim',id:'lz.hemisectio',side:'R',level:'T10',layer:'m',case:null,answered:null,score:[0,0]};
const opp=s=>s==='R'?'L':'R';
const segIdx=r=>SEGS.findIndex(s=>s.root===r);
function lzModel(z,side,level){
  const D={R:{},L:{},face:{R:{},L:{}}},n=SEGS.length,ix=level?segIdx(level):-1;
  const put=(sd,i,k,v,mt)=>{const r=SEGS[i].root,o=D[sd][r]||(D[sd][r]={m:0,dc:0,st:0});if(v>o[k]){o[k]=v;if(k==='m')o.mt=mt}};
  const range=(a,b,f)=>{for(let i=Math.max(0,a);i<=Math.min(n-1,b);i++)f(i)};
  const arm=[0,segIdx('T2')],trunk=[segIdx('T3'),segIdx('T12')],leg=[segIdx('L1'),n-1];
  const both=f=>['R','L'].forEach(f);
  switch(z.model){
    case 'cortex-arm':{const c=opp(side);range(...arm,i=>{put(c,i,'m',2,'umn');put(c,i,'dc',2);put(c,i,'st',1)});range(...leg,i=>put(c,i,'m',1,'umn'));Object.assign(D.face[c],{m:2,st:1,dc:1});break}
    case 'cortex-leg':{const c=opp(side);range(...leg,i=>{put(c,i,'m',2,'umn');put(c,i,'dc',2);put(c,i,'st',1)});break}
    case 'capsule':{const c=opp(side);range(0,n-1,i=>{put(c,i,'m',2,'umn');put(c,i,'dc',1);put(c,i,'st',1)});Object.assign(D.face[c],{m:2,st:1,dc:1});break}
    case 'wallenberg':range(0,n-1,i=>put(opp(side),i,'st',2));Object.assign(D.face[side],{st:2});break;
    case 'medial-medulla':range(0,n-1,i=>{put(opp(side),i,'m',2,'umn');put(opp(side),i,'dc',2)});break;
    case 'hemisection':range(ix,ix,i=>{put(side,i,'m',2,'lmn');put(side,i,'dc',2);put(side,i,'st',2)});
      range(ix+1,n-1,i=>{put(side,i,'m',2,'umn');put(side,i,'dc',2)});range(ix+2,n-1,i=>put(opp(side),i,'st',2));break;
    case 'complete':both(sd=>{range(ix,ix,i=>{put(sd,i,'m',2,'lmn');put(sd,i,'dc',2);put(sd,i,'st',2)});range(ix+1,n-1,i=>{put(sd,i,'m',2,'umn');put(sd,i,'dc',2);put(sd,i,'st',2)})});break;
    case 'anterior':both(sd=>{range(ix,ix,i=>{put(sd,i,'m',2,'lmn');put(sd,i,'st',2)});range(ix+1,n-1,i=>{put(sd,i,'m',2,'umn');put(sd,i,'st',2)})});break;
    case 'posterior':both(sd=>range(ix,n-1,i=>put(sd,i,'dc',2)));break;
    case 'central':both(sd=>range(ix,ix+3,i=>{put(sd,i,'st',2);put(sd,i,'m',1,'lmn')}));break;
    case 'root':{const s=SEG_BY[level];put(side,ix,'dc',1);put(side,ix,'st',1);if(s.myotome&&s.myotome.key)put(side,ix,'m',1,'lmn');break}
    case 'cauda':both(sd=>{range(segIdx('L2'),segIdx('L4'),i=>{put(sd,i,'m',1,'lmn');put(sd,i,'st',1);put(sd,i,'dc',1)});
      range(segIdx('L5'),segIdx('S1'),i=>{put(sd,i,'m',2,'lmn');put(sd,i,'st',1);put(sd,i,'dc',1)});range(segIdx('S2'),n-1,i=>{put(sd,i,'st',2);put(sd,i,'dc',2)})});break;
  }
  return D;
}
const LZ_REFLEX=[['rx.bicipitalis',['C5']],['rx.brachioradialis',['C6']],['rx.tricipitalis',['C7']],['rx.patellaris',['L3','L4']],['rx.tendinis-calcanei',['S1']]];
function lzSigns(D,sd){
  const rs=Object.values(D[sd]),umn=rs.some(r=>r.m&&r.mt==='umn'),lmn=rs.some(r=>r.m&&r.mt==='lmn');
  const at=root=>D[sd][root]||{};
  const refl=LZ_REFLEX.map(([id,roots])=>[id,roots.some(r=>at(r).m&&at(r).mt==='lmn')?'down':roots.some(r=>at(r).m&&at(r).mt==='umn')?'up':'norm']);
  return {umn,lmn,refl,babinski:at('S1').mt==='umn'&&at('S1').m>0,hoffmann:at('C8').mt==='umn'&&at('C8').m>0};
}
// neuraxis diagram (coronal schematic, seen from the front: the patient's right is on the viewer's left)
const NX_Y=i=>212+i*12.4;
function nxTracts(){ // tracts serving the patient's RIGHT body; the left body is mirrored (x → 300 − x)
  return {m:[[212,48],[176,100],[166,130],[164,175],[160,196],[136,210],[136,560]],
    dc:[[147,560],[147,196],[156,188],[158,150],[166,112],[198,64]],
    st:[[141,560],[141,548],[159,536],[159,205],[161,175],[164,140],[170,114],[206,74]]};
}
function nxShape(z,side,level){
  const L=side==='R',ix=level?segIdx(level):0,y=NX_Y(ix);
  switch(z.model){
    case 'cortex-arm':return {c:[L?82:218,56,17]};
    case 'cortex-leg':return {c:[L?134:166,26,12]};
    case 'capsule':return {c:[L?124:176,100,9]};
    case 'wallenberg':return {c:[L?134:166,190,6]};
    case 'medial-medulla':return {c:[L?146:154,192,5]};
    case 'hemisection':return {r:[L?130:150,y-5,20,10]};
    case 'complete':return {r:[130,y-5,40,10]};
    case 'anterior':return {r:[130,y-5,15,10],r2:[155,y-5,15,10]};
    case 'posterior':return {r:[144,y-5,12,10]};
    case 'central':return {r:[139,y-4,22,NX_Y(ix+3)-y+8]};
    case 'root':return {c:[L?117:183,y,6]};
    case 'cauda':return {r:[128,566,44,30]};
  }
  return {};
}
// which tracts a lesion interrupts, from the anatomy (not from the drawing): k-rb / k-lb = tract k serving the right / left body
function nxCuts(z,side){
  const S=side==='R'?'rb':'lb',O=side==='R'?'lb':'rb',all=b=>['m','dc','st'].map(k=>k+'-'+b);
  switch(z.model){
    case 'cortex-arm':case 'cortex-leg':case 'capsule':return all(O);
    case 'wallenberg':return ['st-'+O];
    case 'medial-medulla':return ['m-'+O,'dc-'+O];
    case 'hemisection':return ['m-'+S,'dc-'+S,'st-'+O];
    case 'complete':return [...all('rb'),...all('lb')];
    case 'anterior':return ['m-rb','st-rb','m-lb','st-lb'];
    case 'posterior':return ['dc-rb','dc-lb'];
    case 'central':return ['st-rb','st-lb'];
  }
  return [];
}
function nxSvg(z,side,level,hide){
  const T=nxTracts(),mir=p=>p.map(([x,y])=>[300-x,y]),sh=hide?{}:nxShape(z,side,level);
  const cuts=hide?[]:nxCuts(z,side),line=(pts,k,body)=>{const cut=cuts.includes(k+'-'+body);
    return `<polyline class="nx-tr ${k} ${body}${cut?' cut':''}" points="${pts.map(p=>p.join(',')).join(' ')}"/>`};
  const ticks=SEGS.map((s,i)=>/^(C2|C5|C8|T1|T6|T12|L1|L5|S1|S4-5)$/.test(s.root)?`<line class="nx-tick" x1="126" x2="130" y1="${NX_Y(i)}" y2="${NX_Y(i)}"/><text class="nx-lv" x="122" y="${NX_Y(i)+3}" text-anchor="end">${s.root}</text>`:'').join('');
  const mark=sh.c?`<circle class="nx-les" cx="${sh.c[0]}" cy="${sh.c[1]}" r="${sh.c[2]}"/>`:sh.r?[sh.r,sh.r2].filter(Boolean).map(r=>`<rect class="nx-les" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="2"/>`).join(''):'';
  const lab=(x,y,t)=>`<text class="nx-lab" x="${x}" y="${y}">${t}</text>`;
  return `<svg class="nx-svg" viewBox="0 0 300 610" role="img" aria-label="${u('A pályák sémája','Banornas schema')}">
    <g class="nx-anat"><ellipse cx="96" cy="60" rx="58" ry="44"/><ellipse cx="204" cy="60" rx="58" ry="44"/>
      <ellipse class="nx-th" cx="138" cy="110" rx="12" ry="8"/><ellipse class="nx-th" cx="162" cy="110" rx="12" ry="8"/>
      <path d="M126 122 H174 L176 146 Q186 160 176 176 L170 206 H130 L124 176 Q114 160 124 146 Z"/>
      <rect x="130" y="204" width="40" height="358" rx="14"/>
      <path class="nx-cauda" d="M140 560 L130 600 M146 560 L142 602 M150 560 L150 604 M154 560 L158 602 M160 560 L170 600"/></g>
    ${lab(236,118,'thalamus')}${lab(186,134,'mesencephalon')}${lab(192,162,'pons')}${lab(182,192,'medulla obl.')}${lab(178,250,'medulla spinalis')}${lab(176,594,'cauda equina')}
    <text class="nx-side" x="40" y="14">${u('J','H')}</text><text class="nx-side" x="252" y="14">${u('B','V')}</text>
    ${ticks}
    ${['m','dc','st'].map(k=>line(mir(T[k]),k,'lb')).join('')}${['m','dc','st'].map(k=>line(T[k],k,'rb')).join('')}
    ${mark}</svg>`;
}
const LZ_LAYERS=[['m',()=>u('Mozgás','Motorik')],['dc',()=>u('Vibráció, helyzetérzés','Vibration, lägessinne')],['st',()=>u('Fájdalom, hőérzés','Smärta, temperatur')]];
function lzBody(D,layer){
  const pts=back=>{const side=x=>back?(x<100?'L':'R'):(x<100?'R':'L');
    let face='';if(!back)face=['R','L'].map(sd=>{const v=(D.face[sd]||{})[layer]||0,x=sd==='R'?91:109;return `<g class="lz-pt v${v}"><circle cx="${x}" cy="38" r="${v?6:3.5}"/></g>`}).join('');
    return face+SEGS.filter(s=>(s.sensory.view==='back')===back).map(s=>{const [x,y]=s.sensory.xy,xs=Math.abs(x-100)<4?[x]:[x,200-x];
      return xs.map(px=>{const r=D[side(px)][s.root]||{},v=r[layer]||0;
        return `<g class="lz-pt v${v}${layer==='m'&&v?' '+r.mt:''}"><title>${s.root} ${side(px)}</title><circle cx="${px}" cy="${y}" r="${v?6:3.5}"/></g>`}).join('')}).join('')};
  const lab=(x,t)=>`<text class="rm-cap" x="${x}" y="470" text-anchor="middle">${esc(t)}</text>`,sl=(x,t)=>`<text class="rm-side" x="${x}" y="16" text-anchor="middle">${t}</text>`;
  return `<svg class="rm-svg lz-body" viewBox="0 0 430 480" role="img" aria-label="${u('A kiesések a testen','Bortfallen på kroppen')}">
    <g>${rmFigure(false,true)}${pts(false)}${sl(18,u('J','H'))}${sl(182,u('B','V'))}${lab(100,u('Elölről','Framifrån'))}</g>
    <g transform="translate(230 0)">${rmFigure(true,true)}${pts(true)}${sl(18,u('B','V'))}${sl(182,u('J','H'))}${lab(100,u('Hátulról','Bakifrån'))}</g></svg>`;
}
function lzSignsHtml(D){
  const arrow={up:['↑',u('fokozott','stegrad')],down:['↓',u('csökkent','nedsatt')],norm:['–',u('ép','normal')]};
  const S={R:lzSigns(D,'R'),L:lzSigns(D,'L')};
  const tone=s=>s.umn?`<span class="lz-ar up">↑</span> ${u('spasztikus','spastisk')}`:s.lmn?`<span class="lz-ar down">↓</span> ${u('petyhüdt','slapp')}`:u('ép','normal');
  const yn=b=>b?`<b class="lz-pos">${u('pozitív','positivt')}</b>`:u('negatív','negativt');
  const row=(l,f)=>`<tr><th>${l}</th><td>${f(S.R)}</td><td>${f(S.L)}</td></tr>`;
  return `<div class="tbl"><table class="lz-signs"><thead><tr><th></th><th>${u('Jobb','Höger')}</th><th>${u('Bal','Vänster')}</th></tr></thead><tbody>
    ${row(u('Tónus','Tonus'),tone)}
    ${LZ_REFLEX.map(([id],j)=>row(`<a class="la" href="#a-${id}">${esc(SHEETS[id].la.replace(/^reflexus /,''))}</a>`,s=>{const a=arrow[s.refl[j][1]];return `<span class="lz-ar ${s.refl[j][1]}" title="${esc(a[1])}">${a[0]}</span>`})).join('')}
    ${row(`<a href="#a-rx.babinski">Babinski</a>`,s=>yn(s.babinski))}${row(`<a href="#a-rx.hoffmann">Hoffmann</a>`,s=>yn(s.hoffmann))}</tbody></table></div>`+(S.R.umn||S.L.umn?`<p class="small muted">${u('Centrális bénulásnál az akut szakban (spinális sokk) a tónus és a reflexek csökkentek is lehetnek; a spaszticitás napok–hetek alatt alakul ki.','Vid central förlamning kan tonus och reflexer vara nedsatta i akutskedet (spinal chock); spasticiteten utvecklas under dagar–veckor.')}</p>`:'');
}
function lzPicker(sel,practice){
  const G=[['brain',u('Agy','Hjärna')],['brainstem',u('Agytörzs','Hjärnstam')],['cord',u('Gerincvelő','Ryggmärg')],['peripheral',u('Gyök, cauda','Rot, cauda')]];
  const ans=practice&&lzState.answered;
  return `<div class="lz-pick">${G.map(([g,l])=>`<div class="lz-grp"><span class="eyebrow">${esc(l)}</span><div class="lz-chips">${LESIONS.filter(z=>z.group===g).map(z=>{
    const cls=ans?(z.id===lzState.case.id?' ok':z.id===ans?' no':''):'';
    return `<button type="button" data-lz="${z.id}" aria-pressed="${!practice&&sel===z.id}" class="${cls}">${esc(lang==='la'?z.name.la:u(z.name.hu,z.name.sv))}</button>`}).join('')}</div></div>`).join('')}</div>`;
}
function lzNewCase(){const z=LESIONS[Math.floor(Math.random()*LESIONS.length)];lzState.case={id:z.id,side:Math.random()<.5?'R':'L',level:z.levels?z.levels[Math.floor(Math.random()*z.levels.length)]:null};lzState.answered=null}
function viewLesion(){
  const st=lzState,prac=st.mode==='practice';
  if(prac&&!st.case)lzNewCase();
  const id=prac?st.case.id:st.id,z=LZ_BY[id],side=prac?st.case.side:st.side;
  let level=prac?st.case.level:st.level;if(z.levels&&!z.levels.includes(level))level=z.levels[Math.floor(z.levels.length/2)];if(!z.levels)level=null;
  if(!prac)st.level=level||st.level;
  const D=lzModel(z,side,level),reveal=!prac||st.answered;
  const ctrl=prac?'':`<div class="row lz-ctrl">${z.needsSide?`<div class="seg" id="lzSide">${[['R',u('Jobb oldal','Höger sida')],['L',u('Bal oldal','Vänster sida')]].map(([k,l])=>`<button data-side="${k}" aria-pressed="${side===k}">${l}</button>`).join('')}</div>`:''}
    ${z.levels?`<label class="lz-lv">${u('Szint','Nivå')} <select id="lzLevel">${z.levels.map(l=>`<option ${l===level?'selected':''}>${l}</option>`).join('')}</select></label>`:''}</div>`;
  const info=reveal?`<div class="stack lz-info"><h2>${lang==='la'?`<span class="la">${esc(z.name.la)}</span>`:bi(z.name.hu,z.name.sv)}${z.needsSide?` <span class="chip">${side==='R'?u('jobb','höger'):u('bal','vänster')}</span>`:''}${level?` <span class="seg-badge tnum">${level}</span>`:''}</h2>
      ${lang!=='la'?`<p class="small muted la">${esc(z.name.la)}</p>`:''}<p>${bi(z.summary.hu,z.summary.sv)}</p>
      <ul class="lz-notes">${z.notes.map(n=>`<li>${bi(n.hu,n.sv)}</li>`).join('')}</ul>
      <p class="small"><b>${u('Gyakori okok','Vanliga orsaker')}:</b> ${bi(z.causes.hu,z.causes.sv)}</p>
      <div class="row rm-chips">${z.links.map(rmChip).join('')}${z.model==='root'?`<a class="chip rm-chip" href="#gyokterkep">${u('Gyökök térképe','Rotkarta')} →</a>`:''}</div>${draftBadge(z.id)}</div>`
    :`<div class="rm-case"><span class="eyebrow">${u('Eset','Fall')} · ${st.score[0]}/${st.score[1]}</span><p><b>${u('Nézd meg a kieséseket és a jeleket, majd válaszd ki a lézió típusát fent.','Titta på bortfallen och tecknen och välj sedan lesionstyp ovan.')}</b></p></div>`;
  const fb=prac&&st.answered?`<div class="rm-fb ${st.answered===st.case.id?'good':'bad'}">${st.answered===st.case.id?u('Helyes!','Rätt!'):u('Nem talált.','Fel.')}</div><button type="button" class="btn primary" id="lzNext">${u('Következő eset','Nästa fall')}</button>`:'';
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Idegrendszer','Nervsystemet')),'tananyag'],[esc(u('Lézió-szimulátor','Lesionssimulator')),null]])}
  <header class="page-head mod-hero" style="--c:var(--nerve)"><span class="mod-ic">${REGION_IC.nervous}</span><div class="stack" style="gap:4px">${H1('Lézió-szimulátor','Lesionssimulator','simulatio laesionum')}
    <p class="muted">${u('Válassz sérülést, oldalt és szintet: a pályasémán látod, mely pályák szakadnak meg, a testtérképen pedig a mozgás- és érzéskiesést, mellette a tónust és a reflexeket.','Välj skada, sida och nivå: banschemat visar vilka banor som avbryts och kroppskartan visar bortfallet av motorik och känsel, med tonus och reflexer.')}</p></div></header>
  <div class="tabs" role="tablist" id="lzModes">${[['sim',u('Szimuláció','Simulering')],['practice',u('Gyakorlás','Öva')]].map(([k,l])=>`<button role="tab" data-mode="${k}" aria-selected="${st.mode===k}">${l}</button>`).join('')}</div>
  ${lzPicker(id,prac)}${ctrl}
  <div class="lz-grid">
    <section class="card lz-nx"><h3 class="eyebrow">${u('Pályák','Banor')}</h3>${nxSvg(z,side,level,!reveal)}
      <div class="lz-legend small"><span><i class="m"></i>${u('corticospinalis (mozgás)','kortikospinal (motorik)')}</span><span><i class="dc"></i>${u('hátsó kötél (vibráció, helyzet)','bakstrång (vibration, läge)')}</span><span><i class="st"></i>${u('spinothalamicus (fájdalom, hő)','spinotalamisk (smärta, temp.)')}</span><span><i class="cutk"></i>${u('megszakadt','avbruten')}</span></div>
      <p class="small muted">${u('Erős vonal: a jobb testfél pályái, halvány: a bal testfélé.','Kraftig linje: banor för höger kroppshalva, ljus: för vänster.')}</p></section>
    <section class="card lz-bodyc"><div class="seg lz-layers" id="lzLayer">${LZ_LAYERS.map(([k,l])=>`<button data-layer="${k}" aria-pressed="${st.layer===k}">${l()}</button>`).join('')}</div>
      ${lzBody(D,st.layer)}<div class="lz-legend small"><span><i class="v2"></i>${u('kiesett','bortfallen')}</span><span><i class="v1"></i>${u('csökkent','nedsatt')}</span>${st.layer==='m'?`<span><i class="umn"></i>${u('centrális (UMN)','central (UMN)')}</span><span><i class="lmn"></i>${u('perifériás (LMN)','perifer (LMN)')}</span>`:''}</div>
      ${lzSignsHtml(D)}</section>
    <section class="card lz-side">${info}${fb}</section></div>
  <p class="small muted">${u('Egyszerűsített oktatási modell: a valódi sérülések ritkán ennyire tiszták, és a tünetek az időben változnak.','Förenklad undervisningsmodell: verkliga skador är sällan så renodlade, och symtomen förändras över tid.')}</p>`;
}
function bindLesion(){
  const st=lzState,rer=()=>{const y=scrollY;render();scrollTo(0,y)};
  $('#lzModes').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;st.mode=b.dataset.mode;rer()};
  document.querySelectorAll('[data-lz]').forEach(b=>b.onclick=()=>{
    if(st.mode==='practice'){if(st.answered)return;st.answered=b.dataset.lz;st.score[1]++;if(st.answered===st.case.id)st.score[0]++;rer();return}
    st.id=b.dataset.lz;rer()});
  const sd=$('#lzSide');if(sd)sd.onclick=e=>{const b=e.target.closest('[data-side]');if(b){st.side=b.dataset.side;rer()}};
  const lv=$('#lzLevel');if(lv)lv.onchange=()=>{st.level=lv.value;rer()};
  $('#lzLayer').onclick=e=>{const b=e.target.closest('[data-layer]');if(b){st.layer=b.dataset.layer;rer()}};
  const nx=$('#lzNext');if(nx)nx.onclick=()=>{lzNewCase();rer()};
}

/* ============================== TORQUE AND LEVER CALCULATOR (Phase 4) ==============================
   A segment rotates about a joint; external moments = Σ m·g·d·sin φ (φ = angle of the segment from hanging straight down).
   The muscle moment arm is computed from the origin–insertion geometry (elbow) or fixed (patella pulley, deltoid). */
const G=9.81;
const fmt=(x,k=1)=>(Math.round(x*10**k)/10**k).toFixed(k).replace('.',',');
const TQ_SC={
  elbow:{hu:'Könyökhajlítás súlyzóval',sv:'Armbågsflexion med hantel',la:'flexio cubiti – m. biceps brachii',muscle:'m.biceps-brachii',
    fixed:'up',len:35,load:{m:5,d:32},seg:{m:1.6,d:15},ins:4.5,orig:28,phi:90,min:10,max:150,s:5,
    angleLabel:()=>u('Könyökhajlítás','Armbågsflexion'),angle:p=>p,seg_hu:'alkar és kéz',seg_sv:'underarm och hand',mName:'m. biceps brachii'},
  knee:{hu:'Ülő térdfeszítés bokasúllyal',sv:'Sittande knäextension med viktmanschett',la:'extensio genus – m. quadriceps femoris',muscle:'m.rectus-femoris',
    fixed:'left',len:44,load:{m:3,d:40},seg:{m:4.6,d:20},arm:4.5,armAlt:3.0,phi:60,min:0,max:90,s:4,
    angleLabel:()=>u('Térdhajlítás','Knäflexion'),angle:p=>90-p,seg_hu:'lábszár és lábfej',seg_sv:'underben och fot',mName:'m. quadriceps femoris'},
  shoulder:{hu:'Vállabdukció egyenes karral',sv:'Axelabduktion med rak arm',la:'abductio humeri – m. deltoideus',muscle:'m.deltoideus',
    fixed:'up',len:62,load:{m:1,d:60},seg:{m:3.6,d:30},arm:3.0,phi:90,min:0,max:170,s:3.0,
    angleLabel:()=>u('Vállabdukció','Axelabduktion'),angle:p=>p,seg_hu:'teljes felső végtag',seg_sv:'hela övre extremiteten',mName:'m. deltoideus'}
};
const tqState={sc:'elbow',v:{},patella:true,prob:null,input:'',checked:false,pscore:[0,0]};
function tqVals(){const sc=TQ_SC[tqState.sc],v=tqState.v[tqState.sc]||(tqState.v[tqState.sc]={phi:sc.phi,m:sc.load.m,d:sc.load.d});return [sc,v]}
// geometry in cm, pivot at the origin, y downward
function tqCalc(sc,v,phi=v.phi){
  const r=phi*Math.PI/180,dir=[Math.sin(r),Math.cos(r)];
  const mL=v.m*G*(v.d/100)*Math.sin(r),mS=sc.seg.m*G*(sc.seg.d/100)*Math.sin(r);
  let arm,O,I;
  if(sc.ins){I=[dir[0]*sc.ins,dir[1]*sc.ins];O=[0,-sc.orig];const dx=O[0]-I[0],dy=O[1]-I[1];arm=Math.abs(dx*(0-I[1])-dy*(0-I[0]))/Math.hypot(dx,dy)}
  else arm=sc===TQ_SC.knee&&!tqState.patella?sc.armAlt:sc.arm;
  const M=mL+mS,F=arm>0.05?M/(arm/100):Infinity;
  return {dir,mL,mS,M,arm,F,O,I,ma:arm/v.d};
}
function tqSvg(sc,v,c){
  const W=460,H=400,P=sc.fixed==='left'?[236,130]:[196,175],s=sc.s,pt=a=>[P[0]+a[0]*s,P[1]+a[1]*s];
  const fixedEnd=sc.fixed==='left'?[P[0]-45*s>20?P[0]-45*s:20,P[1]]:[P[0],P[1]-Math.min(sc.orig||30,30)*s-10];
  const end=pt([c.dir[0]*sc.len,c.dir[1]*sc.len]),L=pt([c.dir[0]*v.d,c.dir[1]*v.d]),S=pt([c.dir[0]*sc.seg.d,c.dir[1]*sc.seg.d]);
  let mus='';
  if(sc.ins){const O=pt(c.O),I=pt(c.I),len=Math.hypot(O[0]-I[0],O[1]-I[1]),u2=[(O[0]-I[0])/len,(O[1]-I[1])/len];
    // perpendicular from the pivot to the muscle line
    const t=((P[0]-I[0])*u2[0]+(P[1]-I[1])*u2[1]),foot=[I[0]+u2[0]*t,I[1]+u2[1]*t];
    mus=`<line class="tq-mus" x1="${O[0]}" y1="${O[1]}" x2="${I[0]}" y2="${I[1]}"/><line class="tq-arm m" x1="${P[0]}" y1="${P[1]}" x2="${foot[0]}" y2="${foot[1]}"/>
      <line class="tq-f" x1="${I[0]}" y1="${I[1]}" x2="${I[0]+u2[0]*46}" y2="${I[1]+u2[1]*46}" marker-end="url(#tqArM)"/><text class="tq-t m" x="${I[0]+u2[0]*50+6}" y="${I[1]+u2[1]*50}">F<tspan baseline-shift="sub" font-size="9">m</tspan></text>`}
  else{const a=c.arm*s,perp=[c.dir[1],-c.dir[0]],O=sc.fixed==='left'?[P[0]-34*s,P[1]-a]:[P[0]-4,P[1]-14*s];
    const I=pt([c.dir[0]*8,c.dir[1]*8]),Pa=[P[0]+perp[0]*a,P[1]+perp[1]*a],Ia=[I[0]+perp[0]*a,I[1]+perp[1]*a];
    mus=`${sc===TQ_SC.knee&&tqState.patella?`<circle class="tq-pat" cx="${P[0]+perp[0]*a*0.9+c.dir[0]*2}" cy="${P[1]+perp[1]*a*0.9+c.dir[1]*2}" r="${2.2*s}"/>`:''}
      <line class="tq-arm m" x1="${P[0]}" y1="${P[1]}" x2="${Pa[0]}" y2="${Pa[1]}"/><line class="tq-mus" x1="${O[0]}" y1="${O[1]}" x2="${Ia[0]}" y2="${Ia[1]}"/>
      <text class="tq-t m" x="${Ia[0]+8}" y="${Ia[1]+4}">F<tspan baseline-shift="sub" font-size="9">m</tspan></text>`}
  const gl=(p,len,cls)=>`<line class="tq-g ${cls}" x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1]+len}" marker-end="url(#tqAr${cls==='load'?'L':'S'})"/>`;
  const dl=L[0]-P[0];
  return `<svg class="tq-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${u('Erők és erőkarok','Krafter och hävarmar')}">
    <defs>${[['M','var(--muscle)'],['L','var(--ink)'],['S','var(--ink-3)']].map(([k,c])=>`<marker id="tqAr${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>
    <line class="tq-vert" x1="${P[0]}" y1="${P[1]-150}" x2="${P[0]}" y2="${P[1]+200}"/>
    <line class="tq-bone" x1="${P[0]}" y1="${P[1]}" x2="${fixedEnd[0]}" y2="${fixedEnd[1]}"/>
    <line class="tq-bone mov" x1="${P[0]}" y1="${P[1]}" x2="${end[0]}" y2="${end[1]}"/>
    ${mus}
    <line class="tq-arm" x1="${P[0]}" y1="${L[1]}" x2="${L[0]}" y2="${L[1]}"/><text class="tq-t" x="${P[0]+dl/2}" y="${L[1]-6}" text-anchor="middle">d⊥ = ${fmt(Math.abs(dl/s))} cm</text>
    <circle class="tq-com" cx="${S[0]}" cy="${S[1]}" r="4"/>${gl(S,26+sc.seg.m*3,'seg')}
    <rect class="tq-load" x="${L[0]-9}" y="${L[1]-9}" width="18" height="18" rx="3"/>${gl([L[0],L[1]+9],22+v.m*4,'load')}
    <text class="tq-t" x="${L[0]+12}" y="${L[1]+30}">${fmt(v.m,1)} kg</text>
    <circle class="tq-piv" cx="${P[0]}" cy="${P[1]}" r="7"/>
    <text class="tq-t mut" x="${P[0]-10}" y="${P[1]+22}" text-anchor="end">${u('forgáspont','vridningsaxel')}</text></svg>`;
}
function tqChart(sc,v){
  const W=460,H=170,x0=44,y0=140,xs=(W-x0-14)/(sc.max-sc.min);
  const pts=[];for(let p=sc.min;p<=sc.max;p+=2)pts.push([p,tqCalc(sc,v,p)]);
  const Mmax=Math.max(...pts.map(q=>q[1].M))*1.1||1,ys=110/Mmax;
  const Fs=pts.filter(q=>isFinite(q[1].F)),Fmax=Math.max(...Fs.map(q=>q[1].F))||1,fs=110/Fmax;
  const X=p=>x0+(p-sc.min)*xs,cur=tqCalc(sc,v);
  return `<svg class="tq-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${u('Nyomaték a szög függvényében','Moment som funktion av vinkeln')}">
    <line class="ax" x1="${x0}" y1="${y0}" x2="${W-10}" y2="${y0}"/><line class="ax" x1="${x0}" y1="24" x2="${x0}" y2="${y0}"/>
    <polyline class="ln-m" points="${pts.map(([p,c])=>`${X(p)},${y0-c.M*ys}`).join(' ')}"/>
    <polyline class="ln-f" points="${Fs.map(([p,c])=>`${X(p)},${y0-Math.min(c.F*fs,120)}`).join(' ')}"/>
    <line class="cur" x1="${X(v.phi)}" x2="${X(v.phi)}" y1="20" y2="${y0}"/><circle class="ln-m-dot" cx="${X(v.phi)}" cy="${y0-cur.M*ys}" r="4"/>
    ${[sc.min,(sc.min+sc.max)/2,sc.max].map(p=>`<text class="tk" x="${X(p)}" y="${y0+14}" text-anchor="middle">${Math.round(sc.angle(p))}°</text>`).join('')}
    <text class="tk" x="${x0-6}" y="${y0-Mmax*ys/1.1+4}" text-anchor="end">${fmt(Mmax/1.1,0)}</text><text class="tk" x="${x0-6}" y="${y0+4}" text-anchor="end">0</text>
    <text class="lg m" x="${x0+8}" y="16">— ${u('külső nyomaték (N·m)','yttre moment (N·m)')}</text><text class="lg f" x="${x0+190}" y="16">— ${u('szükséges izomerő (relatív)','nödvändig muskelkraft (relativ)')}</text>
    <text class="tk" x="${W-12}" y="${H-4}" text-anchor="end">${esc(sc.angleLabel())}</text></svg>`;
}
const LEVERS=[
  {c:1,hu:'Elsőfajú emelő',sv:'Hävstång av första klassen',la:'vectis primi generis',order:['E','F','R'],ex:u('Fejbiccentés az articulatio atlantooccipitalis körül: a tarkóizmok tartják a fej súlyát; a m. triceps brachii az olecranonon.','Nickning kring articulatio atlantooccipitalis: nackmusklerna bär huvudets tyngd; m. triceps brachii på olecranon.'),
   note:u('A forgáspont az erő és a teher között van; a mechanikai előny lehet 1-nél nagyobb vagy kisebb.','Vridningsaxeln ligger mellan kraft och last; den mekaniska fördelen kan vara större eller mindre än 1.')},
  {c:2,hu:'Másodfajú emelő',sv:'Hävstång av andra klassen',la:'vectis secundi generis',order:['F','R','E'],ex:u('Lábujjhegyre emelkedés: a forgáspont a lábujjtőízületeknél, a testsúly a bokánál, az erő (m. triceps surae) a sarokcsonton hat.','Tåhävning: vridningsaxeln vid tågrundlederna, kroppsvikten vid fotleden, kraften (m. triceps surae) verkar på hälbenet.'),
   note:u('A teher az erő és a forgáspont között: az erőkar hosszabb, a mechanikai előny > 1 (erő nyerhető).','Lasten mellan kraft och axel: krafthävarmen är längre, mekanisk fördel > 1 (kraft vinns).')},
  {c:3,hu:'Harmadfajú emelő',sv:'Hävstång av tredje klassen',la:'vectis tertii generis',order:['F','E','R'],ex:u('Könyökhajlítás: a m. biceps brachii 4–5 cm-re tapad a könyöktől, a teher a kézben 30–35 cm-re van.','Armbågsflexion: m. biceps brachii fäster 4–5 cm från armbågen, lasten i handen ligger 30–35 cm bort.'),
   note:u('Az erő a forgáspont és a teher között: a mechanikai előny < 1, nagy izomerő kell, de cserébe nagy a sebesség és a mozgásterjedelem. A test legtöbb emelője ilyen.','Kraften mellan axel och last: mekanisk fördel < 1, det krävs stor muskelkraft men man vinner hastighet och rörelseomfång. De flesta av kroppens hävstänger är sådana.')}];
function leverSvg(o){
  const X={F:0,E:0,R:0},pos=[40,120,200];o.order.forEach((k,i)=>X[k]=pos[i]);
  return `<svg viewBox="0 0 240 90" class="lv-svg" aria-hidden="true"><line class="lv-bar" x1="20" y1="40" x2="220" y2="40"/>
    <path class="lv-ful" d="M${X.F-12} 66 L${X.F} 44 L${X.F+12} 66 Z"/><text class="lv-t" x="${X.F}" y="82" text-anchor="middle">${u('forgáspont','axel')}</text>
    <line class="lv-e" x1="${X.E}" y1="36" x2="${X.E}" y2="8" marker-end="url(#lvA)"/><text class="lv-t e" x="${X.E}" y="${o.c===2?6:6}" text-anchor="middle" dy="-0">${u('erő','kraft')}</text>
    <rect class="lv-r" x="${X.R-9}" y="22" width="18" height="16" rx="2"/><line class="lv-rr" x1="${X.R}" y1="44" x2="${X.R}" y2="70" marker-end="url(#lvB)"/><text class="lv-t" x="${X.R}" y="82" text-anchor="middle">${u('teher','last')}</text>
    <defs><marker id="lvA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muscle)"/></marker><marker id="lvB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs></svg>`;
}
/* --- worked calculations: generated problems with step-by-step solutions --- */
const rnd=(a,b,st=1)=>Math.round((a+Math.random()*(b-a))/st)*st;
const TQ_PROBS=[
  ()=>{const m=rnd(2,10,.5),d=rnd(25,35);const M=m*G*d/100;return {q:u(`Egy ${fmt(m)} kg-os súlyzót tartasz a kezedben, ${d} cm-re a könyöktől, vízszintes alkarral. Mekkora a súlyzó forgatónyomatéka a könyökre (N·m)?`,`Du håller en hantel på ${fmt(m)} kg i handen, ${d} cm från armbågen, med vågrät underarm. Hur stort är hantelns kraftmoment kring armbågen (N·m)?`),
    a:M,unit:'N·m',steps:[u(`Súlyerő: F = m·g = ${fmt(m)} × 9,81 = ${fmt(m*G)} N`,`Tyngdkraft: F = m·g = ${fmt(m)} × 9,81 = ${fmt(m*G)} N`),u(`Vízszintes alkarnál az erőkar a teljes távolság: d⊥ = ${d} cm = ${fmt(d/100,2)} m`,`Med vågrät underarm är hävarmen hela avståndet: d⊥ = ${d} cm = ${fmt(d/100,2)} m`),`M = F·d⊥ = ${fmt(m*G)} × ${fmt(d/100,2)} = ${fmt(M)} N·m`]}},
  ()=>{const m=rnd(2,8,.5),d=rnd(25,35),a=[30,45,60,120,150][rnd(0,4)];const M=m*G*d/100*Math.sin(a*Math.PI/180);return {q:u(`Ugyanez ${fmt(m)} kg-mal, ${d} cm-re, de az alkar a függőlegessel ${a}°-os szöget zár be (könyökhajlítás ${a}°, a felkar függőleges). Mekkora a nyomaték (N·m)?`,`Samma sak med ${fmt(m)} kg, ${d} cm bort, men underarmen bildar ${a}° med lodlinjen (armbågsflexion ${a}°, överarmen lodrät). Hur stort är momentet (N·m)?`),
    a:M,unit:'N·m',steps:[u(`Csak a súlyerő vonalára merőleges távolság számít: d⊥ = d·sin φ = ${d} × sin ${a}° = ${fmt(d*Math.sin(a*Math.PI/180))} cm`,`Bara avståndet vinkelrätt mot tyngdkraftens linje räknas: d⊥ = d·sin φ = ${d} × sin ${a}° = ${fmt(d*Math.sin(a*Math.PI/180))} cm`),`M = m·g·d⊥ = ${fmt(m)} × 9,81 × ${fmt(d*Math.sin(a*Math.PI/180)/100,3)} = ${fmt(M)} N·m`,u('90°-nál a legnagyobb a nyomaték, nyújtott vagy teljesen hajlított helyzetben kicsi.','Vid 90° är momentet störst, i sträckt eller helt böjt läge litet.')]}},
  ()=>{const M=rnd(10,30),r=rnd(3,5,.5);const F=M/(r/100);return {q:u(`A könyökre ható külső nyomaték ${M} N·m. A m. biceps brachii erőkarja ${fmt(r)} cm. Mekkora izomerő kell az egyensúlyhoz (N)?`,`Det yttre momentet kring armbågen är ${M} N·m. Hävarmen för m. biceps brachii är ${fmt(r)} cm. Hur stor muskelkraft krävs för jämvikt (N)?`),
    a:F,unit:'N',steps:[u('Egyensúlyban az izom nyomatéka egyenlő a külső nyomatékkal: F·r = M','I jämvikt är muskelns moment lika med det yttre momentet: F·r = M'),`F = M / r = ${M} / ${fmt(r/100,3)} = ${fmt(F,0)} N`,u(`Ez kb. ${fmt(F/G,0)} kg súlyának felel meg: a rövid erőkar miatt az izomnak a tehernél sokkal nagyobb erőt kell kifejtenie.`,`Det motsvarar tyngden av ca ${fmt(F/G,0)} kg: på grund av den korta hävarmen måste muskeln utveckla mycket större kraft än lasten.`)]}},
  ()=>{const W=rnd(55,95,5);const F=(5/6)*W*G*0.10/0.05;return {q:u(`Féllábon állás: a testsúly ${W} kg. A támaszkodó lábat leszámítva a test súlypontja 10 cm-re van a csípőízülettől, a csípő-abduktorok (m. gluteus medius) erőkarja 5 cm. Mekkora abduktorerő kell (N)? (A támaszkodó láb a testsúly kb. 1/6-a.)`,`Stående på ett ben: kroppsvikten är ${W} kg. Utan stödbenet ligger kroppens tyngdpunkt 10 cm från höftleden, höftabduktorernas (m. gluteus medius) hävarm är 5 cm. Hur stor abduktorkraft krävs (N)? (Stödbenet är ca 1/6 av kroppsvikten.)`),
    a:F,unit:'N',steps:[u(`A támaszkodó láb nélküli testsúly: 5/6 × ${W} × 9,81 = ${fmt(5/6*W*G,0)} N`,`Kroppsvikt utan stödbenet: 5/6 × ${W} × 9,81 = ${fmt(5/6*W*G,0)} N`),u(`Nyomaték a csípőn: ${fmt(5/6*W*G,0)} × 0,10 = ${fmt(5/6*W*G*0.1)} N·m`,`Moment kring höften: ${fmt(5/6*W*G,0)} × 0,10 = ${fmt(5/6*W*G*0.1)} N·m`),`F = ${fmt(5/6*W*G*0.1)} / 0,05 = ${fmt(F,0)} N`,u('Ez a testsúly közel kétszerese; ha a m. gluteus medius gyenge, a medence a lendítő oldalon lesüllyed (Trendelenburg-jel). Az ellenoldali kézben tartott bot csökkenti a szükséges erőt.','Det är nästan dubbla kroppsvikten; om m. gluteus medius är svag sjunker bäckenet på svingsidan (Trendelenburgs tecken). En käpp i motsatt hand minskar den kraft som behövs.')]}},
  ()=>{const a=rnd(3,12),b=rnd(15,40);return {q:u(`Az izom ${a} cm-re tapad a forgásponttól, a teher ${b} cm-re van. Mekkora a mechanikai előny (erőkar / teherkar)?`,`Muskeln fäster ${a} cm från vridningsaxeln och lasten ligger ${b} cm bort. Hur stor är den mekaniska fördelen (krafthävarm / lasthävarm)?`),
    a:a/b,unit:'',k:2,steps:[`MA = ${a} / ${b} = ${fmt(a/b,2)}`,u('1-nél kisebb: harmadfajú emelő, erőt veszítünk, de sebességet és mozgásterjedelmet nyerünk.','Mindre än 1: hävstång av tredje klassen; kraft förloras men hastighet och rörelseomfång vinns.')]}},
  ()=>{const m=rnd(9,14,.5),d1=rnd(40,48),d2=rnd(22,28);const M1=m*G*d1/100,M2=m*G*d2/100;return {q:u(`Hanyatt fekve egyenes láb emelése vízszintes helyzetben: az alsó végtag ${fmt(m)} kg, súlypontja ${d1} cm-re van a csípőtől. Behajlított térddel a súlypont ${d2} cm-re kerül. Hány százalékkal csökken a csípőhajlítók terhelése (nyomaték)?`,`Rakt benlyft i ryggliggande, benet vågrätt: nedre extremiteten väger ${fmt(m)} kg med tyngdpunkten ${d1} cm från höften. Med böjt knä hamnar tyngdpunkten ${d2} cm bort. Med hur många procent minskar belastningen (momentet) på höftflexorerna?`),
    a:(1-M2/M1)*100,unit:'%',k:0,steps:[`M₁ = ${fmt(m)} × 9,81 × ${fmt(d1/100,2)} = ${fmt(M1)} N·m`,`M₂ = ${fmt(m)} × 9,81 × ${fmt(d2/100,2)} = ${fmt(M2)} N·m`,`(1 − M₂/M₁) × 100 = ${fmt((1-M2/M1)*100,0)} %`,u('A rövidebb erőkar könnyebb gyakorlat: így lehet egy gyakorlatot fokozatosan nehezíteni vagy könnyíteni (progresszió és regresszió).','En kortare hävarm ger en lättare övning: så kan en övning stegvis göras svårare eller lättare (progression och regression).')]}}
];
function tqNewProb(){tqState.prob=TQ_PROBS[Math.floor(Math.random()*TQ_PROBS.length)]();tqState.input='';tqState.checked=false}
function viewTorque(){
  const [sc,v]=tqVals(),c=tqCalc(sc,v);
  if(!tqState.prob)tqNewProb();
  const p=tqState.prob,given=parseFloat(String(tqState.input).replace(',','.')),ok=tqState.checked&&Math.abs(given-p.a)<=Math.max(Math.abs(p.a)*0.03,p.k===0?1:0.01);
  const sl=(k,l,min,max,st,val,unit)=>`<label class="tq-sl"><span>${l} <b class="tnum">${fmt(val,st<1?1:0)}${unit}</b></span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${st}" value="${val}"></label>`;
  const F=c.F,bw=isFinite(F)?F/G:Infinity;
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Mozgás és gyakorlatok','Rörelse och övningar')),'tananyag'],[esc(u('Forgatónyomaték','Kraftmoment')),null]])}
  <header class="page-head mod-hero" style="--c:var(--accent)"><span class="mod-ic">${REGION_IC.movement}</span><div class="stack" style="gap:4px">${H1('Forgatónyomaték és emelők','Kraftmoment och hävstänger','momentum virium et vectes')}
    <p class="muted">${u('Mozgasd a csúszkákat: látod, hogyan változik a teher erőkarja és a szükséges izomerő a szöggel, a teherrel és a távolsággal.','Dra i reglagen: se hur lastens hävarm och den nödvändiga muskelkraften ändras med vinkel, last och avstånd.')}</p></div></header>
  <div class="tabs" role="tablist" id="tqSc">${Object.entries(TQ_SC).map(([k,s])=>`<button role="tab" data-sc="${k}" aria-selected="${tqState.sc===k}">${esc(lang==='la'?s.la:u(s.hu,s.sv))}</button>`).join('')}</div>
  <div class="tq-grid">
    <section class="card tq-draw">${tqSvg(sc,v,c)}
      <div class="tq-sliders">${sl('phi',sc.angleLabel(),sc.min,sc.max,1,Math.round(sc.angle(v.phi)),'°')}${sl('m',u('Teher','Last'),0,20,0.5,v.m,' kg')}${sl('d',u('Teher távolsága','Lastens avstånd'),5,sc.len,1,v.d,' cm')}</div>
      ${sc===TQ_SC.knee?`<label class="row small" style="gap:6px"><input type="checkbox" id="tqPat" ${tqState.patella?'checked':''}> ${u('Patella (anatómiai csiga) megvan — kapcsold ki: patellectomia után kisebb az erőkar','Patella (anatomisk trissa) finns — stäng av: efter patellektomi är hävarmen kortare')}</label>`:''}
      ${tqChart(sc,v)}</section>
    <section class="card tq-out">
      <div class="tq-big"><span class="eyebrow">${u('Szükséges izomerő','Nödvändig muskelkraft')} · <a class="la" href="#a-${sc.muscle}">${esc(sc.mName)}</a></span>
        <b class="tnum">${isFinite(F)?fmt(F,0)+' N':'∞'}</b><span class="muted small">${isFinite(bw)?u(`≈ ${fmt(bw,0)} kg súlyának megfelelő erő`,`≈ kraften av ${fmt(bw,0)} kg`):''}</span></div>
      <div class="tq-kpis">
        <div><span class="eyebrow">${u('Teher nyomatéka','Lastens moment')}</span><b class="tnum">${fmt(c.mL)} N·m</b></div>
        <div><span class="eyebrow">${u('Végtagszegmens','Segmentet')}</span><b class="tnum">${fmt(c.mS)} N·m</b></div>
        <div><span class="eyebrow">${u('Izom erőkarja','Muskelns hävarm')}</span><b class="tnum">${fmt(c.arm)} cm</b></div>
        <div><span class="eyebrow">${u('Mechanikai előny','Mekanisk fördel')}</span><b class="tnum">${fmt(c.ma,2)}</b></div></div>
      <h3>${lb('Számítás lépésről lépésre','Beräkning steg för steg')}</h3>
      <ol class="tq-steps">
        <li>${u('Teher','Last')}: M = m·g·d·sin φ = ${fmt(v.m)} × 9,81 × ${fmt(v.d/100,2)} × sin ${Math.round(v.phi)}° = <b>${fmt(c.mL)} N·m</b></li>
        <li>${u(`Szegmens (${sc.seg_hu}, ${fmt(sc.seg.m)} kg, súlypont ${sc.seg.d} cm)`,`Segment (${sc.seg_sv}, ${fmt(sc.seg.m)} kg, tyngdpunkt ${sc.seg.d} cm)`)}: ${fmt(sc.seg.m)} × 9,81 × ${fmt(sc.seg.d/100,2)} × sin ${Math.round(v.phi)}° = <b>${fmt(c.mS)} N·m</b></li>
        <li>${u('Összes külső nyomaték','Totalt yttre moment')}: <b>${fmt(c.M)} N·m</b></li>
        <li>${u('Izomerő','Muskelkraft')}: F = M / r = ${fmt(c.M)} / ${fmt(c.arm/100,3)} = <b>${isFinite(F)?fmt(F,0)+' N':'∞'}</b></li></ol>
      <p class="small muted">${sc.ins?u('A m. biceps brachii erőkarját az eredés és a tapadás helyzetéből számoljuk: nyújtott könyöknél közel nulla, 90–100° körül a legnagyobb.','Hävarmen för m. biceps brachii beräknas från ursprungets och fästets läge: nära noll med sträckt armbåge, störst kring 90–100°.'):sc===TQ_SC.knee?u('A patella eltolja az ín vonalát a forgásponttól, így nő az erőkar (anatómiai csiga).','Patella flyttar senans linje bort från vridningsaxeln, så hävarmen ökar (anatomisk trissa).'):u('A m. deltoideus erőkarja itt állandó (kb. 3 cm) egyszerűsítés; a valóságban az abdukció szögével változik.','Hävarmen för m. deltoideus är här konstant (ca 3 cm), en förenkling; i verkligheten varierar den med abduktionsvinkeln.')}
        ${u(' Kerekített, tankönyvi átlagértékek.',' Avrundade, typiska läroboksvärden.')}</p>
    </section></div>
  <div class="row rm-chips" style="margin-bottom:12px">${['ph.momentum-virium','ph.vectis','ph.brachium-momenti','ph.relatio-longitudo-tensio'].map(rmChip).join('')}<a class="chip rm-chip" href="#modul-biomechanika">${u('Modul: Biomechanika és járás','Modul: Biomekanik och gång')} →</a></div>
  <section class="card stack"><h2>${lb('Az emelők három fajtája','Hävstångens tre klasser')}</h2>
    <div class="lv-grid">${LEVERS.map(o=>`<div class="lv-card"><b>${bi(o.hu,o.sv)}</b><span class="small muted la">${esc(o.la)}</span>${leverSvg(o)}<p class="small">${esc(o.ex)}</p><p class="small muted">${esc(o.note)}</p></div>`).join('')}</div></section>
  <section class="card stack" id="tqProb"><div class="row" style="justify-content:space-between"><h2>${lb('Számolási feladat','Räkneuppgift')}</h2><span class="small muted tnum">${tqState.pscore[0]}/${tqState.pscore[1]}</span></div>
    <p>${esc(p.q)}</p>
    <div class="row" style="gap:8px"><input id="tqAns" class="tq-in" inputmode="decimal" value="${esc(tqState.input)}" placeholder="${u('Válasz','Svar')}" ${tqState.checked?'disabled':''}><span class="muted">${p.unit}</span>
      ${tqState.checked?`<button class="btn primary" id="tqNext">${u('Új feladat','Ny uppgift')}</button>`:`<button class="btn primary" id="tqCheck">${u('Ellenőrzés','Kontrollera')}</button><button class="btn ghost" id="tqShow">${u('Megoldás','Lösning')}</button>`}</div>
    ${tqState.checked?`<div class="rm-fb ${ok?'good':'bad'}">${ok?u('Helyes!','Rätt!'):u(`A helyes válasz: ${fmt(p.a,p.k??1)} ${p.unit}`,`Rätt svar: ${fmt(p.a,p.k??1)} ${p.unit}`)}</div><ol class="tq-steps">${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
    <p class="small muted">${u('g = 9,81 m/s². 3 %-os eltérés még elfogadható.','g = 9,81 m/s². En avvikelse på 3 % godtas.')}</p></section>`;
}
function bindTorque(){
  const rer=()=>{const y=scrollY;render();scrollTo(0,y)};
  $('#tqSc').onclick=e=>{const b=e.target.closest('[data-sc]');if(b){tqState.sc=b.dataset.sc;rer()}};
  {const tb=$('#tqSc'),sel=tb.querySelector('[aria-selected="true"]');if(sel)tb.scrollLeft=sel.offsetLeft-tb.offsetLeft-16}
  const [sc,v]=tqVals();
  document.querySelectorAll('.tq-sl input').forEach(i=>i.oninput=()=>{const k=i.dataset.k,x=+i.value;
    if(k==='phi')v.phi=sc===TQ_SC.knee?90-x:x;else v[k]=x;
    // live update without losing slider focus
    const c=tqCalc(sc,v);$('.tq-draw .tq-svg').outerHTML=tqSvg(sc,v,c);$('.tq-chart').outerHTML=tqChart(sc,v);
    $('.tq-out').innerHTML=new DOMParser().parseFromString(viewTorque(),'text/html').querySelector('.tq-out').innerHTML;
    i.closest('label').querySelector('b').textContent=fmt(x,+i.step<1?1:0)+(k==='phi'?'°':k==='m'?' kg':' cm')});
  const pat=$('#tqPat');if(pat)pat.onchange=()=>{tqState.patella=pat.checked;rer()};
  const inp=$('#tqAns');if(inp){inp.oninput=()=>tqState.input=inp.value;inp.onkeydown=e=>{if(e.key==='Enter')$('#tqCheck')?.click()}}
  const ck=$('#tqCheck');if(ck)ck.onclick=()=>{if(!String(tqState.input).trim())return;tqState.checked=true;tqState.pscore[1]++;const g=parseFloat(String(tqState.input).replace(',','.')),p=tqState.prob;if(Math.abs(g-p.a)<=Math.max(Math.abs(p.a)*0.03,p.k===0?1:0.01))tqState.pscore[0]++;rer()};
  const sh=$('#tqShow');if(sh)sh.onclick=()=>{tqState.checked=true;tqState.input=tqState.input||'—';rer()};
  const nx=$('#tqNext');if(nx)nx.onclick=()=>{tqNewProb();rer()};
}

/* ============================== GAIT CYCLE (Phase 4) ==============================
   content/gait.json: Perry phases, joint-angle keyframes (hip/knee/ankle, % of the cycle) and muscle activity windows.
   The right leg is the studied leg; the left leg runs half a cycle later. */
const gaState={t:0,play:!matchMedia('(prefers-reduced-motion: reduce)').matches,speed:1,drop:false,phase:null};
let gaRaf=null,gaLast=0;
function gaAngle(j,t){
  const K=BUNDLE.gait.kinematics[j];t=((t%100)+100)%100;
  let v;for(let i=0;i<K.length-1;i++){const [a,va]=K[i],[b,vb]=K[i+1];if(t>=a&&t<=b){const f=(1-Math.cos(Math.PI*(t-a)/(b-a)))/2;v=va+(vb-va)*f;break}}
  if(gaState.drop){ // foot drop (weak m. tibialis anterior): toes hang in swing, compensated by extra hip and knee flexion (steppage)
    const sw=t>=60?Math.sin(Math.PI*(t-60)/40):0;
    if(j==='ankle'){if(t>=58)v=Math.min(v,-14);if(t<10)v=Math.min(v,-10+t*.4)}
    if(j==='hip')v+=14*sw;if(j==='knee')v+=22*sw;
  }
  return v;
}
const gaPhaseAt=t=>BUNDLE.gait.phases.find(p=>t>=p.start&&t<p.end)||BUNDLE.gait.phases[BUNDLE.gait.phases.length-1];
function gaLeg(t,hip){
  const r=Math.PI/180,h=gaAngle('hip',t)*r,k=gaAngle('knee',t)*r,a=gaAngle('ankle',t)*r;
  const knee=[hip[0]+92*Math.sin(h),hip[1]+92*Math.cos(h)],ts=h-k,ank=[knee[0]+88*Math.sin(ts),knee[1]+88*Math.cos(ts)];
  const fd=[Math.cos(ts+a),-Math.sin(ts+a)],toe=[ank[0]+30*fd[0],ank[1]+30*fd[1]],heel=[ank[0]-8*fd[0]+6*Math.sin(ts),ank[1]-8*fd[1]+6*Math.cos(ts)];
  return {knee,ank,toe,heel,low:Math.max(toe[1],heel[1])};
}
function gaFigure(t){
  const H0=[170,60],R=gaLeg(t,H0),L=gaLeg(t+50,H0),dy=286-Math.max(R.low,L.low),sh=p=>[p[0],p[1]+dy],hip=sh(H0);
  const leg=(g,cls)=>{const k=sh(g.knee),a=sh(g.ank),to=sh(g.toe),he=sh(g.heel);return `<g class="ga-leg ${cls}"><polyline points="${hip} ${k} ${a}"/><polyline class="ft" points="${he} ${a} ${to} ${he}"/><circle cx="${k[0]}" cy="${k[1]}" r="4"/><circle cx="${a[0]}" cy="${a[1]}" r="3.5"/></g>`};
  const shd=[hip[0]+8,hip[1]-108],r=Math.PI/180,arm=(hd,cls)=>{const an=-(gaAngle('hip',hd)-10)*.55*r,el=[shd[0]+56*Math.sin(an),shd[1]+56*Math.cos(an)],an2=an+18*r,ha=[el[0]+50*Math.sin(an2),el[1]+50*Math.cos(an2)];return `<polyline class="ga-arm ${cls}" points="${shd} ${el} ${ha}"/>`};
  const st=t<60;
  return `<svg class="ga-svg" viewBox="0 -70 340 380" role="img" aria-label="${u('Járó alak','Gående figur')}">
    <line class="ga-ground" x1="10" y1="287" x2="330" y2="287"/>${[0,1,2,3,4,5,6,7].map(i=>{const x=((i*44-(t*2.2))%352+352)%352-6;return `<line class="ga-tick" x1="${x}" y1="291" x2="${x-8}" y2="299"/>`}).join('')}
    ${arm(t,'far')}${leg(L,'far')}
    <line class="ga-trunk" x1="${hip[0]}" y1="${hip[1]}" x2="${shd[0]}" y2="${shd[1]}"/><circle class="ga-head" cx="${shd[0]+4}" cy="${shd[1]-22}" r="17"/>
    ${leg(R,'near'+(st?' stance':''))}${arm(t+50,'near')}
    <circle class="ga-hip" cx="${hip[0]}" cy="${hip[1]}" r="5"/>
    <text class="ga-cap" x="12" y="-52">${st?u('Jobb láb: támaszfázis','Höger ben: stödfas'):u('Jobb láb: lendítőfázis','Höger ben: svingfas')}</text>
    <text class="ga-pct tnum" x="328" y="-52" text-anchor="end">${Math.floor(t)} %</text></svg>`;
}
const GA_ABBR={ic:'IC',lr:'LR',mst:'MSt',tst:'TSt',psw:'PSw',isw:'ISw',msw:'MSw',tsw:'TSw'};
const GA_W=660,GA_X0=150,GA_XS=(GA_W-GA_X0-12)/100,gaX=t=>GA_X0+t*GA_XS;
function gaTimeline(){
  const g=BUNDLE.gait,ph=g.phases;let y=34,out='';
  // stance / swing and phases
  out+=`<rect class="ga-st" x="${gaX(0)}" y="2" width="${gaX(60)-gaX(0)}" height="12"/><rect class="ga-sw" x="${gaX(60)}" y="2" width="${gaX(100)-gaX(60)}" height="12"/>
    <text class="ga-lb c" x="${gaX(30)}" y="11.5" text-anchor="middle">${u('támaszfázis 60 %','stödfas 60 %')}</text><text class="ga-lb c" x="${gaX(80)}" y="11.5" text-anchor="middle">${u('lendítőfázis 40 %','svingfas 40 %')}</text>
    <rect class="ga-ds" x="${gaX(0)}" y="15" width="${gaX(12)-gaX(0)}" height="3"/><rect class="ga-ds" x="${gaX(50)}" y="15" width="${gaX(62)-gaX(50)}" height="3"/>`;
  out+=ph.map((p,i)=>`<g class="ga-ph" data-t="${(p.start+p.end)/2}"><rect class="ga-phr i${i%2}" x="${gaX(p.start)}" y="20" width="${gaX(p.end)-gaX(p.start)}" height="12"/><text class="ga-lb" x="${(gaX(p.start)+gaX(p.end))/2}" y="29.5" text-anchor="middle">${p.end-p.start>4?GA_ABBR[p.id]||'':''}</text></g>`).join('');
  out+=`<text class="ga-row" x="4" y="29">${u('Fázis','Fas')}</text><text class="ga-row s" x="4" y="17">${u('kettős támasz','dubbelstöd')}</text>`;
  y=40;
  const J=[['hip',u('Csípő','Höft'),u('flexió','flexion'),-20,40],['knee',u('Térd','Knä'),u('flexió','flexion'),0,90],['ankle',u('Boka','Fotled'),u('dorsalflexió','dorsalflexion'),-30,20]];
  J.forEach(([j,l,pos,lo,hi])=>{const h=54,Y=v=>y+h-(v-lo)/(hi-lo)*h,pts=[];for(let t=0;t<=100;t+=1)pts.push(`${gaX(t)},${Y(gaAngle(j,t))}`);
    out+=`<rect class="ga-bg" x="${gaX(0)}" y="${y}" width="${gaX(100)-gaX(0)}" height="${h}"/><line class="ga-zero" x1="${gaX(0)}" x2="${gaX(100)}" y1="${Y(0)}" y2="${Y(0)}"/>
      <polyline class="ga-curve ${j}" points="${pts.join(' ')}"/><text class="ga-row" x="4" y="${y+20}">${esc(l)}</text><text class="ga-row s" x="4" y="${y+33}">+ = ${esc(pos)}</text>
      <text class="ga-ax" x="${gaX(0)-4}" y="${y+8}" text-anchor="end">${hi}°</text><text class="ga-ax" x="${gaX(0)-4}" y="${y+h}" text-anchor="end">${lo}°</text>`;y+=h+8});
  y+=4;
  g.muscles.forEach(m=>{const dropped=gaState.drop&&m.id==='m.tibialis-anterior';
    out+=`<a href="#a-${m.id}"><text class="ga-row la" x="4" y="${y+10}">${esc(SHEETS[m.id].la.replace(/^m\. /,'m. '))}</text></a><rect class="ga-bg" x="${gaX(0)}" y="${y}" width="${gaX(100)-gaX(0)}" height="13"/>
      ${m.bands.map(([a,b])=>`<rect class="ga-emg${dropped?' off':''}" data-m="${m.id}" x="${gaX(a)}" y="${y+1}" width="${gaX(b)-gaX(a)}" height="11" rx="3"/>`).join('')}`;y+=17});
  out+=[0,25,50,75,100].map(t=>`<text class="ga-ax" x="${gaX(t)}" y="${y+10}" text-anchor="middle">${t} %</text>`).join('');
  return `<svg class="ga-tl" id="gaTl" viewBox="0 0 ${GA_W} ${y+16}" role="img" aria-label="${u('A járásciklus idővonala','Gångcykelns tidslinje')}">${out}<line class="ga-cur" id="gaCur" x1="${gaX(gaState.t)}" x2="${gaX(gaState.t)}" y1="0" y2="${y}"/></svg>`;
}
function gaActive(t){return BUNDLE.gait.muscles.filter(m=>!(gaState.drop&&m.id==='m.tibialis-anterior')&&m.bands.some(([a,b])=>t>=a&&t<b)).map(m=>m.id)}
function gaCard(p){
  return `<div class="ga-card"><div class="row" style="gap:8px;align-items:baseline;flex-wrap:wrap"><span class="ga-badge tnum">${p.start}–${p.end} %</span><h2>${bi(p.name.hu,p.name.sv)}</h2></div>
    <p class="small muted">${esc(p.name.en)} · ${p.start<60?u('támaszfázis','stödfas'):u('lendítőfázis','svingfas')}</p>
    <p><b>${u('Cél','Mål')}:</b> ${bi(p.goal.hu,p.goal.sv)}</p><p>${bi(p.events.hu,p.events.sv)}</p>
    <div class="row rm-chips">${p.muscles.map(rmChip).join('')}</div>
    ${gaState.drop&&p.start>=50?`<p class="rm-cord small">${u('Lábemelő-gyengeségnél (pl. n. fibularis communis sérülés) a lábujjak lelógnak; a beteg a csípőt és a térdet jobban hajlítja, hogy a láb ne akadjon meg (steppage-járás), és a talajt lábujjal vagy talppal éri el.','Vid droppfot (t.ex. skada på n. fibularis communis) hänger tårna; patienten böjer höft och knä mer så att foten inte tar i (steppagegång) och tar mark med tårna eller hela foten.')}</p>`:''}</div>`;
}
function viewGait(){
  const p=gaPhaseAt(gaState.t);gaState.phase=p.id;const m3=MODELS3D.find(m=>m.id==='lower-limb');
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Mozgás és gyakorlatok','Rörelse och övningar')),'tananyag'],[esc(u('Járásciklus','Gångcykel')),null]])}
  <header class="page-head mod-hero" style="--c:var(--accent)"><span class="mod-ic">${REGION_IC.movement}</span><div class="stack" style="gap:4px">${H1('A járásciklus','Gångcykeln','cyclus gressus')}
    <p class="muted">${u('Egy járásciklus a jobb sarok talajérintésétől a következőig tart. Indítsd el vagy húzd az idővonalat: látod a fázisokat, a csípő-, térd- és bokaszöget és az aktív izmokat, 3D-ben is.','En gångcykel varar från att höger häl tar mark till nästa gång. Starta eller dra i tidslinjen: se faserna, höft-, knä- och fotledsvinklarna och de aktiva musklerna, även i 3D.')}</p></div></header>
  <div class="row ga-ctrl"><button class="btn primary" id="gaPlay">${gaState.play?u('Szünet','Paus'):u('Lejátszás','Spela')}</button>
    <div class="seg" id="gaSpeed">${[[0.5,'0,5×'],[1,'1×']].map(([v,l])=>`<button data-v="${v}" aria-pressed="${gaState.speed===v}">${l}</button>`).join('')}</div>
    <input type="range" id="gaScrub" min="0" max="99.9" step="0.1" value="${gaState.t}" aria-label="${u('Idő a ciklusban','Tid i cykeln')}">
    <label class="row small" style="gap:6px"><input type="checkbox" id="gaDrop" ${gaState.drop?'checked':''}> ${u('Lábemelő-gyengeség (steppage)','Droppfot (steppagegång)')}</label></div>
  <div class="ga-grid">
    <section class="card ga-fig" id="gaFig">${gaFigure(gaState.t)}</section>
    <section class="card" id="gaCardBox">${gaCard(p)}</section>
    ${m3?`<aside class="ga-3d" id="ga3d">${v3dPanel(m3,lb('Aktív izmok 3D-ben','Aktiva muskler i 3D'))}</aside>`:''}
  </div>
  <section class="card ga-tlbox"><h3 class="eyebrow">${u('Idővonal · kattints vagy húzd','Tidslinje · klicka eller dra')}</h3>${gaTimeline()}
    <p class="small muted">${bi(BUNDLE.gait.source.hu,BUNDLE.gait.source.sv)}</p>
    <div class="row rm-chips">${['ph.cyclus-gressus','ph.activitas-musculorum-in-gressu','ph.parametri-gressus','ph.gressus-pathologicus'].map(rmChip).join('')}<a class="chip rm-chip" href="#modul-biomechanika">${u('Modul: Biomechanika és járás','Modul: Biomekanik och gång')} →</a></div></section>`;
}
function bindGait(){
  const st=gaState,fig=$('#gaFig'),cur=$('#gaCur'),scrub=$('#gaScrub'),box=$('#ga3d');
  let viewerSel=null;
  const update=()=>{
    fig.innerHTML=gaFigure(st.t);cur.setAttribute('x1',gaX(st.t));cur.setAttribute('x2',gaX(st.t));if(document.activeElement!==scrub)scrub.value=st.t;
    const act=gaActive(st.t);document.querySelectorAll('.ga-emg').forEach(r=>r.classList.toggle('on',act.includes(r.dataset.m)&&+r.getAttribute('x')<=gaX(st.t)&&gaX(st.t)<=+r.getAttribute('x')+ +r.getAttribute('width')));
    const p=gaPhaseAt(st.t);
    if(p.id!==st.phase){st.phase=p.id;$('#gaCardBox').innerHTML=gaCard(p)}
    const key=act.join(',');if(viewer&&box&&key!==viewerSel&&act.length){viewerSel=key;viewer.highlight(act,true);const l=box.querySelector('.v3d-label');if(l)l.textContent=act.map(id=>SHEETS[id].la).join(', ')}
  };
  const loop=ts=>{if(!document.body.contains(fig)){gaRaf=null;return}
    if(st.play){st.t=(st.t+(ts-gaLast)/1000*(100/2.6)*st.speed)%100}gaLast=ts;update();gaRaf=requestAnimationFrame(loop)};
  if(gaRaf)cancelAnimationFrame(gaRaf);gaLast=performance.now();gaRaf=requestAnimationFrame(loop);
  $('#gaPlay').onclick=()=>{st.play=!st.play;$('#gaPlay').textContent=st.play?u('Szünet','Paus'):u('Lejátszás','Spela')};
  $('#gaSpeed').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;st.speed=+b.dataset.v;document.querySelectorAll('#gaSpeed button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
  scrub.oninput=()=>{st.play=false;$('#gaPlay').textContent=u('Lejátszás','Spela');st.t=+scrub.value};
  $('#gaDrop').onchange=e=>{st.drop=e.target.checked;const y=scrollY;render();scrollTo(0,y)};
  const tl=$('#gaTl');let drag=false;
  const seek=e=>{const r=tl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*GA_W;const t=(x-GA_X0)/GA_XS;if(t>=0&&t<100){st.t=t;st.play=false;$('#gaPlay').textContent=u('Lejátszás','Spela')}};
  tl.addEventListener('pointerdown',e=>{drag=true;seek(e)});tl.addEventListener('pointermove',e=>{if(drag)seek(e)});addEventListener('pointerup',()=>drag=false);
  if(box){const m3=MODELS3D.find(m=>m.id==='lower-limb'),act=gaActive(st.t);mount3d(box,null,{model:m3,sel:act.length?act:['m.gluteus-maximus'],label:act.map(id=>SHEETS[id].la).join(', ')})}
}

/* ============================== OUTCOME MEASURES (Phase 5) ==============================
   content/measures.json holds the texts and interpretation bands; the scoring per "kind" lives here. */
let MEASURES=[],MS_BY={};
const msState={cur:'berg',berg:Array(14).fill(null),tug:'',mwt10:'',six:{d:'',age:70,h:170,w:75,sex:'f'},mas:{}};
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:null};
function msResult(m){
  const st=msState;
  switch(m.kind){
    case 'items':{const done=st.berg.filter(v=>v!==null).length,sum=st.berg.reduce((a,v)=>a+(v||0),0);return {v:done===14?sum:null,partial:sum,done,text:`${sum} / 56`}}
    case 'time':{const t=num(st.tug);return {v:t,text:t!==null?`${fmt(t)} s`:''}}
    case 'speed':{const t=num(st.mwt10),s=t?10/t:null;return {v:s,text:s?`${fmt(s,2)} m/s`:'',calc:s?`10 m / ${fmt(t)} s = ${fmt(s,2)} m/s`:''}}
    case 'distance':{const s=st.six,d=num(s.d),a=num(s.age),h=num(s.h),w=num(s.w);if(d===null||!a||!h||!w)return {v:null,text:''};
      const pred=s.sex==='m'?7.57*h-5.02*a-1.76*w-309:2.11*h-2.29*w-5.78*a+667,lln=pred-(s.sex==='m'?153:139),pct=d/pred*100;
      return {v:pct,text:`${fmt(d,0)} m · ${fmt(pct,0)} %`,calc:(s.sex==='m'?`7,57 × ${h} − 5,02 × ${a} − 1,76 × ${w} − 309`:`2,11 × ${h} − 2,29 × ${w} − 5,78 × ${a} + 667`)+` = ${fmt(pred,0)} m`,pred,lln,d}}
  }
  return {v:null,text:''};
}
function msBand(m,v){if(v===null)return null;return m.bands.find(b=>v<=b.to)||m.bands[m.bands.length-1]}
function msScale(m,v){
  const max={items:56,time:35,speed:1.6,distance:130}[m.kind],W=600,X=x=>Math.max(0,Math.min(W,x/max*W));let prev=0;
  const segs=m.bands.map(b=>{const a=X(prev),e=X(Math.min(b.to,max));prev=b.to;return `<rect class="ms-seg ${b.tone}" x="${a}" y="10" width="${Math.max(0,e-a)}" height="16"/>`}).join('');
  const ticks=m.bands.filter(b=>b.to<max).map(b=>`<text class="ms-tk" x="${X(b.to)}" y="44" text-anchor="middle">${fmt(b.to,b.to%1?1:0)}</text>`).join('');
  return `<svg class="ms-scale" viewBox="-10 0 620 50" role="img" aria-label="${u('Értelmezési skála','Tolkningsskala')}">${segs}${ticks}
    <text class="ms-tk" x="0" y="44" text-anchor="middle">0</text><text class="ms-tk" x="${W}" y="44" text-anchor="middle">${fmt(max,max%1?1:0)}${m.kind==='distance'?' %':''}</text>
    ${v!==null?`<path class="ms-mark" d="M${X(v)} 30 l-7 -0 l7 -26 l7 26 z" transform="translate(0 0)"/><line class="ms-markl" x1="${X(v)}" x2="${X(v)}" y1="6" y2="30"/>`:''}</svg>`;
}
function msForm(m){
  const st=msState;
  if(m.kind==='items')return `<div class="ms-items">${m.items.map((it,i)=>`<div class="ms-item"><span class="ms-n tnum">${i+1}</span><span class="ms-il">${bi(it.hu,it.sv)}</span>
      <div class="seg ms-pts">${[0,1,2,3,4].map(p=>`<button data-i="${i}" data-p="${p}" aria-pressed="${st.berg[i]===p}">${p}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="row" style="gap:8px"><button class="btn ghost" id="msFill">${u('Minden feladat 4 pont','Alla uppgifter 4 poäng')}</button><button class="btn ghost" id="msReset">${u('Törlés','Rensa')}</button></div>`;
  if(m.kind==='time')return `<label class="ms-field">${u('Idő','Tid')} <input class="tq-in" id="msIn" inputmode="decimal" value="${esc(st.tug)}"> s</label>`;
  if(m.kind==='speed')return `<label class="ms-field">${u('Idő a középső 10 méteren','Tid på de mittersta 10 metrarna')} <input class="tq-in" id="msIn" inputmode="decimal" value="${esc(st.mwt10)}"> s</label>`;
  if(m.kind==='distance'){const s=st.six;return `<div class="ms-grid6">
    <label class="ms-field">${u('Megtett táv','Gångsträcka')} <input class="tq-in" data-six="d" inputmode="numeric" value="${esc(s.d)}"> m</label>
    <label class="ms-field">${u('Életkor','Ålder')} <input class="tq-in" data-six="age" inputmode="numeric" value="${esc(s.age)}"> ${u('év','år')}</label>
    <label class="ms-field">${u('Testmagasság','Längd')} <input class="tq-in" data-six="h" inputmode="numeric" value="${esc(s.h)}"> cm</label>
    <label class="ms-field">${u('Testsúly','Vikt')} <input class="tq-in" data-six="w" inputmode="numeric" value="${esc(s.w)}"> kg</label>
    <div class="seg" id="msSex">${[['f',u('Nő','Kvinna')],['m',u('Férfi','Man')]].map(([k,l])=>`<button data-sex="${k}" aria-pressed="${s.sex===k}">${l}</button>`).join('')}</div></div>`}
  if(m.kind==='ordinal')return `<div class="tbl"><table class="ms-mas"><thead><tr><th>${u('Izomcsoport','Muskelgrupp')}</th><th>${u('Jobb','Höger')}</th><th>${u('Bal','Vänster')}</th></tr></thead><tbody>
    ${m.groups.map(g=>`<tr><th><a href="#a-${g.id}">${bi(g.label.hu,g.label.sv)}</a></th>${['R','L'].map(sd=>`<td><select data-g="${g.id}" data-sd="${sd}"><option value="">–</option>${m.grades.map(x=>`<option ${(st.mas[g.id+sd]||'')===x.g?'selected':''}>${x.g}</option>`).join('')}</select></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <dl class="ms-grades">${m.grades.map(x=>`<dt>${x.g}</dt><dd>${bi(x.d.hu,x.d.sv)}</dd>`).join('')}</dl>`;
  return '';
}
function msResultHtml(m){
  if(m.kind==='ordinal'){const marked=Object.entries(msState.mas).filter(([,v])=>v&&v!=='0');
    const rank=g=>['0','1','1+','2','3','4'].indexOf(g),worst=marked.sort((a,b)=>rank(b[1])-rank(a[1]))[0];
    return `<div class="ms-res"><span class="eyebrow">${u('Összegzés','Sammanfattning')}</span><b>${marked.length?u(`${marked.length} izomcsoportban fokozott tónus`,`Ökad tonus i ${marked.length} muskelgrupper`):u('Nincs jelölt tónusfokozódás','Ingen ökad tonus markerad')}</b>
      ${worst?`<span class="muted">${u('Legsúlyosabb','Högst')}: MAS ${worst[1]} · ${esc(u(m.groups.find(g=>g.id===worst[0].slice(0,-1)).label.hu,m.groups.find(g=>g.id===worst[0].slice(0,-1)).label.sv))} (${worst[0].slice(-1)==='R'?u('jobb','höger'):u('bal','vänster')})</span>`:''}</div>`}
  const r=msResult(m),b=msBand(m,r.v);
  return `<div class="ms-res ${b?b.tone:''}"><span class="eyebrow">${u('Eredmény','Resultat')}</span><b class="tnum">${r.text||(m.kind==='items'&&r.done?`${r.partial} / 56 · ${r.done}/14`:'—')}</b>
    ${b?`<span>${bi(b.label.hu,b.label.sv)}</span>`:`<span class="muted small">${m.kind==='items'?u('Pontozd mind a 14 feladatot.','Poängsätt alla 14 uppgifter.'):u('Írd be a mért értéket.','Skriv in det uppmätta värdet.')}</span>`}
    ${r.calc?`<span class="small muted">${m.kind==='distance'?u('Várt érték','Förväntat värde'):u('Számítás','Beräkning')}: ${esc(r.calc)}${r.lln?` · ${u('alsó határ','nedre gräns')} ${fmt(r.lln,0)} m${r.d<r.lln?` — <b>${u('alatta','under')}</b>`:''}`:''}</span>`:''}</div>
    ${msScale(m,r.v)}`;
}
function viewMeasures(id){
  if(id)msState.cur=id;const m=MS_BY[msState.cur];
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Klinika és rehabilitáció','Klinik och rehabilitering')),'tananyag'],[esc(u('Mérőeszközök','Utfallsmått')),null]])}
  <header class="page-head mod-hero" style="--c:var(--good)"><span class="mod-ic">${REGION_IC.neurorehab||REGION_IC.orthopaedics}</span><div class="stack" style="gap:4px">${H1('Mérőeszközök','Utfallsmått','instrumenta mensurae')}
    <p class="muted">${u('Gyakorold a gyakori klinikai tesztek pontozását és értelmezését: írd be az eredményt, és a skálán látod, mit jelent.','Öva på att poängsätta och tolka vanliga kliniska tester: skriv in resultatet och se på skalan vad det betyder.')}</p></div></header>
  <div class="tabs" role="tablist" id="msTabs">${MEASURES.map(x=>`<button role="tab" data-m="${x.id}" aria-selected="${x.id===m.id}">${esc(x.abbr)}</button>`).join('')}</div>
  <div class="ms-grid">
    <section class="card stack"><div><h2>${bi(m.name.hu,m.name.sv)}</h2><p class="small muted">${esc(m.name.en)} (${esc(m.abbr)})</p></div>
      <p>${bi(m.purpose.hu,m.purpose.sv)}</p>
      <h3 class="eyebrow">${u('Kivitelezés','Genomförande')}</h3><ol class="tq-steps">${m.procedure.map(s=>`<li>${bi(s.hu,s.sv)}</li>`).join('')}</ol>
      <h3 class="eyebrow">${u('Pontozás','Poängsättning')}</h3><div id="msForm">${msForm(m)}</div></section>
    <section class="card stack ms-side"><div id="msOut">${msResultHtml(m)}</div>
      <p class="small">${bi(m.change.hu,m.change.sv)}</p>
      <div class="row rm-chips">${(m.links||[]).map(rmChip).join('')}</div>${draftBadge('ms.'+m.id)}
      <p class="small muted">${bi(BUNDLE.measures.source.hu,BUNDLE.measures.source.sv)}</p></section></div>`;
}
function bindMeasures(){
  const st=msState,m=MS_BY[st.cur],out=()=>{$('#msOut').innerHTML=msResultHtml(m)};
  $('#msTabs').onclick=e=>{const b=e.target.closest('[data-m]');if(b)location.hash='meres-'+b.dataset.m};
  document.querySelectorAll('.ms-pts button').forEach(b=>b.onclick=()=>{st.berg[+b.dataset.i]=+b.dataset.p;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));out()});
  const fill=$('#msFill');if(fill)fill.onclick=()=>{st.berg=Array(14).fill(4);$('#msForm').innerHTML=msForm(m);bindMeasures()};
  const rs=$('#msReset');if(rs)rs.onclick=()=>{st.berg=Array(14).fill(null);$('#msForm').innerHTML=msForm(m);bindMeasures()};
  const inp=$('#msIn');if(inp)inp.oninput=()=>{if(m.kind==='time')st.tug=inp.value;else st.mwt10=inp.value;out()};
  document.querySelectorAll('[data-six]').forEach(i=>i.oninput=()=>{st.six[i.dataset.six]=i.value;out()});
  const sx=$('#msSex');if(sx)sx.onclick=e=>{const b=e.target.closest('[data-sex]');if(!b)return;st.six.sex=b.dataset.sex;sx.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));out()};
  document.querySelectorAll('.ms-mas select').forEach(s=>s.onchange=()=>{st.mas[s.dataset.g+s.dataset.sd]=s.value;out()});
}

/* ============================== CLINICAL CASE PLAYER (Phase 5) ==============================
   content/cases.json: history → examination → assessment → goals → plan → follow-up, with decision points. */
let CASES=[],CASE_BY={};
const csState={};// id -> {step, answers:{stepIndex: optionIndex}}
const CASE_KIND={history:[u('Anamnézis','Anamnes'),'📋'],exam:[u('Vizsgálat','Undersökning'),'🔍'],assessment:[u('Értékelés','Bedömning'),'🧩'],goals:[u('Célok','Mål'),'🎯'],plan:[u('Terv','Plan'),'🗂'],'follow-up':[u('Utánkövetés','Uppföljning'),'📈']};
const caseKind=k=>({history:u('Anamnézis','Anamnes'),exam:u('Vizsgálat','Undersökning'),assessment:u('Értékelés','Bedömning'),goals:u('Célok','Mål'),plan:u('Terv','Plan'),'follow-up':u('Utánkövetés','Uppföljning')})[k]||k;
const CASE_AREA={neuro:['Neurológia','Neurologi','nerve'],msk:['Mozgásszervi','Muskuloskeletal','muscle'],paed:['Gyermek','Barn','joint']};
function csSt(id){return csState[id]||(csState[id]={step:0,answers:{}})}
function viewCases(){
  const groups=['neuro','msk','paed'].map(a=>[a,CASES.filter(c=>c.area===a)]).filter(([,l])=>l.length);
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Klinika és rehabilitáció','Klinik och rehabilitering')),'tananyag'],[esc(u('Klinikai esetek','Kliniska fall')),null]])}
  <header class="page-head mod-hero" style="--c:var(--good)"><span class="mod-ic">${REGION_IC.neurorehab||REGION_IC.orthopaedics}</span><div class="stack" style="gap:4px">${H1('Klinikai esetek','Kliniska fall','casus clinici')}
    <p class="muted">${u('Vezesd végig a beteget: anamnézis, vizsgálat, értékelés, célok, terv és utánkövetés. Minden lépésnél döntened kell, és magyarázatot kapsz.','Följ patienten genom anamnes, undersökning, bedömning, mål, plan och uppföljning. Vid varje steg fattar du ett beslut och får en förklaring.')}</p></div></header>
  ${groups.map(([a,l])=>`<section class="card list-card"><h2 class="area-h">${lb(CASE_AREA[a][0],CASE_AREA[a][1])}</h2><div class="mgrid">${l.map(c=>{const s=csSt(c.id),qn=c.steps.filter(x=>x.question).length,ok=Object.entries(s.answers).filter(([i,o])=>c.steps[i].question.options[o].correct).length,done=Object.keys(s.answers).length;
    return `<a class="mcard" href="#eset-${esc(c.id)}" style="--c:var(--${CASE_AREA[a][2]});--cs:var(--${CASE_AREA[a][2]}-soft)"><span class="mcard-ic case-ic">${esc((c.title.hu.match(/\d+/)||[''])[0])}</span>
      <span class="mcard-main"><b>${esc(u(c.title.hu,c.title.sv))}</b><span class="small muted la">${esc(c.diagnosis.la)}</span><span class="small muted">${esc(u(c.setting.hu,c.setting.sv))}</span>
      <span class="small muted tnum">${c.steps.length} ${u('lépés','steg')} · ${qn} ${u('döntés','beslut')}${done?` · ${ok}/${done} ${u('helyes','rätt')}`:''}</span></span>
      <span class="bar"><i style="width:${Math.round(done/qn*100)||0}%"></i></span></a>`}).join('')}</div></section>`).join('')}`;
}
// case texts may hold a few formatting tags (p, b, ul, li); the build allows nothing else
function csHtml(hu,sv){
  const w=x=>/^\s*</.test(x)?x:`<p>${x}</p>`;
  if(lang==='hu'||!sv||sv===hu)return w(hu);if(lang==='sv')return `<div lang="sv">${w(sv)}</div>`;
  return `<div class="cs-bi"><div class="cs-hu"><span class="lang-tag">HU</span>${w(hu)}</div><div class="cs-sv" lang="sv"><span class="lang-tag sv">SV</span>${w(sv)}</div></div>`;
}
function caseStepHtml(c,i,cur){
  const s=c.steps[i],st=csSt(c.id),ans=st.answers[i],q=s.question;
  return `<article class="cs-step ${i===cur?'cur':'past'}" id="cs-step-${i}"><div class="cs-head"><span class="cs-kind ${s.kind}">${esc(caseKind(s.kind))}</span><h3>${bi(s.title.hu,s.title.sv)}</h3></div>
    <div class="cs-text">${csHtml(s.text.hu,s.text.sv)}</div>
    ${s.findings&&s.findings.length?`<div class="tbl"><table class="cs-find"><tbody>${s.findings.map(f=>`<tr><th>${bi(f.label.hu,f.label.sv)}</th><td>${csHtml(f.value.hu,f.value.sv)}</td></tr>`).join('')}</tbody></table></div>`:''}
    ${q?`<div class="cs-q"><div class="cs-prompt">${csHtml(q.prompt.hu,q.prompt.sv)}</div><div class="cs-opts">${q.options.map((o,k)=>{const cls=ans===undefined?'':o.correct?' ok':k===ans?' no':' dim';
      return `<button type="button" class="cs-opt${cls}" data-step="${i}" data-o="${k}" ${ans!==undefined?'disabled':''}>${csHtml(o.text.hu,o.text.sv)}</button>${ans!==undefined&&(k===ans||o.correct)?`<div class="cs-fb ${o.correct?'good':'bad'} small">${csHtml(o.feedback.hu,o.feedback.sv)}</div>`:''}`}).join('')}</div></div>`:''}
  </article>`;
}
function viewCase(id){
  const c=CASE_BY[id],st=csSt(id),cur=Math.min(st.step,c.steps.length-1),n=c.steps.length;
  const q=c.steps[cur].question,canNext=!q||st.answers[cur]!==undefined,qn=c.steps.filter(x=>x.question).length;
  const ok=Object.entries(st.answers).filter(([i,o])=>c.steps[i].question.options[o].correct).length,finished=st.step>=n-1&&canNext;
  const a=CASE_AREA[c.area];
  return `${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Klinikai esetek','Kliniska fall')),'esetek'],[esc(u(c.title.hu,c.title.sv)),null]])}
  <header class="page-head mod-hero" style="--c:var(--${a[2]})"><span class="mod-ic case-ic">${esc((c.title.hu.match(/\d+/)||[''])[0])}</span><div class="stack" style="gap:4px">
    <h1>${esc(u(c.title.hu,c.title.sv))}</h1>${lang==='both'?`<p class="h1-sv" lang="sv">${esc(c.title.sv)}</p>`:''}
    <p class="muted"><span class="la">${esc(c.diagnosis.la)}</span> · ${esc(u(c.setting.hu,c.setting.sv))}</p></div></header>
  <ol class="cs-track">${c.steps.map((s,i)=>`<li class="${i<cur?'done':i===cur?'cur':''}"><button type="button" data-go="${i}" ${i>st.step?'disabled':''}><span class="tnum">${i+1}</span>${esc(caseKind(s.kind))}</button></li>`).join('')}</ol>
  <div class="cs-grid"><div class="stack">
    ${c.steps.slice(0,cur+1).map((s,i)=>caseStepHtml(c,i,cur)).join('')}
    <div class="row" style="gap:8px">${!finished?`<button class="btn primary" id="csNext" ${canNext?'':'disabled'}>${canNext?u('Következő lépés','Nästa steg'):u('Előbb válaszolj','Svara först')} →</button>`:
      `<div class="rm-fb ${ok===qn?'good':'bad'}">${u(`Kész: ${ok}/${qn} döntés helyes.`,`Klart: ${ok}/${qn} beslut rätt.`)}</div><button class="btn ghost" id="csRestart">${u('Újrakezdés','Börja om')}</button><a class="btn primary" href="#esetek">${u('Többi eset','Fler fall')}</a>`}</div></div>
    <aside class="card stack cs-side"><h3 class="eyebrow">${u('Diagnózis','Diagnos')}</h3><p>${bi(c.diagnosis.hu,c.diagnosis.sv)}<br><span class="small muted la">${esc(c.diagnosis.la)}</span></p>
      ${c.measures.length?`<h3 class="eyebrow">${u('Mérőeszközök','Utfallsmått')}</h3><div class="row rm-chips">${c.measures.filter(m=>MS_BY[m]).map(m=>`<a class="chip rm-chip" href="#meres-${m}">${esc(MS_BY[m].abbr)} · ${esc(u(MS_BY[m].name.hu,MS_BY[m].name.sv))}</a>`).join('')}</div>`:''}
      <h3 class="eyebrow">${u('Kapcsolódó adatlapok','Relaterade faktablad')}</h3><div class="row rm-chips">${c.links.map(rmChip).join('')}</div>
      <p class="small muted tnum">${u('Döntések','Beslut')}: ${ok}/${Object.keys(st.answers).length} ${u('helyes','rätt')} · ${qn} ${u('összesen','totalt')}</p>${draftBadge(c.id)}</aside></div>`;
}
function bindCase(id){
  const c=CASE_BY[id],st=csSt(id),rer=(scrollTo)=>{render();if(scrollTo!==undefined){const el=$('#cs-step-'+scrollTo);if(el)el.scrollIntoView({block:'start'});scrollBy(0,-12)}};
  store.set('last',{t:'case',id});
  document.querySelectorAll('.cs-opt').forEach(b=>b.onclick=()=>{st.answers[+b.dataset.step]=+b.dataset.o;const y=scrollY;render();window.scrollTo(0,y)});
  const nx=$('#csNext');if(nx)nx.onclick=()=>{st.step=Math.min(st.step+1,c.steps.length-1);rer(st.step)};
  const rs=$('#csRestart');if(rs)rs.onclick=()=>{csState[id]={step:0,answers:{}};rer(0)};
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const el=$('#cs-step-'+b.dataset.go);if(el){el.scrollIntoView({block:'start',behavior:'smooth'})}});
}

/* ============================== POSTURE AND MOVEMENT ANALYSIS (Phase 4) ==============================
   content/posture.json: checklists (standing posture in three views, four movement tasks), each finding with possibly
   short and weak muscles, the next test and exercises, and patterns (Janda, Kendall) recognised from the findings.
   The figures are drawn here from the findings' "fig" parameters. */
let PS=null,PS_F={};
const psState={mode:'check',list:'allo',view:'side',sel:store.get('posture',{}),set:'short',prac:null,m3:null};
function psInit(){if(PS)return;PS=BUNDLE.posture;PS.checklists.forEach(cl=>cl.views.forEach(v=>v.items.forEach(it=>it.findings.forEach(f=>PS_F[f.id]={f,it,cl,v}))))}
const psKey=(cl,it)=>cl.id+'/'+it.id;
const psFound=sel=>Object.values(sel).filter(x=>PS_F[x]).map(x=>PS_F[x].f);
const psFigs=sel=>new Set(psFound(sel).map(f=>f.fig).filter(Boolean));
function psPatterns(ids){const s=new Set(ids);return PS.patterns.filter(p=>p.all.every(x=>s.has(x))&&p.any.filter(x=>s.has(x)).length>=(p.min||0))}
function psCR(p,closed){ // smooth Catmull-Rom path through points
  const n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))],f=x=>x.toFixed(1);let d=`M${f(p[0][0])},${f(p[0][1])}`;
  for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);
    d+=`C${f(b[0]+(c[0]-a[0])/6)},${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)},${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])},${f(c[1])}`}
  return d+(closed?'Z':'');
}
const psDot=(p,cls,r=4)=>`<circle class="${cls}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"/>`;
/* Side view, facing right (anterior = +x). The plumb line runs just in front of the lateral malleolus. */
function psSide(F){
  const P=118,G=400,h=k=>F.has(k),lean=h('hipFwd')?-14:0,cr=h('kneeFlex');
  const ank=[P-6,382],knee=[P+(h('kneeHyper')?-15:cr?13:-5),298+(cr?5:0)],hip=[P+(h('hipFwd')?17:0)+(cr?-5:0),218+(cr?8:0)];
  const th=(h('pelvisAnt')?24:h('pelvisPost')?-8:8)*Math.PI/180,C=[hip[0]-3,hip[1]-24],ca=Math.cos(th),sa=Math.sin(th);
  const ASIS=[C[0]+17*ca,C[1]+17*sa],PSIS=[C[0]-17*ca,C[1]-17*sa],S1=[PSIS[0]+5,PSIS[1]-4];
  const Kd=h('kyphosis')?17:8,Ld=h('lordosis')?15:h('flatLumbar')?1:8;
  const C7=[P-20+lean+(h('kyphosis')?5:0)+(h('headFwd')?4:0),104+(h('kyphosis')?6:0)];
  const sp=(t,o)=>[S1[0]+(C7[0]-S1[0])*t+o,S1[1]+(C7[1]-S1[1])*t];
  const SP=[S1,sp(.18,Ld),sp(.38,Ld*.2-Kd*.2),sp(.62,-Kd),sp(.82,-Kd*.6),C7],[,L3,T12,T8,T4]=SP;
  const E=[P+(h('headFwd')?21:0)+lean*.5,76+(h('kyphosis')?4:0)],A=[C7[0]+21+(h('shoulderFwd')?13:0),116+(h('kyphosis')?6:0)];
  const neck=[[C7[0],C7[1]],[(C7[0]+E[0])/2+5,(C7[1]+E[1])/2+8],[E[0]-6,E[1]+12]];
  const back=[[E[0]-18,E[1]+6],[C7[0]-9,C7[1]-4],...[T4,T8,T12,L3].map(p=>[p[0]-9,p[1]]),[S1[0]-9,S1[1]+6],[hip[0]-30,hip[1]-4],[hip[0]-21,hip[1]+26],
    [knee[0]-15,knee[1]-6],[(knee[0]+ank[0])/2-16,(knee[1]+ank[1])/2-14],[ank[0]-8,ank[1]],[ank[0]-12,G-3]];
  const belly=h('pelvisAnt')||h('lordosis')?7:h('flatLumbar')?-3:0;
  const front=[[P+46,G],[ank[0]+16,G-15],[(knee[0]+ank[0])/2+10,(knee[1]+ank[1])/2],[knee[0]+14,knee[1]-2],[hip[0]+22,hip[1]+36],[ASIS[0]+5,ASIS[1]+8],
    [L3[0]+34+belly,L3[1]+4],[T12[0]+40,T12[1]],[T8[0]+46,T8[1]],[T4[0]+44,T4[1]-2],[C7[0]+32,C7[1]+6],[E[0]+12,E[1]+26],[E[0]+20,E[1]+12]];
  const body=psCR([...back,...front],true);
  const off=k=>h(k)?' off':'',lm=(p,keys,lab)=>`${psDot(p,'ps-lm'+(keys.some(h)?' off':''),4.5)}<text class="ps-lml" x="${(p[0]-10).toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="end">${lab}</text>`;
  const elb=[A[0]+3,A[1]+92],wr=[A[0]+10,A[1]+168];
  return `<svg class="ps-svg" viewBox="0 0 220 410" role="img" aria-label="${u('Álló alak oldalról, függővonallal','Stående figur från sidan, med lodlinje')}">
    <line class="ps-ground" x1="20" x2="210" y1="${G}" y2="${G}"/>
    <path class="ps-body" d="${body}"/><circle class="ps-body" cx="${E[0]+4}" cy="${E[1]-8}" r="25"/><path class="ps-body" d="M${E[0]+28},${E[1]-6} l7,9 -7,2"/>
    <path class="ps-neck" d="${psCR(neck)}"/><path class="ps-spine${off('kyphosis')||off('lordosis')||off('flatLumbar')}" d="${psCR(SP)}"/>
    ${SP.map(p=>psDot(p,'ps-vert',2.4)).join('')}
    <line class="ps-pelvis${off('pelvisAnt')||off('pelvisPost')}" x1="${PSIS[0]}" y1="${PSIS[1]}" x2="${ASIS[0]}" y2="${ASIS[1]}"/>${psDot(ASIS,'ps-bone',3)}${psDot(PSIS,'ps-bone',3)}
    <polyline class="ps-bone-l" points="${hip} ${knee} ${ank}"/>
    <polyline class="ps-arm" points="${A} ${elb} ${wr}"/>
    <line class="ps-plumb" x1="${P}" x2="${P}" y1="28" y2="${G}"/><text class="ps-lml" x="${P+4}" y="24">${u('függővonal','lodlinje')}</text>
    ${lm(E,['headFwd'],u('fülcimpa','örsnibb'))}${lm(A,['shoulderFwd'],'acromion')}${lm(hip,['hipFwd'],'troch. major')}${lm([knee[0]+6,knee[1]],['kneeHyper','kneeFlex'],u('térd','knä'))}${lm(ank,[],'mall. lat.')}
  </svg>`;
}
/* Frontal plane: back or front view. The patient's right side is drawn at +x from behind, at -x from the front. */
function psFrontal(F,view){
  const X=110,G=400,h=k=>F.has(k),r=view==='back'?1:-1,x=d=>X+d*r;
  const sc=h('scoliosis'),shR=118-(h('shoulderHigh')?10:0)-(sc?5:0),shL=118,crR=196-(h('pelvisHigh')?9:0),crL=196;
  const kx=h('valgus')?13:h('varus')?31:21,ax=h('valgus')?31:h('varus')?14:21;
  const hipR=[x(24),226-(h('pelvisHigh')?6:0)],hipL=[x(-24),226],kR=[x(kx),310],kL=[x(-kx),310],aR=[x(ax),384],aL=[x(-ax),384];
  const wR=sc?40:34,wL=sc?29:34; // waist triangle: flatter on the convex (right) side
  const side=(s,sh,hp,k,a,w)=>{const o=d=>X+d*s*r;return {out:[[o(11),97],[o(43),sh-3],[o(47),sh+8],[o(39),sh+36],[o(w),180],[o(40),hp[1]-6],[o(37),262],[k[0]+s*r*13,k[1]],[a[0]+s*r*9,350],[a[0]+s*r*9,a[1]],[a[0]+s*r*12,G-2]],
    inn:[[a[0]-s*r*10,G-2],[a[0]-s*r*7,a[1]],[a[0]-s*r*9,350],[k[0]-s*r*11,k[1]],[o(6),262],[X,250]]}};
  const R=side(1,shR,hipR,kR,aR,wR),L=side(-1,shL,hipL,kL,aL,wL);
  const body=psCR([...R.out,...R.inn,...L.inn.slice(0,-1).reverse(),...L.out.slice().reverse()],true);
  const tilt=h('headTilt')?-11*r:0,spine=[[X,104],[x(sc?9:0),135],[x(sc?16:0),160],[x(sc?6:0),188],[x(sc?-6:0),206],[X,228]];
  const arm=(s,sh,w)=>{const o=d=>X+d*s*r;return `<polyline class="ps-arm" points="${o(47)},${sh+10} ${o(w+19)},${sh+92} ${o(w+21)},${sh+150}"/>`};
  const ref=(y,cls)=>`<line class="ps-ref${cls}" x1="40" x2="180" y1="${y}" y2="${y}"/>`;
  let marks='';
  if(view==='back'){
    const ma=h('scapAbd')?31:20,scap=(s,sh,wing)=>{const o=d=>X+d*s*r;return `<path class="ps-scap${wing?' off wing':''}${h('scapAbd')?' off':''}" d="M${o(ma)},${sh+8} L${o(ma+3)},${sh+50} L${o(ma+19)},${sh+12} Z"/>`};
    marks=`${ref(shL,h('shoulderHigh')||sc?' off':'')}${ref(crL,h('pelvisHigh')?' off':'')}
      ${scap(1,shR,h('scapWing'))}${scap(-1,shL,false)}
      <path class="ps-spine${sc?' off':''}" d="${psCR(spine)}"/>${spine.map(p=>psDot(p,'ps-vert',2.2)).join('')}
      <line class="ps-pelvis${h('pelvisHigh')?' off':''}" x1="${x(40)}" y1="${crR}" x2="${x(-40)}" y2="${crL}"/>${psDot([x(12),crR+18],'ps-bone',2.6)}${psDot([x(-12),crL+18],'ps-bone',2.6)}
      ${[[aR,1],[aL,-1]].map(([a,s])=>{const lat=h('heelValgus')?7:h('heelVarus')?-6:0;return `<line class="ps-heel${lat?' off':''}" x1="${a[0]}" y1="${a[1]-22}" x2="${a[0]+s*r*lat}" y2="${G-2}"/>`}).join('')}`;
  }else{
    const pat=(k,s)=>{const sq=h('patSquint');return `<ellipse class="ps-pat${sq?' off':''}" cx="${k[0]-(sq?s*r*4:0)}" cy="${k[1]-2}" rx="6" ry="8" transform="rotate(${sq?-s*r*24:0} ${k[0]} ${k[1]})"/>`};
    const foot=(a,s)=>{const o=d=>a[0]+d*s*r,hv=h('halluxValgus');
      return `<path class="ps-foot" d="M${o(-11)},${G-12} L${o(13)},${G-12} L${o(16)},${G} L${o(-14)},${G} Z"/>
      ${h('flatFoot')?`<path class="ps-arch off" d="M${o(-14)},${G} q-3,-5 2,-10"/>`:h('highArch')?`<path class="ps-arch off" d="M${o(-15)},${G} q4,-14 13,-12"/>`:''}
      <line class="ps-toe${hv?' off':''}" x1="${o(-9)}" y1="${G-10}" x2="${o(hv?-1:-11)}" y2="${G+4}"/>${hv?psDot([o(-12),G-8],'ps-lm off',2.6):''}`};
    marks=`${ref(shL,h('shoulderHigh')||sc?' off':'')}${ref(crL+10,h('pelvisHigh')?' off':'')}
      <path class="ps-bone-l" d="M${x(40)},${shR+2} Q${X},${(shR+shL)/2+8} ${x(-40)},${shL+2}"/><line class="ps-bone-l" x1="${X}" y1="108" x2="${X}" y2="170"/>${psDot([X,198],'ps-bone',2.2)}
      ${psDot([x(30),crR+10],'ps-bone',3)}${psDot([x(-30),crL+10],'ps-bone',3)}${pat(kR,1)}${pat(kL,-1)}${foot(aR,1)}${foot(aL,-1)}`;
  }
  return `<svg class="ps-svg" viewBox="0 0 220 410" role="img" aria-label="${view==='back'?u('Álló alak hátulról','Stående figur bakifrån'):u('Álló alak elölről','Stående figur framifrån')}">
    <line class="ps-ground" x1="20" x2="200" y1="${G}" y2="${G}"/><path class="ps-body" d="${body}"/>
    <g transform="rotate(${tilt} ${X} 98)"><circle class="ps-body${h('headTilt')?' off-b':''}" cx="${X}" cy="68" r="25"/>${view==='front'?`<line class="ps-bone-l" x1="${X}" y1="62" x2="${X}" y2="76"/>`:''}</g>
    ${arm(1,shR,wR)}${arm(-1,shL,wL)}${marks}
    <line class="ps-plumb" x1="${X}" x2="${X}" y1="28" y2="${G}"/>
    <text class="ps-lml" x="${x(60)}" y="40" text-anchor="middle">${u('J','H')}</text><text class="ps-lml" x="${x(-60)}" y="40" text-anchor="middle">${u('B','V')}</text></svg>`;
}
function psFigure(F,view){return view==='side'?psSide(F):psFrontal(F,view)}
function psDetail(f){
  const ch=(ids,cls)=>ids.map(rmChip).join('');
  return `<div class="ps-detail"><p>${bi(f.meaning.hu,f.meaning.sv)}</p>
    ${f.next?`<p class="small"><b>${u('Következő vizsgálat','Nästa test')}:</b> ${bi(f.next.hu,f.next.sv)}</p>`:''}
    ${f.short.length?`<div class="ps-mus"><span class="ps-tag short">${u('Lehet rövid / túlműködő','Kan vara kort / överaktiv')}</span><div class="row rm-chips">${ch(f.short)}</div></div>`:''}
    ${f.weak.length?`<div class="ps-mus"><span class="ps-tag weak">${u('Lehet gyenge','Kan vara svag')}</span><div class="row rm-chips">${ch(f.weak)}</div></div>`:''}
    ${f.exercises.length||f.links.length?`<div class="row rm-chips">${f.links.map(rmChip).join('')}${f.exercises.map(rmChip).join('')}</div>`:''}</div>`;
}
function psItems(cl,v,sel,opt={}){
  return v.items.map(it=>{const k=psKey(cl,it),cur=sel[k],res=opt.truth?(opt.truth[k]||'ok'):null,mark=res?((cur||'ok')===res?(res==='ok'?'':' right'):' wrong'):'';
    return `<div class="ps-item${cur&&cur!=='ok'?' found':''}${mark}" data-k="${k}">
      <div class="ps-q"><b>${bi(it.label.hu,it.label.sv)}</b><span class="small muted">${bi(it.look.hu,it.look.sv)}</span></div>
      <div class="seg ps-opts" role="group">${[['ok',u('Rendben','Normalt')]].concat(it.findings.map(f=>[f.id,u(f.label.hu,f.label.sv)])).map(([id,l])=>`<button type="button" data-f="${id}" aria-pressed="${(cur||'')===id}"${res&&res===id?' class="truth"':''}>${esc(l)}</button>`).join('')}</div>
      ${!opt.truth&&PS_F[cur]?psDetail(PS_F[cur].f):''}
      ${res&&res!=='ok'?`<p class="small ps-ans">${u('Helyes','Rätt')}: <b>${esc(u(PS_F[res].f.label.hu,PS_F[res].f.label.sv))}</b> · ${bi(PS_F[res].f.meaning.hu,PS_F[res].f.meaning.sv)}</p>`:res&&mark===' wrong'?`<p class="small ps-ans">${u('Itt nincs eltérés.','Ingen avvikelse här.')}</p>`:''}</div>`}).join('');
}
function psModel(ids){const c={};ids.forEach(id=>{const m=MODEL_OF[id];if(m)c[m.id]=(c[m.id]||0)+1});const best=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];
  if(!best)return null;const m=MODELS3D.find(x=>x.id===best[0]);return {m,sel:ids.filter(id=>MODEL_OF[id]===m)}}
function psTally(found,k){const t={};found.forEach(f=>f[k].forEach(x=>t[x]=(t[x]||0)+1));return Object.entries(t).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
function psReport(){
  const found=psFound(psState.sel);
  if(!found.length)return `<p class="muted">${u('Még nincs eltérés megjelölve. Válassz egy listát, és jelöld, amit látsz; itt jelenik meg az összegzés, a felismert mintázatok és az izmok 3D-ben.','Inga avvikelser markerade än. Välj en lista och markera vad du ser; här visas sammanfattningen, igenkända mönster och musklerna i 3D.')}</p>`;
  const pats=psPatterns(found.map(f=>f.id)),sh=psTally(found,'short'),wk=psTally(found,'weak');
  const tl=(l,cls)=>l.length?`<div class="row rm-chips">${l.map(([id,n])=>`<span class="ps-mchip ${cls}">${rmChip(id)}${n>1?`<span class="ps-n tnum">×${n}</span>`:''}</span>`).join('')}</div>`:`<p class="small muted">–</p>`;
  const nexts=found.filter(f=>f.next),exs=[...new Set(found.flatMap(f=>f.exercises))];
  return `<div class="ps-rep">
    <div><h3 class="eyebrow">${u('Megjelölt eltérések','Markerade avvikelser')} · ${found.length}</h3>
      <ul class="ps-flist">${PS.checklists.map(cl=>{const fs=found.filter(f=>PS_F[f.id].cl===cl);return fs.length?`<li><b>${esc(u(cl.name.hu,cl.name.sv))}:</b> ${fs.map(f=>esc(u(f.label.hu,f.label.sv))).join(' · ')}</li>`:''}).join('')}</ul></div>
    ${pats.length?`<div class="ps-pats">${pats.map(p=>`<div class="ps-pat-card"><b>${lang==='la'?`<span class="la">${esc(p.name.la)}</span>`:bi(p.name.hu,p.name.sv)}</b><p class="small">${bi(p.text.hu,p.text.sv)}</p><div class="row rm-chips">${p.links.map(rmChip).join('')}</div></div>`).join('')}</div>`
      :`<p class="small muted">${u('Nincs felismert mintázat (Janda, Kendall).','Inget igenkänt mönster (Janda, Kendall).')}</p>`}
    <div class="ps-two"><div><span class="ps-tag short">${u('Lehet rövid / túlműködő','Kan vara kort / överaktiv')}</span>${tl(sh,'short')}</div><div><span class="ps-tag weak">${u('Lehet gyenge','Kan vara svag')}</span>${tl(wk,'weak')}</div></div>
    ${nexts.length?`<div><h3 class="eyebrow">${u('Következő vizsgálatok','Nästa tester')}</h3><ul class="ps-flist">${nexts.map(f=>`<li><b>${esc(u(f.label.hu,f.label.sv))}:</b> ${bi(f.next.hu,f.next.sv)}</li>`).join('')}</ul></div>`:''}
    ${exs.length?`<div><h3 class="eyebrow">${u('Gyakorlatok a könyvtárból','Övningar från biblioteket')}</h3><div class="row rm-chips">${exs.map(rmChip).join('')}</div></div>`:''}
    <p class="small muted">${bi('A megfigyelés hipotézist ad, nem diagnózist: az izmok hosszát és erejét tesztekkel kell igazolni, és a testtartás eltérései önmagukban gyengén jósolják a fájdalmat.','Observationen ger en hypotes, inte en diagnos: musklernas längd och styrka ska prövas med tester, och hållningsavvikelser förutsäger i sig smärta dåligt.')}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="psCopy">${u('Összegzés másolása','Kopiera sammanfattning')}</button><button class="btn ghost" type="button" id="psClear">${u('Minden jelölés törlése','Rensa alla markeringar')}</button></div>
  </div>`;
}
function psText(){
  const found=psFound(psState.sel),L=o=>u(o.hu,o.sv),lines=[u('Testtartás- és mozgáselemzés','Hållnings- och rörelseanalys')+' · '+new Date().toLocaleDateString(lang==='sv'?'sv-SE':'hu-HU'),''];
  PS.checklists.forEach(cl=>{const fs=found.filter(f=>PS_F[f.id].cl===cl);if(fs.length){lines.push(L(cl.name)+':');fs.forEach(f=>lines.push('  – '+L(f.label)))}});
  const pats=psPatterns(found.map(f=>f.id));if(pats.length){lines.push('',u('Mintázatok','Mönster')+': '+pats.map(p=>L(p.name)).join('; '))}
  const nm=([id])=>SHEETS[id]?SHEETS[id].la:id;
  lines.push('',u('Lehet rövid / túlműködő','Kan vara kort / överaktiv')+': '+psTally(found,'short').map(nm).join(', '));
  lines.push(u('Lehet gyenge','Kan vara svag')+': '+psTally(found,'weak').map(nm).join(', '));
  const nx=found.filter(f=>f.next);if(nx.length){lines.push('',u('Következő vizsgálatok','Nästa tester')+':');nx.forEach(f=>lines.push('  – '+L(f.next)))}
  return lines.join('\n');
}
function psNewCase(){
  const cl=PS.checklists[0],items=cl.views.flatMap(v=>v.items.map(it=>[v,it])),pick=shuffle(items.slice()).slice(0,2+Math.floor(Math.random()*2)),truth={};
  pick.forEach(([v,it])=>{truth[psKey(cl,it)]=it.findings[Math.floor(Math.random()*it.findings.length)].id});
  psState.prac={truth,ans:{},checked:false};
}
function psPractice(){
  if(!psState.prac)psNewCase();
  const p=psState.prac,cl=PS.checklists[0],F=new Set(Object.values(p.truth).map(id=>PS_F[id].f.fig));
  let res='';
  if(p.checked){const keys=cl.views.flatMap(v=>v.items.map(it=>psKey(cl,it))),hit=keys.filter(k=>p.truth[k]&&p.ans[k]===p.truth[k]).length,fp=keys.filter(k=>!p.truth[k]&&p.ans[k]&&p.ans[k]!=='ok').length,n=Object.keys(p.truth).length;
    res=`<div class="ms-res ${hit===n&&!fp?'good':hit?'warn':'bad'}"><span class="eyebrow">${u('Eredmény','Resultat')}</span><b class="tnum">${hit} / ${n}</b><span class="small">${u('felismert eltérés','igenkända avvikelser')}${fp?` · ${fp} ${u('téves jelölés','felaktiga markeringar')}`:''}</span></div>`}
  return `<p class="muted">${u('Az alakon 2–3 eltérés látszik. Nézd meg mindhárom nézetet, és jelöld a listában, amit látsz; a meg nem jelölt sorok „rendben” számítanak.','Figuren har 2–3 avvikelser. Titta på alla tre vyerna och markera i listan vad du ser; omarkerade rader räknas som normala.')}</p>
    <div class="ps-figs3">${['side','back','front'].map(v=>`<figure class="card ps-fig"><figcaption class="eyebrow">${esc(u(cl.views.find(x=>x.id===v).name.hu,cl.views.find(x=>x.id===v).name.sv).replace(/ \(.*\)$/,''))}</figcaption>${psFigure(F,v)}</figure>`).join('')}</div>
    <div class="ps-grid"><section class="card" id="psPrac">${cl.views.map(v=>`<h3 class="eyebrow ps-vh">${esc(u(v.name.hu,v.name.sv))}</h3>${psItems(cl,v,p.ans,{truth:p.checked?p.truth:null})}`).join('')}</section>
      <aside class="stack ps-side" style="gap:10px">${res}<div class="row" style="gap:8px;flex-wrap:wrap">${p.checked?'':`<button class="btn primary" type="button" id="psCheck">${u('Ellenőrzés','Rätta')}</button>`}<button class="btn" type="button" id="psNew">${u('Új eset','Nytt fall')}</button></div></aside></div>`;
}
function viewPosture(){
  psInit();const st=psState,cl=PS.checklists.find(c=>c.id===st.list)||PS.checklists[0];
  if(!cl.views.some(v=>v.id===st.view))st.view=cl.views[0].id;
  const v=cl.views.find(x=>x.id===st.view),F=psFigs(st.sel),cnt=c=>c.views.reduce((a,v)=>a+v.items.filter(it=>st.sel[psKey(c,it)]).length,0),tot=c=>c.views.reduce((a,v)=>a+v.items.length,0);
  const head=`${crumbs([[esc(u('Tananyag','Kursinnehåll')),'tananyag'],[esc(u('Mozgás és gyakorlatok','Rörelse och övningar')),'tananyag'],[esc(u('Testtartás és mozgáselemzés','Hållning och rörelseanalys')),null]])}
  <header class="page-head mod-hero" style="--c:var(--accent)"><span class="mod-ic">${REGION_IC.movement}</span><div class="stack" style="gap:4px">${H1('Testtartás- és mozgáselemzés','Hållnings- och rörelseanalys','analysis posturae et motus')}
    <p class="muted">${u('Vezetett ellenőrzőlista álló testtartáshoz (oldalról, hátulról, elölről) és négy mozgásfeladathoz. Amit megjelölsz, az alakon is látszik; az összegzés mintázatokat, lehetséges rövid és gyenge izmokat, következő teszteket és gyakorlatokat ad.','Guidad checklista för stående hållning (från sidan, bakifrån, framifrån) och fyra rörelseuppgifter. Det du markerar syns på figuren; sammanfattningen ger mönster, möjliga korta och svaga muskler, nästa tester och övningar.')}</p></div></header>
  <div class="seg" id="psMode" style="margin:4px 0 10px">${[['check',u('Ellenőrzőlista','Checklista')],['practice',u('Gyakorlás: mit látsz?','Övning: vad ser du?')]].map(([k,l])=>`<button type="button" data-m="${k}" aria-pressed="${st.mode===k}">${l}</button>`).join('')}</div>`;
  if(st.mode==='practice')return head+psPractice();
  const isP=cl.kind==='posture';
  return head+`<div class="tabs" role="tablist" id="psLists">${PS.checklists.map(c=>`<button role="tab" data-l="${c.id}" aria-selected="${c===cl}">${esc(lang==='la'?c.name.la:u(c.name.hu,c.name.sv))} <span class="ps-cnt tnum">${cnt(c)}/${tot(c)}</span></button>`).join('')}</div>
  <div class="ps-grid">
    <aside class="stack ps-side" style="gap:10px">
      ${isP?`<div class="seg" id="psViews">${cl.views.map(x=>`<button type="button" data-v="${x.id}" aria-pressed="${x===v}">${esc(u(x.name.hu,x.name.sv).replace(/ \(.*\)$/,''))}</button>`).join('')}</div>
      <figure class="card ps-fig" id="psFig">${psFigure(F,v.id)}</figure>`:''}
      <div class="card"><p class="small">${bi(cl.intro.hu,cl.intro.sv)}</p>${cl.id==='jarasmegf'?`<p class="small" style="margin-top:6px"><a href="#jaras">${u('A járásciklus animációja','Animation av gångcykeln')} →</a></p>`:''}</div>
    </aside>
    <section class="card"><h2>${bi(v.name.hu,v.name.sv)}</h2><div id="psItems">${psItems(cl,v,st.sel)}</div>
      ${isP?`<div class="row" style="gap:8px;margin-top:10px">${cl.views.map((x,i)=>x===v&&cl.views[i+1]?`<button class="btn" type="button" data-v="${cl.views[i+1].id}">${esc(u(cl.views[i+1].name.hu,cl.views[i+1].name.sv).replace(/ \(.*\)$/,''))} →</button>`:'').join('')}</div>`:''}</section>
  </div>
  <section class="card ps-repbox"><div class="ps-repgrid"><div><h2>${lb('Összegzés','Sammanfattning')}</h2><div id="psRep">${psReport()}</div></div>
    <aside id="ps3d">${psSetSeg()}<div id="ps3dBox">${v3dPanel(MODELS3D.find(m=>m.id==='trunk-head')||MODELS3D[0],lb('Érintett izmok 3D-ben','Berörda muskler i 3D'))}</div></aside></div>
    <p class="small muted">${bi(PS.source.hu,PS.source.sv)}</p>
    <div class="row rm-chips">${['ph.analysis-posturae','ph.centrum-gravitatis','ph.gressus-pathologicus'].map(rmChip).join('')}<a class="chip rm-chip" href="#modul-biomechanika">${u('Modul: Biomechanika és járás','Modul: Biomekanik och gång')} →</a></div></section>`;
}
const psSetSeg=()=>`<div class="seg" id="psSet">${[['short',u('Rövid / túlműködő','Korta / överaktiva')],['weak',u('Gyenge','Svaga')]].map(([k,l])=>`<button type="button" data-s="${k}" aria-pressed="${psState.set===k}">${l}</button>`).join('')}</div>`;
function ps3d(){
  const box=$('#ps3dBox');if(!box)return;const found=psFound(psState.sel),ids=psTally(found,psState.set).map(([id])=>id),pm=psModel(ids);
  if(!pm){psState.m3=null;if(viewer){viewer.dispose();viewer=null}box.querySelector('.v3d').innerHTML=`<p class="small muted v3d-intro">${found.length?u('Ehhez a csoporthoz nincs izom a 3D-modellekben.','Ingen muskel i den här gruppen finns i 3D-modellerna.'):u('Jelölj eltérést: az érintett izmok itt világítanak.','Markera en avvikelse: de berörda musklerna lyser här.')}</p>`;return}
  const label=pm.sel.slice(0,3).map(id=>SHEETS[id].la).join(', ')+(pm.sel.length>3?` +${pm.sel.length-3}`:'');
  if(viewer&&psState.m3===pm.m.id){viewer.highlight(pm.sel,false);const l=box.querySelector('.v3d-label');if(l)l.textContent=label;return}
  psState.m3=pm.m.id;box.innerHTML=v3dPanel(pm.m,lb('Érintett izmok 3D-ben','Berörda muskler i 3D'));mount3d(box,null,{model:pm.m,sel:pm.sel,label});
}
function bindPosture(){
  psInit();const st=psState;
  $('#psMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.mode=b.dataset.m;st.m3=null;render()};
  if(st.mode==='practice'){
    const pr=$('#psPrac');pr.onclick=e=>{const b=e.target.closest('[data-f]');if(!b||st.prac.checked)return;const k=b.closest('[data-k]').dataset.k;st.prac.ans[k]=b.dataset.f;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
    const c=$('#psCheck');if(c)c.onclick=()=>{st.prac.checked=true;const y=scrollY;render();scrollTo(0,y)};
    $('#psNew').onclick=()=>{psNewCase();render()};
    return;
  }
  $('#psLists').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;st.list=b.dataset.l;st.view=null;const y=scrollY;render();scrollTo(0,y)};
  const act=$('#psLists [aria-selected="true"]');if(act&&act.scrollIntoView)act.scrollIntoView({block:'nearest',inline:'nearest'});
  document.querySelectorAll('#psViews [data-v], .ps-grid .btn[data-v]').forEach(b=>b.onclick=()=>{st.view=b.dataset.v;const y=scrollY;render();scrollTo(0,y)});
  const refresh=()=>{store.set('posture',st.sel);const cl=PS.checklists.find(c=>c.id===st.list),v=cl.views.find(x=>x.id===st.view);
    $('#psItems').innerHTML=psItems(cl,v,st.sel);const fig=$('#psFig');if(fig)fig.innerHTML=psFigure(psFigs(st.sel),v.id);
    $('#psRep').innerHTML=psReport();bindRep();ps3d();
    document.querySelectorAll('#psLists [data-l]').forEach(b=>{const c=PS.checklists.find(x=>x.id===b.dataset.l);b.querySelector('.ps-cnt').textContent=`${c.views.reduce((a,v)=>a+v.items.filter(it=>st.sel[psKey(c,it)]).length,0)}/${c.views.reduce((a,v)=>a+v.items.length,0)}`})};
  $('#psItems').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const k=b.closest('[data-k]').dataset.k;
    if(st.sel[k]===b.dataset.f)delete st.sel[k];else st.sel[k]=b.dataset.f;refresh()};
  const bindRep=()=>{const cp=$('#psCopy');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(psText());cp.textContent=u('Kimásolva ✓','Kopierat ✓')}catch(e){cp.textContent=u('A másolás nem sikerült','Kunde inte kopiera')}};
    const cl=$('#psClear');if(cl)cl.onclick=()=>{st.sel={};refresh()}};
  bindRep();
  $('#psSet').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.set=b.dataset.s;document.querySelectorAll('#psSet button').forEach(x=>x.setAttribute('aria-pressed',x===b));ps3d()};
  st.m3=null;ps3d();
}

/* ============================== ROUTER ============================== */
const VIEWS={vizsga:[viewExam,bindExam],tartas:[viewPosture,bindPosture],meres:[()=>viewMeasures(),bindMeasures],esetek:[viewCases],jaras:[viewGait,bindGait],nyomatek:[viewTorque,bindTorque],lezio:[viewLesion,bindLesion],gyokterkep:[viewRootMap,bindRootMap],tananyag:[viewLibrary,bindLibrary],haladas:[viewStats,bindStats],modulok:[viewHub,bindLibrary],attekintes:[viewHome,bindHome],szotar:[viewDict,bindDict],plexus:[viewPlexus,bindPlexus],agyidegek:[viewCN,bindCN],'ki-utvonal':[viewKI],kviz:[viewQuiz,bindQuiz],statisztika:[viewStats,bindStats]};
function render(){
  const id=(location.hash||'').slice(1);
  const modId=id.startsWith('modul-')?id.slice(6):(id==='vall'?'vall':null);
  const sheetId=id.startsWith('a-')?id.slice(2):null;
  const key=VIEWS[id]?id:sheetId&&SHEETS[sheetId]?id:(modId&&MODS[modId]&&!CUSTOM_MODULE_VIEWS[modId]?'modul-'+modId:'attekintes');
  const view=VIEWS[key]||(sheetId?[()=>viewSheet(sheetId),()=>bindSheet(sheetId)]:[()=>viewModule(modId),()=>bindModule(modId)]);
  if(key!=='kviz')clearInterval(timerInt);
  // an answered question is finished: move on instead of showing it locked
  if(key==='kviz'&&quizState&&quizState.answered){quizState.i++;quizState.answered=false;quizState.order=null;quizState.matchOpts=null}
  renderNav(key);
  $('#view').innerHTML=`<div class="lang-mobile"><div class="seg">${langSwitch()}</div></div>`+view[0]();
  if(view[1])view[1]();
  bindSearch($('#gsearch'));
}
window.addEventListener('hashchange',()=>{if(TERMS){render();window.scrollTo(0,0)}});

/* ============================== CONTENT LOADING ==============================
   content.json is built from content/*.json by tools/build.py. The views below were
   written against the prototype's in-memory shapes, so hydrate() maps the content
   model onto those shapes. New views should read BUNDLE directly. */
const STRUCT_MODULE={};
let EXERCISES_FOR={},REFLEXES_FOR={},FIELD_LABELS={},EXERCISE_TYPES={},REFLEX_CLASSES={},MOD3D={};
let EX3D={};
let BUNDLE=null,MODS={},MOD_LESSONS={},REGIONS={},MODELS3D=[],MODEL_OF={};
const REVIEW={};
const CAT_KEY={basics:'alap',bones:'csont',joints:'izulet',muscles:'izom',nervous:'ideg',physiology:'elettan'};
const KIND={muscle:'izom',joint:'izulet',nerve:'ideg'};
const FIELD_KEYS={
  muscle:{location:'loc',origin:'origo',insertion:'insertio',innervation:'innervatio',bloodSupply:'ver',action:'actio',synergists:'syn',antagonists:'ant',joints:'izulet',palpation:'palp',clinicalTests:'teszt',clinicalRelevance:'klin'},
  joint:{bones:'csontok',jointType:'tipus',capsule:'tok',ligaments:'szalag',stabilizers:'stab',movements:'mozgas',muscles:'izmok',innervation:'beidegzes',function:'funkcio',examination:'vizsg',compensations:'komp',clinicalRelevance:'klin'},
  nerve:{origin:'eredes',course:'lefutas',motor:'motor',sensory:'szenz',examination:'vizsg',injurySites:'serules',deficits:'tunetek'}
};
const CN_KEYS={nuclei:'nuc',brainstemOrigin:'ered',skullExit:'kilep',function:'fn',innervates:'izom',examination:'teszt',lesion:'lez'};
const MODALITY_KEY={sensory:'S',motor:'M','motor+parasympathetic':'M+P',mixed:'Kevert'};
const LESSON_KEY={basic:'alap',university:'egyetem',clinical:'klinika'};

function hydrate(b){
  BUNDLE=b;
  const sv={sheets:{},layers:{},lesions:{},pxRoots:[],pxBranches:[],cn:{},q:{},ki:[]};
  const rv=(id,r)=>{REVIEW[id]=r||{status:'draft'}};
  // taxonomy
  CAT_SV={};Object.entries(b.taxonomy.termCategories).forEach(([k,v])=>{const o=CAT_KEY[k];if(CAT[o]){CAT[o].label=v.hu;CAT_SV[o]=v.sv}});
  TOPICS={};TOPICS_SV={};Object.entries(b.taxonomy.quizTopics).forEach(([k,v])=>{TOPICS[k]=v.hu;TOPICS_SV[k]=v.sv});
  // terms
  TERMS=b.terms.map(t=>{const a=[t.name.hu,t.name.sv,t.name.la,CAT_KEY[t.category],t.synonymsHu||''];a.id=t.id;rv(t.id,t.review);return a});
  // structures
  SHEETS={};
  EXERCISES_FOR={};REFLEXES_FOR={};FIELD_LABELS=b.taxonomy.fieldLabels||{};EXERCISE_TYPES=b.taxonomy.exerciseTypes||{};REFLEX_CLASSES=b.taxonomy.reflexClasses||{};
  b.structures.forEach(s=>{
    if(!KIND[s.type]){ // generic kinds: brain, pathway, topic, condition, exercise
      SHEETS[s.id]={kind:s.type,generic:true,hu:s.name.hu,sv:s.name.sv,la:s.name.la,fields:s.fields,targets:s.targets||[],exerciseType:s.exerciseType,reflexClass:s.reflexClass};
      sv.sheets[s.id]={};rv(s.id,s.review);STRUCT_MODULE[s.id]=s.module;
      const xf=s.type==='reflex'?REFLEXES_FOR:EXERCISES_FOR;(s.targets||[]).forEach(t=>{(xf[t]=xf[t]||[]).push(s.id)});
      return;
    }
    const o={kind:KIND[s.type],hu:s.name.hu,sv:s.name.sv,la:s.name.la},v={};
    Object.entries(s.fields).forEach(([k,p])=>{const ok=FIELD_KEYS[s.type][k];o[ok]=p.hu;v[ok]=p.sv});
    if(s.rom){o.rom=s.rom.map(r=>[r.movement.hu,r.degrees]);v.rom=s.rom.map(r=>r.movement.sv)}
    SHEETS[s.id]=o;sv.sheets[s.id]=v;rv(s.id,s.review);STRUCT_MODULE[s.id]=s.module;
  });
  // modules
  MODS={};MOD_LESSONS={};
  b.modules.forEach(m=>{MODS[m.id]=m;MOD_LESSONS[m.id]={};Object.entries(m.lessons||{}).forEach(([k,p])=>{MOD_LESSONS[m.id][LESSON_KEY[k]]=p})});
  REGIONS=b.taxonomy.regions||{};
  const mod=id=>b.modules.find(m=>m.id===id)||{};
  const vall=mod('vall'),plex=mod('plexus');
  SHEET_ORDER=vall.structures||[];
  LAYERS={};PX_LAYERS={};
  [['vall',vall,LAYERS],['plexus',plex,PX_LAYERS]].forEach(([id,m,target])=>{sv.layers[id]={};
    Object.entries(m.lessons||{}).forEach(([k,p])=>{target[LESSON_KEY[k]]=p.hu;sv.layers[id][LESSON_KEY[k]]=p.sv})});
  PX_LESIONS={};(plex.lesions||[]).forEach(l=>{PX_LESIONS[l.id]={label:l.label.hu,roots:l.roots,trunks:l.trunks,text:l.text.hu};sv.lesions[l.id]={label:l.label.sv,text:l.text.sv}});
  PX_ROOTS=(plex.rootExam||[]).map(r=>[r.root,r.dermatome.hu,r.myotome.hu,r.reflex.hu]);
  sv.pxRoots=(plex.rootExam||[]).map(r=>[r.root,r.dermatome.sv,r.myotome.sv,r.reflex.sv]);
  PX_BRANCHES=(plex.proximalBranches||[]).map(r=>[r.origin.hu,r.nerve,r.area.hu]);
  sv.pxBranches=(plex.proximalBranches||[]).map(r=>[r.origin.sv,r.nerve,r.area.sv]);
  MEASURES=(b.measures&&b.measures.measures)||[];MS_BY={};MEASURES.forEach(m=>{MS_BY[m.id]=m;rv('ms.'+m.id,m.review);VIEWS['meres-'+m.id]=[()=>viewMeasures(m.id),bindMeasures]});
  CASES=(b.cases&&b.cases.cases)||[];CASE_BY={};CASES.forEach(c=>{CASE_BY[c.id]=c;rv(c.id,c.review);VIEWS['eset-'+c.id]=[()=>viewCase(c.id),()=>bindCase(c.id)]});
  LESIONS=b.lesions||[];LZ_BY={};LESIONS.forEach(z=>{LZ_BY[z.id]=z;rv(z.id,z.review)});
  SEGS=(b.segments&&b.segments.segments)||[];SEG_BY={};SEGS.forEach(s=>{SEG_BY[s.root]=s;rv(s.id,s.review)});
  // cranial nerves
  CN=b.cranialNerves.map(c=>{const o={n:c.number,la:c.name.la,hu:c.name.hu,sv:c.name.sv,type:MODALITY_KEY[c.modality]},v={};
    Object.entries(c.fields).forEach(([k,p])=>{o[CN_KEYS[k]]=p.hu;v[CN_KEYS[k]]=p.sv});sv.cn[c.number]=v;rv(c.id,c.review);return o});
  // KI programme
  LINK_SV={};
  b.ki.courses.forEach(c=>{if(c.code)VIEWS['vizsga-'+c.code]=[viewExam,bindExam]});
  KI=b.ki.courses.map((c,i)=>{sv.ki[i]=c.topics.map(t=>t.sv);
    (c.links||[]).forEach(l=>{LINK_SV[l.label.hu]=l.label.sv});
    return {s:c.semester,code:c.code||'',name:c.name,hp:c.credits,src:c.topicSource==='kursplan'?'ki':'app',topics:c.topics.map(t=>t.hu),
      links:c.links?c.links.map(l=>['#'+l.view,l.label.hu]):undefined}});
  // questions
  Q=b.questions.map(q=>{
    const o={id:q.id,topic:q.topic,type:q.type,q:q.prompt.hu,exp:q.explanation.hu},v={q:q.prompt.sv,exp:q.explanation.sv};
    if(q.type==='mc'){o.opts=q.options.map(x=>[x.text.hu,x.whyWrong?x.whyWrong.hu:'']);v.opts=q.options.map(x=>[x.text.sv,x.whyWrong?x.whyWrong.sv:'']);o.a=q.answer}
    if(q.type==='tf')o.a=q.answer;
    if(q.type==='match'){o.rows=q.rows;if(q.heads){o.heads=q.heads.hu;v.heads=q.heads.sv}}
    if(q.type==='order'){o.items=q.items.map(x=>x.hu);v.items=q.items.map(x=>x.sv)}
    const it=q.link&&q.link.item;
    o.link=['#'+q.link.view,it?(it.startsWith('cn.')?it.slice(3):it):''];
    sv.q[q.id]=v;rv(q.id,q.review);return o});
  MODELS3D=b.models3d||[];MODEL_OF={};MODELS3D.forEach(m=>m.structures.forEach(id=>{MODEL_OF[id]=m}));
  // exercises: show their targets in the model that holds most of them
  EX3D={};
  b.structures.filter(s=>s.type==='exercise'||s.type==='reflex').forEach(e=>{
    const by={};(e.targets||[]).forEach(t=>{const m=MODEL_OF[t];if(m)(by[m.id]=by[m.id]||[]).push(t)});
    const best=Object.entries(by).sort((a,b)=>b[1].length-a[1].length)[0];
    if(best){const mus=best[1].filter(t=>t.startsWith('m.'));EX3D[e.id]=mus.length?mus:best[1];MODEL_OF[e.id]=MODELS3D.find(m=>m.id===best[0])}
  });
  // modules: show all their structures together in the model that holds most of them
  MOD3D={};
  b.modules.forEach(md=>{const by={};
    (md.structures||[]).forEach(id=>{const m=MODEL_OF[id];if(!m)return;(by[m.id]=by[m.id]||new Set());(EX3D[id]||[id]).forEach(x=>by[m.id].add(x))});
    const best=Object.entries(by).sort((a,b)=>b[1].size-a[1].size)[0];
    if(best)MOD3D[md.id]={model:MODELS3D.find(m=>m.id===best[0]),sel:[...best[1]]};
  });
  SV=sv;
}

function reviewBadge(id){
  const r=REVIEW[id];
  if(r&&r.status==='reviewed')return `<span class="chip reviewed" title="${esc(r.by||'')} · ${esc(r.date||'')}">✓ ${lang==='sv'?'Granskat':lang==='both'?'Ellenőrizve · Granskat':'Ellenőrizve'}</span>`;
  return `<span class="chip draft" title="${esc(u('Szakmai ellenőrzésre vár. Oktatási célú vázlat.','Väntar på fackgranskning. Utkast för utbildning.'))}">${lang==='sv'?'Utkast':lang==='both'?'Vázlat · Utkast':'Vázlat'}</span>`;
}

async function boot(){
  $('#view').innerHTML=`<p class="muted" style="padding:24px 0">${u('Tananyag betöltése…','Läser in kursinnehåll…')}</p>`;
  try{
    const v=(document.querySelector('meta[name=build]')||{}).content||'dev';
    const r=await fetch('content.json?v='+encodeURIComponent(v));
    if(!r.ok)throw new Error('HTTP '+r.status);
    hydrate(await r.json());
    buildSearch();
    render();
  }catch(e){
    $('#view').innerHTML=`<div class="card stack"><h2>${u('A tananyag nem töltődött be','Kursinnehållet kunde inte läsas in')}</h2><p class="muted">${u('Ellenőrizd az internetkapcsolatot, majd töltsd újra az oldalt. Ha az alkalmazás már egyszer betöltődött, offline is működik.','Kontrollera internetanslutningen och ladda om sidan. Om appen har laddats en gång fungerar den även offline.')}</p><p class="small muted">${esc(String(e.message||e))}</p></div>`;
  }
  if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}

/* ============================== 3D VIEWER ==============================
   The viewer module (and three.js) load only when the student asks for 3D once;
   after that the choice is remembered and every datasheet opens with its 3D view. */
const BONE_LA={scapula:'scapula',clavicle:'clavicula',humerus:'humerus',radius:'radius',ulna:'ulna',scaphoid:'os scaphoideum',lunate:'os lunatum',triquetral:'os triquetrum',pisiform:'os pisiforme',trapezium:'os trapezium',trapezoid:'os trapezoideum',capitate:'os capitatum',hamate:'os hamatum',
  mcfirst:'os metacarpi I',mcsecond:'os metacarpi II',mcthird:'os metacarpi III',mcfourth:'os metacarpi IV',mcfifth:'os metacarpi V',
  'hip-bone':'os coxae',sacrum:'os sacrum',femur:'femur',patella:'patella',tibia:'tibia',fibula:'fibula',talus:'talus',calcaneus:'calcaneus',navicular:'os naviculare',cuboid:'os cuboideum',
  'cuneiform-medial':'os cuneiforme mediale','cuneiform-intermediate':'os cuneiforme intermedium','cuneiform-lateral':'os cuneiforme laterale',
  mtfirst:'os metatarsi I',mtsecond:'os metatarsi II',mtthird:'os metatarsi III',mtfourth:'os metatarsi IV',mtfifth:'os metatarsi V'};
const TOE_LA={big:'hallucis',second:'digiti II pedis',third:'digiti III pedis',fourth:'digiti IV pedis',little:'digiti minimi pedis'};
const FINGER_LA={thumb:'pollicis',index:'indicis',middle:'digiti medii',ring:'digiti anularis',little:'digiti minimi'};
const SKULL_LA={'occipital-bone':'os occipitale','temporal-bone':'os temporale','parietal-bone':'os parietale','frontal-bone':'os frontale','sphenoid-bone':'os sphenoidale',
  maxilla:'maxilla','zygomatic-bone':'os zygomaticum','nasal-bone':'os nasale',mandible:'mandibula','hyoid-bone':'os hyoideum',atlas:'atlas (C1)',axis:'axis (C2)',
  manubrium:'manubrium sterni','body-of-sternum':'corpus sterni'};
const ORD={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
const ROMAN_N=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const ORGAN_LA={'superior-frontal-gyrus':'gyrus frontalis superior','middle-frontal-gyrus':'gyrus frontalis medius','inferior-frontal-gyrus':'gyrus frontalis inferior',
  'precentral-gyrus':'gyrus precentralis','postcentral-gyrus':'gyrus postcentralis','superior-parietal-lobule':'lobulus parietalis superior','supramarginal-gyrus':'gyrus supramarginalis',
  'angular-gyrus':'gyrus angularis','superior-temporal-gyrus':'gyrus temporalis superior','superior-temporal-gyrus-post':'gyrus temporalis superior (pars posterior)',
  'middle-temporal-gyrus':'gyrus temporalis medius','inferior-temporal-gyrus':'gyrus temporalis inferior','fusiform-gyrus':'gyrus fusiformis','parahippocampal-gyrus':'gyrus parahippocampalis',
  'occipital-lobe':'lobus occipitalis','insula':'insula','cingulate-gyrus':'gyrus cinguli','caudate-nucleus':'nucleus caudatus','putamen':'putamen','globus-pallidus':'globus pallidus',
  thalamus:'thalamus',hippocampus:'hippocampus',amygdala:'corpus amygdaloideum','internal-capsule':'capsula interna',lens:'lens','vitreous-body':'corpus vitreum',
  'optic-nerve':'n. opticus','optic-tract':'tractus opticus',retina:'retina',hypothalamus:'hypothalamus','corpus-callosum':'corpus callosum',cerebellum:'cerebellum',
  midbrain:'mesencephalon',pons:'pons','medulla-oblongata':'medulla oblongata','optic-chiasm':'chiasma opticum','fourth-ventricle':'ventriculus quartus',
  'heart-atria':'atria cordis','heart-ventricles':'ventriculi cordis','heart-wall':'paries cordis',papillary:'mm. papillares',aorta:'aorta','pulmonary-trunk':'truncus pulmonalis',
  trachea:'trachea',bronchi:'bronchi principales',esophagus:'oesophagus',stomach:'gaster (ventriculus)',duodenum:'duodenum',jejunum:'jejunum',ileum:'ileum',colon:'colon',
  liver:'hepar',gallbladder:'vesica biliaris',pancreas:'pancreas',spleen:'splen (lien)',kidneys:'renes',adrenals:'glandulae suprarenales',bladder:'vesica urinaria'};
function boneLatin(k){
  const side=k.match(/-(r|l)$/);const base=side?k.slice(0,-2):k;
  if(ORGAN_LA[base])return ORGAN_LA[base]+(side?(side[1]==='r'?' (dexter)':' (sinister)'):'');
  if(BONE_LA[k])return BONE_LA[k];
  if(SKULL_LA[k])return SKULL_LA[k];
  let m=k.match(/^([ctl])-(\w+)$/);
  if(m)return `vertebra ${({c:'cervicalis',t:'thoracica',l:'lumbalis'})[m[1]]} ${ROMAN_N[ORD[m[2]]]} (${m[1].toUpperCase()}${ORD[m[2]]})`;
  m=k.match(/^rib-(\w+)$/);if(m)return `costa ${ROMAN_N[ORD[m[1]]]}`;
  m=k.match(/^disc-([ctl])-(\w+)$/);if(m)return `discus intervertebralis (${m[1].toUpperCase()}${ORD[m[2]]})`;
  const [ph,f,toe]=k.split('-');const pl=({proximal:'proximalis',middle:'media',distal:'distalis'})[ph];
  return `phalanx ${pl} ${toe==='toe'?TOE_LA[f]:FINGER_LA[f]||''}`;
}
let viewer=null,viewerMod=null,viewerToken=0;
function v3dHtml(key){
  const m=MODEL_OF[key];
  if(m)return v3dPanel(m,SHEETS[key]&&SHEETS[key].kind==='exercise'?lb('Célzott izmok 3D-ben','Målmuskler i 3D'):SHEETS[key]&&SHEETS[key].kind==='reflex'?lb('Effektor izmok 3D-ben','Effektormuskler i 3D'):lb('3D nézet','3D-vy'));
  return SHEETS[key]&&SHEETS[key].kind==='ideg'?`<p class="small muted">${u('Az idegek 3D-modellje még nem érhető el: a jelenlegi forrás (BodyParts3D) nem tartalmaz perifériás idegeket.','3D-modell för nerver finns inte än: den nuvarande källan (BodyParts3D) innehåller inga perifera nerver.')}</p>`
      :SHEETS[key]&&SHEETS[key].generic?'':`<p class="small muted">${u('Ehhez a struktúrához nincs külön 3D-modell a jelenlegi forrásban (BodyParts3D).','Den här strukturen har ingen egen 3D-modell i den nuvarande källan (BodyParts3D).')}</p>`;
}
const IC3D='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2.8 20 7.3v9.4L12 21.2 4 16.7V7.3z"/><path d="M4 7.3 12 12l8-4.7M12 12v9.2"/></svg>';
function v3dPanel(m,title){
  return `<section class="v3d-panel">
    <div class="v3d-head"><h3><span class="ic3d">${IC3D}</span>${title}</h3>
      <div class="row v3d-tools" hidden>
        <span class="row v3d-layers" style="gap:12px"></span>
        <button class="btn ghost" type="button" data-v3d-reset title="${u('Nézet visszaállítása','Återställ vy')}">${u('Alaphelyzet','Återställ')}</button>
        <button class="btn ghost" type="button" data-v3d-max aria-pressed="false">${u('Nagyítás','Förstora')}</button></div></div>
    <div class="v3d"></div>
    <p class="small muted v3d-pick" role="status">${u('Forgatás: húzás · Nagyítás: görgetés vagy csippentés · Koppints egy részre a nevéért.','Rotera: dra · Zooma: scrolla eller nyp · Tryck på en del för att se namnet.')}</p>
    <p class="small muted">3D: <a href="${esc(m.sourceUrl)}" target="_blank" rel="noopener">${esc(m.sourceName)}</a> · ${esc(m.attribution)} · <a href="${esc(m.licenseUrl)}" target="_blank" rel="noopener">${esc(m.license)}</a> · ${u('módosítva','bearbetad')}</p>
  </section>`;
}
// o: {model, sel, label} overrides for module-level views (default: the datasheet `key`)
async function mount3d(root,key,o={}){
  const box=root.querySelector('.v3d');
  if(viewer){viewer.dispose();viewer=null}
  if(!box)return;
  const token=++viewerToken,m=o.model||MODEL_OF[key];
  if(!m)return;
  if(!store.get('v3d',false)){
    box.innerHTML=`<div class="v3d-intro v3d-cta"><span class="v3d-cta-ic">${IC3D}</span><b>${u('Nézd meg 3D-ben','Se i 3D')}</b>
      <span class="small muted">${u('Forgatható modell, a kiválasztott rész kiemelve.','En modell du kan rotera, med den valda delen markerad.')}</span>
      <button class="btn primary" type="button">${u('3D nézet betöltése','Läs in 3D-vy')}</button><span class="small muted">${u(`Egyszeri letöltés, kb. ${m.sizeMB} MB; utána offline is működik.`,`Engångsnedladdning, cirka ${m.sizeMB} MB; sedan fungerar den även offline.`)}</span></div>`;
    box.querySelector('button').onclick=()=>{store.set('v3d',true);mount3d(root,key,o)};
    return;
  }
  box.innerHTML=`<p class="muted small v3d-intro">${u('3D-modell betöltése…','Läser in 3D-modell…')}</p>`;
  try{
    await loadViewerMod();
    if(token!==viewerToken||!document.body.contains(box))return;
    const sel=o.sel||EX3D[key]||key;
    const v=await viewerMod.mountViewer(box,{modelId:m.id,structure:sel});
    if(token!==viewerToken){v.dispose();return}
    viewer=v;viewer.sel=sel;
    const lab=document.createElement('div');lab.className='v3d-label la';lab.textContent=o.label||SHEETS[key].la;box.appendChild(lab);
    const panel=box.closest('.v3d-panel'),tools=panel.querySelector('.v3d-tools');tools.hidden=false;
    const LAYER_NAMES={bone:u('Csontok','Skelett'),muscle:u('Izmok','Muskler'),organ:u('Szervek','Organ')};
    const lw=tools.querySelector('.v3d-layers');
    lw.innerHTML=v.kinds.length>1?v.kinds.map(k=>`<label><input type="checkbox" data-layer="${k}" checked> ${LAYER_NAMES[k]||k}</label>`).join(''):'';
    tools.querySelectorAll('[data-layer]').forEach(c=>c.onchange=()=>viewer.setLayer(c.dataset.layer,c.checked));
    tools.querySelector('[data-v3d-reset]').onclick=()=>viewer.resetView();
    const mx=tools.querySelector('[data-v3d-max]');
    mx.onclick=()=>{const on=!panel.classList.contains('v3d-max');panel.classList.toggle('v3d-max',on);document.body.classList.toggle('v3d-open',on);mx.setAttribute('aria-pressed',on);mx.textContent=on?u('Bezárás','Stäng'):u('Nagyítás','Förstora')};
    box.addEventListener('v3d-pick',e=>{
      const d=e.detail,out=panel.querySelector('.v3d-pick');
      if(!d){out.textContent=u('Nincs kijelölt rész.','Ingen del vald.');return}
      if(d.kind==='muscle'&&SHEETS[d.key]){const t=SHEETS[d.key];out.innerHTML=`<b class="la">${esc(t.la)}</b> · ${esc(lang==='sv'?t.sv:t.hu)}${d.key!==key?` · <a href="#a-${esc(d.key)}">${u('Adatlap','Faktablad')}</a>`:''}`;
}
      else out.innerHTML=`<b class="la">${esc(boneLatin(d.key))}</b>`;
    });
  }catch(err){
    if(token!==viewerToken)return;
    box.innerHTML=`<p class="small muted v3d-intro">${u('A 3D nézet nem tölthető be ezen az eszközön (WebGL szükséges), vagy nincs internetkapcsolat az első letöltéshez.','3D-vyn kan inte läsas in på den här enheten (WebGL krävs), eller så saknas internet för den första nedladdningen.')}</p>`;
  }
}
// open a structure's datasheet in whichever module page shows it
function openSheet(id){location.hash='a-'+id}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=document.querySelector('.v3d-max [data-v3d-max]');if(b)b.click()}});
window.addEventListener('hashchange',()=>document.body.classList.remove('v3d-open'));

/* ============================== PROGRESS TRANSFER ==============================
   Moves quiz progress and favourites between devices as a JSON file until
   account-based sync exists. Import merges: per question it keeps the record
   with more answers (ties: the later due date). */
function exportProgress(){
  const data={app:'anatomia360',format:1,exportedAt:new Date().toISOString(),srs,favs:[...favs],lang};
  const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=`anatomia360-progress-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function mergeProgress(data){
  if(!data||data.app!=='anatomia360'||data.format!==1||typeof data.srs!=='object')throw new Error('format');
  let added=0,updated=0;
  Object.entries(data.srs).forEach(([id,r])=>{
    if(!r||typeof r.due!=='number'||(typeof r.box!=='number'&&typeof r.s!=='number'))return;
    const cur=srs[id];
    if(!cur){srs[id]=r;added++;return}
    const n=x=>(x.ok||0)+(x.no||0);
    if(n(r)>n(cur)||(n(r)===n(cur)&&r.due>cur.due)){srs[id]=r;updated++}
  });
  (data.favs||[]).forEach(f=>{if(typeof f==='string')favs.add(f)});
  saveSrs();store.set('favs',[...favs]);migrateSrs();
  return {added,updated};
}
function transferHtml(){
  return `<section class="card stack"><h2>${lb('Haladás átvitele másik eszközre','Flytta framsteg till en annan enhet')}</h2>
    <p class="muted small">${u('Mentsd el a haladásodat fájlba ezen az eszközön, majd töltsd be a másikon. A betöltés összefésüli a két eszköz eredményeit, semmit nem töröl.','Spara dina framsteg som en fil på den här enheten och läs in den på den andra. Inläsningen slår ihop resultaten från båda enheterna och raderar ingenting.')}</p>
    <div class="row"><button class="btn" id="exportBtn">${u('Mentés fájlba','Spara till fil')}</button>
      <label class="btn" for="importFile" style="cursor:pointer">${u('Betöltés fájlból','Läs in från fil')}</label><input type="file" id="importFile" accept="application/json,.json" hidden>
      <span class="small muted" id="transferMsg" role="status"></span></div></section>`;
}
function bindTransfer(){
  $('#exportBtn').onclick=()=>{exportProgress();$('#transferMsg').textContent=u('Fájl elmentve.','Filen är sparad.')};
  $('#importFile').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{const {added,updated}=mergeProgress(JSON.parse(await f.text()));
      $('#transferMsg').textContent=u(`Betöltve: ${added} új, ${updated} frissített kérdés.`,`Inläst: ${added} nya, ${updated} uppdaterade frågor.`);
      setTimeout(render,1500);
    }catch(err){$('#transferMsg').textContent=u('Ez nem egy ANATOMIA 360° haladás-fájl.','Det här är ingen framstegsfil från ANATOMIA 360°.')}
    e.target.value='';
  };
}

boot();
