'use strict';
/* =========================================================
   SLOPEQUEST v6 — Differentialgleichungen lernen & üben.
   Vanilla JS + Canvas 2D. Keine Abhängigkeiten.

   v6 (i18n) ÄNDERUNGEN
   • ALLE Texte laufen über das Locale-Bundle T (i18n.js):
     STRINGS → T.strings, GLOSSARY → T.glossary, LEVELS → T.levels,
     CHAPTERS → T.chapters, FORMULAS → T.formulas, FEHLER → T.fehler,
     TYPES → T.types, FIELDQUIZ → T.quiz, PRIMER_SLIDES → T.primer
   • fmt() ist locale-abhängig (Dezimalkomma DE / Dezimalpunkt EN)
     und wird aus i18n.js bezogen
   • Sprachumschaltung zur Laufzeit: i18n.js ruft SQ_onLangChange()
     auf — UI-Chrome wird sofort neu gezeichnet, die aktuelle
     Phase wird ohne Verlust des Spielzustands (G) neu gerendert
   • Fortschritt (Sterne, XP, Fehlerprotokoll) ist sprachunabhängig:
     gleiche SAVE_KEY, gleiche Level-IDs
   • Spiellogik, Rendering, Responsivität: unverändert
   ========================================================= */

/* ---------- kleine Helfer ---------- */
const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const clamp = (v,a,b)=> v<a?a : v>b?b : v;
const rand  = (a,b)=> a + Math.random()*(b-a);
const lerp  = (a,b,t)=> a+(b-a)*t;

/* i18n initialisieren, BEVOR irgendein Text über T gelesen wird.
   (i18n.js lädt zuerst und deklariert I18N; die content-*.js haben
   sich bereits registriert; game.js lädt zuletzt.) */
initI18n();
/* fmt (Dezimaltrennzeichen) kommt aus i18n.js — locale-abhängig */
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

/* ---------- Glossar-Verlinkung (anklickbare Fachbegriffe) ----------
   Nutzt das GLOSSARY des AKTIVEN Locale — englische Feedbacktexte
   enthalten englische Begriffe und umgekehrt. */
function gloss(html){
  let out=html;
  const keys=Object.keys(T.glossary).sort((a,b)=>b.length-a.length);
  for(const k of keys){
    if(out.includes('data-g="'+k+'"')) continue;
    const re=new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b');
    const m=re.exec(out);
    if(m){
      out = out.slice(0,m.index) + '<span class="gterm" data-g="'+k+'">'+m[0]+'</span>' + out.slice(m.index+m[0].length);
    }
  }
  return out;
}

/* =========================================================
   ÜBUNGSPOOLS — Beutel-Auswahl + Auflösung
   (Level-Daten liegen in T.levels — Struktur in beiden
   Sprachen identisch, nur die Texte unterscheiden sich.)
   ========================================================= */
const bags = {};
const lastPicked = {};

function refillBag(levelIdx){
  const n = T.levels[levelIdx].exercises.length;
  const bag = shuffle(Array.from({length:n}, (_,i)=>i));
  const last = lastPicked[levelIdx];
  if(n>1 && last!==undefined && bag[bag.length-1]===last){
    const j = Math.floor(Math.random()*(n-1));
    [bag[bag.length-1], bag[j]] = [bag[j], bag[bag.length-1]];
  }
  return bag;
}
function pickExerciseIdx(levelIdx){
  if(!bags[levelIdx] || bags[levelIdx].length===0) bags[levelIdx] = refillBag(levelIdx);
  const idx = bags[levelIdx].pop();
  lastPicked[levelIdx] = idx;
  return idx;
}
function expandSteps(steps){
  return steps.map(s=>({ q:s.q, hints:s.h||null, detail:s.d||null,
    opts:s.o.map(o=>({t:o[0], ok:!!o[1], fb:o[2], err:o[3]||null})) }));
}
function resolveExercise(levelIdx, exIdx){
  const shell = T.levels[levelIdx], ex = shell.exercises[exIdx];
  return {
    id:shell.id, ch:shell.ch, name:shell.name, tier:shell.tier||'',
    diag:ex.diag || shell.diag, hideEq:ex.hideEq!==undefined?ex.hideEq:!!shell.hideEq,
    vec:!!shell.vec, icHTML:ex.icHTML||shell.icHTML||'',
    eqHTML:ex.eqHTML, window:ex.window, x0:ex.x0, y0:ex.y0, xT:ex.xT,
    tGoal:ex.tGoal, tFull:ex.tFull, goalR:ex.goalR,
    f:ex.f, sol:ex.sol, solHTML:ex.solHTML, merk:ex.merk||'',
    steps:expandSteps(ex.steps), fact:ex.fact
  };
}

/* ---------- Persistenz (sprachunabhängig!) ---------- */
const SAVE_KEY='slopequest-de-v2';
function defaultSave(){ return {stars:{}, xp:0, sound:true, practice:false, freeResp:false, errs:{}, errDetail:[], played:{}, seenPhase:false}; }
let save = defaultSave();
try{
  const raw = localStorage.getItem(SAVE_KEY);
  if(raw) save = Object.assign(defaultSave(), JSON.parse(raw));
}catch(e){}
function persist(){ try{ localStorage.setItem(SAVE_KEY, JSON.stringify(save)); }catch(e){} }

/* ---------- Fehlerprotokoll (nach Fehler-Typ) ---------- */
function logErr(levelId, tag, stepIdx){
  tag = tag || 'konzept';
  save.errs = save.errs || {};
  const key = levelId+':'+tag;
  save.errs[key] = (save.errs[key]||0) + 1;
  save.errDetail = save.errDetail || [];
  save.errDetail.push({lv:levelId, tag, step:(stepIdx===undefined?-1:stepIdx), ts:Date.now()});
  if(save.errDetail.length>400) save.errDetail.shift();
  persist();
}
function levelErrs(id){
  let n = 0;
  for(const k in (save.errs||{})) if(+k.split(':')[0]===id) n += save.errs[k];
  return n;
}
function errTypeCounts(){
  const known = new Set(T.fehler.map(f=>f.tag));
  const out = {};
  for(const k in (save.errs||{})){
    const tag = k.split(':')[1];
    if(tag && known.has(tag)) out[tag] = (out[tag]||0) + save.errs[k];
  }
  return out;
}

/* ---------- Sound ---------- */
const Snd = {
  ctx:null,
  ensure(){
    if(!save.sound) return;
    if(!this.ctx){ try{ this.ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
    if(this.ctx && this.ctx.state==='suspended') this.ctx.resume();
  },
  tone(f,d,type,vol,delay){
    if(!save.sound||!this.ctx) return;
    try{
      const t0=this.ctx.currentTime+(delay||0);
      const o=this.ctx.createOscillator(), g=this.ctx.createGain();
      o.type=type||'sine'; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t0);
      g.gain.exponentialRampToValueAtTime(vol||0.12,t0+0.015);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(t0); o.stop(t0+d+0.05);
    }catch(e){}
  },
  correct(){ this.ensure(); this.tone(523,.1,'sine',.12); this.tone(784,.14,'sine',.12,.09); },
  wrong(){   this.ensure(); this.tone(150,.22,'sawtooth',.07); this.tone(110,.22,'sawtooth',.06,.06); },
  star(i){   this.ensure(); this.tone(660+i*170,.16,'triangle',.14); },
  win(){     this.ensure(); [523,659,784,1047].forEach((f,i)=>this.tone(f,.18,'triangle',.12,i*.11)); },
  peek(){    this.ensure(); this.tone(1200,.08,'sine',.06); this.tone(1600,.1,'sine',.05,.07); },
  tick(){    this.ensure(); this.tone(880,.04,'sine',.05); }
};
(function unlockAudio(){
  const unlock=()=>{
    Snd.ensure();
    removeEventListener('click',unlock);
    removeEventListener('touchend',unlock);
    removeEventListener('keydown',unlock);
  };
  ['click','touchend','keydown'].forEach(ev=>
    addEventListener(ev,unlock,{passive:true}));
})();

/* ---------- Spielzustand ---------- */
const G = {
  screen:'title', levelIdx:0, exIdx:0, level:null, phase:'idle',
  focus:100, stepIdx:0, stars:0, gainedXP:0, revealT:0, time:0,
  mixed:false, practice:false, eulerH:0, eulerMethod:'euler', orbit:null,
  showNullclines:false, showEq:false,
  trace:{pts:[],active:false,done:false,peeked:false,peekUntil:0,yCross:null,score:0,adh:0,end:0}
};

function showScreen(id){
  $$('.screen').forEach(s=>s.classList.toggle('active', s.id===id));
  G.screen = id.replace('screen-','');
}

/* ---------- Canvas & Koordinaten ---------- */
const canvas = $('#game-canvas'), ctx = canvas.getContext('2d'), wrap = $('#canvas-wrap');
let dpr=1, cw=0, chh=0;
let view = {xmin:-3, xmax:3, ymin:-2, ymax:2};

const px = x => (x-view.xmin)/(view.xmax-view.xmin)*cw;
const py = y => chh-(y-view.ymin)/(view.ymax-view.ymin)*chh;
const toMathX = p => view.xmin + p/cw*(view.xmax-view.xmin);
const toMathY = p => view.ymin + (1-p/chh)*(view.ymax-view.ymin);

/* Einheitlicher Vektor-Zugriff: skalar → (1, m); vec → (u, v).
   Liefert null, wo das Feld UNDEFINIERT ist (z. B. x/y bei y = 0). */
function fieldVec(x,y){
  if(G.level && G.level.vec){
    let u=0,v=0;
    try{ const w=G.level.f(x,y); u=w[0]; v=w[1]; }catch(e){}
    const fix=t=>{ if(typeof t!=='number'||isNaN(t)) return null;
      if(!isFinite(t)) return t>0?1e6:-1e6; return clamp(t,-1e6,1e6); };
    const fu=fix(u), fv=fix(v);
    if(fu===null||fv===null) return null;
    return [fu,fv];
  }
  let m;
  try{ m = G.level ? G.level.f(x,y) : 0; }catch(e){ m=NaN; }
  if(typeof m!=='number'||isNaN(m)) return null;
  if(!isFinite(m)) return [1, m>0?1e6:-1e6];
  return [1, clamp(m,-1e6,1e6)];
}

/* ---------- Phasenebenen-Bahn (RK4, pro Level berechnet) ---------- */
function integrateVec(f, x0, y0, tMax, dt){
  const pts=[{t:0,x:x0,y:y0}];
  let x=x0, y=y0, t=0;
  const n=Math.min(6000, Math.ceil(tMax/dt));
  for(let i=0;i<n;i++){
    const k1=f(x,y); if(!k1) break;
    const k2=f(x+dt/2*k1[0], y+dt/2*k1[1]); if(!k2) break;
    const k3=f(x+dt/2*k2[0], y+dt/2*k2[1]); if(!k3) break;
    const k4=f(x+dt*k3[0], y+dt*k3[1]); if(!k4) break;
    x += dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);
    y += dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);
    t += dt;
    if(!isFinite(x)||!isFinite(y)) break;
    pts.push({t,x,y});
  }
  return pts;
}
function computeOrbit(L){
  const dt=0.004, tMax=L.tFull||16;
  const pts=integrateVec(L.f, L.x0, L.y0, tMax, dt);
  if(!L.tFull){ /* Schleifen automatisch schließen */
    for(let i=0;i<pts.length;i++){
      const p=pts[i];
      if(p.t>2 && Math.hypot(p.x-L.x0,p.y-L.y0)<0.06){ pts.length=i+1; break; }
    }
  }
  return pts;
}
function orbitAt(t){
  const p=G.orbit;
  if(!p||!p.length) return {x:G.level.x0,y:G.level.y0};
  if(t<=0) return p[0];
  if(t>=p[p.length-1].t) return p[p.length-1];
  let lo=0, hi=p.length-1;
  while(hi-lo>1){ const mid=(lo+hi)>>1; (p[mid].t<=t)?lo=mid:hi=mid; }
  const a=p[lo], b=p[hi], s=(t-a.t)/(b.t-a.t||1e-9);
  return {x:lerp(a.x,b.x,s), y:lerp(a.y,b.y,s)};
}
/* Skalares RK4 — für die Skizze der Lösungsfamilie */
function rk4Scalar(f, x0, y0, xEnd, n){
  const pts=[{x:x0,y:y0}];
  let x=x0, y=y0;
  const h=(xEnd-x0)/n;
  for(let i=0;i<n;i++){
    const k1=f(x,y); if(isNaN(k1)) break;
    const k2=f(x+h/2,y+h*k1/2); if(isNaN(k2)) break;
    const k3=f(x+h/2,y+h*k2/2); if(isNaN(k3)) break;
    const k4=f(x+h,y+h*k3); if(isNaN(k4)) break;
    y+=h/6*(k1+2*k2+2*k3+k4); x+=h;
    if(!isFinite(y)) break;
    pts.push({x,y});
  }
  return pts;
}

