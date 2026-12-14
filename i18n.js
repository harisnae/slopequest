'use strict';
/* =========================================================
   SLOPEQUEST i18n — Spracherkennung, Umschaltung, fmt
   ---------------------------------------------------------
   • Standard-Sprache: Browser-Präferenz (navigator.languages).
     Taucht irgendwo „de“ auf → Deutsch, sonst Englisch.
   • Manuelle Wahl (Toggle, Klasse .lang-toggle / data-lang)
     wird in localStorage gespeichert und gewinnt ab dann.
   • T = aktives Locale-Bundle (strings, glossary, types, levels,
     chapters, formulas, fehler, quiz, primer, html).
   • fmt(): Dezimalkomma (DE) / Dezimalpunkt (EN).
   • Statisches HTML wird über data-i18n-Attribute befüllt.
   • Nach dem Umschalten ruft setLang() SQ_onLangChange()
     auf (in game.js definiert) — Spielzustand bleibt erhalten.
   ========================================================= */

const LANG_KEY = 'slopequest-lang';

/* Locale-Registry — von content-de.js / content-en.js gefüllt */
const I18N = {};

let LANG = 'de';
let T = null;

/* ---------- Erkennung ---------- */
function detectLang(){
  /* 1) Gespeicherte manuelle Wahl? */
  try{
    const saved = localStorage.getItem(LANG_KEY);
    if(saved==='de' || saved==='en') return saved;
  }catch(e){}
  /* 2) Browser-Präferenz: irgendwo Deutsch in der Liste? */
  let list = [];
  try{
    list = (navigator.languages && navigator.languages.length)
      ? Array.from(navigator.languages)
      : [navigator.language || 'en'];
  }catch(e){ list = ['en']; }
  for(const l of list){
    if(typeof l==='string' && l.toLowerCase().startsWith('de')) return 'de';
  }
  return 'en';
}

/* ---------- Locale-abhängige Zahlenformatierung ---------- */
function fmt(v){
  const s = String(Math.round(v*100)/100);
  return LANG==='de' ? s.replace('.',',') : s;
}

/* ---------- Statisches HTML befüllen (data-i18n) ---------- */
function applyHTML(){
  if(!T || !T.html) return;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(T.html[key]!==undefined) el.innerHTML = T.html[key];
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    const key = el.getAttribute('data-i18n-title');
    if(T.html[key]!==undefined) el.title = T.html[key];
  });
}

/* ---------- Sprache setzen (Toggle) ---------- */
function currentLang(){ return LANG; }

function setLang(lang){
  if(lang!=='de' && lang!=='en') return;
  if(!I18N[lang]) return;
  const changed = lang!==LANG;
  LANG = lang;
  T = I18N[LANG];
  try{ localStorage.setItem(LANG_KEY, LANG); }catch(e){}
  document.documentElement.lang = LANG;
  applyHTML();
  /* Toggle-Buttons aktualisieren (falls vorhanden) */
  document.querySelectorAll('.lang-toggle').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang===LANG);
  });
  /* game.js benachrichtigen — rendert sichtbare Texte neu */
  if(changed && typeof window.SQ_onLangChange==='function'){
    window.SQ_onLangChange();
  }
}

/* ---------- Initialisierung ----------
   Idempotent und reihenfolge-unabhängig:
   • game.js ruft initI18n() als allererstes auf (I18N ist dann gefüllt).
   • Falls game.js fehlt/verspätet lädt, springt der DOMContentLoaded-
     Fallback ein. Ein Doppelaufruf ist harmlos (Guard unten). */
let _i18nReady = false;
function initI18n(){
  if(_i18nReady) return;
  _i18nReady = true;
  LANG = detectLang();
  T = I18N[LANG] || I18N.de || I18N.en;
  if(!T){ _i18nReady = false; return; }   /* noch keine Locale registriert */
  document.documentElement.lang = LANG;
  applyHTML();
}
/* Selbststart, falls Locale schon registriert sind (i18n.js nach content-*.js
   geladen); sonst Fallback auf DOMContentLoaded (i18n.js davor geladen). */
if(I18N.de || I18N.en){
  initI18n();
}else{
  document.addEventListener('DOMContentLoaded', initI18n);
}