/* ---------- Vorberechnetes Richtungsfeld ---------- */
const fieldCv = document.createElement('canvas');
function buildField(){
  if(cw<2||chh<2) return;
  fieldCv.width=canvas.width; fieldCv.height=canvas.height;
  const c=fieldCv.getContext('2d');
  c.setTransform(dpr,0,0,dpr,0,0);
  const g=c.createLinearGradient(0,0,0,chh);
  g.addColorStop(0,'#0d1424'); g.addColorStop(1,'#0a0f1d');
  c.fillStyle=g; c.fillRect(0,0,cw,chh);
  const nx=Math.round(clamp(cw/46,8,26)), ny=Math.round(clamp(chh/46,6,20));
  c.strokeStyle='rgba(120,160,255,0.07)'; c.lineWidth=1;
  for(let i=0;i<=nx;i++){ const X=Math.round(px(view.xmin+(view.xmax-view.xmin)*i/nx))+.5;
    c.beginPath(); c.moveTo(X,0); c.lineTo(X,chh); c.stroke(); }
  for(let j=0;j<=ny;j++){ const Y=Math.round(py(view.ymin+(view.ymax-view.ymin)*j/ny))+.5;
    c.beginPath(); c.moveTo(0,Y); c.lineTo(cw,Y); c.stroke(); }
  c.strokeStyle='rgba(160,190,255,0.28)'; c.lineWidth=1.5;
  const ax=px(0), ay=py(0);
  if(ax>=0&&ax<=cw){ c.beginPath(); c.moveTo(ax,0); c.lineTo(ax,chh); c.stroke(); }
  if(ay>=0&&ay<=chh){ c.beginPath(); c.moveTo(0,ay); c.lineTo(cw,ay); c.stroke(); }
  const cols=Math.round(clamp(cw/38,8,30)), rows=Math.round(clamp(chh/38,6,24));
  const cellW=cw/cols, cellH=chh/rows;
  c.lineCap='round'; c.lineWidth=1.6;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const ccx=(i+.5)*cellW, ccy=(j+.5)*cellH;
    const fv=fieldVec(toMathX(ccx), toMathY(ccy));
    if(!fv){ /* Feld hier undefiniert — dezenter Punkt, kein Pfeil */
      c.fillStyle='rgba(150,170,210,.20)';
      c.beginPath(); c.arc(ccx,ccy,1.6,0,Math.PI*2); c.fill();
      continue;
    }
    const [u,v]=fv;
    const ang=Math.atan2(v,u);
    const L=Math.min(cellW,cellH)*0.62;
    const dxs=Math.cos(ang)*L/2, dys=-Math.sin(ang)*L/2;
    const t=Math.abs(ang)/(Math.PI/2);
    c.strokeStyle=`rgba(110,190,255,${0.16+0.3*t})`;
    c.beginPath(); c.moveTo(ccx-dxs,ccy-dys); c.lineTo(ccx+dxs,ccy+dys); c.stroke();
  }
}

/* ---------- Nullklinen-Overlay (Phasenebenen-Level) ---------- */
const nullCv = document.createElement('canvas');
function buildNullclines(){
  nullCv.width=canvas.width; nullCv.height=canvas.height;
  const c=nullCv.getContext('2d');
  c.setTransform(dpr,0,0,dpr,0,0);
  if(!G.level||!G.level.vec||cw<2) return;
  const cols=64, rows=44;
  const grid=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const x=view.xmin+(view.xmax-view.xmin)*i/cols;
    const y=view.ymin+(view.ymax-view.ymin)*(1-j/rows);
    grid.push(fieldVec(x,y));
  }
  const at=(i,j)=>grid[j*(cols+1)+i];
  const drawZero=(comp,color)=>{
    c.fillStyle=color;
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const a=at(i,j), b=at(i+1,j), d=at(i,j+1);
      if(!a||!b||!d) continue;
      if((a[comp]>0)!==(b[comp]>0)){
        const t=a[comp]/(a[comp]-b[comp]||1e-9);
        const X=px(view.xmin+(view.xmax-view.xmin)*(i+t)/cols);
        const Y=py(view.ymin+(view.ymax-view.ymin)*(1-j/rows));
        c.beginPath(); c.arc(X,Y,1.7,0,Math.PI*2); c.fill();
      }
      if((a[comp]>0)!==(d[comp]>0)){
        const t=a[comp]/(a[comp]-d[comp]||1e-9);
        const X=px(view.xmin+(view.xmax-view.xmin)*i/cols);
        const Y=py(view.ymin+(view.ymax-view.ymin)*(1-(j+t)/rows));
        c.beginPath(); c.arc(X,Y,1.7,0,Math.PI*2); c.fill();
      }
    }
  };
  drawZero(0,'rgba(255,154,98,.55)');   /* x′ = 0 */
  drawZero(1,'rgba(167,139,250,.55)');  /* y′ = 0 */
  c.font='600 10px system-ui,sans-serif';
  c.fillStyle='rgba(255,154,98,.9)'; c.fillText('◈ x′=0',10,18);
  c.fillStyle='rgba(167,139,250,.9)'; c.fillText('◈ y′=0',10,32);
}

function resizeCanvas(){
  const r=wrap.getBoundingClientRect();
  if(r.width<2||r.height<2) return;
  dpr=Math.min(window.devicePixelRatio||1,2);
  cw=r.width; chh=r.height;
  canvas.width=Math.round(cw*dpr); canvas.height=Math.round(chh*dpr);
  canvas.style.width=cw+'px'; canvas.style.height=chh+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  buildField();
  if(G.showNullclines) buildNullclines();
}
new ResizeObserver(resizeCanvas).observe(wrap);

/* ---------- Strömungsteilchen ---------- */
let parts=[];
function newPart(){
  const x=rand(view.xmin,view.xmax), y=rand(view.ymin,view.ymax);
  return {x,y,ox:x,oy:y,age:0,life:rand(3,7)};
}
function initParts(){
  parts=[];
  const n=Math.round(clamp(cw*chh/9000,40,110));
  for(let i=0;i<n;i++){ const p=newPart(); p.age=rand(0,p.life); parts.push(p); }
}
function stepParts(dt){
  const sp=(view.xmax-view.xmin)/9;
  for(const p of parts){
    const fv=fieldVec(p.x,p.y);
    if(!fv){ Object.assign(p,newPart()); continue; }
    const [u,v]=fv, d=Math.hypot(u,v)||1;
    p.ox=p.x; p.oy=p.y;
    p.x+=(u/d)*sp*dt; p.y+=(v/d)*sp*dt; p.age+=dt;
    if(p.age>p.life||p.x>view.xmax||p.x<view.xmin||p.y>view.ymax||p.y<view.ymin){
      Object.assign(p,newPart());
    }
  }
}
function drawParts(){
  ctx.save(); ctx.globalCompositeOperation='lighter';
  ctx.lineWidth=1.4; ctx.lineCap='round';
  for(const p of parts){
    const a=clamp(Math.min(p.age*1.5,(p.life-p.age)*1.5),0,1)*0.45;
    if(a<=0.02) continue;
    ctx.strokeStyle=`rgba(130,215,255,${a})`;
    ctx.beginPath(); ctx.moveTo(px(p.ox),py(p.oy)); ctx.lineTo(px(p.x),py(p.y)); ctx.stroke();
  }
  ctx.restore();
}

/* ---------- Lösungs-Kurvenzeichnung ---------- */
function drawSolution(color,width,progress){
  if(progress===undefined) progress=1;
  const L=G.level;
  ctx.save();
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineJoin='round'; ctx.lineCap='round';
  if(width>=3){ ctx.shadowColor=color; ctx.shadowBlur=14; }
  ctx.beginPath();
  if(L.vec){
    const n=90, tEnd=L.tGoal*progress;
    for(let i=0;i<=n;i++){
      const p=orbitAt(tEnd*i/n), X=px(p.x), Y=py(p.y);
      i===0?ctx.moveTo(X,Y):ctx.lineTo(X,Y);
    }
  }else{
    const n=90, xa=L.x0, xb=L.x0+(L.xT-L.x0)*progress;
    let started=false;
    for(let i=0;i<=n;i++){
      const x=lerp(xa,xb,i/n), y=L.sol(x);
      if(!isFinite(y)){ started=false; continue; }
      const X=px(x), Y=py(y);
      if(!started){ ctx.moveTo(X,Y); started=true; } else ctx.lineTo(X,Y);
    }
  }
  ctx.stroke(); ctx.restore();
}
function drawSolutionFull(color,width){
  const L=G.level;
  ctx.save();
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineJoin='round';
  ctx.beginPath();
  if(L.vec){
    G.orbit.forEach((p,i)=> i===0?ctx.moveTo(px(p.x),py(p.y)):ctx.lineTo(px(p.x),py(p.y)));
  }else{
    const n=140; let started=false;
    for(let i=0;i<=n;i++){
      const x=lerp(view.xmin,view.xmax,i/n), y=L.sol(x);
      if(!isFinite(y)){ started=false; continue; }
      const X=px(x), Y=py(y);
      if(!started){ ctx.moveTo(X,Y); started=true; } else ctx.lineTo(X,Y);
    }
  }
  ctx.stroke(); ctx.restore();
}

/* ---------- Lösungsfamilie (Reveal) ---------- */
function drawFamily(){
  const L=G.level;
  ctx.save();
  ctx.strokeStyle='rgba(255,255,255,.15)'; ctx.lineWidth=1.5; ctx.lineJoin='round';
  const stroke=pts=>{
    ctx.beginPath(); let started=false;
    for(const p of pts){
      if(!isFinite(p.x)||!isFinite(p.y)){ started=false; continue; }
      const X=px(p.x), Y=py(p.y);
      if(!started){ ctx.moveTo(X,Y); started=true; } else ctx.lineTo(X,Y);
    }
    ctx.stroke();
  };
  if(L.vec){
    const vf=(x,y)=>{
      try{
        const w=L.f(x,y); const u=+w[0], v=+w[1];
        if(!isFinite(u)||!isFinite(v)) return null;
        return [u,v];
      }catch(e){ return null; }
    };
    const d=(view.xmax-view.xmin)/16;
    const tMax=L.tFull ? L.tFull*0.85 : 14;
    [[d,0],[-d,0],[0,d],[0,-d]].forEach(([dx,dy])=>{
      stroke(integrateVec(vf, L.x0+dx, L.y0+dy, tMax, 0.005));
    });
  }else{
    const sf=(x,y)=>{ try{ const m=L.f(x,y); return (typeof m==='number')?m:NaN; }catch(e){ return NaN; } };
    const dy0=(view.ymax-view.ymin)/8;
    for(let k=-2;k<=2;k++){
      if(k===0) continue;
      const y0=L.y0+k*dy0;
      stroke(rk4Scalar(sf,L.x0,y0,view.xmax,220));
      stroke(rk4Scalar(sf,L.x0,y0,view.xmin,220));
    }
  }
  ctx.restore();
}

/* ---------- Zeitreihen-Inset (Phasenebenen-Level, Reveal) ---------- */
function drawTimeSeries(){
  const L=G.level; if(!L.vec||!G.orbit||G.orbit.length<2) return;
  const w=Math.min(180,Math.max(120,cw*0.3)), h=w*0.5;
  const bx=cw-w-14, by=14;
  let lo=Infinity, hi=-Infinity;
  for(const p of G.orbit){ if(p.t>L.tGoal) break; if(p.x<lo)lo=p.x; if(p.x>hi)hi=p.x; }
  if(!isFinite(lo)||!isFinite(hi)){ lo=0; hi=1; }
  if(hi-lo<1e-9){ hi=lo+1; }
  ctx.save();
  ctx.fillStyle='rgba(10,15,29,.85)';
  ctx.strokeStyle='rgba(120,160,255,.3)'; ctx.lineWidth=1;
  ctx.fillRect(bx,by,w,h); ctx.strokeRect(bx,by,w,h);
  ctx.strokeStyle='rgba(77,227,255,.95)'; ctx.lineWidth=2; ctx.beginPath();
  const n=120, tEnd=L.tGoal*G.revealT;
  for(let i=0;i<=n;i++){
    const t=tEnd*i/n, p=orbitAt(t);
    const X=bx+8+(w-16)*(t/L.tGoal);
    const Y=by+h-8-(h-16)*clamp((p.x-lo)/(hi-lo),0,1);
    i===0?ctx.moveTo(X,Y):ctx.lineTo(X,Y);
  }
  ctx.stroke();
  ctx.fillStyle='rgba(143,163,200,.95)'; ctx.font='600 10px system-ui,sans-serif';
  const second=(L.diag&&L.diag.correct||[]).includes('secondorder');
  ctx.fillText(second?'y vs t':'x vs t', bx+8, by+14);
  ctx.restore();
}

/* ---------- Euler/Heun-Overlay ---------- */
function eulerPoints(){
  const L=G.level, h=G.eulerH, pts=[{x:L.x0,y:L.y0}];
  if(!h) return pts;
  const heun = G.eulerMethod==='heun';
  if(L.vec){
    let x=L.x0,y=L.y0,t=0,guard=0;
    while(t<L.tGoal-1e-9 && guard++<10000){
      const fv=fieldVec(x,y);
      if(!fv) break;
      const [u,v]=fv;
      const dt=Math.min(h, L.tGoal-t);          /* Ziel abschneiden */
      let du=u, dv=v;
      if(heun){
        const p=fieldVec(x+dt*u, y+dt*v);
        if(p){ du=(u+p[0])/2; dv=(v+p[1])/2; }
      }
      x+=dt*du; y+=dt*dv; t+=dt; pts.push({x,y});
    }
  }else{
    let x=L.x0,y=L.y0,guard=0;
    while(x<L.xT-1e-9 && guard++<10000){
      const fv=fieldVec(x,y);
      if(!fv) break;                             /* Feld undefiniert → Stopp */
      const dt=Math.min(h, L.xT-x);              /* Ziel abschneiden */
      let m=fv[1];
      if(heun){
        const p=fieldVec(x+dt, y+dt*m);
        if(p) m=(m+p[1])/2;
      }
      y+=dt*m; x+=dt; pts.push({x,y});
    }
  }
  return pts;
}
function drawEuler(){
  if(!G.eulerH||!G.level) return;
  if(G.phase!=='trace') return;
  const pts=eulerPoints();
  ctx.save();
  ctx.strokeStyle='rgba(255,154,98,.9)'; ctx.lineWidth=2; ctx.setLineDash([7,5]);
  ctx.beginPath();
  pts.forEach((p,i)=> i===0?ctx.moveTo(px(p.x),py(p.y)):ctx.lineTo(px(p.x),py(p.y)));
  ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle='rgba(255,154,98,.95)';
  pts.forEach(p=>{ ctx.beginPath(); ctx.arc(px(p.x),py(p.y),3,0,Math.PI*2); ctx.fill(); });
  ctx.restore();
}

/* ---------- Gleichgewichts-Overlay (opt-in) ---------- */
function drawEquilibria(){
  const L=G.level; if(!L||L.vec) return;
  const xm=(view.xmin+view.xmax)/2;
  let auto=true;
  for(let k=0;k<=12;k++){
    const y=view.ymin+(view.ymax-view.ymin)*k/12;
    const a=fieldVec(xm,y), b=fieldVec(view.xmin+(view.xmax-view.xmin)*0.08,y);
    if(!a||!b||Math.abs(a[1]-b[1])>1e-6){ auto=false; break; }
  }
  if(!auto) return;
  const N=160, dy=(view.ymax-view.ymin)/N;
  let prev=null;
  for(let i=0;i<=N;i++){
    const y=view.ymin+i*dy;
    const fv=fieldVec(xm,y);
    const m=fv?fv[1]:NaN;
    if(prev!==null && isFinite(prev.m)&&isFinite(m) && prev.m!==m && prev.m*m<=0){
      let lo=prev.y, hi=y;
      for(let k=0;k<30;k++){
        const mid=(lo+hi)/2;
        const fvm=fieldVec(xm,mid);
        const mm=fvm?fvm[1]:0;
        (mm*prev.m<=0)?hi=mid:lo=mid;
      }
      const ye=(lo+hi)/2;
      const below=fieldVec(xm, ye-dy/2), above=fieldVec(xm, ye+dy/2);
      const stable = below&&below[1]>0 && above&&above[1]<0;
      ctx.save();
      ctx.strokeStyle= stable?'rgba(61,220,151,.55)':'rgba(255,93,115,.55)';
      ctx.setLineDash([8,6]); ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(0,py(ye)); ctx.lineTo(cw,py(ye)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle= stable?'rgba(61,220,151,.9)':'rgba(255,93,115,.9)';
      ctx.font='600 10px system-ui,sans-serif';
      ctx.fillText(T.strings.eqOverlay+' · '+(stable?T.strings.eqStable:T.strings.eqUnstable), 8, py(ye)-5);
      ctx.restore();
    }
    prev={y,m};
  }
}

/* ---------- Haupt-Rendering ---------- */
function goalRingPx(){
  const L=G.level;
  const span=Math.min(view.xmax-view.xmin, view.ymax-view.ymin);
  return Math.max(10, (L.goalR||0.25)/span*Math.min(cw,chh));
}
function drawGame(dt){
  G.time+=dt;
  if(cw<2||chh<2) return;
  ctx.clearRect(0,0,cw,chh);
  ctx.drawImage(fieldCv,0,0,cw,chh);
  if(G.showNullclines && G.level && G.level.vec && nullCv.width>0){
    ctx.drawImage(nullCv,0,0,cw,chh);
  }
  stepParts(dt); drawParts();
  if(!G.level) return;
  const L=G.level;

  /* Phasenebenen-Achsenbeschriftung + Einmal-Handreichung */
  if(L.vec){
    ctx.save();
    ctx.font='600 10px system-ui,sans-serif'; ctx.fillStyle='rgba(143,163,200,.85)';
    const second = (L.diag&&L.diag.correct||[]).includes('secondorder');
    const ay=py(0), ax=px(0);
    if(ay>14&&ay<chh-4) ctx.fillText(second?'y′ ↑':'y ↑', clamp(ax+6,4,cw-40), 14);
    if(ax>30&&ax<cw-6) ctx.fillText(second?'y →':'x →', cw-38, clamp(ay-6,14,chh-6));
    if(!save.seenPhase){
      ctx.font='600 12px system-ui,sans-serif';
      const maxW=Math.min(cw-24, 420);
      const words=T.strings.phaseFirst.split(' ');
      const lines=[];
      let line='';
      for(const w of words){
        const t=line?line+' '+w:w;
        if(ctx.measureText(t).width>maxW && line){ lines.push(line); line=w; }
        else line=t;
      }
      if(line) lines.push(line);
      const lh=17, bh=lines.length*lh+16;
      const bw=Math.max(...lines.map(l=>ctx.measureText(l).width))+24;
      const bx=(cw-bw)/2, by=chh-bh-14;
      ctx.fillStyle='rgba(10,15,29,.88)';
      ctx.strokeStyle='rgba(77,227,255,.5)'; ctx.lineWidth=1;
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(bx,by,bw,bh,8); else ctx.rect(bx,by,bw,bh);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle='#4de3ff';
      lines.forEach((l,i)=>ctx.fillText(l, bx+12, by+20+i*lh));
    }
    ctx.restore();
  }

  /* Gleichgewichte (opt-in) */
  if(G.showEq && !L.vec) drawEquilibria();

  /* Ziel */
  ctx.save();
  if(L.vec){
    const gp=orbitAt(L.tGoal), r=goalRingPx();
    const pulse=2+1.5*Math.sin(G.time*5);
    ctx.strokeStyle='rgba(255,209,102,.85)'; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.arc(px(gp.x),py(gp.y),r,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle='rgba(255,209,102,.35)';
    ctx.beginPath(); ctx.arc(px(gp.x),py(gp.y),r+pulse,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle='#ffd166'; ctx.font='600 11px system-ui,sans-serif';
    ctx.fillText(T.strings.goal, px(gp.x)+r+6, py(gp.y)+4);
  }else{
    const gx=px(L.xT);
    ctx.strokeStyle='rgba(255,209,102,0.85)'; ctx.lineWidth=2; ctx.setLineDash([10,8]);
    ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,chh); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='#ffd166';
    ctx.beginPath(); ctx.moveTo(gx,16); ctx.lineTo(gx+26,24); ctx.lineTo(gx,32); ctx.closePath(); ctx.fill();
    ctx.fillStyle='rgba(255,209,102,.9)'; ctx.font='600 11px system-ui,sans-serif';
    ctx.fillText(T.strings.goal, gx+6, 48);
  }
  ctx.restore();

  /* Startpunkt */
  const sx=px(L.x0), sy=py(L.y0);
  const pulse=3+2.5*Math.sin(G.time*5);
  ctx.save();
  ctx.strokeStyle='rgba(77,227,255,.9)'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(sx,sy,10+pulse,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle='#4de3ff';
  ctx.beginPath(); ctx.arc(sx,sy,5,0,Math.PI*2); ctx.fill();
  ctx.restore();

  if(G.trace.peeked && !G.trace.done && performance.now()<G.trace.peekUntil){
    drawSolution('rgba(255,255,255,.55)',2);
  }

  if(G.trace.pts.length>1){
    ctx.save();
    ctx.strokeStyle='#4de3ff'; ctx.lineWidth=3.5; ctx.lineJoin='round'; ctx.lineCap='round';
    ctx.shadowColor='rgba(77,227,255,.8)'; ctx.shadowBlur=12;
    ctx.beginPath();
    ctx.moveTo(px(G.trace.pts[0].x),py(G.trace.pts[0].y));
    for(let i=1;i<G.trace.pts.length;i++) ctx.lineTo(px(G.trace.pts[i].x),py(G.trace.pts[i].y));
    ctx.stroke(); ctx.restore();
  }

  drawEuler();

  if(G.phase==='reveal'){
    G.revealT=Math.min(1,G.revealT+dt/1.4);
    drawFamily();
    drawSolutionFull('rgba(255,209,102,.25)',1.5);
    drawSolution('#ffd166',3.5,G.revealT);
    if(L.vec) drawTimeSeries();
    ctx.save();
    ctx.setLineDash([4,4]); ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=1.5;
    ctx.beginPath();
    if(L.vec){
      const gp=orbitAt(L.tGoal), last=G.trace.pts[G.trace.pts.length-1]||gp;
      ctx.moveTo(px(gp.x),py(gp.y)); ctx.lineTo(px(last.x),py(last.y));
    }else{
      const yT=L.sol(L.xT), ty=py(yT), cy=py(G.trace.yCross), gx=px(L.xT);
      ctx.moveTo(gx,ty); ctx.lineTo(gx,cy);
    }
    ctx.stroke(); ctx.setLineDash([]);
    if(L.vec){
      const gp=orbitAt(L.tGoal), last=G.trace.pts[G.trace.pts.length-1]||gp;
      ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.arc(px(gp.x),py(gp.y),6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#4de3ff'; ctx.beginPath(); ctx.arc(px(last.x),py(last.y),6,0,Math.PI*2); ctx.fill();
    }else{
      const yT=L.sol(L.xT), ty=py(yT), cy=py(G.trace.yCross), gx=px(L.xT);
      ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.arc(gx,ty,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#4de3ff'; ctx.beginPath(); ctx.arc(gx,cy,6,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
}

/* ---------- Titelbildschirm-Hintergrund ---------- */
const tcv=$('#title-canvas'), tctx=tcv.getContext('2d');
let tw=0, th=0;
const TVIEW={xmin:-4.6,xmax:4.6,ymin:-3,ymax:3};
const tpx=x=>(x-TVIEW.xmin)/(TVIEW.xmax-TVIEW.xmin)*tw;
const tpy=y=>th-(y-TVIEW.ymin)/(TVIEW.ymax-TVIEW.ymin)*th;
const tf=(x,y)=>Math.sin(x)*Math.cos(y);
let tparts=[];
function resizeTitle(){
  const r=tcv.getBoundingClientRect();
  if(r.width<2||r.height<2) return;
  const td=Math.min(window.devicePixelRatio||1,2);
  tw=r.width; th=r.height;
  tcv.width=Math.round(tw*td); tcv.height=Math.round(th*td);
  tctx.setTransform(td,0,0,td,0,0);
}
function initTitleParts(){
  tparts=[];
  for(let i=0;i<70;i++){
    const x=rand(TVIEW.xmin,TVIEW.xmax), y=rand(TVIEW.ymin,TVIEW.ymax);
    tparts.push({x,y,ox:x,oy:y,age:rand(0,4),life:rand(3,7)});
  }
}
function drawTitle(dt){
  if(tw<2) return;
  const g=tctx.createLinearGradient(0,0,0,th);
  g.addColorStop(0,'#0b1120'); g.addColorStop(1,'#0e1730');
  tctx.fillStyle=g; tctx.fillRect(0,0,tw,th);
  const cols=Math.max(4,Math.round(tw/56)), rows=Math.max(3,Math.round(th/56));
  const cwx=tw/cols, chx=th/rows;
  tctx.lineWidth=1.3; tctx.lineCap='round'; tctx.strokeStyle='rgba(110,190,255,0.13)';
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const ccx=(i+.5)*cwx, ccy=(j+.5)*chx;
    const xm=TVIEW.xmin+(TVIEW.xmax-TVIEW.xmin)*(i+.5)/cols;
    const ym=TVIEW.ymin+(TVIEW.ymax-TVIEW.ymin)*(1-(j+.5)/rows);
    const ang=Math.atan(tf(xm,ym));
    const L=Math.min(cwx,chx)*0.52;
    const dxs=Math.cos(ang)*L/2, dys=-Math.sin(ang)*L/2;
    tctx.beginPath(); tctx.moveTo(ccx-dxs,ccy-dys); tctx.lineTo(ccx+dxs,ccy+dys); tctx.stroke();
  }
  for(const p of tparts){
    const m=tf(p.x,p.y), d=Math.hypot(1,m);
    p.ox=p.x; p.oy=p.y;
    p.x+=(1/d)*0.6*dt; p.y+=(m/d)*0.6*dt; p.age+=dt;
    if(p.age>p.life||p.x>TVIEW.xmax||p.x<TVIEW.xmin||p.y>TVIEW.ymax||p.y<TVIEW.ymin){
      p.x=rand(TVIEW.xmin,TVIEW.xmax); p.y=rand(TVIEW.ymin,TVIEW.ymax);
      p.ox=p.x; p.oy=p.y; p.age=0; p.life=rand(3,7); continue;
    }
    const a=clamp(Math.min(p.age*1.5,(p.life-p.age)*1.5),0,1)*0.5;
    if(a<=0.02) continue;
    tctx.strokeStyle=`rgba(130,215,255,${a})`; tctx.lineWidth=1.5;
    tctx.beginPath(); tctx.moveTo(tpx(p.ox),tpy(p.oy)); tctx.lineTo(tpx(p.x),tpy(p.y)); tctx.stroke();
  }
}

/* ---------- Hauptschleife ---------- */
let lastT=performance.now();
function frame(t){
  const dt=Math.min(0.05,(t-lastT)/1000); lastT=t;
  if(G.screen==='title') drawTitle(dt);
  else if(G.screen==='game') drawGame(dt);
  requestAnimationFrame(frame);
}

/* ---------- HUD, Schaden, Scheitern ---------- */
function updateHUD(){
  const L=G.level;
  const label = G.mixed ? T.strings.mixed : T.strings.fieldOf.replace('{a}',G.levelIdx+1).replace('{b}',T.levels.length);
  const tier = L.tier ? ` · ${L.tier}` : '';
  $('#hud-level').textContent = `${label} · ${L.name}${tier}` + (G.practice?' · '+T.strings.practiceTag:'');
  const bar=$('#focus-bar');
  bar.style.width=Math.max(0,G.focus)+'%';
  bar.classList.toggle('low',G.focus<=30);
  $('#hud-focus-num').textContent=Math.max(0,Math.round(G.focus))+'%';
}
function damage(n){
  G.practice=!!save.practice;
  if(G.practice) return;
  G.focus-=n;
  const w=$('#focus-wrap');
  w.classList.remove('hit'); void w.offsetWidth; w.classList.add('hit');
  updateHUD();
  if(G.focus<=0){ G.focus=0; updateHUD(); failLevel(); }
}
function failLevel(){
  G.phase='failed';
  Snd.wrong();
  updateBanner();
  $('#phase-panel').innerHTML=`
    <div class="phase-label danger">${T.strings.outOfFocus}</div>
    <div class="phase-q">${T.strings.failMsg}</div>
    <div class="row-btns">
      <button class="btn btn-primary" id="btn-retry-fail">↻ ${T.strings.retry}</button>
      <button class="btn btn-ghost" id="btn-map-fail">${T.strings.map}</button>
    </div>`;
  $('#btn-retry-fail').onclick=()=>startLevel(G.levelIdx, G.exIdx, G.mixed);
  $('#btn-map-fail').onclick=goMap;
}

/* ---------- Toast ---------- */
let toastTimer=null;
function toast(msg){
  const t=$('#toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),1800);
}

/* ---------- Gleichungs-Banner ---------- */
function updateBanner(){
  const L=G.level; if(!L) return;
  const hidden = L.hideEq && (G.phase==='diagnose'||G.phase==='predict'||G.phase==='steps'||G.phase==='trace');
  const eq = hidden ? 'dy/dx = ???' : L.eqHTML;
  const ic = L.vec ? L.icHTML : `y(${fmt(L.x0)}) = ${fmt(L.y0)}`;
  $('#eq-banner').innerHTML = `<b>${eq}</b><span class="ic">${ic}</span>`;
}

/* ---------- Hinweis-System (dreistufig, dynamische Kostenanzeige) ---------- */
function wireHint(box, hints){
  const btn=$('#btn-hint'); if(!btn) return;
  let stage=0;
  const maxHint = hints ? hints.length : 0;
  const setPill=c=>{ const p=btn.querySelector('.pill'); if(p) p.textContent='−'+c+' '+T.strings.focusUnit; };
  setPill(maxHint>0?4:8);
  btn.onclick=()=>{
    const fb=$('#fb');
    if(stage<maxHint){
      const cost=[4,6][Math.min(stage,1)];
      fb.className='feedback'; fb.innerHTML='<span class="dim">'+(stage===0?T.strings.hintStage1:T.strings.hintStage2)+gloss(hints[stage])+'</span>';
      stage++;
      setPill(stage<maxHint?[4,6][Math.min(stage,1)]:8);
      damage(cost);
      return;
    }
    const cands=Array.from(box.querySelectorAll('.choice')).filter(b=>
      b.dataset.ok==='0' && !b.disabled &&
      !b.classList.contains('wrong') && !b.classList.contains('eliminated'));
    if(!cands.length) return;
    const pick=cands[(Math.random()*cands.length)|0];
    pick.classList.add('eliminated'); pick.disabled=true;
    btn.disabled=true;
    damage(8);
    if(fb){ fb.className='feedback'; fb.innerHTML='<span class="dim">'+T.strings.hintElim+'</span>'; }
  };
}

/* ---------- PHASE 1: Diagnose ---------- */
function renderDiagnose(){
  G.phase='diagnose'; updateBanner();
  const correct=G.level.diag && G.level.diag.correct;
  if(!correct || !correct.length){ renderPredict(); return; }
  $('#phase-panel').innerHTML=`
    <div class="phase-label">${T.strings.phaseDiag}</div>
    <div class="phase-q">${T.strings.diagQ}</div>
    <div class="choices" id="choices"></div>
    <button class="btn btn-ghost btn-small" id="btn-hint">${T.strings.hint} <span class="pill">${T.strings.nudgeCost}</span></button>
    <div class="feedback" id="fb" aria-live="polite"></div>`;
  const box=$('#choices');
  const right=shuffle(T.types.filter(t=>correct.includes(t.id))).slice(0,Math.min(4,correct.length));
  const wrong=shuffle(T.types.filter(t=>!correct.includes(t.id))).slice(0,Math.max(2,5-right.length));
  const shown=shuffle(right.concat(wrong));
  shown.forEach(t=>{
    const b=document.createElement('button');
    b.className='choice'; b.innerHTML=t.label;
    b.dataset.ok=correct.includes(t.id)?'1':'0';
    b.onclick=()=>{
      if(G.phase!=='diagnose') return;
      if(correct.includes(t.id)){
        b.classList.add('correct');
        box.querySelectorAll('.choice').forEach(x=>x.disabled=true);
        const whyWrong=shown.filter(x=>!correct.includes(x.id))
          .map(x=>`<div class="why-wrong">✗ ${x.label}: ${gloss(x.miss)}</div>`).join('');
        $('#fb').className='feedback good';
        $('#fb').innerHTML='✔ '+gloss(G.level.diag.why)+(whyWrong?`<div class="why-wrong-title">${T.strings.whyWrongTitle}</div>${whyWrong}`:'');
        Snd.correct();
        setTimeout(()=>{ if(G.phase==='diagnose') renderPredict(); },1800);
      }else{
        b.classList.add('wrong'); b.disabled=true;
        $('#fb').className='feedback bad';
        $('#fb').innerHTML='✘ '+gloss(t.miss);
        Snd.wrong();
        logErr(G.level.id,'konzept',-1);
        damage(10);
      }
    };
    box.appendChild(b);
  });
  wireHint(box, null);
}

/* ---------- PHASE 1.5: Vorhersage ---------- */
function renderPredict(){
  G.phase='predict'; updateBanner();
  const L=G.level;
  const fv=fieldVec(L.x0,L.y0);
  const second = L.vec && (L.diag&&L.diag.correct||[]).includes('secondorder');
  const slope = fv ? (second ? fv[0] : fv[1]) : 0;
  const flat = Math.abs(slope)<1e-9;
  const correctIdx = flat?2:(slope>0?0:1);
  const dirTxt = flat?T.strings.predictDirFlat:(slope>0?T.strings.predictDirUp:T.strings.predictDirDown);
  const opts=[T.strings.predictUp, T.strings.predictDown, T.strings.predictFlat];
  $('#phase-panel').innerHTML=`
    <div class="phase-label">${T.strings.phasePredict}</div>
    <div class="phase-q">${T.strings.predictQ}</div>
    <div class="choices" id="choices"></div>
    <div class="feedback" id="fb" aria-live="polite"><span class="dim">${T.strings.predictNote}</span></div>`;
  const box=$('#choices');
  opts.forEach((txt,i)=>{
    const b=document.createElement('button');
    b.className='choice'; b.textContent=txt;
    b.dataset.ok=i===correctIdx?'1':'0';
    b.onclick=()=>{
      if(G.phase!=='predict') return;
      box.querySelectorAll('.choice').forEach(x=>x.disabled=true);
      const fb=$('#fb');
      if(i===correctIdx){
        b.classList.add('correct');
        fb.className='feedback good';
        fb.innerHTML=T.strings.predictGood;
        Snd.correct();
      }else{
        b.classList.add('wrong');
        fb.className='feedback bad';
        fb.innerHTML=T.strings.predictBad.replace('{d}',dirTxt);
        Snd.wrong();
      }
      setTimeout(()=>{ if(G.phase==='predict') renderSteps(); },1600);
    };
    box.appendChild(b);
  });
}

/* ---------- PHASE 2: Schritt für Schritt lösen ---------- */
function renderSteps(){ G.phase='steps'; G.stepIdx=0; updateBanner(); renderStep(); }

/* Freie Antwort — normalisierter Vergleich mit der richtigen Option */
function normAnswer(s){
  return String(s)
    .replace(/<[^>]+>/g,'')
    .replace(/[\s\^{}]/g,'')
    .replace(/[·×*]/g,'')
    .replace(/[−–—]/g,'-')
    .replace(/,/g,'.')
    .replace(/√/g,'sqrt')
    .toLowerCase()
    .replace(/^[a-z]=/,'');   /* führendes „y=“ etc. ignorieren */
}

function renderStep(){
  const st=G.level.steps[G.stepIdx];
  const dots=G.level.steps.map((_,i)=>
    `<span class="dot ${i<G.stepIdx?'done':i===G.stepIdx?'cur':''}"></span>`).join('');
  const freeRow = save.freeResp ? `
    <div class="free-row">
      <input id="free-input" class="free-input" type="text" placeholder="${T.strings.freePlaceholder}" autocomplete="off" spellcheck="false">
      <button class="btn btn-ghost btn-small" id="btn-free">${T.strings.freeCheck}</button>
      <button class="btn btn-ghost btn-small" id="btn-free-show">${T.strings.freeShow}</button>
    </div>` : '';
  $('#phase-panel').innerHTML=`
    <div class="phase-label">${T.strings.phaseSolve} — ${T.strings.stepOf.replace('{a}',G.stepIdx+1).replace('{b}',G.level.steps.length)}</div>
    <div class="step-dots">${dots}</div>
    <div class="phase-q">${st.q}</div>
    ${freeRow}
    <div class="choices" id="choices"></div>
    <div class="row-btns">
      <button class="btn btn-ghost btn-small" id="btn-hint">${T.strings.hint} <span class="pill">${T.strings.nudgeCost}</span></button>
      ${G.level.vec?'':`<button class="btn btn-ghost btn-small" id="btn-eq">${T.strings.eqShow}: ${T.strings.off}</button>`}
    </div>
    <div class="feedback" id="fb" aria-live="polite"></div>`;
  const box=$('#choices');
  const correctOpt = st.opts.find(o=>o.ok);
  let freeResolved=false;

  const buildChoices=()=>{
    shuffle(st.opts).forEach(o=>{
      const b=document.createElement('button');
      b.className='choice math'; b.innerHTML=o.t;
      b.dataset.ok=o.ok?'1':'0';
      b.onclick=()=>{
        if(G.phase!=='steps') return;
        if(o.ok){
          b.classList.add('correct');
          box.querySelectorAll('.choice').forEach(x=>x.disabled=true);
          const detail = st.detail
            ? `<details class="step-detail"><summary>${T.strings.detailSummary}</summary><div>${st.detail}</div></details>` : '';
          const whyWrong = st.opts.filter(x=>!x.ok)
            .map(x=>`<div class="why-wrong">✗ <span class="math">${x.t}</span> — ${gloss(x.fb)}</div>`).join('');
          $('#fb').className='feedback good';
          $('#fb').innerHTML='✔ '+gloss(o.fb)+detail+(whyWrong?`<div class="why-wrong-title">${T.strings.whyWrongTitle}</div>${whyWrong}`:'');
          Snd.correct();
          setTimeout(()=>{
            if(G.phase!=='steps') return;
            G.stepIdx++;
            if(G.stepIdx>=G.level.steps.length) renderTrace();
            else renderStep();
          },1800);
        }else{
          b.classList.add('wrong'); b.disabled=true;
          $('#fb').className='feedback bad';
          $('#fb').innerHTML='✘ '+gloss(o.fb);
          Snd.wrong();
          logErr(G.level.id, o.err, G.stepIdx);
          damage(15);
        }
      };
      box.appendChild(b);
    });
  };
  buildChoices();

  /* freie Antwort prüfen */
  const checkFree=()=>{
    if(freeResolved||G.phase!=='steps') return;
    const inp=$('#free-input'); if(!inp||!inp.value.trim()) return;
    freeResolved=true;
    const typed=normAnswer(inp.value);
    const target=normAnswer(correctOpt.t);
    if(typed===target){
      inp.disabled=true;
      box.querySelectorAll('.choice').forEach(x=>x.disabled=true);
      const detail = st.detail
        ? `<details class="step-detail"><summary>${T.strings.detailSummary}</summary><div>${st.detail}</div></details>` : '';
      $('#fb').className='feedback good';
      $('#fb').innerHTML=T.strings.freeGood+gloss(correctOpt.fb)+detail;
      Snd.correct();
      setTimeout(()=>{
        if(G.phase!=='steps') return;
        G.stepIdx++;
        if(G.stepIdx>=G.level.steps.length) renderTrace();
        else renderStep();
      },1800);
    }else{
      inp.disabled=true;
      $('#fb').className='feedback';
      $('#fb').innerHTML='<span class="dim">'+T.strings.freeMiss+'</span>';
      Snd.wrong();
    }
  };
  const fi=$('#free-input');
  if(fi){
    fi.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); checkFree(); } });
    $('#btn-free').onclick=checkFree;
    $('#btn-free-show').onclick=()=>{ if(!freeResolved){ freeResolved=true; fi.disabled=true; } };
    setTimeout(()=>fi.focus(),50);
  }

  /* Gleichgewichts-Overlay (opt-in) */
  const beq=$('#btn-eq');
  if(beq) beq.onclick=()=>{
    G.showEq=!G.showEq;
    beq.innerHTML=`${T.strings.eqShow}: ${G.showEq?T.strings.on:T.strings.off}`;
  };

  wireHint(box, st.hints);
}

/* ---------- PHASE 3: Spur ---------- */
const EULER_STEPS=[0,0.5,0.25,0.1];
function renderTrace(){
  G.phase='trace'; updateBanner();
  const L=G.level;
  const goalText = L.vec ? T.strings.traceGoalRing : T.strings.traceGoalLine;
  $('#phase-panel').innerHTML=`
    <div class="phase-label">${T.strings.phaseTrace}</div>
    <div class="phase-q">${T.strings.traceQ} ${goalText}</div>
    <div class="row-btns">
      <button class="btn btn-ghost btn-small" id="btn-peek">${T.strings.peek} <span class="pill">${G.practice?T.strings.peekFree:T.strings.peekCost}</span></button>
      <button class="btn btn-ghost btn-small" id="btn-euler">${T.strings.euler}: ${T.strings.off}</button>
      <button class="btn btn-ghost btn-small" id="btn-method">${T.strings.heun}: Euler</button>
      ${L.vec?`<button class="btn btn-ghost btn-small" id="btn-null">◈ ${T.strings.nullclines}: ${T.strings.off}</button>`:''}
      <button class="btn btn-ghost btn-small" id="btn-retrace">↺ ${T.strings.retrace}</button>
    </div>
    <div class="feedback" id="fb"><span class="dim">${T.strings.tipTrace}</span></div>`;
  $('#btn-peek').onclick=doPeek;
  $('#btn-euler').onclick=()=>{
    const i=EULER_STEPS.indexOf(G.eulerH);
    G.eulerH=EULER_STEPS[(i+1)%EULER_STEPS.length];
    $('#btn-euler').innerHTML = G.eulerH
      ? `${T.strings.euler} (${G.eulerMethod==='heun'?'Heun':'Euler'}): h = ${fmt(G.eulerH)}`
      : `${T.strings.euler}: ${T.strings.off}`;
  };
  const bm=$('#btn-method');
  if(bm) bm.onclick=()=>{
    G.eulerMethod = G.eulerMethod==='euler' ? 'heun' : 'euler';
    bm.innerHTML = `${T.strings.heun}: ${G.eulerMethod==='heun'?'Heun (O(h²))':'Euler (O(h))'}`;
    if(G.eulerH) $('#btn-euler').innerHTML = `${T.strings.euler} (${G.eulerMethod==='heun'?'Heun':'Euler'}): h = ${fmt(G.eulerH)}`;
  };
  const bn=$('#btn-null');
  if(bn) bn.onclick=()=>{
    G.showNullclines=!G.showNullclines;
    if(G.showNullclines) buildNullclines();
    bn.innerHTML=G.showNullclines?'◈ '+T.strings.nullclines+': '+T.strings.on:'◈ '+T.strings.nullclines+': '+T.strings.off;
  };
  $('#btn-retrace').onclick=()=>{
    if(!G.trace.done){
      G.trace.pts=[]; G.trace.active=false;
      G.trace.peeked=false;
      const bp=$('#btn-peek'); if(bp) bp.disabled=false;
      toast(T.strings.cleared);
    }
  };
}
function doPeek(){
  if(G.trace.peeked||G.trace.done) return;
  G.trace.peeked=true; G.trace.peekUntil=performance.now()+1600;
  Snd.peek();
  const b=$('#btn-peek'); if(b) b.disabled=true;
  toast(T.strings.peekToast);
}

/* Zeigereingabe */
function evtPt(e){
  const r=canvas.getBoundingClientRect();
  return {x:e.clientX-r.left, y:e.clientY-r.top};
}
canvas.addEventListener('pointerdown',e=>{
  if(G.phase!=='trace'||G.trace.done) return;
  e.preventDefault();
  const p=evtPt(e), pts=G.trace.pts;
  const sx=px(G.level.x0), sy=py(G.level.y0);
  if(pts.length===0){
    if(Math.hypot(p.x-sx,p.y-sy)<44){
      pts.push({x:G.level.x0,y:G.level.y0});
      G.trace.active=true; Snd.tick();
      try{ canvas.setPointerCapture(e.pointerId); }catch(_){}
    }else toast(T.strings.startDot);
  }else{
    const last=pts[pts.length-1];
    if(Math.hypot(p.x-px(last.x),p.y-py(last.y))<40){
      G.trace.active=true; Snd.tick();
      try{ canvas.setPointerCapture(e.pointerId); }catch(_){}
    }else toast(T.strings.continueLine);
  }
});
canvas.addEventListener('pointermove',e=>{
  if(!G.trace.active||G.trace.done||G.phase!=='trace') return;
  const p=evtPt(e), pts=G.trace.pts;
  const last=pts[pts.length-1];
  if(Math.hypot(p.x-px(last.x),p.y-py(last.y))<3) return;
  const nx=toMathX(clamp(p.x,0,cw)), ny=toMathY(clamp(p.y,0,chh));
  pts.push({x:nx,y:ny});
  checkTraceFinish();
});
const endTrace=()=>{ G.trace.active=false; };
canvas.addEventListener('pointerup',endTrace);
canvas.addEventListener('pointercancel',endTrace);
canvas.addEventListener('contextmenu',e=>e.preventDefault());

/* Tastatur-Spur (Barrierefreiheit; ⌫ = Rückgängig) */
window.addEventListener('keydown',e=>{
  if(G.screen!=='game'||G.phase!=='trace'||G.trace.done) return;
  if(document.querySelector('.modal.open')) return;
  if(e.key==='Backspace'){
    e.preventDefault();
    if(G.trace.pts.length>1) G.trace.pts.pop();
    return;
  }
  const map={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};
  if(!map[e.key]) return;
  e.preventDefault();
  if(G.trace.pts.length===0){
    G.trace.pts.push({x:G.level.x0,y:G.level.y0}); Snd.tick();
  }
  const [dx,dy]=map[e.key];
  const stepX=(view.xmax-view.xmin)/44, stepY=(view.ymax-view.ymin)/44;
  const last=G.trace.pts[G.trace.pts.length-1];
  G.trace.pts.push({
    x:clamp(last.x+dx*stepX, view.xmin, view.xmax),
    y:clamp(last.y+dy*stepY, view.ymin, view.ymax)
  });
  checkTraceFinish();
});

/* Gemeinsame Zielerkennung (Zeiger + Tastatur) */
function checkTraceFinish(){
  const pts=G.trace.pts, L=G.level;
  if(pts.length<2) return;
  const prev=pts[pts.length-2], nx=pts[pts.length-1];
  if(L.vec){
    const gp=orbitAt(L.tGoal), r=goalRingPx();
    const ax=px(prev.x), ay=py(prev.y), bx=px(nx.x), by=py(nx.y);
    const cx=px(gp.x), cy=py(gp.y);
    const abx=bx-ax, aby=by-ay;
    const len2=abx*abx+aby*aby;
    let t = len2>0 ? ((cx-ax)*abx+(cy-ay)*aby)/len2 : 0;
    t=clamp(t,0,1);
    const dx=ax+t*abx-cx, dy=ay+t*aby-cy;
    if(Math.hypot(dx,dy)<r) finishTrace();
  }else{
    if(prev.x<L.xT && nx.x>=L.xT){
      const t=(L.xT-prev.x)/(nx.x-prev.x);
      G.trace.yCross=lerp(prev.y,nx.y,t);
      finishTrace();
    }
  }
}

function lineAngleDiff(a,b){
  let d=Math.abs(a-b)%Math.PI;
  return Math.min(d,Math.PI-d);
}
function scoreTrace(){
  const pts=G.trace.pts, L=G.level;
  let w=0,e=0;
  for(let i=1;i<pts.length;i++){
    const dx=pts[i].x-pts[i-1].x, dy=pts[i].y-pts[i-1].y;
    const len=Math.hypot(dx,dy);
    if(len<1e-9) continue;
    const fv=fieldVec((pts[i].x+pts[i-1].x)/2,(pts[i].y+pts[i-1].y)/2);
    if(!fv) continue;
    const [u,v]=fv;
    const d=lineAngleDiff(Math.atan2(dy,dx), Math.atan2(v,u));
    e+=d*len; w+=len;
  }
  const avgDeg=w>0?(e/w)*180/Math.PI:90;
  G.trace.adh=Math.round(clamp(100-avgDeg*1.4,0,100));
  if(L.vec){
    const gp=orbitAt(L.tGoal), r=goalRingPx();
    const last=pts[pts.length-1];
    const distPx=Math.hypot(px(last.x)-px(gp.x), py(last.y)-py(gp.y));
    const distMath=distPx/r*(L.goalR||0.25);
    G.trace.end=Math.round(clamp(100-50*distMath/(L.goalR||0.25),25,100));
  }else{
    const yTrue=L.sol(L.xT);
    const err=Math.abs(G.trace.yCross-yTrue)/(view.ymax-view.ymin);
    G.trace.end=Math.round(clamp(100-err*260,0,100));
  }
  G.trace.score=Math.round(0.6*G.trace.adh+0.4*G.trace.end);
}
function finishTrace(){
  G.trace.active=false; G.trace.done=true;
  scoreTrace();
  G.phase='reveal'; G.revealT=0;
  if(G.level.vec && !save.seenPhase){ save.seenPhase=true; persist(); }
  Snd.win();
  awardStars();
  renderReveal();
}

/* ---------- PHASE 4: Auflösung ---------- */
function awardStars(){
  G.practice=!!save.practice;
  const combined=0.4*G.focus+0.6*G.trace.score;
  let stars=combined>=78?3:combined>=52?2:1;
  if(G.trace.peeked) stars=Math.max(0,stars-1);
  G.stars=stars;
  if(G.practice){ G.gainedXP=0; return; }
  const old=save.stars[G.level.id]||0;
  G.gainedXP=Math.max(10,(old===0?50:0)+Math.max(0,stars-old)*50);
  save.stars[G.level.id]=Math.max(old,stars);
  save.xp+=G.gainedXP;
  persist();
}

/* Ergebnis-Erklärung */
function scoreExplanation(){
  const a=G.trace.adh, e=G.trace.end;
  const adhTxt = a>=85 ? T.strings.explAdhHigh
    : a>=60 ? T.strings.explAdhMid
    : T.strings.explAdhLow;
  const endTxt = e>=85 ? T.strings.explEndHigh
    : e>=50 ? T.strings.explEndMid
    : T.strings.explEndLow;
  return adhTxt+' '+endTxt;
}

function renderReveal(){
  const last=G.levelIdx>=T.levels.length-1;
  const starEls=[0,1,2].map(i=>
    `<span class="rstar ${i<G.stars?'lit':''}" style="animation-delay:${(.15+i*.28).toFixed(2)}s">★</span>`).join('');
  const recap=G.level.steps.map((s,i)=>{
    const ok=s.opts.find(o=>o.ok);
    return `<div class="rc-step"><div class="rc-q">${i+1}. ${s.q}</div><div class="rc-a">✔ ${ok?ok.t:''}</div><div class="rc-why">${ok?gloss(ok.fb):''}</div></div>`;
  }).join('');
  $('#phase-panel').innerHTML=`
    <div class="phase-label gold">${T.strings.phaseReveal}</div>
    <div class="result-stars">${starEls}</div>
    <div class="solution-box">
      <span class="sol-label">${T.strings.solution}</span>
      <span class="math big">${G.level.solHTML}</span>
    </div>
    <div class="score-grid">
      <div><span class="sg-val">${Math.max(0,Math.round(G.focus))}%</span><span class="sg-lab">${T.strings.scoreFocus}</span></div>
      <div><span class="sg-val">${G.trace.adh}%</span><span class="sg-lab">${T.strings.scoreAdh}</span></div>
      <div><span class="sg-val">${G.trace.end}%</span><span class="sg-lab">${T.strings.scoreEnd}</span></div>
      <div><span class="sg-val">${G.practice?'—':'+'+G.gainedXP}</span><span class="sg-lab">${G.practice?T.strings.practiceTag:T.strings.scoreXP}</span></div>
    </div>
    <div class="fact">${T.strings.scoreExplTitle} ${scoreExplanation()}</div>
    ${G.practice?`<div class="practice-note">${T.strings.practiceNote}</div>`:''}
    ${G.level.merk?`<div class="fact">🧠 <b>${T.strings.merkLabel}:</b> ${gloss(G.level.merk)}</div>`:''}
    <div class="fact">💡 ${gloss(G.level.fact)}</div>
    <details class="recap"><summary>${T.strings.fullRecap}</summary>${recap}</details>
    <div class="row-btns">
      <button class="btn btn-ghost" id="btn-retry">↻ ${T.strings.retry}</button>
      ${G.mixed
        ? `<button class="btn btn-primary" id="btn-next">${T.strings.nextMixed}</button>`
        : (last?'':`<button class="btn btn-primary" id="btn-next">${T.strings.next}</button>`)}
      <button class="btn btn-ghost" id="btn-map2">${T.strings.map}</button>
    </div>`;
  for(let i=0;i<G.stars;i++) setTimeout(()=>Snd.star(i),200+i*280);
  $('#btn-retry').onclick=()=>startLevel(G.levelIdx, G.exIdx, G.mixed);
  if(G.mixed) $('#btn-next').onclick=()=>startMixed();
  else if(!last) $('#btn-next').onclick=()=>startLevel(G.levelIdx+1);
  $('#btn-map2').onclick=goMap;
}

/* ---------- Level-Ablauf ---------- */
function startLevel(i, exIdx, mixed){
  G.levelIdx=i;
  G.mixed=!!mixed;
  G.practice=!!save.practice;
  G.exIdx = (typeof exIdx==='number') ? exIdx : pickExerciseIdx(i);
  G.level = resolveExercise(i, G.exIdx);
  G.orbit = G.level.vec ? computeOrbit(G.level) : null;
  view={...G.level.window};
  G.focus=100; G.stepIdx=0; G.stars=0; G.revealT=0; G.eulerH=0; G.eulerMethod='euler';
  G.showNullclines=false; G.showEq=false;
  G.trace={pts:[],active:false,done:false,peeked:false,peekUntil:0,yCross:null,score:0,adh:0,end:0};
  save.played=save.played||{};
  save.played[T.levels[i].id]=Date.now();
  persist();
  showScreen('screen-game');
  updateBanner();
  updateHUD();
  if(G.level.hideEq || !G.level.diag) renderPredict();
  else renderDiagnose();
  requestAnimationFrame(()=>{ resizeCanvas(); initParts(); });
}
/* startMixed akzeptiert Boosts — gezieltes Üben von Schwachstellen */
function startMixed(boost){
  const now=Date.now();
  const weights=T.levels.map(l=>{
    const lastPlayed=(save.played||{})[l.id]||0;
    const stale=(!lastPlayed||now-lastPlayed>3*864e5)?2:0;
    let w=1+levelErrs(l.id)+stale;
    if(boost&&boost.lv===l.id) w+=20;
    if(boost&&boost.tag){
      const n=(save.errDetail||[]).filter(d=>d.lv===l.id&&d.tag===boost.tag).length;
      w+=n*4;
    }
    return w;
  });
  const total=weights.reduce((a,b)=>a+b,0);
  let r=Math.random()*total, idx=0;
  for(let i=0;i<weights.length;i++){ r-=weights[i]; if(r<=0){ idx=i; break; } }
  startLevel(idx, undefined, true);
}
function goMap(){
  G.phase='idle'; G.level=null; G.orbit=null;
  renderMap(); showScreen('screen-map');
}

/* ---------- Karte & Titel ---------- */
function renderMap(){
  const el=$('#chapters'); el.innerHTML='';
  T.chapters.forEach((ch,ci)=>{
    const sec=document.createElement('section'); sec.className='chapter';
    sec.innerHTML=`<div class="chapter-head"><span class="chapter-num">${ci+1}</span>
      <div><h2>${ch.name}</h2><p>${ch.desc}</p></div></div>`;
    const grid=document.createElement('div'); grid.className='level-grid';
    T.levels.forEach((l,idx)=>{
      if(l.ch!==ci+1) return;
      const st=save.stars[l.id]||0;
      const btn=document.createElement('button');
      btn.className='level-node'+(st===3?' mastered':'');
      if(l.tier) btn.title=l.tier;
      btn.innerHTML=`<span class="ln-num">${idx+1}</span>
           <span class="ln-stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span>
           <span class="ln-name">${l.name}</span>`;
      btn.onclick=()=>{ Snd.ensure(); startLevel(idx); };
      grid.appendChild(btn);
    });
    sec.appendChild(grid); el.appendChild(sec);
  });
  $('#xp-total').textContent=save.xp;
  const mn=$('#map-note');
  if(mn) mn.textContent=T.strings.mapNote.replace('{n}',T.levels.length);
  renderWeakSpots();
}
/* Schwache Stellen sind klickbar → gezielte Wiederholung */
function renderWeakSpots(){
  const el=$('#weak-spots');
  const spots=T.levels.map((l,i)=>({l,i,n:levelErrs(l.id)})).filter(s=>s.n>0).sort((a,b)=>b.n-a.n);
  if(!spots.length){ el.innerHTML=''; return; }
  el.innerHTML=`<div class="weak-box"><h3>${T.strings.weakSpots}</h3>
    <div class="weak-list">${spots.slice(0,8).map(s=>
      `<button class="weak-tag" data-lv="${s.l.id}">${T.strings.weakTag.replace('{a}',s.i+1).replace('{b}',s.l.name).replace('{n}',s.n)}</button>`).join('')}</div></div>`;
  el.querySelectorAll('.weak-tag').forEach(b=>{
    b.onclick=()=>{ Snd.ensure(); startMixed({lv:+b.dataset.lv}); };
  });
}
function renderTitleStats(){
  const tot=T.levels.reduce((s,l)=>s+(save.stars[l.id]||0),0);
  const done=T.levels.filter(l=>(save.stars[l.id]||0)>0).length;
  $('#title-stats').innerHTML = tot>0
    ? `<span>★ ${tot}/${T.levels.length*3}</span><span>·</span><span>${T.strings.fieldsMapped.replace('{a}',done).replace('{b}',T.levels.length)}</span>`
    : `<span>${T.levels.length} ${T.strings.unlocked}</span>`;
}

/* ---------- Formelkarten + Typische Fehler ---------- */
function renderFormulas(){
  const body=$('#formulas-body'); body.innerHTML='';
  const intro=document.createElement('p');
  intro.style.margin='0'; intro.textContent=T.strings.formulaIntro;
  body.appendChild(intro);
  T.formulas.forEach(f=>{
    const chIdx=f.ch-1, ch=T.chapters[chIdx];
    const unlocked=T.levels.some(l=>l.ch===f.ch && (save.stars[l.id]||0)>0);
    const card=document.createElement('div');
    card.className='formula-card'+(unlocked?'':' locked');
    card.innerHTML=`<h3>${ch.name}</h3><ul>${f.items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
    body.appendChild(card);
  });
  const counts=errTypeCounts();
  const sorted=T.fehler.slice().sort((a,b)=>(counts[b.tag]||0)-(counts[a.tag]||0));
  const h=document.createElement('h3');
  h.style.cssText='margin:14px 0 4px;color:#ff9daa;font-size:.85rem';
  h.textContent=T.strings.errors;
  body.appendChild(h);
  const p=document.createElement('p');
  p.style.cssText='margin:0 0 8px;font-size:.78rem;color:var(--dim)';
  p.textContent=T.strings.errIntro;
  body.appendChild(p);
  sorted.forEach(f=>{
    const n=counts[f.tag]||0;
    const card=document.createElement('div');
    card.className='formula-card';
    card.innerHTML=`<h3>${f.title}${n?` <span class="pill">${n}×</span>`:''}</h3><ul>${f.items.map(i=>`<li>${i}</li>`).join('')}</ul>
      <button class="btn btn-ghost btn-small err-practice" data-tag="${f.tag}">${T.strings.errPractice}</button>`;
    body.appendChild(card);
  });
  body.querySelectorAll('.err-practice').forEach(b=>{
    b.onclick=()=>{
      $('#modal-formulas').classList.remove('open');
      Snd.ensure();
      startMixed({tag:b.dataset.tag});
    };
  });
}

/* ---------- Feld-Quiz (Gleichung → Richtungsfeld) ---------- */
let quizState=null;
function drawMiniField(cnv,f,win){
  const S=230; cnv.width=S; cnv.height=S;
  const c=cnv.getContext('2d');
  c.fillStyle='#0b1120'; c.fillRect(0,0,S,S);
  const X=x=>(x-win.xmin)/(win.xmax-win.xmin)*S;
  const Y=y=>S-(y-win.ymin)/(win.ymax-win.ymin)*S;
  c.strokeStyle='rgba(120,160,255,.08)'; c.lineWidth=1;
  for(let i=1;i<4;i++){
    c.beginPath(); c.moveTo(S*i/4,0); c.lineTo(S*i/4,S); c.stroke();
    c.beginPath(); c.moveTo(0,S*i/4); c.lineTo(S,S*i/4); c.stroke();
  }
  const cols=11, rows=9, cw2=S/cols, ch2=S/rows;
  c.lineCap='round'; c.lineWidth=2;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const cx=(i+.5)*cw2, cy=(j+.5)*ch2;
    const xm=win.xmin+(win.xmax-win.xmin)*(i+.5)/cols;
    const ym=win.ymin+(win.ymax-win.ymin)*(1-(j+.5)/rows);
    let m; try{ m=f(xm,ym); }catch(e){ m=NaN; }
    if(typeof m!=='number'||isNaN(m)) continue;
    const ang=!isFinite(m) ? Math.PI/2*(m>0?1:-1) : Math.atan(m);
    const L=Math.min(cw2,ch2)*0.62;
    const dxs=Math.cos(ang)*L/2, dys=-Math.sin(ang)*L/2;
    c.strokeStyle='rgba(110,190,255,.55)';
    c.beginPath(); c.moveTo(cx-dxs,cy-dys); c.lineTo(cx+dxs,cy+dys); c.stroke();
  }
}
function renderQuiz(){
  const body=$('#quiz-body');
  if(!quizState) quizState={i:0,score:0,firstTry:true,locked:false,order:shuffle(T.quiz.map((_,k)=>k))};
  if(quizState.i>=quizState.order.length){
    body.innerHTML=`<div class="quiz-done">${T.strings.quizDone.replace('{s}',quizState.score).replace('{n}',quizState.order.length)}</div>
      <div class="row-btns"><button class="btn btn-primary" id="quiz-restart">${T.strings.quizAgain}</button></div>`;
    $('#quiz-restart').onclick=()=>{ quizState=null; renderQuiz(); };
    return;
  }
  const q=T.quiz[quizState.order[quizState.i]];
  const opts=shuffle(q.opts.map(o=>({...o})));
  body.innerHTML=`<div class="quiz-q"><span class="math">F${quizState.i+1}. ${q.eq}</span> — ${T.strings.quizQ}</div>
    <div class="quiz-grid" id="quiz-grid"></div>
    <div class="feedback" id="quiz-fb"></div>`;
  const grid=$('#quiz-grid');
  quizState.firstTry=true; quizState.locked=false;
  opts.forEach(o=>{
    const d=document.createElement('div');
    d.className='quiz-opt';
    const cnv=document.createElement('canvas');
    d.appendChild(cnv);
    grid.appendChild(d);
    drawMiniField(cnv,o.f,o.w);
    d.onclick=()=>{
      if(quizState.locked) return;
      if(o.ok){
        d.classList.add('correct');
        quizState.locked=true;
        if(quizState.firstTry) quizState.score++;
        $('#quiz-fb').className='feedback good';
        $('#quiz-fb').innerHTML='✔ '+gloss(q.why);
        Snd.correct();
        setTimeout(()=>{ quizState.i++; renderQuiz(); },1500);
      }else{
        d.classList.add('wrong');
        quizState.firstTry=false;
        $('#quiz-fb').className='feedback bad';
        $('#quiz-fb').innerHTML='✘ '+gloss(o.note);
        Snd.wrong();
      }
    };
  });
}

/* ---------- 🧭 Erste-Schritte-Primer ---------- */
const primerState={slide:0,pts:[],active:false,done:false};
const PRIMER_WIN={xmin:-1,xmax:3,ymin:-1,ymax:4};
const PRIMER_F=(x,y)=>1-y;
function primerPx(x){ return (x-PRIMER_WIN.xmin)/(PRIMER_WIN.xmax-PRIMER_WIN.xmin)*260; }
function primerPy(y){ return 260-(y-PRIMER_WIN.ymin)/(PRIMER_WIN.ymax-PRIMER_WIN.ymin)*260; }
function drawPrimerField(){
  const cnv=$('#primer-canvas'); if(!cnv) return;
  cnv.width=260; cnv.height=260;
  const c=cnv.getContext('2d');
  c.fillStyle='#0b1120'; c.fillRect(0,0,260,260);
  c.strokeStyle='rgba(120,160,255,.08)'; c.lineWidth=1;
  for(let i=1;i<5;i++){
    c.beginPath(); c.moveTo(52*i,0); c.lineTo(52*i,260); c.stroke();
    c.beginPath(); c.moveTo(0,52*i); c.lineTo(260,52*i); c.stroke();
  }
  const cols=9, rows=9;
  c.lineCap='round'; c.lineWidth=2;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const cx=(i+.5)*260/cols, cy=(j+.5)*260/rows;
    const xm=PRIMER_WIN.xmin+(PRIMER_WIN.xmax-PRIMER_WIN.xmin)*(i+.5)/cols;
    const ym=PRIMER_WIN.ymin+(PRIMER_WIN.ymax-PRIMER_WIN.ymin)*(1-(j+.5)/rows);
    const m=PRIMER_F(xm,ym);
    const ang=Math.atan(m);
    const L=Math.min(260/cols,260/rows)*0.62;
    const dxs=Math.cos(ang)*L/2, dys=-Math.sin(ang)*L/2;
    c.strokeStyle='rgba(110,190,255,.55)';
    c.beginPath(); c.moveTo(cx-dxs,cy-dys); c.lineTo(cx+dxs,cy+dys); c.stroke();
  }
  /* Ziellinie x = 2 */
  c.strokeStyle='rgba(255,209,102,.85)'; c.lineWidth=2; c.setLineDash([8,6]);
  c.beginPath(); c.moveTo(primerPx(2),0); c.lineTo(primerPx(2),260); c.stroke();
  c.setLineDash([]);
  /* Startpunkt */
  c.strokeStyle='rgba(77,227,255,.9)'; c.lineWidth=2;
  c.beginPath(); c.arc(primerPx(0),primerPy(3),9,0,Math.PI*2); c.stroke();
  c.fillStyle='#4de3ff';
  c.beginPath(); c.arc(primerPx(0),primerPy(3),4.5,0,Math.PI*2); c.fill();
  /* Spur */
  if(primerState.pts.length>1){
    c.strokeStyle='#4de3ff'; c.lineWidth=3; c.lineJoin='round'; c.lineCap='round';
    c.shadowColor='rgba(77,227,255,.8)'; c.shadowBlur=10;
    c.beginPath();
    c.moveTo(primerPx(primerState.pts[0].x),primerPy(primerState.pts[0].y));
    for(let i=1;i<primerState.pts.length;i++) c.lineTo(primerPx(primerState.pts[i].x),primerPy(primerState.pts[i].y));
    c.stroke(); c.shadowBlur=0;
  }
}
function renderPrimer(){
  const body=$('#primer-body');
  const s=T.primer[primerState.slide];
  body.innerHTML=`
    <div class="primer-slide">
      <h3>${s.h}</h3>
      <p>${s.p}</p>
      ${s.canvas?`<div class="primer-canvas-wrap"><canvas id="primer-canvas"></canvas>
        <div class="primer-hint" id="primer-hint">${T.strings.primerHint}</div></div>`:''}
    </div>
    <div class="row-btns">
      ${primerState.slide>0?`<button class="btn btn-ghost" id="primer-prev">◂ ${T.strings.back}</button>`:''}
      ${primerState.slide<T.primer.length-1
        ?`<button class="btn btn-primary" id="primer-next">${T.strings.next} ▸</button>`
        :`<button class="btn btn-primary" id="primer-done">${T.strings.primerDone} ▶</button>`}
    </div>`;
  const nx=$('#primer-next'); if(nx) nx.onclick=()=>{ primerState.slide++; renderPrimer(); };
  const pv=$('#primer-prev'); if(pv) pv.onclick=()=>{ primerState.slide--; renderPrimer(); };
  const dn=$('#primer-done'); if(dn) dn.onclick=()=>{ $('#modal-primer').classList.remove('open'); };
  if(s.canvas){
    drawPrimerField();
    const cnv=$('#primer-canvas');
    const toM=(ex,ey)=>{
      const r=cnv.getBoundingClientRect();
      const sx=(ex-r.left)/r.width*260, sy=(ey-r.top)/r.height*260;
      return {x:PRIMER_WIN.xmin+sx/260*(PRIMER_WIN.xmax-PRIMER_WIN.xmin),
              y:PRIMER_WIN.ymin+(1-sy/260)*(PRIMER_WIN.ymax-PRIMER_WIN.ymin)};
    };
    cnv.addEventListener('pointerdown',e=>{
      e.preventDefault();
      const p=toM(e.clientX,e.clientY);
      if(Math.hypot(primerPx(p.x)-primerPx(0),primerPy(p.y)-primerPy(3))<40 || primerState.pts.length>0){
        if(primerState.pts.length===0) primerState.pts.push({x:0,y:3});
        primerState.active=true;
        try{ cnv.setPointerCapture(e.pointerId); }catch(_){}
      }
    });
    cnv.addEventListener('pointermove',e=>{
      if(!primerState.active) return;
      const p=toM(e.clientX,e.clientY);
      const last=primerState.pts[primerState.pts.length-1];
      if(Math.hypot(p.x-last.x,p.y-last.y)<0.02) return;
      primerState.pts.push(p);
      drawPrimerField();
      if(!primerState.done && last.x<2 && p.x>=2){
        primerState.done=true;
        const h=$('#primer-hint');
        if(h){ h.textContent=T.strings.primerDoneMsg; h.classList.add('good'); }
      }
    });
    const up=()=>{ primerState.active=false; };
    cnv.addEventListener('pointerup',up);
    cnv.addEventListener('pointercancel',up);
    cnv.addEventListener('contextmenu',e=>e.preventDefault());
  }
}

/* ---------- 📖 Glossar ---------- */
function renderGlossary(highlight){
  const body=$('#glossary-body');
  const gid=k=>k.replace(/\s+/g,'_');
  body.innerHTML=Object.keys(T.glossary).sort((a,b)=>a.localeCompare(b,'de')).map(k=>
    `<div class="glossary-item${highlight===k?' highlight':''}" id="gloss-${gid(k)}">
      <b>${k}</b><p>${T.glossary[k]}</p></div>`).join('');
}
function openGlossary(key){
  renderGlossary(key);
  $('#modal-glossary').classList.add('open');
  setTimeout(()=>{
    const el=document.getElementById('gloss-'+key.replace(/\s+/g,'_'));
    if(el) el.scrollIntoView({block:'center',behavior:'smooth'});
  },50);
}
/* Klickbare Fachbegriffe in Feedbacktexten (Delegation) */
document.addEventListener('click',e=>{
  const t=e.target.closest('.gterm');
  if(t){ e.preventDefault(); openGlossary(t.dataset.g); }
});

/* ---------- Verdrahtung ---------- */
function applyStrings(){
  const map={'#btn-play':T.strings.play,'#btn-howto':T.strings.howto,'#btn-settings':T.strings.settings,
    '#btn-primer':T.strings.primer,'#btn-back-title':T.strings.back,'#btn-quit':T.strings.quit,
    '#btn-mixed':T.strings.mixed,'#btn-quiz':T.strings.quiz,'#btn-formulas':T.strings.formulas};
  for(const sel in map){ const el=$(sel); if(el) el.innerHTML=map[sel]; }
}
applyStrings();

$('#btn-play').onclick=()=>{ Snd.ensure(); renderMap(); showScreen('screen-map'); };
$('#btn-mixed').onclick=()=>{ Snd.ensure(); startMixed(); };
$('#btn-quiz').onclick=()=>{ Snd.ensure(); quizState=null; renderQuiz(); $('#modal-quiz').classList.add('open'); };
$('#btn-formulas').onclick=()=>{ renderFormulas(); $('#modal-formulas').classList.add('open'); };
$('#btn-primer').onclick=()=>{ primerState.slide=0; primerState.pts=[]; primerState.done=false; renderPrimer(); $('#modal-primer').classList.add('open'); };
$('#btn-glossary').onclick=()=>{ renderGlossary(); $('#modal-glossary').classList.add('open'); };
$('#btn-howto').onclick=()=>$('#modal-howto').classList.add('open');
$('#btn-settings').onclick=()=>$('#modal-settings').classList.add('open');
$('#btn-back-title').onclick=()=>{ renderTitleStats(); showScreen('screen-title'); resizeTitle(); };
$('#btn-quit').onclick=goMap;

/* Sprach-Umschalter (beliebig viele, Klasse .lang-toggle, data-lang="de|en") */
function wireLangToggles(){
  $$('.lang-toggle').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang===currentLang());
    b.onclick=()=>{ setLang(b.dataset.lang); };
  });
}
wireLangToggles();

$$('.modal').forEach(m=>{
  m.addEventListener('click',e=>{ if(e.target===m) m.classList.remove('open'); });
  m.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>m.classList.remove('open'));
});
const sndToggle=$('#snd-toggle');
sndToggle.checked=save.sound;
sndToggle.onchange=()=>{
  save.sound=sndToggle.checked; persist();
  if(save.sound){ Snd.ensure(); Snd.correct(); }
};
const practiceToggle=$('#practice-toggle');
practiceToggle.checked=!!save.practice;
practiceToggle.onchange=()=>{ save.practice=practiceToggle.checked; persist(); G.practice=!!save.practice; };
const freeRespToggle=$('#freeresp-toggle');
freeRespToggle.checked=!!save.freeResp;
freeRespToggle.onchange=()=>{ save.freeResp=freeRespToggle.checked; persist(); };
$('#btn-reset').onclick=()=>{
  if(confirm(T.strings.resetMsg)){
    save=defaultSave(); persist();
    Object.keys(bags).forEach(k=>delete bags[k]);
    Object.keys(lastPicked).forEach(k=>delete lastPicked[k]);
    quizState=null;
    primerState.slide=0; primerState.pts=[]; primerState.done=false;
    sndToggle.checked=true; practiceToggle.checked=false; freeRespToggle.checked=false;
    renderTitleStats();
    $('#modal-settings').classList.remove('open');
  }
};
window.addEventListener('resize',()=>{ resizeCanvas(); resizeTitle(); });

/* ---------- Sprachwechsel zur Laufzeit ----------
   i18n.js ruft SQ_onLangChange() nach dem Sprachwechsel auf.
   Der Spielzustand (G, save) bleibt unberührt — nur die sichtbaren
   Texte werden neu gezeichnet. Die aktuelle Phase wird frisch
   gerendert (bereits beantwortete Auswahl innerhalb des aktuellen
   Schritts wird zurückgesetzt — ein kleiner, akzeptabler Kompromiss). */
window.SQ_onLangChange = function(){
  applyStrings();
  wireLangToggles();
  if(G.screen==='title'){
    renderTitleStats();
  }else if(G.screen==='map'){
    renderMap();
  }else if(G.screen==='game' && G.level){
    updateBanner();
    updateHUD();
    switch(G.phase){
      case 'diagnose': renderDiagnose(); break;
      case 'predict':  renderPredict();  break;
      case 'steps':    renderStep();     break;
      case 'trace':    renderTrace();    break;
      case 'reveal':   renderReveal();   break;
      case 'failed':   failLevel();      break;
    }
  }
};

/* ---------- Verifikation beim Start (Entwickler-Sicherheitsnetz) ----------
   Prüft nur Mathematik/Struktur — sprachunabhängig. */
function verifyAll(){
  T.levels.forEach((L,li)=>L.exercises.forEach((ex,ei)=>{
    (ex.steps||[]).forEach((s,si)=>{
      const n=s.o.filter(o=>o[1]).length;
      if(n!==1) console.warn(`L${L.id} Ü${ei} Schritt${si}: ${n} richtige Optionen (brauche exakt 1)`);
    });
    if(!L.vec){
      if(typeof ex.sol!=='function') return;
      const sv=ex.sol(ex.x0);
      const icErr=(typeof sv==='number'&&isFinite(sv)) ? Math.abs(sv-ex.y0) : Infinity;
      if(!(icErr<=1e-6*Math.max(1,Math.abs(ex.y0)))) console.warn(`L${L.id} Ü${ei}: sol(x0) ≠ y0`);
      if(ex.nonUnique) return;
      let x=ex.x0, y=ex.y0; const h=(ex.xT-ex.x0)/2000, f=ex.f;
      for(let i=0;i<2000;i++){
        const k1=f(x,y), k2=f(x+h/2,y+h*k1/2), k3=f(x+h/2,y+h*k2/2), k4=f(x+h,y+h*k3);
        y+=h/6*(k1+2*k2+2*k3+k4); x+=h;
      }
      const err=Math.abs(y-ex.sol(ex.xT));
      if(!(err<1e-3)) console.warn(`L${L.id} Ü${ei}: RK4-Ende ${y.toFixed(4)} vs. sol ${ex.sol(ex.xT).toFixed(4)}`);
    }else{
      const run=dt=>{ let x=ex.x0,y=ex.y0,t=0;
        while(t<ex.tGoal-1e-12){ const s=Math.min(dt,ex.tGoal-t); const [u,v]=ex.f(x,y); x+=s*u; y+=s*v; t+=s; }
        return [x,y]; };
      const a=run(0.001), b=run(0.0005);
      if(Math.hypot(a[0]-b[0],a[1]-b[1])>0.05) console.warn(`L${L.id} Ü${ei}: Phasenebenen-Bahn instabil`);
    }
  }));
}
verifyAll();

/* ---------- Start ---------- */
renderTitleStats();
resizeTitle();
initTitleParts();
requestAnimationFrame(frame);
