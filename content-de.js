'use strict';
/* =========================================================
   SLOPEQUEST — DEUTSCHES CONTENT-BUNDLE
   Registriert sich in I18N.de (siehe i18n.js).
   Struktur ist identisch zu content-en.js — nur die Texte
   unterscheiden sich. Mathematik (f, sol, window, x0 …) ist
   in beiden Dateien identisch.
   ========================================================= */

/* ---------- UI-Strings ---------- */
const STRINGS_DE = {
  play:'▶&nbsp; Spielen', howto:'Spielanleitung', settings:'⚙ Einstellungen',
  primer:'🧭 Erste Schritte', glossaryBtn:'📖 Glossar',
  back:'⌂', quit:'✕', mixed:'🎲 Gemischte Wiederholung',
  quiz:'🔎 Feld-Quiz', formulas:'📖 Formelkarten', errors:'⚠ Typische Fehler',
  focus:'FOKUS', focusUnit:'Fokus', goal:'ZIEL',
  fieldOf:'Feld {a}/{b}', practiceTag:'PRAXIS',
  hint:'💡 Hinweis', nudgeCost:'−8 Fokus',
  peek:'👁 Blick auf die Lösung', peekCost:'−1 ★', peekFree:'Praxis',
  euler:'📐 Euler-Overlay', heun:'📐 Verfahren',
  nullclines:'Nullklinen', eqShow:'◈ Gleichgewichte', retrace:'↺ Spur neu starten',
  retry:'↻ Nochmal', next:'Nächstes Feld ▸', nextMixed:'🎲 Noch ein Zufallsfeld ▸',
  map:'🗺 Karte', practiceNote:'PRAXISMODUS — keine Sterne oder XP gespeichert',
  outOfFocus:'FOKUS VERLOREN', failMsg:'Das Feld hat dich überwältigt. Jeder Fehlschlag hat dich etwas gelehrt — lies das Feedback und versuch es nochmal.',
  weakSpots:'⚠ SCHWACHE STELLEN — deine meistverfehlten Felder (klickbar: gezieltes Üben)',
  weakTag:'Feld {a} · {b} — {n} Fehler ▸ üben',
  unlocked:'Felder freigeschaltet — alle offen', fieldsMapped:'{a}/{b} Felder kartiert',
  quizDone:'🎯 Du hast <b>{s} / {n}</b> Felder richtig zugeordnet.', quizAgain:'↻ Nochmal',
  quizQ:'welches Richtungsfeld ist das?',
  reset:'Zurücksetzen', resetMsg:'Wirklich allen Fortschritt löschen (Sterne, XP und Fehlerprotokoll)?',
  phaseDiag:'PHASE 1 · DIAGNOSE', phasePredict:'VORHERSAGE · LIES DAS FELD',
  phaseSolve:'PHASE 2 · LÖSEN', phaseTrace:'PHASE 3 · SPUR', phaseReveal:'PHASE 4 · AUFLÖSUNG',
  diagQ:'Studiere das Feld. Was für eine Gleichung ist das?',
  stepOf:'Schritt {a} von {b}', solution:'LÖSUNG', fullRecap:'📋 KOMPLETTE LÖSUNG',
  scoreFocus:'Fokus', scoreAdh:'Feld-Übereinstimmung', scoreEnd:'Endpunkt-Genauigkeit', scoreXP:'XP verdient',
  scoreExplTitle:'📊 Was sagt dein Ergebnis?',
  merkLabel:'Merksatz',
  explAdhHigh:'Deine Spur folgte den Pfeilen fast perfekt — du hast das Feld gelesen, nicht nur gerechnet.',
  explAdhMid:'Deine Spur folgte dem Feld gut, mit Abweichungen vor allem in steilen Regionen — dort schneller als die Pfeile?',
  explAdhLow:'Deine Spur wich deutlich vom Feld ab. Beim nächsten Mal: langsamer ziehen und jeden Pfeil einzeln „abschreiten“.',
  explEndHigh:'Der Endpunkt traf die wahre Kurve sehr genau.',
  explEndMid:'Der Endpunkt lag nah an der wahren Kurve — ein Blick auf die Ziellinie beim Überqueren hilft.',
  explEndLow:'Der Endpunkt lag weiter von der wahren Kurve entfernt — das 📐 Overlay in der Spur hilft beim Zielen.',
  startDot:'Starte am pulsierenden Punkt!', continueLine:'Führe am Ende deiner Linie fort',
  cleared:'Spur gelöscht — starte am Punkt', peekToast:'Die wahre Kurve leuchtet kurz auf …',
  hintElim:'💡 Eine falsche Option wurde entfernt — lies die Überlebenden genau.',
  hintStage1:'💡 Hinweis (konzeptuell): ', hintStage2:'💡 Hinweis (strategisch): ',
  tipTrace:'Tipp: Bewege dich langsam und lass das Feld deinen Finger führen. Das Euler-Overlay zeigt die klassische h-Schritt-Näherung.',
  traceQ:'Drücke &amp; ziehe vom <b>pulsierenden Punkt</b> (oder nutze die Pfeiltasten — ⌫ macht rückgängig), folge den Pfeilen und',
  traceGoalLine:'kreuze die <b class="gold">goldene Ziellinie</b>. Du zeichnest die wahre Lösungskurve!',
  traceGoalRing:'erreiche den <b class="gold">goldenen Zielring</b>. Du zeichnest die wahre Bahn!',
  fieldQuizIntro:'Ordne jede Gleichung ihrem Richtungsfeld zu. Lies die Pfeile — Gleichgewichte, Symmetrie und Flussrichtung verraten alles.',
  formulaIntro:'Verdiene einen ⭐ in einem Kapitel, um seine Karte freizuschalten.',
  errIntro:'Die klassischen Fallstricke — gesammelt aus deinen eigenen Fehlern. Klickbar: gezielt üben.',
  errPractice:'Diese Fehler üben ▸',
  mapNote:'Alle {n} Felder sind offen — spring überall ein, übe deine schwachen Stellen oder probiere das Feld-Quiz.',
  predictQ:'Bevor du rechnest: Schau auf die Pfeile direkt am pulsierenden Startpunkt. Was tut die Lösung dort?',
  predictUp:'Sie steigt', predictDown:'Sie fällt', predictFlat:'Sie ist flach (Gleichgewicht)',
  predictGood:'✔ Genau — die Pfeile am Start zeigen es dir. Du hast die Zukunft der Kurve direkt vom Feld abgelesen, ganz ohne Algebra.',
  predictBad:'✘ Schau noch einmal genau auf die Pfeile direkt am Startpunkt — sie zeigen {d}.',
  predictDirUp:'nach oben', predictDirDown:'nach unten', predictDirFlat:'waagerecht',
  predictNote:'Diese Phase kostet keinen Fokus — sie trainiert das Lesen des Feldes.',
  detailSummary:'Zwischenschritte zeigen',
  whyWrongTitle:'Warum die anderen falsch sind:',
  freeResp:'Freie Antwort (Tippen)', freeRespDesc:'Tippe deine Antwort, bevor die Auswahl erscheint — tiefere Verankerung',
  freeCheck:'Prüfen', freeShow:'Auswahl zeigen', freePlaceholder:'z. B. y = C·e^2x',
  freeMiss:'Nicht ganz — vergleiche jetzt die Optionen und finde den Unterschied.',
  freeGood:'✔ Genau getippt! ',
  phaseFirst:'PHASENEBENE: horizontal = Position y · vertikal = Geschwindigkeit y′ — dein Punkt ist beides zugleich!',
  primerHint:'Ziehe vom blauen Punkt bis zur goldenen Linie ➜',
  primerDone:"Los geht's!", primerDoneMsg:'🎉 Genau so löst du jede Übung in SlopeQuest — du hast gerade eine Lösungskurve gezeichnet!',
  eqOverlay:'Gleichgewicht', eqStable:'stabil', eqUnstable:'instabil',
  on:'an', off:'aus'
};

/* ---------- Glossar ---------- */
const GLOSSARY_DE = {
 'Ableitung':'Die Steigung einer Kurve an einem Punkt. y′ (sprich „y Strich“) sagt, wie schnell y sich ändert, wenn x wächst.',
 'Differentialgleichung':'Eine Gleichung, die eine Funktion über ihre Ableitung beschreibt: Sie verrät nicht die Kurve selbst, sondern die Steigung, die die Kurve an jedem Punkt haben muss.',
 'Richtungsfeld':'Die Landkarte einer Differentialgleichung: an vielen Punkten kleine Striche mit der vorgeschriebenen Steigung. Eine Lösungskurve folgt den Strichen wie ein Fluss dem Bett.',
 'separierbar':'Eine DGL ist separierbar, wenn sich ALLE y-Terme (mit dy) auf eine Seite und ALLE x-Terme (mit dx) auf die andere bringen lassen — dann kann jede Seite separat integriert werden.',
 'autonom':'Die rechte Seite hängt NUR von y ab, kein x darf vorkommen. Im Richtungsfeld sieht jede Spalte identisch aus. Autonome Gleichungen haben Gleichgewichte (waagerechte Linien).',
 'Gleichgewicht':'Ein y-Wert, bei dem y′ = 0 gilt — die Lösung bleibt für immer dort. Im Feld: eine Linie waagerechter Pfeile.',
 'stabil':'Ein Gleichgewicht ist stabil, wenn die Pfeile von beiden Seiten darauf zuzeigen — Lösungen werden angezogen (wie abkühlender Kaffee Richtung Raumtemperatur).',
 'instabil':'Ein Gleichgewicht ist instabil, wenn die Pfeile davon wegzeigen — der kleinste Stoß treibt die Lösung fort (wie ein Bleistift auf der Spitze).',
 'Anfangsbedingung':'Der bekannte Startpunkt y(x₀) = y₀. Er wählt aus der Lösungsfamilie genau eine Kurve aus und bestimmt die Konstante C.',
 'integrierender Faktor':'μ(x) = e^∫P dx. Mit ihm wird die linke Seite einer linearen DGL zur perfekten Ableitung (μy)′ — der zentrale Trick des Kapitels 3.',
 'homogen':'Eine DGL, in der nur das Verhältnis y/x vorkommt (Grad 0). Substituiere v = y/x — die Gleichung wird separierbar.',
 'exakt':'Eine Differentialform M dx + N dy = 0 ist exakt, wenn M_y = N_x gilt. Dann existiert ein Potential F, und die Lösungen sind die Niveaukurven F = C.',
 'Bernoulli':'Eine DGL der Form y′ + Py = Q·yⁿ. Die herrenlose Potenz von y stört — substituiere v = y^(1−n), und die Gleichung wird linear.',
 'Nullkline':'Eine Kurve, auf der eine Komponente eines Systems null wird (x′ = 0 oder y′ = 0). Dort zeigt das Feld rein vertikal bzw. horizontal. Nullklinen kreuzen sich in Gleichgewichten.',
 'Phasenebene':'Die Ebene der Zustände (y, y′) bzw. (x, y) eines Systems. Jede Bahn ist die gesamte Lebensgeschichte einer Lösung — Kreise bedeuten Oszillation, Spiralen Dämpfung.',
 'Blow-up':'Die Lösung erreicht unendlich bei endlichem x (z. B. y′ = y²). Exponentielles Wachstum ist dagegen „unendlich bei unendlich“ — ein wichtiger Unterschied!',
 'Dämpfung':'Ein y′-Glied in y″ + py′ + qy = 0, das Energie entzieht: unterdämpft (Spirale), kritisch (schnellste Rückkehr), überdämpft (paradox langsamer als kritisch).',
 'Euler-Verfahren':'Folge Schritt für Schritt der Tangente: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). Einfach, aber Fehler ~ O(h) — auf konvexen Kurven immer zu niedrig.',
 'Heun-Verfahren':'Verbesserter Euler: Mittle die Steigungen am Anfang und an der Probe. Fehler ~ O(h²) — eine ganze Fehlerordnung besser.',
 'logistisch':'Wachstum mit Kapazitätsgrenze: y′ = y(1−y). Die S-Kurve — Populationen, Epidemien, Gerüchte. Zwei Gleichgewichte: 0 (instabil) und 1 (stabil).'
};

/* ---------- Gleichungsfamilien (Diagnose-Auswahl) ---------- */
const TYPES_DE = [
 {id:'separable',  label:'Separierbar — Variablentrennung',
  miss:'Prüfe die Trennbedingung: Können WIRKLICH alle y-Terme (mit dy) auf eine Seite und alle x-Terme (mit dx) auf die andere wandern? Wenn irgendwo ein gemischter Term bleibt, ist der Weg versperrt.'},
 {id:'linear',     label:'Linear — integrierender Faktor',
  miss:'Linear heißt: y kommt nur in erster Potenz vor und wird nur mit Funktionen von x multipliziert (nicht durch sie geteilt). Prüfe Potenz UND Position von y.'},
 {id:'autonomous', label:'Autonom — Gleichgewichtsanalyse',
  miss:'Autonom heißt: Die rechte Seite hängt NUR von y ab — kein x darf vorkommen. Vergleiche dazu zwei Spalten des Feldes: sind sie identisch?'},
 {id:'substitution', label:'Substitution (Bernoulli / homogen)',
  miss:'Substitution lohnt sich, wenn eine Potenz von y stört (Bernoulli) oder nur das Verhältnis y/x auftaucht (homogen). Prüfe, ob eines dieser Muster wirklich vorliegt.'},
 {id:'exact',      label:'Exakt — Potentialfunktion',
  miss:'Exakt heißt M_y = N_x (gemischte partielle Ableitungen stimmen überein). Stelle die Gleichung erst in der Form M dx + N dy = 0 auf und prüfe dann die Bedingung.'},
 {id:'secondorder',label:'Linear zweiter Ordnung',
  miss:'Zähle die Ableitungen: Für zweiter Ordnung braucht die Gleichung y″ (oder ein äquivalentes System). Hier fehlt das.'},
 {id:'system',     label:'System von Gleichungen',
  miss:'Ein System braucht ZWEI unbekannte Funktionen, die sich gemeinsam entwickeln. Hier gibt es nur eine.'}
];

/* =========================================================
   LEVELS — Mathematik + deutsche Texte
   ========================================================= */
const LEVELS_DE = [

/* ===== KAPITEL 1 · DIE EXPONENTIAL-WILDNIS ===== */

{ id:1, ch:1, name:'Erster Kontakt', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Dreifach begabt — separierbar (schnellster Weg), autonom (nur y kommt vor) und sogar linear. Wir trennen die Variablen.'},
  exercises:[
  { eqHTML:'dy/dx = 2y', window:{xmin:-2,xmax:1.2,ymin:-2,ymax:6}, x0:0, y0:1, xT:0.8,
    f:(x,y)=>2*y, sol:x=>Math.exp(2*x), solHTML:'y = e<sup>2x</sup>',
    merk:'Bei y′ = ky ist k die Wachstumsrate — sie wandert in den Exponenten.',
    steps:[
     {q:'Trenne die Variablen — jedes y nach links, jedes x nach rechts:', h:['Was musst du tun, damit y allein beim dy steht?','Dividiere beide Seiten durch y.'],
      o:[
      ['dy/y = 2 dx',1,'Saubere Trennung. Jede Seite enthält jetzt nur eine Variable.'],
      ['dy/y² = dx',0,'Dividiere durch y, nicht durch y² — wir brauchen dy/y.','potenzregel'],
      ['dy = 2y dx',0,'Das ist die Ausgangsgleichung — das y muss mit dy auf die andere Seite.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Was ist ∫ dy/y?','dy/y integriert zu ln|y|; ∫2 dx = 2x.'],
      d:'Zwischenschritte: ∫dy/y = ln|y| + C₁ und ∫2 dx = 2x + C₂. Beide Integrationskonstanten verschmelzen zu EINEM neuen C.',
      o:[
      ['ln|y| = 2x + C',1,'∫dy/y = ln|y| und ∫2 dx = 2x.'],
      ['y = 2x + C',0,'Die linke Seite ist nicht y — dy/y integriert zu ln|y|.','log'],
      ['ln|y| = x² + C',0,'∫2 dx = 2x, nicht x² — die 2 ist eine Konstante.','potenzregel']]},
     {q:'Exponenziere, um y zu isolieren:', h:['Was passiert mit +C nach dem Exponenzieren?','Aus +C wird ×C.'],
      d:'Zwischenschritte: e<sup>ln|y|</sup> = y und e<sup>2x+C</sup> = e<sup>2x</sup>·e<sup>C</sup>. Schreibe e<sup>C</sup> als neue Konstante C — so wird aus „+C“ ein „×C“.',
      o:[
      ['y = C·e<sup>2x</sup>',1,'e<sup>ln|y|</sup> = y, und die Konstante reitet als Faktor mit.'],
      ['y = e<sup>2x</sup> + C',0,'Nach dem Exponenzieren wird „+C“ zu „×C“.','konstante'],
      ['y = C·ln(2x)',0,'Exponenzieren tilgt den Logarithmus — kein ln überlebt.','log']]},
     {q:'Setze die Anfangsbedingung y(0) = 1 ein:', h:['Was ist e⁰?','e⁰ = 1, also gilt 1 = C.'],
      o:[
      ['C = 1',1,'1 = C·e⁰ = C. Die Kurve ist y = e<sup>2x</sup>.'],
      ['C = 0',0,'Dann wäre y ≡ 0 — aber unsere Kurve startet auf Höhe 1.','anfangswert'],
      ['C = 2',0,'Einsetzen: 1 = C·e⁰, also C = 1.','anfangswert']]}
    ],
    fact:'Exponentielles Wachstum: Je größer y wird, desto schneller wächst es. Beobachte, wie die Pfeile des Feldes auffächern.'},

  { eqHTML:'dy/dx = 3y', window:{xmin:-1.5,xmax:1,ymin:-2,ymax:7.5}, x0:0, y0:1, xT:0.6,
    f:(x,y)=>3*y, sol:x=>Math.exp(3*x), solHTML:'y = e<sup>3x</sup>',
    merk:'Die Rate k wandert als Faktor vor das x in den Exponenten.',
    steps:[
     {q:'Trenne die Variablen:', h:['Die 3 gehört zu dx.'],
      o:[
      ['dy/y = 3 dx',1,'Die 3 gehört zu dx.'],
      ['dy/y = dx',0,'Vergiss die 3 nicht.','konstante'],
      ['3 dy = y dx',0,'Dividiere durch y — die 3 bleibt rechts.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Konstanten integrieren zu konstanten Vielfachen von x.'],
      o:[
      ['ln|y| = 3x + C',1,'∫3 dx = 3x — Konstanten reiten mit.'],
      ['ln|y| = x³ + C',0,'Das wäre ∫3x² dx — aber hier gibt es kein x.','potenzregel'],
      ['ln|3y| = x + C',0,'Die 3 kürzt sich heraus: dy/y, nicht dy/(3y).','konstante']]},
     {q:'Exponenziere:', h:['Wohin kommt die 3?'],
      d:'Zwischenschritte: e<sup>ln|y|</sup> = e<sup>3x+C</sup> = e<sup>C</sup>·e<sup>3x</sup> → y = C·e<sup>3x</sup> mit C = e<sup>C_alt</sup>.',
      o:[
      ['y = C·e<sup>3x</sup>',1,'Die Wachstumsrate lebt im Exponenten.'],
      ['y = 3C·e<sup>x</sup>',0,'Die 3 gehört in den Exponenten, nicht nach vorn.','konzept'],
      ['y = C·3x',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = 1 ein:', h:['e⁰ = 1.'],
      o:[
      ['C = 1',1,'1 = C·e⁰ = C.'],
      ['C = 3',0,'Die 3 steckt schon im Exponenten — C = 1.','anfangswert'],
      ['C = ⅓',0,'Keine Division — C kopiert den Startwert.','anfangswert']]}
    ],
    fact:'Rate 3: steiler als Rate 2. In y′ = ky ist die Konstante k die Wachstumsrate.'},

  { eqHTML:'dy/dx = 2y', window:{xmin:-1.5,xmax:0.9,ymin:-2,ymax:8}, x0:0, y0:2, xT:0.5,
    f:(x,y)=>2*y, sol:x=>2*Math.exp(2*x), solHTML:'y = 2e<sup>2x</sup>',
    merk:'Die Anfangshöhe entscheidet nur über C — die Form bleibt gleich.',
    steps:[
     {q:'Trenne die Variablen:', h:['Gleiche Trennung wie immer.'],
      o:[
      ['dy/y = 2 dx',1,'Gleiche Trennung wie immer — die 2 bleibt rechts.'],
      ['dy = 2y dx',0,'Noch verwickelt — dividiere durch y.','konzept'],
      ['dy/y² = 2 dx',0,'Dividiere durch y, nicht durch y².','potenzregel']]},
     {q:'Integriere beide Seiten:', h:['Die Starthöhe geht NICHT in die Integration ein.'],
      o:[
      ['ln|y| = 2x + C',1,'Die Starthöhe geht nie in die Integration ein.'],
      ['ln|y| = x² + C',0,'∫2 dx = 2x, nicht x².','potenzregel'],
      ['ln|2y| = x + C',0,'Die 2 kürzt sich: dy/y.','konstante']]},
     {q:'Exponenziere:', h:['Aus +C wird ×C.'],
      o:[
      ['y = C·e<sup>2x</sup>',1,'Die Anfangsbedingung entscheidet erst später über C.'],
      ['y = 2C·e<sup>x</sup>',0,'Die 2 gehört in den Exponenten.','konzept'],
      ['y = e<sup>2x</sup> + C',0,'Nach dem Exponenzieren wird +C zu ×C.','konstante']]},
     {q:'Setze y(0) = 2 ein:', h:['C kopiert den Startwert.'],
      o:[
      ['C = 2',1,'2 = C·e⁰ = C.'],
      ['C = 1',0,'C kopiert den Startwert: C = 2.','anfangswert'],
      ['C = 4',0,'Keine Verdopplung — C ist genau y(0).','anfangswert']]}
    ],
    fact:'Doppelte Starthöhe, doppelte Kurve — die Form ist identisch.'},

  { eqHTML:'dy/dx = y', window:{xmin:-1.5,xmax:1.4,ymin:-2,ymax:11}, x0:0, y0:3, xT:1,
    f:(x,y)=>y, sol:x=>3*Math.exp(x), solHTML:'y = 3e<sup>x</sup>',
    merk:'k = 1: die reine Exponentialfunktion.',
    steps:[
     {q:'Trenne die Variablen:', h:['Koeffizient 1 — die einfachste Trennung.'],
      o:[
      ['dy/y = dx',1,'Koeffizient 1 — die einfachste Trennung von allen.'],
      ['dy = y dx',0,'Noch verwickelt — dividiere durch y.','konzept'],
      ['dy/y² = dx',0,'Dividiere durch y, nicht durch y².','potenzregel']]},
     {q:'Integriere beide Seiten:', h:['∫dx = x.'],
      o:[
      ['ln|y| = x + C',1,'∫dx = x.'],
      ['ln|y| = x²/2 + C',0,'∫1·dx = x, nicht x²/2.','potenzregel'],
      ['y = x + C',0,'Die linke Seite integriert zu ln|y|.','log']]},
     {q:'Exponenziere:', h:['e hebt den ln auf.'],
      o:[
      ['y = C·e<sup>x</sup>',1,'eˣ selbst — die berühmteste Lösungsfamilie.'],
      ['y = e<sup>x</sup> + C',0,'Nach dem Exponenzieren wird +C zu ×C.','konstante'],
      ['y = C·x',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = 3 ein:', h:['C = y(0).'],
      o:[
      ['C = 3',1,'3 = C·e⁰. Also y = 3eˣ.'],
      ['C = ⅓',0,'C kopiert den Wert — keine Umkehrung.','anfangswert'],
      ['C = 0',0,'Dann wäre y ≡ 0 — aber wir starten bei 3.','anfangswert']]}
    ],
    fact:'k = 1: die reine Exponentialfunktion. Jede Lösung ist eine vertikale Streckung von eˣ.'},

  { eqHTML:'dy/dx = 2y', window:{xmin:-1.2,xmax:0.6,ymin:-4,ymax:0.5}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>2*y, sol:x=>-Math.exp(2*x), solHTML:'y = −e<sup>2x</sup>',
    merk:'Der Betrag in ln|y| fängt negative y ab.',
    steps:[
     {q:'Trenne die Variablen:', h:['Die Trennung interessiert sich nicht für das Vorzeichen von y.'],
      o:[
      ['dy/y = 2 dx',1,'Die Trennung interessiert sich nicht für das Vorzeichen von y.'],
      ['dy/y = −2 dx',0,'Die rechte Seite ist +2 — das Vorzeichen von y ist für die Trennung egal.','vorzeichen'],
      ['dy = 2y dx',0,'Noch verwickelt — dividiere durch y.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Negative y brauchen den Betrag im Logarithmus.'],
      o:[
      ['ln|y| = 2x + C',1,'Der Betrag fängt negative y sauber ab.'],
      ['ln(y) = 2x + C',0,'y ist hier negativ — ln braucht die Betragsstriche.','log'],
      ['y = 2x + C',0,'Die linke Seite integriert zu ln|y|.','log']]},
     {q:'Exponenziere:', h:['C trägt das Vorzeichen.'],
      o:[
      ['y = C·e<sup>2x</sup>',1,'C wird einfach negativ ausfallen.'],
      ['y = −C·e<sup>2x</sup>',0,'Lass C das Vorzeichen tragen — kein extra Minus nötig.','vorzeichen'],
      ['y = C·e<sup>−2x</sup>',0,'Wachstum, kein Zerfall — der Exponent bleibt +2x.','vorzeichen']]},
     {q:'Setze y(0) = −1 ein:', h:['C kopiert den (negativen) Startwert.'],
      o:[
      ['C = −1',1,'−1 = C·e⁰. Die Kurve stürzt von der Achse weg!'],
      ['C = 1',0,'−1 = C·e⁰ — C kopiert den (negativen) Wert.','anfangswert'],
      ['C = −½',0,'Keine Umkehrung — C = y(0).','anfangswert']]}
    ],
    fact:'Unterhalb der Achse läuft Wachstum rückwärts: Die Kurve stürzt von 0 weg. Für k > 0 ist die x-Achse instabil — sie stößt von beiden Seiten ab.'}
  ]},

{ id:2, ch:1, name:'Der Zerfallskanal', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Separierbar, autonom und linear — alles gleichzeitig. Die Trennung ist der schnelle Weg.'},
  exercises:[
  { eqHTML:'dy/dx = −y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>-y, sol:x=>3*Math.exp(-x), solHTML:'y = 3e<sup>−x</sup>',
    merk:'Negativer Exponent = Zerfall. Das Minus wandert mit ins Integral.',
    steps:[
     {q:'Trenne die Variablen:', h:['Das Minus wandert mit auf die rechte Seite.'],
      o:[
      ['dy/y = −dx',1,'Das Minus reist mit auf die rechte Seite.'],
      ['dy/y = dx',0,'Die rechte Seite ist −1 — behalte das Vorzeichen.','vorzeichen'],
      ['dy = −y dx',0,'Noch verwickelt — dividiere durch y.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫−dx = −x.'],
      o:[
      ['ln|y| = −x + C',1,'∫−dx = −x. Vorzeichen wichtig!'],
      ['ln|y| = x + C',0,'∫−dx = −x, nicht x.','vorzeichen'],
      ['y = −x + C',0,'Die linke Seite integriert zu ln|y|.','log']]},
     {q:'Exponenziere:', h:['Der negative Exponent bleibt.'],
      d:'Zwischenschritte: e<sup>ln|y|</sup> = e<sup>−x+C</sup> = e<sup>C</sup>·e<sup>−x</sup> → y = C·e<sup>−x</sup>. Das Vorzeichen von y steckt künftig in C.',
      o:[
      ['y = C·e<sup>−x</sup>',1,'Ein negativer Exponent bedeutet Zerfall.'],
      ['y = C·e<sup>x</sup>',0,'Das −x bleibt im Exponenten.','vorzeichen'],
      ['y = −C·x',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = 3 ein:', h:['C = y(0).'],
      o:[
      ['C = 3',1,'y = 3e<sup>−x</sup> — Zerfall wie bei Radioaktivität.'],
      ['C = −3',0,'3 = C·e⁰ = C.','anfangswert'],
      ['C = 1/3',0,'Keine Division — C kopiert den Startwert.','anfangswert']]}
    ],
    fact:'Jede Lösung zerfällt gegen 0 — die x-Achse ist ein stabiles Gleichgewicht. Die Pfeile falten sich nach innen.'},

  { eqHTML:'dy/dx = −2y', window:{xmin:-1,xmax:2.5,ymin:-1,ymax:5}, x0:0, y0:4, xT:1.5,
    f:(x,y)=>-2*y, sol:x=>4*Math.exp(-2*x), solHTML:'y = 4e<sup>−2x</sup>',
    merk:'Größeres |k| = schnellerer Zerfall.',
    steps:[
     {q:'Trenne die Variablen:', h:['Minus und 2 wandern beide nach rechts.'],
      o:[
      ['dy/y = −2 dx',1,'Minus und 2 wandern beide nach rechts.'],
      ['dy/y = 2 dx',0,'Die rechte Seite ist −2 — behalte das Vorzeichen.','vorzeichen'],
      ['dy = −2y dx',0,'Noch verwickelt — dividiere durch y.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫−2 dx = −2x.'],
      o:[
      ['ln|y| = −2x + C',1,'∫−2 dx = −2x.'],
      ['ln|y| = 2x + C',0,'Vorzeichen! ∫−2 dx = −2x.','vorzeichen'],
      ['ln|y| = −x² + C',0,'Das wäre ∫−2x dx — aber hier gibt es kein x.','potenzregel']]},
     {q:'Exponenziere:', h:['Schnellerer Zerfall als e⁻ˣ.'],
      o:[
      ['y = C·e<sup>−2x</sup>',1,'Negativer Exponent — schnellerer Zerfall als e⁻ˣ.'],
      ['y = C·e<sup>2x</sup>',0,'Das −2x bleibt im Exponenten.','vorzeichen'],
      ['y = −2C·e<sup>x</sup>',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = 4 ein:', h:['C = y(0).'],
      o:[
      ['C = 4',1,'4 = C·e⁰. Also y = 4e<sup>−2x</sup>.'],
      ['C = −4',0,'4 = C·e⁰ = C.','anfangswert'],
      ['C = 2',0,'C kopiert den Startwert.','anfangswert']]}
    ],
    fact:'Rate −2: Die Kurve verliert die Hälfte ihrer Höhe alle ~0,35 Einheiten — doppelt so schnell wie Rate −1.'},

  { eqHTML:'dy/dx = −3y', window:{xmin:-0.8,xmax:1.6,ymin:-0.5,ymax:2.8}, x0:0, y0:2, xT:1,
    f:(x,y)=>-3*y, sol:x=>2*Math.exp(-3*x), solHTML:'y = 2e<sup>−3x</sup>',
    merk:'Steiler Absturz, dann langer flacher Schweif.',
    steps:[
     {q:'Trenne die Variablen:', h:['Minus und 3 wandern beide nach rechts.'],
      o:[
      ['dy/y = −3 dx',1,'Minus und 3 wandern beide nach rechts.'],
      ['dy/y = 3 dx',0,'Behalte das Vorzeichen.','vorzeichen'],
      ['3 dy = −y dx',0,'Dividiere durch y — die 3 bleibt rechts.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫−3 dx = −3x.'],
      o:[
      ['ln|y| = −3x + C',1,'∫−3 dx = −3x.'],
      ['ln|y| = 3x + C',0,'Vorzeichen!','vorzeichen'],
      ['ln|y| = −3x²/2 + C',0,'Das wäre ∫−3x dx — kein x vorhanden.','potenzregel']]},
     {q:'Exponenziere:', h:['Die 3 bleibt im Exponenten.'],
      o:[
      ['y = C·e<sup>−3x</sup>',1,'Steiler Zerfall im Exponenten.'],
      ['y = C·e<sup>3x</sup>',0,'Zerfall, kein Wachstum.','vorzeichen'],
      ['y = 3C·e<sup>−x</sup>',0,'Die 3 bleibt im Exponenten.','konzept']]},
     {q:'Setze y(0) = 2 ein:', h:['C = y(0).'],
      o:[
      ['C = 2',1,'2 = C·e⁰.'],
      ['C = −2',0,'Positiver Start, positives C.','anfangswert'],
      ['C = 6',0,'C kopiert den Startwert.','anfangswert']]}
    ],
    fact:'Rate −3: ein steiler erster Sturz, dann ein langer flacher Schweif entlang der x-Achse.'},

  { eqHTML:'dy/dx = −y', window:{xmin:-1,xmax:3,ymin:-2.5,ymax:1}, x0:0, y0:-2, xT:2,
    f:(x,y)=>-y, sol:x=>-2*Math.exp(-x), solHTML:'y = −2e<sup>−x</sup>',
    merk:'Unterhalb der Achse kehrt sich Zerfall um: Aufstieg.',
    steps:[
     {q:'Trenne die Variablen:', h:['Das Vorzeichen von y ist egal.'],
      o:[
      ['dy/y = −dx',1,'Die Trennung interessiert sich nicht für das Vorzeichen von y.'],
      ['dy/y = dx',0,'Die rechte Seite ist −1.','vorzeichen'],
      ['dy = −y dx',0,'Dividiere durch y, um zu trennen.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Betragsstriche!'],
      o:[
      ['ln|y| = −x + C',1,'Der Betrag fängt negative y sauber ab.'],
      ['ln(y) = −x + C',0,'y ist hier negativ — ln braucht die Betragsstriche.','log'],
      ['y = −x + C',0,'Die linke Seite ist ln|y|.','log']]},
     {q:'Exponenziere:', h:['C trägt das Vorzeichen.'],
      o:[
      ['y = C·e<sup>−x</sup>',1,'C wird einfach negativ ausfallen.'],
      ['y = −C·e<sup>−x</sup>',0,'Lass C das Vorzeichen tragen.','vorzeichen'],
      ['y = C·e<sup>x</sup>',0,'Zerfall, kein Wachstum.','vorzeichen']]},
     {q:'Setze y(0) = −2 ein:', h:['C = y(0).'],
      o:[
      ['C = −2',1,'−2 = C·e⁰. Die Kurve steigt von unten gegen 0!'],
      ['C = 2',0,'−2 = C·e⁰ — C kopiert den (negativen) Wert.','anfangswert'],
      ['C = −½',0,'Keine Umkehrung — C = y(0).','anfangswert']]}
    ],
    fact:'Unterhalb der Achse läuft Zerfall rückwärts: Die Kurve klettert gegen 0. Die x-Achse zieht von beiden Seiten an.'}
  ]},

/* ===== KAPITEL 2 · DIE SEPARIERBAREN REICHE ===== */

{ id:4, ch:2, name:'Das Hyperbel-Tor', tier:'Abitur',
  diag:{correct:['separable','substitution'],
    why:'Die x oben und die y unten trennen sich perfekt. (Die Gleichung ist auch homogen — v = y/x würde funktionieren — aber die Trennung ist der Schnellweg.)'},
  exercises:[
  { eqHTML:'dy/dx = x/y', window:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+1), solHTML:'y = √(x² + 1)',
    merk:'x/y-Typ: multipliziere mit y — dann quadrieren sich beide Seiten.',
    steps:[
     {q:'Trenne — multipliziere beide Seiten mit y:', h:['Statt zu dividieren: multipliziere mit y.'],
      o:[
      ['y dy = x dx',1,'Multiplikation mit y räumt den Nenner ab — keine Brüche nötig!'],
      ['dy/y = x dx',0,'Das ist Dividieren. Wir wollen mit y multiplizieren.','konzept'],
      ['dy = x/y dx',0,'Noch verwickelt — das y muss rüberwandern.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫y dy = y²/2.'],
      d:'Zwischenschritte: Links ∫y dy = y²/2 (Potenzregel: Exponent +1, durch neuen Exponenten teilen). Rechts ∫x dx = x²/2. Jede Seite bekommt ihre eigene Stammfunktion.',
      o:[
      ['y²/2 = x²/2 + C',1,'∫y dy = y²/2 — die linke Seite nicht vergessen!'],
      ['y = x²/2 + C',0,'Die linke Seite integriert zu y²/2, nicht y.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Nur dy/y integriert zu einem Logarithmus.','log']]},
     {q:'Multipliziere mit 2:', h:['Potenzen werden Quadrate.'],
      d:'Zwischenschritte: y²/2 = x²/2 + C | ·2 → y² = x² + 2C. Schreibe 2C als neue Konstante C — Konstanten dürfen jederzeit umbenannt werden.',
      o:[
      ['y² = x² + C',1,'Eine Familie von Hyperbeln!'],
      ['y = x + C',0,'√(x² + C) ≠ x + C — nie eine Wurzel über einer Summe aufteilen.','potenzregel'],
      ['2y = 2x + C',0,'Multipliziere die GANZE Gleichung mit 2 — Potenzen werden Quadrate.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['1² = 0 + C.'],
      o:[
      ['C = 1',1,'y² = x² + 1 — eine nach oben geöffnete Hyperbel.'],
      ['C = −1',0,'1 = 0² + C → C = 1.','anfangswert'],
      ['C = 2',0,'Setze den Punkt ein: 1² = 0 + C.','anfangswert']]},
     {q:'Warum behalten wir nur die positive Wurzel y = +√(x²+1)?', h:['Kann eine Lösung y = 0 kreuzen?'],
      o:[
      ['Die Anfangsbedingung y(0) = 1 > 0 legt das Vorzeichen fest — Lösungen können y = 0 nicht kreuzen.',1,'Genau — Eindeutigkeit pinnt dich auf einen Ast fest.'],
      ['Beide Wurzeln sind gleichzeitig gültig',0,'Eine Lösung ist EINE Kurve; die AW legt den Ast fest.','konzept'],
      ['Das Vorzeichen wechselt mit x',0,'Lösungen können nicht den Ast wechseln — das würde die DGL brechen.','konzept']]}
    ],
    fact:'Die Lösungen sind Hyperbeln y² − x² = C. Dreh das Feld auf den Kopf — es sieht gleich aus. Symmetrie!'},

  { eqHTML:'dy/dx = x/y', window:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.6}, x0:0, y0:2, xT:2,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+4), solHTML:'y = √(x² + 4)',
    merk:'Höherer Start = weiterer Hyperbelast.',
    steps:[
     {q:'Trenne — multipliziere mit y:', h:['Multiplizieren, nicht dividieren.'],
      o:[
      ['y dy = x dx',1,'Das y räumt den Nenner ab.'],
      ['dy/y = x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['dy = x/y dx',0,'Noch verwickelt.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Beide Seiten quadrieren sich.'],
      o:[
      ['y²/2 = x²/2 + C',1,'Beide Seiten quadrieren sich.'],
      ['y = x²/2 + C',0,'Die linke Seite ist y²/2.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Multipliziere mit 2:', h:['Quadrate, keine Verdopplungen.'],
      o:[
      ['y² = x² + C',1,'Wieder die Hyperbelfamilie.'],
      ['y = x + C',0,'Nie eine Wurzel über einer Summe aufteilen.','potenzregel'],
      ['2y = 2x + C',0,'Potenzen werden Quadrate, keine Verdopplungen.','konzept']]},
     {q:'Setze y(0) = 2 ein:', h:['2² = 0 + C.'],
      o:[
      ['C = 4',1,'4 = 0 + C. Also y = √(x² + 4).'],
      ['C = 2',0,'2² = 0 + C → C = 4.','anfangswert'],
      ['C = 16',0,'Quadriere die 2, verdopple sie nicht.','potenzregel']]},
     {q:'Warum nur die positive Wurzel?', h:['Die AW pinnt den Ast fest.'],
      o:[
      ['y(0) = 2 > 0 legt den Ast fest — Lösungen können y = 0 nicht kreuzen.',1,'Eindeutigkeit pinnt das Vorzeichen fest.'],
      ['Beide Wurzeln sind gleichzeitig gültig',0,'Die AW wählt einen Ast.','konzept'],
      ['Das Vorzeichen springt bei jedem Nulldurchgang von x',0,'Astwechsel würden die DGL brechen.','konzept']]}
    ],
    fact:'Gleiche Familie, höherer Ast: y² − x² = 4 — eine weitere Hyperbel.'},

  { eqHTML:'dy/dx = x/y', window:{xmin:-3.2,xmax:3.2,ymin:-1,ymax:4.8}, x0:0, y0:3, xT:2.5,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+9), solHTML:'y = √(x² + 9)',
    merk:'Die Starthöhe IST der Hyperbel-Parameter.',
    steps:[
     {q:'Trenne — multipliziere mit y:', h:['Multipliziere mit y, um den Bruch zu leeren.'],
      o:[
      ['y dy = x dx',1,'Multipliziere mit y, um den Bruch zu leeren.'],
      ['dy/y = x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['dy = x/y dx',0,'Noch verwickelt.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Beide Seiten quadrieren sich.'],
      o:[
      ['y²/2 = x²/2 + C',1,'Beide Seiten quadrieren sich.'],
      ['y = x²/2 + C',0,'Linke Seite ist y²/2.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Multipliziere mit 2:', h:['Quadrate.'],
      o:[
      ['y² = x² + C',1,'Hyperbeln.'],
      ['y = x + C',0,'Nie eine Wurzel aufteilen.','potenzregel'],
      ['2y = 2x + C',0,'Quadrate, keine Verdopplungen.','konzept']]},
     {q:'Setze y(0) = 3 ein:', h:['3² = 0 + C.'],
      o:[
      ['C = 9',1,'9 = 0 + C. Also y = √(x² + 9).'],
      ['C = 3',0,'3² = 0 + C → C = 9.','anfangswert'],
      ['C = 6',0,'Quadriere die 3, verdopple sie nicht.','potenzregel']]},
     {q:'Warum nur die positive Wurzel?', h:['AW pinnt den Ast.'],
      o:[
      ['y(0) = 3 > 0 legt den Ast fest.',1,'Die AW pinnt das Vorzeichen.'],
      ['Beide Wurzeln sind gleichzeitig gültig',0,'Eine Kurve, ein Ast.','konzept'],
      ['Das Vorzeichen wechselt mit x',0,'Äste können nicht getauscht werden.','konzept']]}
    ],
    fact:'y² − x² = 9: Höherer Start — die ganze Hyperbel hebt sich mit.'},

  { eqHTML:'dy/dx = 2x/y', window:{xmin:-2.4,xmax:2.4,ymin:-1,ymax:4.4}, x0:0, y0:2, xT:2,
    f:(x,y)=> y===0?NaN:2*x/y, sol:x=>Math.sqrt(2*x*x+4), solHTML:'y = √(2x² + 4)',
    merk:'∫2x dx = x² — die 2 kürzt die ½ der Potenzregel.',
    steps:[
     {q:'Trenne — multipliziere mit y:', h:['Das ganze 2x kommt rüber.'],
      o:[
      ['y dy = 2x dx',1,'Das ganze 2x kommt rüber.'],
      ['dy/y = 2x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['y dy = x dx',0,'Die rechte Seite ist 2x, nicht x.','konstante']]},
     {q:'Integriere beide Seiten:', h:['∫2x dx = x².'],
      o:[
      ['y²/2 = x² + C',1,'∫2x dx = x² — die 2 kürzt die Potenzregel-½.'],
      ['y²/2 = 2x² + C',0,'∫2x dx = x², nicht 2x².','potenzregel'],
      ['y = x² + C',0,'Die linke Seite ist y²/2.','potenzregel']]},
     {q:'Multipliziere mit 2:', h:['Die 2 mitnehmen.'],
      o:[
      ['y² = 2x² + C',1,'Eine gestauchte Hyperbel.'],
      ['y² = x² + C',0,'Trage die 2 mit rüber.','konstante'],
      ['2y = 4x + C',0,'Quadrate, keine Verdopplungen.','konzept']]},
     {q:'Setze y(0) = 2 ein:', h:['2² = 0 + C.'],
      o:[
      ['C = 4',1,'4 = 0 + C. Also y = √(2x² + 4).'],
      ['C = 2',0,'2² = 0 + C → C = 4.','anfangswert'],
      ['C = 8',0,'Quadriere die 2, verdopple sie nicht.','potenzregel']]},
     {q:'Warum nur die positive Wurzel?', h:['AW pinnt den Ast.'],
      o:[
      ['y(0) = 2 > 0 legt den Ast fest.',1,'Die AW pinnt das Vorzeichen.'],
      ['Beide Wurzeln sind gleichzeitig gültig',0,'Eine Kurve, ein Ast.','konzept'],
      ['Das Vorzeichen wechselt mit x',0,'Äste können nicht getauscht werden.','konzept']]}
    ],
    fact:'y² − 2x² = 4: eine gestauchte Hyperbel — steilere Wände als beim klassischen x².'},

  { eqHTML:'dy/dx = 2x/y³', window:{xmin:-2,xmax:2,ymin:-0.5,ymax:2.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=> y===0?NaN:2*x/(y*y*y), sol:x=>Math.pow(4*x*x+1,0.25), solHTML:'y = (4x² + 1)<sup>¼</sup>',
    diag:{correct:['separable'],
      why:'Das y³ unten blockiert den homogenen Trick v = y/x — aber die Variablen trennen sich trotzdem sauber.'},
    merk:'y³ unten ⇒ multipliziere mit y³; ∫y³ dy = y⁴/4.',
    steps:[
     {q:'Trenne — multipliziere mit y³:', h:['Die dritte Potenz räumt den Nenner.'],
      o:[
      ['y³ dy = 2x dx',1,'Die dritte Potenz räumt den Nenner ab.'],
      ['dy/y³ = 2x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['y dy = 2x dx',0,'Es steht y³ unten — bring die ganze dritte Potenz rüber.','potenzregel']]},
     {q:'Integriere beide Seiten:', h:['∫y³ dy = y⁴/4.'],
      o:[
      ['y⁴/4 = x² + C',1,'∫y³ dy = y⁴/4 und ∫2x dx = x².'],
      ['y⁴ = x² + C',0,'Die Potenzregel lässt y⁴/4 — vergiss die ¼ nicht.','potenzregel'],
      ['y³/3 = x² + C',0,'∫y³ dy = y⁴/4 — die Potenz steigt um eins.','potenzregel']]},
     {q:'Multipliziere mit 4:', h:['Die GANZE Gleichung mal 4.'],
      o:[
      ['y⁴ = 4x² + C',1,'Diesmal quartische Niveaukurven!'],
      ['y² = 4x² + C',0,'Multipliziere die GANZE Gleichung mit 4 — y⁴/4 wird y⁴.','potenzregel'],
      ['4y = 8x + C',0,'Potenzen, keine Vielfachen.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['1⁴ = 0 + C.'],
      o:[
      ['C = 1',1,'1 = 0 + C. Also y⁴ = 4x² + 1.'],
      ['C = 4',0,'1⁴ = 0 + C → C = 1.','anfangswert'],
      ['C = ¼',0,'Setze ein: 1⁴ = C.','anfangswert']]}
    ],
    fact:'y⁴ = 4x² + 1: Für große x schmiegt sich die Kurve an √(2x) — die vierte Potenz flacht die Wände der Hyperbel ab.'}
  ]},

{ id:5, ch:2, name:'Der Kreis-Sund', tier:'Abitur',
  diag:{correct:['separable','substitution'],
    why:'Separierbar — und auch homogen (nur das Verhältnis y/x kommt vor). Das Minuszeichen biegt die Lösungen zurück: Kreise oder Ellipsen.'},
  exercises:[
  { eqHTML:'dy/dx = −x/y', window:{xmin:-2.6,xmax:2.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=4-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − x²)',
    merk:'−x/y ⇒ x² + y² = C: Kreise um den Ursprung.',
    steps:[
     {q:'Trenne:', h:['Multipliziere mit y, behalte das Minus.'],
      o:[
      ['y dy = −x dx',1,'Multipliziere mit y, behalte das Minus.'],
      ['dy/y = −x dx',0,'Multipliziere mit y — dividiere nicht.','konzept'],
      ['y dy = x dx',0,'Das Minus muss die Reise überleben.','vorzeichen']]},
     {q:'Integriere:', h:['∫−x dx = −x²/2.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Beide Seiten quadrieren sich.'],
      ['y²/2 = x²/2 + C',0,'∫−x dx = −x²/2 — Vorzeichen!','vorzeichen'],
      ['y = −x² + C',0,'Die linke Seite ist y²/2.','potenzregel']]},
     {q:'Multipliziere mit 2 und sammle die Quadrate:', h:['−x² wird beim Umsortieren +x².'],
      d:'Zwischenschritte: y²/2 = −x²/2 + C | ·2 → y² = −x² + 2C | +x² → x² + y² = 2C = C′. Beim Rüberholen des −x² kippt das Vorzeichen — daraus wird die Kreis-Summe.',
      o:[
      ['x² + y² = C',1,'Ein Kreis! Jede Lösung ist ein Kreis um den Ursprung.'],
      ['x² − y² = C',0,'Beim Rüberholen von −x² wird es +x².','vorzeichen'],
      ['x + y = C',0,'Quadrate, keine ersten Potenzen.','potenzregel']]},
     {q:'Setze y(0) = 2 ein:', h:['0² + 2² = C.'],
      o:[
      ['C = 4',1,'Ein Kreis mit Radius 2 — spur dem Bogen!'],
      ['C = 2',0,'0² + 2² = 4 → C = 4.','anfangswert'],
      ['C = 16',0,'Quadriere die 2, verdopple sie nicht.','potenzregel']]}
    ],
    fact:'Das Feld ist radial — die Pfeile kreisen um den Ursprung. Geschlossene Kurven bedeuten: nirgends ein Gleichgewicht.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-3.4,xmax:3.4,ymin:-3.4,ymax:3.4}, x0:0, y0:3, xT:2,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=9-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(9 − x²)',
    merk:'Die Starthöhe IST der Radius.',
    steps:[
     {q:'Trenne:', h:['Multipliziere mit y, behalte das Minus.'],
      o:[
      ['y dy = −x dx',1,'Multipliziere mit y, behalte das Minus.'],
      ['dy/y = −x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['y dy = x dx',0,'Behalte das Minus.','vorzeichen']]},
     {q:'Integriere:', h:['Beide Seiten quadrieren sich.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Beide Seiten quadrieren sich.'],
      ['y²/2 = x²/2 + C',0,'Vorzeichenfehler.','vorzeichen'],
      ['y = −x² + C',0,'Linke Seite ist y²/2.','potenzregel']]},
     {q:'Multipliziere mit 2 und sammle:', h:['Summe, keine Differenz.'],
      o:[
      ['x² + y² = C',1,'Wieder Kreise — die AW setzt den Radius.'],
      ['x² − y² = C',0,'Es wird eine Summe, keine Differenz.','vorzeichen'],
      ['x + y = C',0,'Quadrate, keine ersten Potenzen.','potenzregel']]},
     {q:'Setze y(0) = 3 ein:', h:['0² + 3² = C.'],
      o:[
      ['C = 9',1,'Ein Kreis mit Radius 3.'],
      ['C = 3',0,'0² + 3² = 9 → C = 9.','anfangswert'],
      ['C = 6',0,'Quadriere die 3, verdopple sie nicht.','potenzregel']]}
    ],
    fact:'Diesmal Radius 3 — die Starthöhe IST der Radius.'},

  { eqHTML:'dy/dx = −2x/y', window:{xmin:-1.6,xmax:1.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.2,
    f:(x,y)=> y===0?NaN:-2*x/y,
    sol:x=>{const t=4-2*x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − 2x²)',
    merk:'Nicht jedes radial aussehende Feld gibt Kreise — hier: Ellipse.',
    steps:[
     {q:'Trenne:', h:['Das ganze −2x kommt rüber.'],
      o:[
      ['y dy = −2x dx',1,'Das ganze −2x kommt rüber.'],
      ['dy/y = −2x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['y dy = 2x dx',0,'Behalte das Minus.','vorzeichen']]},
     {q:'Integriere:', h:['∫−2x dx = −x².'],
      o:[
      ['y²/2 = −x² + C',1,'∫−2x dx = −x² — die 2 kürzt die Potenzregel-½.'],
      ['y²/2 = −2x² + C',0,'∫−2x dx = −x², nicht −2x².','potenzregel'],
      ['y = −x² + C',0,'Linke Seite ist y²/2.','potenzregel']]},
     {q:'Multipliziere mit 2 und sammle:', h:['Die 2 mitnehmen.'],
      o:[
      ['2x² + y² = C',1,'Eine Ellipse! Ein gestauchter Kreis.'],
      ['x² + y² = C',0,'Trage die 2 mit rüber.','konstante'],
      ['2x + y = C',0,'Quadrate, keine ersten Potenzen.','potenzregel']]},
     {q:'Setze y(0) = 2 ein:', h:['0 + 2² = C.'],
      o:[
      ['C = 4',1,'0 + 4 = C. Also 2x² + y² = 4.'],
      ['C = 2',0,'0 + 2² = 4 → C = 4.','anfangswert'],
      ['C = 8',0,'Quadriere die 2, verdopple sie nicht.','potenzregel']]}
    ],
    fact:'2x² + y² = 4 — eine Ellipse! Nicht jedes radial aussehende Feld liefert Kreise.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-4.4,xmax:4.4,ymin:-4.4,ymax:4.4}, x0:0, y0:4, xT:2.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=16-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(16 − x²)',
    merk:'Größter Kreis, sanftester Bogen.',
    steps:[
     {q:'Trenne:', h:['Multipliziere mit y, behalte das Minus.'],
      o:[
      ['y dy = −x dx',1,'Multipliziere mit y, behalte das Minus.'],
      ['dy/y = −x dx',0,'Multipliziere, dividiere nicht.','konzept'],
      ['y dy = x dx',0,'Behalte das Minus.','vorzeichen']]},
     {q:'Integriere:', h:['Beide Seiten quadrieren sich.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Beide Seiten quadrieren sich.'],
      ['y²/2 = x²/2 + C',0,'Vorzeichenfehler.','vorzeichen'],
      ['y = −x² + C',0,'Linke Seite ist y²/2.','potenzregel']]},
     {q:'Multipliziere mit 2 und sammle:', h:['Summe.'],
      o:[
      ['x² + y² = C',1,'Der größte Kreis bisher.'],
      ['x² − y² = C',0,'Summe, keine Differenz.','vorzeichen'],
      ['x + y = C',0,'Quadrate, keine ersten Potenzen.','potenzregel']]},
     {q:'Setze y(0) = 4 ein:', h:['0² + 4² = C.'],
      o:[
      ['C = 16',1,'0 + 16 = C. Radius 4.'],
      ['C = 4',0,'0² + 4² = 16 → C = 16.','anfangswert'],
      ['C = 8',0,'Quadriere die 4, verdopple sie nicht.','potenzregel']]}
    ],
    fact:'Radius 4: das größte Meer bisher — ein langer, sanfter Bogen zum Spuren.'}
  ]},

{ id:6, ch:2, name:'Die Blow-Up-Bucht', tier:'Abitur',
  diag:{correct:['separable','autonomous'],
    why:'Nur y kommt vor (autonom) und die Variablen trennen sich (separierbar). Nicht linear — das y² bricht die Linearität.'},
  exercises:[
  { eqHTML:'dy/dx = y²', window:{xmin:-1,xmax:0.85,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:0.5,
    f:(x,y)=>y*y, sol:x=>1/(1-x), solHTML:'y = 1/(1 − x)',
    merk:'∫y⁻² dy = −y⁻¹: das Vorzeichenumdrehen ist DIE klassische Falle.',
    steps:[
     {q:'Trenne:', h:['Negative Potenzen bleiben unten.'],
      o:[
      ['dy/y² = dx',1,'y⁻² dy = dx — die negative Potenz bleibt unten.'],
      ['dy/y = dx',0,'Das gilt für y¹ — hier wird durch y² geteilt.','potenzregel'],
      ['y² dy = dx',0,'Umgekehrt: dividiere durch y².','konzept']]},
     {q:'Integriere — Vorsicht mit der negativen Potenz:', h:['∫y⁻² dy = −y⁻¹.'],
      d:'Zwischenschritte: Potenzregel mit Exponent −2: neuer Exponent −1, geteilt durch −1 → y⁻¹/(−1) = −y⁻¹. Das Minus kommt aus dem Nenner der Potenzregel!',
      o:[
      ['−1/y = x + C',1,'∫y⁻² dy = −y⁻¹. Das Vorzeichenumdrehen ist die klassische Falle.'],
      ['1/y = x + C',0,'∫y⁻² = −y⁻¹ — das Minus beachten.','vorzeichen'],
      ['ln|y| = x + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Kehre um, um y zu lösen:', h:['Kehrwerte beider Seiten.'],
      d:'Zwischenschritte: −1/y = x + C | Kehrwerte beider Seiten: y = −1/(x + C). Achtung: Der Kehrwert einer Summe bleibt eine Summe im Nenner — nie aufteilen!',
      o:[
      ['y = −1/(x + C)',1,'Bilde die Kehrwerte beider Seiten.'],
      ['y = 1/(x + C)',0,'Behalte das Minus: −1/y = x + C.','vorzeichen'],
      ['y = ln(x + C)',0,'Kein Logarithmus im Spiel.','log']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = −1/C auflösen.'],
      o:[
      ['C = −1',1,'1 = −1/C → C = −1, also y = 1/(1 − x).'],
      ['C = 1',0,'Prüfe: −1/(0 + C) = 1 verlangt C = −1.','anfangswert'],
      ['C = 0',0,'Das wäre eine Division durch Null!','anfangswert']]},
     {q:'Was passiert für x → 1⁻?', h:['Was tut der Nenner 1 − x?'],
      o:[
      ['y → ∞ — eine vertikale Asymptote. Die Lösung explodiert in endlicher Zeit.',1,'Anders als eˣ erreicht diese Kurve unendlich bei endlichem x!'],
      ['y → 0, sanft',0,'Der Nenner 1 − x läuft gegen Null …','konzept'],
      ['y oszilliert',0,'Nichts oszilliert hier — nur ein Nenner, der durchgeht.','konzept']]}
    ],
    fact:'Blow-up in endlicher Zeit: Die Lösung erreicht unendlich bei x = 1. Hör auf zu spuren, bevor du von der Kante fällst!'},

  { eqHTML:'dy/dx = y²', window:{xmin:-1,xmax:1.5,ymin:-0.5,ymax:2.2}, x0:0, y0:0.5, xT:1,
    f:(x,y)=>y*y, sol:x=>1/(2-x), solHTML:'y = 1/(2 − x)',
    merk:'Tieferer Start = mehr Vorlauf bis zum Blow-up.',
    steps:[
     {q:'Trenne:', h:['Negative Potenz bleibt unten.'],
      o:[
      ['dy/y² = dx',1,'Negative Potenz bleibt unten.'],
      ['dy/y = dx',0,'Das gilt für y¹.','potenzregel'],
      ['y² dy = dx',0,'Umgekehrt: dividiere durch y².','konzept']]},
     {q:'Integriere:', h:['Das Vorzeichenumdrehen ist die Falle.'],
      o:[
      ['−1/y = x + C',1,'Das Vorzeichenumdrehen ist die Falle.'],
      ['1/y = x + C',0,'Das Minus beachten.','vorzeichen'],
      ['ln|y| = x + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Kehre um:', h:['Kehrwerte beider Seiten.'],
      o:[
      ['y = −1/(x + C)',1,'Kehrwerte beider Seiten.'],
      ['y = 1/(x + C)',0,'Behalte das Minus.','vorzeichen'],
      ['y = ln(x + C)',0,'Kein Logarithmus hier.','log']]},
     {q:'Setze y(0) = ½ ein:', h:['½ = −1/C auflösen.'],
      o:[
      ['C = −2',1,'½ = −1/C → C = −2. Also y = 1/(2 − x).'],
      ['C = 2',0,'½ = −1/C — sorgfältig lösen: C = −2.','anfangswert'],
      ['C = −½',0,'Bilde zuerst die Kehrwerte beider Seiten.','anfangswert']]},
     {q:'Wo explodiert diese Lösung?', h:['Wo wird 2 − x = 0?'],
      o:[
      ['x = 2 — wo der Nenner 2 − x null wird.',1,'Ein sanfterer Start kauft mehr Vorlauf.'],
      ['x = 1',0,'Das war die y(0) = 1-Variante — diese startet bei ½.','anfangswert'],
      ['Sie explodiert nie',0,'Jeder Nenner wird irgendwann null.','konzept']]}
    ],
    fact:'Ein sanfterer Start (½) kauft Zeit: Der Blow-up wandert von x = 1 nach x = 2.'},

  { eqHTML:'dy/dx = y²', window:{xmin:-0.5,xmax:0.45,ymin:-1,ymax:6}, x0:0, y0:2, xT:0.3,
    f:(x,y)=>y*y, sol:x=>2/(1-2*x), solHTML:'y = 2/(1 − 2x)',
    merk:'Höherer Start, früheres Verhängnis.',
    steps:[
     {q:'Trenne:', h:['Negative Potenz unten.'],
      o:[
      ['dy/y² = dx',1,'Negative Potenz unten.'],
      ['dy/y = dx',0,'Das gilt für y¹.','potenzregel'],
      ['y² dy = dx',0,'Dividiere durch y².','konzept']]},
     {q:'Integriere:', h:['∫y⁻² = −y⁻¹.'],
      o:[
      ['−1/y = x + C',1,'∫y⁻² = −y⁻¹.'],
      ['1/y = x + C',0,'Das Minus beachten.','vorzeichen'],
      ['ln|y| = x + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Kehre um:', h:['Kehrwerte.'],
      o:[
      ['y = −1/(x + C)',1,'Kehrwerte.'],
      ['y = 1/(x + C)',0,'Behalte das Minus.','vorzeichen'],
      ['y = −(x + C)',0,'Nein — kehre um, negiere nicht.','konzept']]},
     {q:'Setze y(0) = 2 ein:', h:['2 = −1/C auflösen.'],
      o:[
      ['C = −½',1,'2 = −1/C → C = −½. Also y = 2/(1 − 2x).'],
      ['C = ½',0,'2 = −1/C — das Minus zählt.','vorzeichen'],
      ['C = −2',0,'Kehre sorgfältig um: C = −½.','anfangswert']]},
     {q:'Wo explodiert sie?', h:['Wo wird 1 − 2x = 0?'],
      o:[
      ['x = ½ — wo 1 − 2x = 0.',1,'Höherer Start, früheres Verhängnis.'],
      ['x = 2',0,'Das ist die y(0) = ½-Variante.','anfangswert'],
      ['x = 1',0,'Das ist die y(0) = 1-Variante.','anfangswert']]}
    ],
    fact:'Höherer Start, früheres Verhängnis: Blow-up bei x = ½. Je größer y, desto früher die Explosion.'},

  { eqHTML:'dy/dx = 2y²', window:{xmin:-0.6,xmax:0.45,ymin:-0.8,ymax:3.2}, x0:0, y0:1, xT:0.3,
    f:(x,y)=>2*y*y, sol:x=>1/(1-2*x), solHTML:'y = 1/(1 − 2x)',
    merk:'Die 2 der rechten Seite wandert mit ins Integral.',
    steps:[
     {q:'Trenne:', h:['Die 2 muss mit rüber.'],
      o:[
      ['dy/y² = 2 dx',1,'Die 2 muss mit rüberkommen.'],
      ['dy/y = 2 dx',0,'Das gilt für y¹.','potenzregel'],
      ['y² dy = 2 dx',0,'Dividiere durch y².','konzept']]},
     {q:'Integriere:', h:['∫2 dx = 2x.'],
      o:[
      ['−1/y = 2x + C',1,'∫2 dx = 2x, und die linke Seite dreht das Vorzeichen.'],
      ['−1/y = x² + C',0,'∫2 dx = 2x, nicht x².','potenzregel'],
      ['1/y = 2x + C',0,'Das Minus links beachten.','vorzeichen']]},
     {q:'Kehre um:', h:['Kehrwerte beider Seiten.'],
      o:[
      ['y = −1/(2x + C)',1,'Kehrwerte beider Seiten.'],
      ['y = 1/(2x + C)',0,'Behalte das Minus.','vorzeichen'],
      ['y = −2/(x + C)',0,'Die 2 bleibt bei x — nicht verschieben.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = −1/C auflösen.'],
      o:[
      ['C = −1',1,'1 = −1/C → C = −1. Also y = 1/(1 − 2x).'],
      ['C = 1',0,'1 = −1/C verlangt C = −1.','anfangswert'],
      ['C = −2',0,'Kehre sorgfältig um: C = −1.','anfangswert']]},
     {q:'Wo explodiert sie?', h:['Wo wird 1 − 2x = 0?'],
      o:[
      ['x = ½ — wo 1 − 2x = 0.',1,'Dieselbe Klippe wie zuvor, genauso schnell erreicht.'],
      ['x = 1',0,'Prüfe den Nenner: 1 − 2x = 0 bei x = ½.','anfangswert'],
      ['x = 2',0,'Prüfe den Nenner.','anfangswert']]}
    ],
    fact:'Die Verdopplung der rechten Seite hält den Blow-up-Punkt, verdoppelt aber die Dringlichkeit überall sonst.'},

  { eqHTML:'dy/dx = y²', window:{xmin:-0.5,xmax:3,ymin:-1.5,ymax:0.5}, x0:0, y0:-1, xT:2,
    f:(x,y)=>y*y, sol:x=>-1/(x+1), solHTML:'y = −1/(x + 1)',
    merk:'y = 0 kann halbstabil sein: von unten angezogen, von oben abgestoßen.',
    steps:[
     {q:'Trenne:', h:['Negatives y ändert die Trennung nicht.'],
      o:[
      ['dy/y² = dx',1,'Gleiche Trennung — negatives y ändert nichts.'],
      ['dy/y = dx',0,'Das gilt für y¹.','potenzregel'],
      ['y² dy = dx',0,'Dividiere durch y².','konzept']]},
     {q:'Integriere:', h:['Das Vorzeichenumdrehen, wie immer.'],
      o:[
      ['−1/y = x + C',1,'Das Vorzeichenumdrehen ist die Falle, wie immer.'],
      ['1/y = x + C',0,'Das Minus beachten.','vorzeichen'],
      ['ln|y| = x + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Kehre um:', h:['Kehrwerte beider Seiten.'],
      o:[
      ['y = −1/(x + C)',1,'Kehrwerte beider Seiten.'],
      ['y = 1/(x + C)',0,'Behalte das Minus.','vorzeichen'],
      ['y = ln(x + C)',0,'Kein Logarithmus hier.','log']]},
     {q:'Setze y(0) = −1 ein:', h:['−1 = −1/C auflösen.'],
      o:[
      ['C = 1',1,'−1 = −1/C → C = 1. Also y = −1/(x + 1).'],
      ['C = −1',0,'−1 = −1/(0 + C) → C = 1.','anfangswert'],
      ['C = 0',0,'Division durch Null!','anfangswert']]},
     {q:'Was passiert für x → ∞?', h:['Der Nenner wächst.'],
      o:[
      ['y → 0 von unten — y = 0 ist halbstabil: von unten angezogen, von oben weggesprengt.',1,'Unter der Achse hebt dich das Feld sanft gegen 0 — darüber ist der Ausbruch explosiv.'],
      ['y → −∞',0,'Der Nenner WÄCHST — der Bruch schrumpft.','konzept'],
      ['y kreuzt über 0 hinaus',0,'Lösungen können y = 0 nie kreuzen — das Feld ist dort definiert, aber der Fluss wird null.','konzept']]}
    ],
    fact:'Halbstabiles Gleichgewicht: y = 0 zieht von unten an und stößt von oben ab. Eine Linie, zwei Persönlichkeiten.'},

  { eqHTML:'dy/dx = −y²', window:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:1.5}, x0:0, y0:1, xT:2,
    f:(x,y)=>-y*y, sol:x=>1/(x+1), solHTML:'y = 1/(x + 1)',
    merk:'Vorzeichenumkehr von y²: Explosion wird sanftes Verlöschen.',
    steps:[
     {q:'Trenne:', h:['Das Minus wandert mit zu dx.'],
      o:[
      ['dy/y² = −dx',1,'Das Minus wandert mit zu dx.'],
      ['dy/y² = dx',0,'Die rechte Seite ist −1 — Vorzeichen behalten.','vorzeichen'],
      ['y² dy = −dx',0,'Dividiere durch y².','konzept']]},
     {q:'Integriere:', h:['Beide Seiten tragen jetzt ein Minus.'],
      o:[
      ['−1/y = −x + C',1,'Beide Seiten tragen jetzt ein Minus.'],
      ['−1/y = x + C',0,'∫−dx = −x.','vorzeichen'],
      ['1/y = −x + C',0,'Auch die linke Seite dreht das Vorzeichen.','vorzeichen']]},
     {q:'Kehre um und ordne (zuerst mit −1 multiplizieren):', h:['Beide Minus heben sich.'],
      o:[
      ['y = 1/(x + C)',1,'−1/y = −x + C → 1/y = x − C → y = 1/(x + C′).'],
      ['y = −1/(x + C)',0,'Multipliziere zuerst mit −1 — beide Minus heben sich auf.','vorzeichen'],
      ['y = 1/(1 − x)',0,'Das ist der Blow-up-Vetter — prüfe die Vorzeichen.','vorzeichen']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = 1/C auflösen.'],
      o:[
      ['C = 1',1,'1 = 1/C → C = 1. Also y = 1/(x + 1).'],
      ['C = −1',0,'1 = 1/(0 + C) → C = 1.','anfangswert'],
      ['C = 0',0,'Division durch Null!','anfangswert']]},
     {q:'Explodiert diese Lösung für x > 0?', h:['Der Nenner wächst nur.'],
      o:[
      ['Nie — der Nenner wächst nur. Sie zerfällt wie 1/x.',1,'Die Umkehrung des Vorzeichens von y² macht aus der Explosion ein langsames Verlöschen.'],
      ['Bei x = 1',0,'Der Nenner ist x + 1 — die Null liegt bei x = −1, hinter uns.','anfangswert'],
      ['Bei x = −1',0,'Stimmt — aber das ist rückwärts in der Zeit, nicht vorwärts.','konzept']]}
    ],
    fact:'y′ = −y² ist Blow-up rückwärts: keine Klippe voraus, nur ein immer langsamerer Gleitflug gegen null.'},

  { eqHTML:'dy/dx = 1 + y²', window:{xmin:-1,xmax:1.3,ymin:-1.7,ymax:4.6}, x0:0, y0:0, xT:1,
    f:(x,y)=>1+y*y, sol:x=>Math.tan(x), solHTML:'y = tan x',
    merk:'∫dy/(1+y²) = arctan y — der Tangens lauert.',
    steps:[
     {q:'Trenne:', h:['Der ganze Term (1 + y²) rutscht unter das dy.'],
      o:[
      ['dy/(1 + y²) = dx',1,'Der ganze Term (1 + y²) rutscht unter das dy.'],
      ['dy/y² = (1 + y²) dx',0,'Dividiere durch (1 + y²) — alles rutscht nach unten.','konzept'],
      ['(1 + y²) dy = dx',0,'Umgekehrt: (1 + y²) teilt die LINKE Seite.','konzept']]},
     {q:'Integriere — erkenne den Arkustangens:', h:['Welches Integral ergibt arctan?'],
      o:[
      ['arctan(y) = x + C',1,'∫dy/(1+y²) = arctan y — das Umkehr-Tangens-Integral.'],
      ['ln|1 + y²| = x + C',0,'Das ist ∫y/(1+y²) dy — oben steht aber eine 1.','log'],
      ['−1/(1 + y²) = x + C',0,'Das ist die ABLEITUNG von arctan, nicht das Integral.','konzept']]},
     {q:'Löse nach y auf:', h:['Wende tan auf beide Seiten an.'],
      o:[
      ['y = tan(x + C)',1,'Wende tan auf beide Seiten an.'],
      ['y = arctan(x + C)',0,'Hebe den Arkustangens auf — wende tan an.','konzept'],
      ['y = tan x + C',0,'Das C lebt IM Tangens.','konstante']]},
     {q:'Setze y(0) = 0 ein:', h:['tan C = 0.'],
      o:[
      ['C = 0',1,'0 = tan C → C = 0. Also y = tan x.'],
      ['C = 1',0,'tan C = 0 erzwingt C = 0.','anfangswert'],
      ['C = π/2',0,'tan(π/2) ist undefiniert!','anfangswert']]},
     {q:'Wo explodiert diese Lösung?', h:['Wo hat tan vertikale Asymptoten?'],
      o:[
      ['x = π/2 ≈ 1,57 — tan hat vertikale Asymptoten.',1,'Ein glattes, immer positives Feld — und trotzdem explodiert die Lösung in endlicher Zeit!'],
      ['Sie explodiert nie',0,'tan x hat Asymptoten bei ±π/2.','konzept'],
      ['x = 1',0,'tan 1 ≈ 1,56 — völlig endlich.','anfangswert']]}
    ],
    fact:'Sogar ein sanft aussehendes Feld kann eine Klippe verbergen: tan x explodiert bei x = π/2, genau wie 1/(1−x) bei x = 1.'}
  ]},

{ id:29, ch:2, name:'Die Substitutions-Schlucht', tier:'Abitur',
  diag:{correct:['separable'],
    why:'e^{x−y} sieht furchterregend aus — aber als eˣ·e⁻ʸ trennen sich die Variablen perfekt. Ein klassischer Abitur-Kniff.'},
  exercises:[
  { eqHTML:'dy/dx = e<sup>x−y</sup>', window:{xmin:-1,xmax:1.5,ymin:0,ymax:2.2}, x0:0, y0:1, xT:1,
    f:(x,y)=>Math.exp(x-y), sol:x=>Math.log(Math.exp(x)+Math.E-1), solHTML:'y = ln(e<sup>x</sup> + e − 1)',
    merk:'e^{x−y} = eˣ · e⁻ʸ — erst trennen, dann fürchten.',
    steps:[
     {q:'Zerlege die rechte Seite mit der Potenzregel für Exponenten:', h:['Wie lässt sich e^{x−y} aufspalten?'],
      o:[
      ['e<sup>x−y</sup> = e<sup>x</sup>·e<sup>−y</sup>',1,'Die Differenz im Exponenten wird zum Produkt — jetzt trennen sich die Variablen!'],
      ['e<sup>x−y</sup> = e<sup>x</sup> − e<sup>y</sup>',0,'Exponenten subtrahieren heißt multiplizieren, nicht subtrahieren.','konzept'],
      ['e<sup>x−y</sup> = e<sup>x/y</sup>',0,'x − y ist eine Differenz, kein Quotient.','konzept']]},
     {q:'Trenne die Variablen:', h:['Bringe eʸ nach links.'],
      o:[
      ['e<sup>y</sup> dy = e<sup>x</sup> dx',1,'Multipliziere mit eʲ — die Exponentialfunktion ist ihr eigenes Integral.'],
      ['dy/e<sup>y</sup> = e<sup>x</sup> dx',0,'e^{−y} muss nach LINKS wandern — multipliziere mit eʲ.','konzept'],
      ['dy = e<sup>x−y</sup> dx',0,'Noch verwickelt — trenne zuerst die Exponenten.','konzept']]},
     {q:'Integriere beide Seiten:', h:['Die Exponentialfunktion integriert zu sich selbst.'],
      d:'Zwischenschritte: ∫e<sup>y</sup> dy = e<sup>y</sup> (die e-Funktion ist ihre eigene Stammfunktion!) und ∫e<sup>x</sup> dx = e<sup>x</sup>.',
      o:[
      ['e<sup>y</sup> = e<sup>x</sup> + C',1,'∫eʲ dy = eʲ und ∫eˣ dx = eˣ.'],
      ['e<sup>y</sup>/y = e<sup>x</sup> + C',0,'eʲ integriert zu eʲ — kein Faktor y.','konzept'],
      ['y·e<sup>y</sup> = e<sup>x</sup> + C',0,'Keine Produktregel — eʲ bleibt eʲ.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['e¹ = e⁰ + C.'],
      o:[
      ['C = e − 1',1,'e = 1 + C → C = e − 1 ≈ 1,72.'],
      ['C = 1',0,'e¹ = e⁰ + C → C = e − 1.','anfangswert'],
      ['C = 0',0,'Setze ein: e = 1 + C.','anfangswert']]},
     {q:'Löse nach y auf:', h:['Logarithmiere beide Seiten.'],
      o:[
      ['y = ln(e<sup>x</sup> + e − 1)',1,'Logarithmiere beide Seiten — fertig!'],
      ['y = e<sup>x</sup> + e − 1',0,'Der ln fehlt: eʲ = … heißt y = ln(…).','log'],
      ['y = ln(e<sup>x</sup>) + e − 1',0,'Der ln umfasst die GANZE Summe.','log']]}
    ],
    fact:'Der Abitur-Kniff: e^{x−y} = eˣ·e⁻ʲ trennen sich wie Wasser und Öl. Die Lösung wächst für große x wie x + ln(1 − 1/e) — fast linear!'},

  { eqHTML:'dy/dx = e<sup>−y</sup>', window:{xmin:-1,xmax:3,ymin:0,ymax:2.2}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.exp(-y), sol:x=>Math.log(x+Math.E), solHTML:'y = ln(x + e)',
    merk:'Autonom UND separierbar — e⁻ʲ nach links multiplizieren.',
    steps:[
     {q:'Trenne die Variablen:', h:['Multipliziere mit eʲ.'],
      o:[
      ['e<sup>y</sup> dy = dx',1,'Multipliziere mit eʲ — die rechte Seite wird schlicht dx.'],
      ['dy/e<sup>y</sup> = dx',0,'Das ist dasselbe — aber eʲ gehört auf die linke Seite als Faktor.','konzept'],
      ['dy = e<sup>−y</sup> dx',0,'Noch verwickelt.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫eʲ dy = eʲ.'],
      o:[
      ['e<sup>y</sup> = x + C',1,'∫eʲ dy = eʲ und ∫dx = x.'],
      ['e<sup>y</sup> = x²/2 + C',0,'∫dx = x, nicht x²/2.','potenzregel'],
      ['y = x + C',0,'Die linke Seite integriert zu eʲ.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['e¹ = 0 + C.'],
      o:[
      ['C = e',1,'e = 0 + C → C = e.'],
      ['C = 1',0,'e¹ = C, nicht 1 = C.','anfangswert'],
      ['C = 0',0,'Setze ein: e = C.','anfangswert']]},
     {q:'Löse nach y auf:', h:['Logarithmieren.'],
      o:[
      ['y = ln(x + e)',1,'Logarithmiere — fertig. Die Kurve wächst wie ein Logarithmus: immer langsamer.'],
      ['y = e<sup>x+e</sup>',0,'Logarithmiere, exponentiere nicht.','log'],
      ['y = ln(x) + e',0,'Der ln umfasst die GANZE Summe.','log']]}
    ],
    fact:'Logarithmisches Wachstum: Die Lösung e⁻ʲ = dx wird zu y = ln(x + e) — das Gegenteil der Explosion, ein ewiges Abflachen.'}
  ]},

/* ===== KAPITEL 3 · DIE LINEARE LEGION ===== */

{ id:7, ch:3, name:'Die Gleichgewichts-Insel', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Wieder ein Dreifach-Talent. Das autonome Denken gibt den schnellsten Einblick: Finde zuerst das Gleichgewicht.'},
  exercises:[
  { eqHTML:'dy/dx = 1 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>1-y, sol:x=>1+2*Math.exp(-x), solHTML:'y = 1 + 2e<sup>−x</sup>',
    merk:'Gleichgewicht + zerfallende Abweichung = die Standardform.',
    steps:[
     {q:'Finde zuerst das Gleichgewicht — wo gilt y′ = 0?', h:['Setze 1 − y = 0.'],
      o:[
      ['y = 1',1,'Darüber zeigen die Pfeile nach unten, darunter nach oben: stabil!'],
      ['y = 0',0,'Bei y = 0 gilt y′ = 1 — kein Gleichgewicht.','anfangswert'],
      ['y = −1',0,'Bei y = −1 gilt y′ = 2 — schneller Fluss.','anfangswert']]},
     {q:'Trenne:', h:['Der ganze Term (1 − y) teilt die linke Seite.'],
      o:[
      ['dy/(1 − y) = dx',1,'Der ganze Term (1 − y) teilt die linke Seite.'],
      ['dy/y = dx',0,'Der Nenner ist (1 − y), nicht y.','konzept'],
      ['dy = (1 − y) dx',0,'Noch gemischt — dividiere durch (1 − y).','konzept']]},
     {q:'Integriere:', h:['Substituiere u = 1 − y: Kettenregel-Minus!'],
      o:[
      ['−ln|1 − y| = x + C',1,'Substitution u = 1 − y: ∫dy/(1−y) = −ln|1−y|.'],
      ['ln|1 − y| = x + C',0,'Die Kettenregel liefert ein Minus.','vorzeichen'],
      ['1/(1 − y) = x + C',0,'Es integriert zu einem Logarithmus.','log']]},
     {q:'Löse nach y auf:', h:['Gleichgewicht 1 plus Abklingterm.'],
      o:[
      ['y = 1 + C·e<sup>−x</sup>',1,'Das Gleichgewicht 1 plus eine zerfallende Störung.'],
      ['y = C·e<sup>−x</sup>',0,'Vergiss das Gleichgewicht 1 nicht.','konstante'],
      ['y = 1 + C·e<sup>x</sup>',0,'Zerfall, kein Wachstum — prüfe das Vorzeichen.','vorzeichen']]},
     {q:'Setze y(0) = 3 ein:', h:['3 = 1 + C.'],
      o:[
      ['C = 2',1,'3 = 1 + C → C = 2. Die Kurve entspannt sich auf y = 1.'],
      ['C = 3',0,'3 = 1 + C → C = 2.','anfangswert'],
      ['C = 1',0,'Ziehe zuerst das Gleichgewicht ab: C = 3 − 1.','anfangswert']]}
    ],
    fact:'Stabiles Gleichgewicht: Jede Lösung, hoch oder tief, wird Richtung y = 1 gehetzt. Die Pfeile zeigen alle nach Hause.'},

  { eqHTML:'dy/dx = 2 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:6}, x0:0, y0:5, xT:2,
    f:(x,y)=>2-y, sol:x=>2+3*Math.exp(-x), solHTML:'y = 2 + 3e<sup>−x</sup>',
    merk:'Gleichgewicht zuerst, dann trennen.',
    steps:[
     {q:'Finde das Gleichgewicht — wo y′ = 0:', h:['Setze 2 − y = 0.'],
      o:[
      ['y = 2',1,'Pfeile oben zeigen nach unten, unten nach oben: stabil.'],
      ['y = 0',0,'Bei y = 0 gilt y′ = 2.','anfangswert'],
      ['y = 5',0,'Das ist die Starthöhe, nicht das Gleichgewicht.','anfangswert']]},
     {q:'Trenne:', h:['Der ganze Term (2 − y) teilt die linke Seite.'],
      o:[
      ['dy/(2 − y) = dx',1,'Der ganze Term (2 − y) teilt die linke Seite.'],
      ['dy/y = dx',0,'Der Nenner ist (2 − y).','konzept'],
      ['dy = (2 − y) dx',0,'Noch gemischt.','konzept']]},
     {q:'Integriere:', h:['u = 2 − y bringt ein Minus.'],
      o:[
      ['−ln|2 − y| = x + C',1,'u = 2 − y bringt ein Minus.'],
      ['ln|2 − y| = x + C',0,'Kettenregel-Minus fehlt.','vorzeichen'],
      ['1/(2 − y) = x + C',0,'Es ist ein Logarithmus.','log']]},
     {q:'Löse nach y auf:', h:['Gleichgewicht 2 plus Abklingterm.'],
      o:[
      ['y = 2 + C·e<sup>−x</sup>',1,'Gleichgewicht 2 plus eine zerfallende Störung.'],
      ['y = C·e<sup>−x</sup>',0,'Vergiss die 2 nicht.','konstante'],
      ['y = 2 + C·e<sup>x</sup>',0,'Zerfall, kein Wachstum.','vorzeichen']]},
     {q:'Setze y(0) = 5 ein:', h:['5 = 2 + C.'],
      o:[
      ['C = 3',1,'5 = 2 + C → C = 3.'],
      ['C = 5',0,'5 = 2 + C → C = 3.','anfangswert'],
      ['C = 2',0,'Ziehe zuerst das Gleichgewicht ab.','anfangswert']]}
    ],
    fact:'Gleichgewicht bei y = 2: hoch starten, hinuntergehetzt. Dieselbe Physik wie abkühlender Kaffee.'},

  { eqHTML:'dy/dx = y − 1', window:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>y-1, sol:x=>1-2*Math.exp(x), solHTML:'y = 1 − 2e<sup>x</sup>',
    merk:'Instabil: Pfeile zeigen VOM Gleichgewicht weg.',
    steps:[
     {q:'Finde das Gleichgewicht — wo y′ = 0:', h:['Setze y − 1 = 0.'],
      o:[
      ['y = 1',1,'y′ = 0 bei y = 1 — aber achte auf die Pfeile: sie zeigen WEG. Instabil!'],
      ['y = 0',0,'Bei y = 0 gilt y′ = −1.','anfangswert'],
      ['y = −1',0,'Das ist die Starthöhe, nicht das Gleichgewicht.','anfangswert']]},
     {q:'Trenne:', h:['Der ganze Term (y − 1) teilt die linke Seite.'],
      o:[
      ['dy/(y − 1) = dx',1,'Der ganze Term (y − 1) teilt die linke Seite.'],
      ['dy/y = dx',0,'Der Nenner ist (y − 1).','konzept'],
      ['dy = (y − 1) dx',0,'Noch gemischt.','konzept']]},
     {q:'Integriere:', h:['u = y − 1: KEIN Kettenregel-Minus diesmal!'],
      o:[
      ['ln|y − 1| = x + C',1,'u = y − 1: ∫du/u = ln|u| — diesmal kein Minus!'],
      ['−ln|y − 1| = x + C',0,'Kein Kettenregel-Minus: das Innere ist +y.','vorzeichen'],
      ['1/(y − 1) = x + C',0,'Es ist ein Logarithmus.','log']]},
     {q:'Löse nach y auf:', h:['Wachsende Exponentialfunktion.'],
      o:[
      ['y = 1 + C·e<sup>x</sup>',1,'Eine WACHSENDE Exponentialfunktion — die Instabilität wird sichtbar.'],
      ['y = 1 + C·e<sup>−x</sup>',0,'Wachsend, nicht zerfallend.','vorzeichen'],
      ['y = C·e<sup>x</sup>',0,'Vergiss die 1 nicht.','konstante']]},
     {q:'Setze y(0) = −1 ein:', h:['−1 = 1 + C.'],
      o:[
      ['C = −2',1,'−1 = 1 + C → C = −2.'],
      ['C = 2',0,'−1 = 1 + C → C = −2.','anfangswert'],
      ['C = −1',0,'Ziehe zuerst die 1 ab.','anfangswert']]}
    ],
    fact:'Ein INSTABILES Gleichgewicht: Starte unter y = 1 und du rutschst für immer davon — wie ein Bleistift auf der Spitze.'},

  { eqHTML:'dy/dx = 3 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4.2}, x0:0, y0:1, xT:2,
    f:(x,y)=>3-y, sol:x=>3-2*Math.exp(-x), solHTML:'y = 3 − 2e<sup>−x</sup>',
    merk:'Unter dem Gleichgewicht starten: Das Feld hebt dich an.',
    steps:[
     {q:'Finde das Gleichgewicht — wo y′ = 0:', h:['Setze 3 − y = 0.'],
      o:[
      ['y = 3',1,'Stabil: Pfeile auf beiden Seiten zeigen darauf zu.'],
      ['y = 1',0,'Das ist die Starthöhe.','anfangswert'],
      ['y = 0',0,'Bei y = 0 gilt y′ = 3.','anfangswert']]},
     {q:'Trenne:', h:['Der ganze Term (3 − y) teilt die linke Seite.'],
      o:[
      ['dy/(3 − y) = dx',1,'Der ganze Term (3 − y) teilt die linke Seite.'],
      ['dy/y = dx',0,'Der Nenner ist (3 − y).','konzept'],
      ['dy = (3 − y) dx',0,'Noch gemischt.','konzept']]},
     {q:'Integriere:', h:['u = 3 − y bringt das Minus.'],
      o:[
      ['−ln|3 − y| = x + C',1,'u = 3 − y bringt das Minus.'],
      ['ln|3 − y| = x + C',0,'Kettenregel-Minus fehlt.','vorzeichen'],
      ['1/(3 − y) = x + C',0,'Es ist ein Logarithmus.','log']]},
     {q:'Löse nach y auf:', h:['Gleichgewicht 3 plus Störung.'],
      o:[
      ['y = 3 + C·e<sup>−x</sup>',1,'Gleichgewicht 3 plus eine Störung.'],
      ['y = C·e<sup>−x</sup>',0,'Vergiss die 3 nicht.','konstante'],
      ['y = 3 + C·e<sup>x</sup>',0,'Zerfall, kein Wachstum.','vorzeichen']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = 3 + C.'],
      o:[
      ['C = −2',1,'1 = 3 + C → C = −2. Negatives C — Start UNTER dem Gleichgewicht.'],
      ['C = 2',0,'1 = 3 + C → C = −2.','anfangswert'],
      ['C = −4',0,'Subtrahiere: C = 1 − 3 = −2.','anfangswert']]}
    ],
    fact:'Unter dem Gleichgewicht starten: Das Feld hebt dich Richtung y = 3. Anziehung funktioniert von beiden Seiten.'}
  ]},

{ id:8, ch:3, name:'Die Kettenlinien-Küste', tier:'Hochschule',
  diag:{correct:['linear'],
    why:'Der Exponentialterm rechts blockiert die Trennung, und y kommt nur in erster Potenz vor — linear. Zeit für den integrierenden Faktor.'},
  exercises:[
  { eqHTML:'dy/dx + y = e<sup>x</sup>', window:{xmin:-2,xmax:2,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>Math.exp(x)-y, sol:x=>Math.cosh(x), solHTML:'y = ½(e<sup>x</sup> + e<sup>−x</sup>) = cosh x',
    merk:'μ = e^∫P dx — der integrierende Faktor macht die linke Seite zur perfekten Ableitung.',
    steps:[
     {q:'Berechne den integrierenden Faktor μ(x):', h:['P(x) ist der Koeffizient von y in Standardform.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1, also μ = e^(∫1 dx) = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standardform ist y′ + y = eˣ — P(x) = +1.','vorzeichen'],
      ['μ = x',0,'Es ist eine Exponentialfunktion eines Integrals.','konzept']]},
     {q:'Multipliziere mit eˣ. Die linke Seite kollabiert zu:', h:['Produktregel: (eˣy)′ = eˣy′ + eˣy.'],
      o:[
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',1,'Die Produktregel macht die linke Seite zur perfekten Ableitung — das ist der ganze Zauber von μ!'],
      ['(e<sup>x</sup>y)′ = 1',0,'eˣ · eˣ = e²ˣ auf der rechten Seite.','konzept'],
      ['(e<sup>−x</sup>y)′ = e<sup>2x</sup>',0,'Wir multiplizierten mit eˣ, nicht e⁻ˣ.','vorzeichen']]},
     {q:'Integriere beide Seiten:', h:['∫e²ˣ dx = e²ˣ/2.'],
      d:'Zwischenschritte: Substitution u = 2x, du = 2 dx → ½∫e<sup>u</sup> du = ½e<sup>2x</sup>. Die ½ kommt von der Kettenregel (innere Ableitung 2).',
      o:[
      ['e<sup>x</sup>y = e<sup>2x</sup>/2 + C',1,'∫e²ˣ dx = e²ˣ/2 — die ½ kommt von der Kettenregel.'],
      ['e<sup>x</sup>y = e<sup>2x</sup> + C',0,'Die ½ fehlt.','potenzregel'],
      ['e<sup>x</sup>y = 2e<sup>2x</sup> + C',0,'Es ist e²ˣ/2, nicht 2e²ˣ.','potenzregel']]},
     {q:'Löse nach y auf:', h:['Dividiere ALLES durch eˣ.'],
      o:[
      ['y = e<sup>x</sup>/2 + C·e<sup>−x</sup>',1,'Dividiere alles durch eˣ.'],
      ['y = e<sup>2x</sup>/2 + C',0,'Jeder Term wird durch eˣ geteilt.','konzept'],
      ['y = e<sup>x</sup> + C·e<sup>−x</sup>',0,'Die ½ überlebt die Division.','potenzregel']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = ½ + C.'],
      o:[
      ['C = ½',1,'1 = ½ + C → C = ½. Also y = ½(eˣ + e⁻ˣ) = cosh x — die Hängekettenkurve!'],
      ['C = 1',0,'1 = ½ + C → C = ½.','anfangswert'],
      ['C = 2',0,'Ziehe zuerst die ½ ab.','anfangswert']]}
    ],
    fact:'cosh x — die Kettenlinie — ist die Form einer hängenden Kette: zwei Exponentialfunktionen zu einem anmutigen Bogen geflochten.'},

  { eqHTML:'dy/dx + y = e<sup>−x</sup>', window:{xmin:-1,xmax:3,ymin:-0.5,ymax:1.6}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.exp(-x)-y, sol:x=>(x+1)*Math.exp(-x), solHTML:'y = (x + 1)e<sup>−x</sup>',
    merk:'Resonanz-Fingerabdruck: ein Polynom auf einer sterbenden Exponentialfunktion.',
    steps:[
     {q:'Berechne den integrierenden Faktor μ(x):', h:['P ist der Koeffizient von y: +1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ. Das e⁻ˣ rechts ist hier egal.'],
      ['μ = e<sup>−x</sup>',0,'P ist der Koeffizient von y: +1.','vorzeichen'],
      ['μ = e<sup>2x</sup>',0,'P ist 1, nicht 2.','anfangswert']]},
     {q:'Multipliziere mit eˣ. Die linke Seite kollabiert zu:', h:['eˣ · e⁻ˣ = ?'],
      o:[
      ['(e<sup>x</sup>y)′ = 1',1,'eˣ · e⁻ˣ = 1 — auch die rechte Seite kollabiert!'],
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',0,'Das ist der eˣ-Rechtsseiten-Fall.','konzept'],
      ['(e<sup>x</sup>y)′ = e<sup>−x</sup>',0,'eˣ · e⁻ˣ = 1.','konzept']]},
     {q:'Integriere beide Seiten:', h:['∫1 dx = x.'],
      o:[
      ['e<sup>x</sup>y = x + C',1,'∫1 dx = x.'],
      ['e<sup>x</sup>y = x²/2 + C',0,'∫1 dx = x.','potenzregel'],
      ['e<sup>x</sup>y = e<sup>x</sup> + C',0,'Die rechte Seite wurde zu 1, nicht eˣ.','konzept']]},
     {q:'Löse nach y auf:', h:['Das x bleibt IM Produkt.'],
      o:[
      ['y = (x + C)e<sup>−x</sup>',1,'Dividiere alles durch eˣ — das x bleibt im Produkt.'],
      ['y = x + C·e<sup>−x</sup>',0,'Das x ist IM Produkt — jeder Term wird durch eˣ geteilt.','konzept'],
      ['y = (x + C)e<sup>x</sup>',0,'Dividiere durch eˣ, multipliziere nicht.','vorzeichen']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = (0 + C)·1.'],
      o:[
      ['C = 1',1,'1 = (0 + C)·1 → C = 1.'],
      ['C = 0',0,'1 = C·1 → C = 1.','anfangswert'],
      ['C = −1',0,'Setze x = 0: 1 = C.','anfangswert']]}
    ],
    fact:'Von Anfang an zerfällt die Kurve nur — aber das x in (x+1)e⁻ˣ ist der Fingerabdruck der Resonanz: ein Polynom, das auf einer sterbenden Exponentialfunktion reitet.'},

  { eqHTML:'dy/dx + 2y = e<sup>x</sup>', window:{xmin:-1.5,xmax:2,ymin:-0.5,ymax:2.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>Math.exp(x)-2*y, sol:x=>Math.exp(x)/3+2*Math.exp(-2*x)/3, solHTML:'y = ⅓e<sup>x</sup> + ⅔e<sup>−2x</sup>',
    merk:'Schneller Zerfall jagt langsames Wachstum — das Wachstum gewinnt.',
    steps:[
     {q:'Berechne den integrierenden Faktor μ(x):', h:['P(x) = 2.'],
      o:[
      ['μ = e<sup>2x</sup>',1,'P(x) = 2 → μ = e^(∫2 dx) = e²ˣ.'],
      ['μ = e<sup>x</sup>',0,'P ist 2, nicht 1.','anfangswert'],
      ['μ = e<sup>−2x</sup>',0,'Standardform hat +2y, also P = +2.','vorzeichen']]},
     {q:'Multipliziere mit e²ˣ. Die linke Seite kollabiert zu:', h:['e²ˣ · eˣ = e³ˣ.'],
      o:[
      ['(e<sup>2x</sup>y)′ = e<sup>3x</sup>',1,'e²ˣ · eˣ = e³ˣ.'],
      ['(e<sup>2x</sup>y)′ = e<sup>x</sup>',0,'Multipliziere auch die rechte Seite mit e²ˣ.','konzept'],
      ['(e<sup>2x</sup>y)′ = 2e<sup>3x</sup>',0,'e²ˣ · eˣ = e³ˣ — keine extra 2.','konstante']]},
     {q:'Integriere beide Seiten:', h:['∫e³ˣ dx = e³ˣ/3.'],
      o:[
      ['e<sup>2x</sup>y = e<sup>3x</sup>/3 + C',1,'∫e³ˣ dx = e³ˣ/3.'],
      ['e<sup>2x</sup>y = e<sup>3x</sup> + C',0,'Die ⅓ fehlt.','potenzregel'],
      ['e<sup>2x</sup>y = 3e<sup>3x</sup> + C',0,'Es ist e³ˣ/3.','potenzregel']]},
     {q:'Löse nach y auf:', h:['Dividiere alles durch e²ˣ.'],
      o:[
      ['y = e<sup>x</sup>/3 + C·e<sup>−2x</sup>',1,'Dividiere alles durch e²ˣ.'],
      ['y = e<sup>3x</sup>/3 + C',0,'Jeder Term wird durch e²ˣ geteilt.','konzept'],
      ['y = e<sup>x</sup> + C·e<sup>−2x</sup>',0,'Die ⅓ überlebt die Division.','potenzregel']]},
     {q:'Setze y(0) = 1 ein:', h:['1 = ⅓ + C.'],
      o:[
      ['C = ⅔',1,'1 = ⅓ + C → C = ⅔.'],
      ['C = ⅓',0,'1 = ⅓ + C → C = ⅔.','anfangswert'],
      ['C = −⅔',0,'Subtrahiere die ⅓: C = 1 − ⅓.','anfangswert']]}
    ],
    fact:'Schneller Zerfall (e⁻²ˣ) jagt langsames Wachstum (eˣ/3) — die Störung stirbt und das Wachstum siegt.'},

  { eqHTML:'dy/dx + y = e<sup>2x</sup>', window:{xmin:-1.5,xmax:1.4,ymin:-1.8,ymax:3.2}, x0:0, y0:0, xT:1,
    f:(x,y)=>Math.exp(2*x)-y, sol:x=>(Math.exp(2*x)-Math.exp(-x))/3, solHTML:'y = (e<sup>2x</sup> − e<sup>−x</sup>)/3',
    merk:'Aus dem Ruhezustand startend übernimmt die Erregung.',
    steps:[
     {q:'Berechne den integrierenden Faktor μ(x):', h:['P ist der Koeffizient von y, nicht die rechte Seite.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ. Das e²ˣ rechts spielt hier keine Rolle.'],
      ['μ = e<sup>2x</sup>',0,'P ist der Koeffizient von y, nicht die rechte Seite.','konzept'],
      ['μ = e<sup>−x</sup>',0,'Standardform hat +y, also P = +1.','vorzeichen']]},
     {q:'Multipliziere mit eˣ. Die linke Seite kollabiert zu:', h:['eˣ · e²ˣ = e³ˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = e<sup>3x</sup>',1,'eˣ · e²ˣ = e³ˣ.'],
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',0,'Multipliziere auch die rechte Seite mit eˣ.','konzept'],
      ['(e<sup>x</sup>y)′ = 3e<sup>3x</sup>',0,'Keine extra 3.','konstante']]},
     {q:'Integriere beide Seiten:', h:['∫e³ˣ dx = e³ˣ/3.'],
      o:[
      ['e<sup>x</sup>y = e<sup>3x</sup>/3 + C',1,'∫e³ˣ dx = e³ˣ/3.'],
      ['e<sup>x</sup>y = e<sup>3x</sup> + C',0,'Die ⅓ fehlt.','potenzregel'],
      ['e<sup>x</sup>y = e<sup>2x</sup>/2 + C',0,'Die rechte Seite wurde e³ˣ, nicht e²ˣ.','konzept']]},
     {q:'Löse nach y auf:', h:['Dividiere alles durch eˣ.'],
      o:[
      ['y = e<sup>2x</sup>/3 + C·e<sup>−x</sup>',1,'Dividiere alles durch eˣ.'],
      ['y = e<sup>3x</sup>/3 + C',0,'Jeder Term wird durch eˣ geteilt.','konzept'],
      ['y = e<sup>2x</sup> + C·e<sup>−x</sup>',0,'Die ⅓ überlebt.','potenzregel']]},
     {q:'Setze y(0) = 0 ein:', h:['0 = ⅓ + C.'],
      o:[
      ['C = −⅓',1,'0 = ⅓ + C → C = −⅓.'],
      ['C = ⅓',0,'0 = ⅓ + C → C = −⅓.','vorzeichen'],
      ['C = 0',0,'Setze x = 0: links steht ⅓.','anfangswert']]}
    ],
    fact:'Aus dem Ruhezustand bei null startend übernimmt die e²ˣ-Erregung — die Lösung klettert davon.'}
  ]},

{ id:9, ch:3, name:'Die Rampe', tier:'Hochschule',
  diag:{correct:['linear'],
    why:'In Standardform bringen, dann: Das einzelne x blockiert die Trennung; y kommt linear vor. Integrierender Faktor.'},
  exercises:[
  { eqHTML:'dy/dx = x − y', window:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, x0:0, y0:0, xT:2,
    f:(x,y)=>x-y, sol:x=>x-1+Math.exp(-x), solHTML:'y = x − 1 + e<sup>−x</sup>',
    merk:'Die Lösung jagt die Rampe y = x − 1, mit Abstand e⁻ˣ.',
    steps:[
     {q:'Bringe in Standardform:', h:['Das −y wird als +y rübergeholt.'],
      o:[
      ['y′ + y = x',1,'Hole das −y als +y rüber.'],
      ['y′ − y = x',0,'y′ = x − y → y′ + y = x. Vorzeichen!','vorzeichen'],
      ['y′ + x = y',0,'Gruppiere die y-Terme LINKS bei y′.','konzept']]},
     {q:'Integrierender Faktor:', h:['P(x) = 1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standardform hat +y, also P = +1.','vorzeichen'],
      ['μ = e<sup>x²/2</sup>',0,'P ist 1, nicht x.','konzept']]},
     {q:'Nach Multiplikation mit eˣ lautet die Gleichung:', h:['Die rechte Seite wird x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = x·e<sup>x</sup>',1,'Perfekte Ableitung links — bereit zum Integrieren.'],
      ['(e<sup>x</sup>y)′ = e<sup>x</sup>',0,'Die rechte Seite ist x·eˣ.','konstante'],
      ['(e<sup>x</sup>y)′ = x',0,'Das eˣ multipliziert die GANZE rechte Seite.','konzept']]},
     {q:'Integriere partiell (∫x eˣ dx):', h:['u = x, dv = eˣdx.'],
      o:[
      ['e<sup>x</sup>y = (x − 1)e<sup>x</sup> + C',1,'Partiell mit u = x, dv = eˣdx ergibt (x−1)eˣ.'],
      ['e<sup>x</sup>y = x²e<sup>x</sup>/2 + C',0,'eˣ integriert nicht wie eine Potenz von x.','potenzregel'],
      ['e<sup>x</sup>y = x·e<sup>x</sup> + C',0,'Partiell: die Stammfunktion ist (x−1)eˣ.','konzept']]},
     {q:'Setze y(0) = 0 ein:', h:['(0−1)e⁰ = −1.'],
      o:[
      ['C = 1',1,'0 = (0−1) + C → C = 1. Also y = x − 1 + e⁻ˣ.'],
      ['C = −1',0,'0 = −1 + C → C = +1.','vorzeichen'],
      ['C = 0',0,'Setze x = 0 in (x−1)eˣ ein: du erhältst −1.','anfangswert']]}
    ],
    fact:'Die Lösung jagt die Gerade y = x − 1 für immer und schließt die Lücke bei jedem Schritt um genau e⁻ˣ.'},

  { eqHTML:'dy/dx = 2x − y', window:{xmin:-1,xmax:3,ymin:-2.5,ymax:3.2}, x0:0, y0:0, xT:2,
    f:(x,y)=>2*x-y, sol:x=>2*x-2+2*Math.exp(-x), solHTML:'y = 2x − 2 + 2e<sup>−x</sup>',
    merk:'Gleiche Rampe, doppelter Anstieg.',
    steps:[
     {q:'Bringe in Standardform:', h:['Das −y wird +y.'],
      o:[
      ['y′ + y = 2x',1,'Hole das −y als +y rüber.'],
      ['y′ − y = 2x',0,'y′ = 2x − y → y′ + y = 2x.','vorzeichen'],
      ['y′ + 2x = y',0,'Gruppiere die y-Terme LINKS.','konzept']]},
     {q:'Integrierender Faktor:', h:['P ist der Koeffizient von y.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>2x</sup>',0,'P ist der Koeffizient von y, nicht das 2x.','konzept'],
      ['μ = e<sup>−x</sup>',0,'Standardform hat +y.','vorzeichen']]},
     {q:'Nach Multiplikation mit eˣ:', h:['Die rechte Seite wird 2x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = 2x·e<sup>x</sup>',1,'Das eˣ multipliziert die ganze rechte Seite.'],
      ['(e<sup>x</sup>y)′ = 2x',0,'Vergiss das eˣ nicht.','konzept'],
      ['(e<sup>x</sup>y)′ = e<sup>x</sup>',0,'Die rechte Seite ist 2x·eˣ.','konstante']]},
     {q:'Integriere partiell (∫2x eˣ dx):', h:['u = 2x.'],
      o:[
      ['e<sup>x</sup>y = 2(x − 1)e<sup>x</sup> + C',1,'u = 2x: ∫2x eˣ dx = 2(x−1)eˣ.'],
      ['e<sup>x</sup>y = x²e<sup>x</sup> + C',0,'eˣ integriert nicht wie eine Potenz.','potenzregel'],
      ['e<sup>x</sup>y = 2x·e<sup>x</sup> + C',0,'Partiell ergibt 2(x−1)eˣ.','konzept']]},
     {q:'Setze y(0) = 0 ein:', h:['2(−1)e⁰ = −2.'],
      o:[
      ['C = 2',1,'0 = 2(−1) + C → C = 2.'],
      ['C = −2',0,'0 = −2 + C → C = +2.','vorzeichen'],
      ['C = 0',0,'Setze x = 0 ein: du erhältst −2.','anfangswert']]}
    ],
    fact:'Die Lücke zur Rampe y = 2x − 2 schließt sich mit genau 2e⁻ˣ.'},

  { eqHTML:'dy/dx = x − y', window:{xmin:-0.5,xmax:3,ymin:-1.5,ymax:4}, x0:0, y0:2, xT:2,
    f:(x,y)=>x-y, sol:x=>x-1+3*Math.exp(-x), solHTML:'y = x − 1 + 3e<sup>−x</sup>',
    merk:'Gleiches Feld, anderer Start: nur C ändert sich.',
    steps:[
     {q:'Bringe in Standardform:', h:['+y links.'],
      o:[
      ['y′ + y = x',1,'Hole das −y als +y rüber.'],
      ['y′ − y = x',0,'Vorzeichen: es wird +y auf der linken Seite.','vorzeichen'],
      ['y′ + x = y',0,'Gruppiere die y-Terme LINKS.','konzept']]},
     {q:'Integrierender Faktor:', h:['P = 1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standardform hat +y.','vorzeichen'],
      ['μ = e<sup>x/2</sup>',0,'P ist 1.','anfangswert']]},
     {q:'Nach Multiplikation mit eˣ:', h:['Rechte Seite x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = x·e<sup>x</sup>',1,'Gleiche linke Seite wie zuvor.'],
      ['(e<sup>x</sup>y)′ = x',0,'Behalte das eˣ.','konzept'],
      ['(e<sup>x</sup>y)′ = 2e<sup>x</sup>',0,'Die rechte Seite ist x·eˣ.','anfangswert']]},
     {q:'Integriere partiell (∫x eˣ dx):', h:['(x−1)eˣ.'],
      o:[
      ['e<sup>x</sup>y = (x − 1)e<sup>x</sup> + C',1,'Dieselbe Stammfunktion wie zuvor.'],
      ['e<sup>x</sup>y = x·e<sup>x</sup> + C',0,'Partiell ergibt (x−1)eˣ.','konzept'],
      ['e<sup>x</sup>y = x²/2·e<sup>x</sup> + C',0,'eˣ integriert nicht wie eine Potenz.','potenzregel']]},
     {q:'Setze y(0) = 2 ein:', h:['2 = −1 + C.'],
      o:[
      ['C = 3',1,'2 = (0−1) + C → C = 3.'],
      ['C = −3',0,'2 = −1 + C → C = 3.','vorzeichen'],
      ['C = 1',0,'Subtrahiere: C = 2 + 1.','anfangswert']]}
    ],
    fact:'Gleiches Feld wie zuvor, anderer Abschuss: Nur C hat sich geändert — die Rampe ist Schicksal.'},

  { eqHTML:'dy/dx = 1 − x + y', window:{xmin:-1.2,xmax:1.1,ymin:-1,ymax:7}, x0:0, y0:2, xT:0.8,
    f:(x,y)=>1-x+y, sol:x=>x+2*Math.exp(x), solHTML:'y = x + 2e<sup>x</sup>',
    merk:'Negatives P: der Faktor wird e⁻ˣ.',
    steps:[
     {q:'Bringe in Standardform:', h:['Das +y wird als −y rübergeholt.'],
      o:[
      ['y′ − y = 1 − x',1,'Hole das +y mit Vorzeichenwechsel rüber.'],
      ['y′ + y = 1 − x',0,'Das y wechselt mit Vorzeichenwechsel: −y.','vorzeichen'],
      ['y′ + x = 1 + y',0,'Gruppiere die y-Terme LINKS.','konzept']]},
     {q:'Integrierender Faktor:', h:['P(x) = −1.'],
      o:[
      ['μ = e<sup>−x</sup>',1,'P(x) = −1 → μ = e⁻ˣ. Diesmal ein NEGATIVER Exponent!'],
      ['μ = e<sup>x</sup>',0,'Standardform hat −y, also P = −1.','vorzeichen'],
      ['μ = e<sup>x²/2</sup>',0,'P ist −1, nicht x.','konzept']]},
     {q:'Nach Multiplikation mit e⁻ˣ:', h:['Das e⁻ˣ multipliziert die ganze rechte Seite.'],
      o:[
      ['(e<sup>−x</sup>y)′ = (1 − x)e<sup>−x</sup>',1,'Das e⁻ˣ multipliziert die ganze rechte Seite.'],
      ['(e<sup>−x</sup>y)′ = e<sup>−x</sup>',0,'Vergiss das (1 − x) nicht.','konstante'],
      ['(e<sup>x</sup>y)′ = (1 − x)e<sup>−x</sup>',0,'Wir multiplizierten mit e⁻ˣ.','vorzeichen']]},
     {q:'Integriere (∫(1 − x)e⁻ˣ dx):', h:['Prüfe durch Ableiten von x·e⁻ˣ.'],
      o:[
      ['e<sup>−x</sup>y = x·e<sup>−x</sup> + C',1,'Prüfe durch Ableiten: (x·e⁻ˣ)′ = (1 − x)e⁻ˣ. ✓'],
      ['e<sup>−x</sup>y = (1 − x)e<sup>−x</sup> + C',0,'Leite ab: du erhältst −(2 − x)e⁻ˣ.','konzept'],
      ['e<sup>−x</sup>y = x²/2·e<sup>−x</sup> + C',0,'Partiell ergibt x·e⁻ˣ.','potenzregel']]},
     {q:'Setze y(0) = 2 ein:', h:['Links steht 0.'],
      o:[
      ['C = 2',1,'2 = 0 + C. Also y = x + 2eˣ.'],
      ['C = −2',0,'2 = 0 + C → C = 2.','vorzeichen'],
      ['C = 0',0,'Setze x = 0: links steht 0.','anfangswert']]}
    ],
    fact:'Eine aus dem Ruder laufende Rampe: Der eˣ-Term gewinnt und die Lösung entweicht nach oben — der instabile Vetter.'}
  ]},

{ id:13, ch:3, name:'Der Variable Faktor', tier:'Hochschule',
  diag:{correct:['linear'],
    why:'Das einzelne x blockiert die Trennung, aber y kommt nur in erster Potenz vor — linear. Der integrierende Faktor wird diesmal keine schlichte Exponentialfunktion.'},
  exercises:[
  { eqHTML:'dy/dx + y/x = x', window:{xmin:0.7,xmax:2.5,ymin:0,ymax:2.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>x-y/x, sol:x=>x*x/3+2/(3*x), solHTML:'y = x²/3 + 2/(3x)',
    merk:'P = 1/x ⇒ μ = x: Faktoren müssen keine Exponentialfunktionen sein.',
    steps:[
     {q:'Lies P(x) ab — den Koeffizienten von y in Standardform:', h:['P multipliziert y.'],
      o:[
      ['P(x) = 1/x',1,'Der y-Term ist (1/x)·y.'],
      ['P(x) = x',0,'P multipliziert y — die rechte Seite zählt nicht.','konzept'],
      ['P(x) = 1',0,'Der Koeffizient von y ist 1/x.','konzept']]},
     {q:'Integrierender Faktor μ = e^∫P dx:', h:['∫(1/x) dx = ln x.'],
      o:[
      ['μ = x',1,'e^(ln x) = x — ein erster nicht-exponentieller Faktor!'],
      ['μ = e<sup>x</sup>',0,'∫(1/x) dx = ln x, nicht x.','log'],
      ['μ = 1/x',0,'Exponenziere das Integral: e^(ln x) = x.','konzept']]},
     {q:'Multipliziere mit x. Die linke Seite kollabiert zu:', h:['x·y′ + y = (xy)′.'],
      o:[
      ['(xy)′ = x²',1,'x·y′ + y = (xy)′ — die Produktregel bei der Arbeit.'],
      ['(xy)′ = x',0,'x·x = x² auf der rechten Seite.','potenzregel'],
      ['(x/y)′ = x²',0,'Wir multiplizierten mit x, nicht dividiert.','konzept']]},
     {q:'Integriere:', h:['∫x² dx = x³/3.'],
      o:[
      ['xy = x³/3 + C',1,'∫x² dx = x³/3.'],
      ['xy = x² + C',0,'Potenzregel: ∫x² dx = x³/3.','potenzregel'],
      ['xy = 3x² + C',0,'Es ist x³/3.','potenzregel']]},
     {q:'Setze y(1) = 1 ein:', h:['1·1 = 1/3 + C.'],
      o:[
      ['C = 2/3',1,'1·1 = 1/3 + C → C = 2/3.'],
      ['C = 1/3',0,'1 = 1/3 + C → C = 2/3.','anfangswert'],
      ['C = 2',0,'Subtrahiere 1/3: C = 1 − 1/3.','anfangswert']]},
     {q:'Löse nach y auf:', h:['JEDER Term wird durch x geteilt.'],
      o:[
      ['y = x²/3 + 2/(3x)',1,'Dividiere JEDEN Term durch x.'],
      ['y = x²/3 + 2/3',0,'Auch der C-Term wird durch x geteilt.','konzept'],
      ['y = x³/3 + 2/3',0,'Dividiere durch x, wirf es nicht einfach weg.','konzept']]}
    ],
    fact:'P(x) = 1/x ergibt μ = x — integrierende Faktoren müssen keine Exponentialfunktionen gerader Linien sein.'},

  { eqHTML:'dy/dx − y/x = x', window:{xmin:0.5,xmax:1.8,ymin:0,ymax:5}, x0:1, y0:2, xT:1.5,
    f:(x,y)=>x+y/x, sol:x=>x*x+x, solHTML:'y = x² + x',
    merk:'P = −1/x ⇒ μ = 1/x: der Kehrwert-Faktor.',
    steps:[
     {q:'Lies P(x) ab — achte auf das Vorzeichen:', h:['Das y-Term wechselt mit MINUS.'],
      o:[
      ['P(x) = −1/x',1,'Die Gleichung ist y′ − (1/x)y = x.'],
      ['P(x) = 1/x',0,'Das y-Term wechselt mit einem MINUS.','vorzeichen'],
      ['P(x) = x',0,'P multipliziert y, nicht die rechte Seite.','konzept']]},
     {q:'Integrierender Faktor μ = e^∫(−1/x) dx:', h:['∫(−1/x) dx = −ln x.'],
      o:[
      ['μ = 1/x',1,'e^(−ln x) = 1/x — der Kehrwert-Faktor!'],
      ['μ = x',0,'Das gilt für P = +1/x. Hier ist P = −1/x.','vorzeichen'],
      ['μ = e<sup>−x</sup>',0,'∫(−1/x) dx = −ln x.','log']]},
     {q:'Multipliziere mit 1/x. Die linke Seite kollabiert zu:', h:['(1/x)y′ − y/x² = (y/x)′.'],
      o:[
      ['(y/x)′ = 1',1,'(1/x)·y′ − y/x² = (y/x)′ — und rechts x·(1/x) = 1.'],
      ['(y/x)′ = x',0,'Auch die rechte Seite wird mit 1/x multipliziert.','konzept'],
      ['(xy)′ = 1',0,'Wir multiplizierten mit 1/x, nicht x.','konzept']]},
     {q:'Integriere und setze y(1) = 2 ein:', h:['2/1 = 1 + C.'],
      o:[
      ['y/x = x + C, und C = 1',1,'2/1 = 1 + C → C = 1.'],
      ['y/x = x + C, und C = 2',0,'2 = 1 + C → C = 1.','anfangswert'],
      ['y/x = x² + C',0,'∫1 dx = x.','potenzregel']]},
     {q:'Löse nach y auf:', h:['Multipliziere die GANZE rechte Seite mit x.'],
      o:[
      ['y = x² + x',1,'Multipliziere alles mit x.'],
      ['y = x + 1',0,'Multipliziere die GANZE rechte Seite mit x.','konzept'],
      ['y = x² + 1',0,'C = 1 multipliziert auch x: +x.','konzept']]}
    ],
    fact:'Gleiche Feldfamilie, umgekehrtes Vorzeichen: μ = 1/x statt x — und die Lösung ist eine saubere Parabel.'},

  { eqHTML:'dy/dx + 2y/x = 1', window:{xmin:0.7,xmax:2.2,ymin:0,ymax:1.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>1-2*y/x, sol:x=>x/3+2/(3*x*x), solHTML:'y = x/3 + 2/(3x²)',
    merk:'μ = x² glättet die Gleichung; die Störung C/x² verblasst.',
    steps:[
     {q:'Integrierender Faktor μ = e^∫(2/x) dx:', h:['e^(2 ln x) = x².'],
      o:[
      ['μ = x²',1,'e^(2 ln x) = x².'],
      ['μ = 2x',0,'Exponenziere: e^(2 ln x) = x².','konzept'],
      ['μ = x',0,'Das gilt für P = 1/x — hier ist P = 2/x.','anfangswert']]},
     {q:'Multipliziere mit x². Die linke Seite kollabiert zu:', h:['x²y′ + 2xy = (x²y)′.'],
      o:[
      ['(x²y)′ = x²',1,'x²y′ + 2xy = (x²y)′ ✓.'],
      ['(x²y)′ = 1',0,'Auch die rechte Seite wird mit x² multipliziert.','konzept'],
      ['(x²y)′ = 2x²',0,'Keine extra 2.','konstante']]},
     {q:'Integriere:', h:['∫x² dx = x³/3.'],
      o:[
      ['x²y = x³/3 + C',1,'∫x² dx = x³/3.'],
      ['x²y = x² + C',0,'Potenzregel.','potenzregel'],
      ['x²y = 3x³ + C',0,'Es ist x³/3.','potenzregel']]},
     {q:'Setze y(1) = 1 ein:', h:['1 = 1/3 + C.'],
      o:[
      ['C = 2/3',1,'1 = 1/3 + C → C = 2/3.'],
      ['C = 1/3',0,'1 = 1/3 + C → C = 2/3.','anfangswert'],
      ['C = 2',0,'Subtrahiere die 1/3.','anfangswert']]},
     {q:'Löse nach y auf:', h:['JEDER Term durch x².'],
      o:[
      ['y = x/3 + 2/(3x²)',1,'Dividiere jeden Term durch x².'],
      ['y = x/3 + 2/3',0,'Der C-Term wird durch x² geteilt.','konzept'],
      ['y = x³/3 + 2/(3x²)',0,'Der erste Term ist x³/3 ÷ x² = x/3.','potenzregel']]}
    ],
    fact:'μ = x² zähmt die Gleichung: Jede Lösung y = x/3 + C/x² streckt sich auf die Gerade y = x/3, während die Störung C/x² verblasst.'}
  ]},

/* ===== KAPITEL 4 · BOSS-FELDER ===== */

{ id:10, ch:4, name:'Das Gauß-Tor', tier:'Abitur',
  diag:{correct:['separable','linear'],
    why:'Separierbar (x und y trennen sich) und auch linear (y′ − xy = 0). Die Trennung ist am schnellsten.'},
  exercises:[
  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:4}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>x*y, sol:x=>Math.exp(x*x/2), solHTML:'y = e<sup>x²/2</sup>',
    merk:'∫x dx = x²/2 — die ½ zu vergessen ist DIE klassische Falle.',
    steps:[
     {q:'Trenne:', h:['Das x gesellt sich zu dx rechts.'],
      o:[
      ['dy/y = x dx',1,'Das x gesellt sich zu dx auf die rechte Seite.'],
      ['dy/y = dx',0,'Das x gehört rechts zu dx.','konstante'],
      ['x dy = y dx',0,'Dividiere durch y — das x bleibt, wo es ist.','konzept']]},
     {q:'Integriere — achte auf die Potenz:', h:['∫x dx = x²/2.'],
      o:[
      ['ln|y| = x²/2 + C',1,'∫x dx = x²/2. Die ½ zu vergessen ist DIE klassische Falle.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2 — die ½ zählt.','potenzregel'],
      ['ln|y| = x + C',0,'Die rechte Seite ist x dx, nicht dx.','konzept']]},
     {q:'Exponenziere:', h:['Die ½ lebt im Exponenten.'],
      d:'Zwischenschritte: e<sup>ln|y|</sup> = e<sup>x²/2 + C</sup> = e<sup>C</sup>·e<sup>x²/2</sup> → y = C·e<sup>x²/2</sup>. Die ½ bleibt unangetastet im Exponenten.',
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'Die ½ lebt im Exponenten.'],
      ['y = C·e<sup>x²</sup>',0,'Die ½ überlebt die Exponenzierung.','potenzregel'],
      ['y = C + x²/2',0,'Exponenziere — der Logarithmus verschwindet vollständig.','log']]},
     {q:'Setze y(0) = 1 ein:', h:['e⁰ = 1.'],
      o:[
      ['C = 1',1,'1 = C·e⁰. Also y = e^(x²/2).'],
      ['C = ½',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = 0',0,'Dann wäre die Kurve flach null.','anfangswert']]},
     {q:'Verglichen mit schlichtem eˣ wächst diese Lösung …', h:['Vergleiche die Exponenten x²/2 und x.'],
      o:[
      ['Schneller — super-exponentiell. e^(x²/2) lässt eˣ im Staub zurück.',1,'Der Exponent selbst wuchs — eine ganz neue Liga von schnell.'],
      ['Langsamer — die ½ dämpft',0,'Die ½ sitzt im Exponenten eines Quadrats.','potenzregel'],
      ['Gleich schnell',0,'x²/2 überholt x für x > 2.','konzept']]}
    ],
    fact:'e^(x²/2) ist die Cousine der Glockenkurve — ihr Logarithmus ist eine Parabel. Das Feld wird steiler, je höher du kletterst.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:7.5}, x0:0, y0:2, xT:1.5,
    f:(x,y)=>x*y, sol:x=>2*Math.exp(x*x/2), solHTML:'y = 2e<sup>x²/2</sup>',
    merk:'Doppelter Start, doppelte Kurve.',
    steps:[
     {q:'Trenne:', h:['Gleiche Trennung.'],
      o:[
      ['dy/y = x dx',1,'Gleiche Trennung — die Starthöhe ändert hier nichts.'],
      ['dy/y = dx',0,'Das x gehört rechts.','konstante'],
      ['x dy = y dx',0,'Dividiere durch y.','konzept']]},
     {q:'Integriere:', h:['Die ½ der Potenzregel ist die Falle.'],
      o:[
      ['ln|y| = x²/2 + C',1,'Die ½ der Potenzregel ist die Falle.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2.','potenzregel'],
      ['ln|y| = 2x + C',0,'Die rechte Seite ist x dx.','konzept']]},
     {q:'Exponenziere:', h:['Die ½ bleibt drin.'],
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'Die ½ lebt drinnen.'],
      ['y = C·e<sup>x²</sup>',0,'Behalte die ½.','potenzregel'],
      ['y = 2C·e<sup>x²/2</sup>',0,'Die 2 entscheidet die AW, nicht diesen Schritt.','anfangswert']]},
     {q:'Setze y(0) = 2 ein:', h:['C = y(0).'],
      o:[
      ['C = 2',1,'2 = C·e⁰.'],
      ['C = 1',0,'2 = C·e⁰ = C.','anfangswert'],
      ['C = 4',0,'C kopiert den Wert.','anfangswert']]},
     {q:'Verglichen mit 2eˣ wächst diese Lösung …', h:['x²/2 schlägt schließlich jedes Vielfache von x.'],
      o:[
      ['Schneller — super-exponentiell.',1,'x²/2 überholt schließlich jedes Vielfache von x.'],
      ['Langsamer',0,'Das Quadrat im Exponenten gewinnt langfristig.','konzept'],
      ['Gleich schnell',0,'Vergleiche die Exponenten: x²/2 vs. x.','konzept']]}
    ],
    fact:'Doppelter Start, doppelte Kurve: 2e^(x²/2) ist nur ein gestrecktes Gauß-Tor.'},

  { eqHTML:'dy/dx = 2x·y', window:{xmin:-1.6,xmax:1.6,ymin:-1,ymax:5.2}, x0:0, y0:1, xT:1.2,
    f:(x,y)=>2*x*y, sol:x=>Math.exp(x*x), solHTML:'y = e<sup>x²</sup>',
    merk:'∫2x dx = x² — die 2 kürzt die ½.',
    steps:[
     {q:'Trenne:', h:['Das ganze 2x gesellt sich zu dx.'],
      o:[
      ['dy/y = 2x dx',1,'Das ganze 2x gesellt sich zu dx.'],
      ['dy/y = x dx',0,'Die rechte Seite ist 2x.','konstante'],
      ['2x dy = y dx',0,'Dividiere durch y.','konzept']]},
     {q:'Integriere:', h:['∫2x dx = x².'],
      o:[
      ['ln|y| = x² + C',1,'∫2x dx = x² — die 2 kürzt die Potenzregel-½.'],
      ['ln|y| = x²/2 + C',0,'Das ist ∫x dx — hier steht 2x.','potenzregel'],
      ['ln|y| = 2x + C',0,'Die rechte Seite ist 2x dx.','konzept']]},
     {q:'Exponenziere:', h:['Diesmal keine ½ — sie hat sich gekürzt.'],
      o:[
      ['y = C·e<sup>x²</sup>',1,'Keine ½ diesmal — sie hat sich gekürzt.'],
      ['y = C·e<sup>x²/2</sup>',0,'Die 2 kürzte die ½.','potenzregel'],
      ['y = C·2x',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = 1 ein:', h:['C = y(0).'],
      o:[
      ['C = 1',1,'1 = C·e⁰.'],
      ['C = 2',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = ½',0,'C kopiert den Wert.','anfangswert']]},
     {q:'Verglichen mit e^(x²/2) wächst diese Lösung …', h:['x² > x²/2 für x ≠ 0.'],
      o:[
      ['Schneller — e^(x²) überholt e^(x²/2).',1,'Größerer Exponent, schnelleres Wachstum.'],
      ['Langsamer',0,'x² > x²/2 für x ≠ 0.','konzept'],
      ['Gleich',0,'Die Exponenten unterscheiden sich.','konzept']]}
    ],
    fact:'e^(x²): die Cousine der Glockenkurve mit aufgedrehter Lautstärke.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-0.8,ymax:2.2}, x0:0, y0:0.5, xT:1.5,
    f:(x,y)=>x*y, sol:x=>0.5*Math.exp(x*x/2), solHTML:'y = ½e<sup>x²/2</sup>',
    merk:'Der Faktor skaliert nur — der Exponent setzt das Tempo.',
    steps:[
     {q:'Trenne:', h:['Brüche trennen sich wie ganze Zahlen.'],
      o:[
      ['dy/y = x dx',1,'Brüche trennen sich wie ganze Zahlen.'],
      ['dy/y = dx',0,'Das x gehört rechts.','konstante'],
      ['x dy = y dx',0,'Dividiere durch y.','konzept']]},
     {q:'Integriere:', h:['Die ½ ist die Falle.'],
      o:[
      ['ln|y| = x²/2 + C',1,'Die ½ ist die Falle.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2.','potenzregel'],
      ['ln|y| = x/2 + C',0,'Die rechte Seite ist x dx.','konzept']]},
     {q:'Exponenziere:', h:['Die ½ lebt drinnen.'],
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'Die ½ lebt drinnen.'],
      ['y = C·e<sup>x²</sup>',0,'Behalte die ½.','potenzregel'],
      ['y = C + x²/2',0,'Exponenziere — der Logarithmus verschwindet.','log']]},
     {q:'Setze y(0) = ½ ein:', h:['C = y(0).'],
      o:[
      ['C = ½',1,'½ = C·e⁰.'],
      ['C = 2',0,'½ = C·e⁰ — C kopiert den Wert.','anfangswert'],
      ['C = 1',0,'C ist y(0), also ½.','anfangswert']]},
     {q:'Verglichen mit e^(x²/2) wächst diese Lösung …', h:['Skalierung ändert nicht die Rate.'],
      o:[
      ['Gleich schnell — nur halb so hoch.',1,'Die Konstante skaliert nur; der Exponent setzt das Tempo.'],
      ['Halb so schnell',0,'Die Rate lebt im Exponenten, der unverändert ist.','konzept'],
      ['Doppelt so schnell',0,'Skalierung ändert nicht die Wachstumsrate.','konzept']]}
    ],
    fact:'Halber Start: gleicher super-exponentieller Charakter, bescheidener Maßstab.'},

  { eqHTML:'dy/dx = e<sup>x</sup>·y', window:{xmin:-1.5,xmax:1.3,ymin:-0.5,ymax:6}, x0:0, y0:1, xT:1,
    f:(x,y)=>Math.exp(x)*y, sol:x=>Math.exp(Math.exp(x)-1), solHTML:'y = e<sup>(eˣ − 1)</sup>',
    merk:'Exponentialfunktion einer Exponentialfunktion — der Endgegner des Wachstums.',
    steps:[
     {q:'Trenne:', h:['Das eˣ wandert mit zu dx.'],
      o:[
      ['dy/y = e<sup>x</sup> dx',1,'Das eˣ wandert mit zu dx.'],
      ['dy/y = dx',0,'Das eˣ gehört rechts.','konstante'],
      ['e<sup>x</sup> dy = y dx',0,'Dividiere durch y — eˣ bleibt rechts.','konzept']]},
     {q:'Integriere:', h:['∫eˣ dx = eˣ.'],
      o:[
      ['ln|y| = e<sup>x</sup> + C',1,'∫eˣ dx = eˣ — die Exponentialfunktion ist ihre eigene Stammfunktion.'],
      ['ln|y| = e<sup>x</sup>·x + C',0,'Keine Produktregel — schlicht eˣ.','konzept'],
      ['ln|y| = x·e<sup>x</sup> + C',0,'∫eˣ dx = eˣ, schlicht und einfach.','konzept']]},
     {q:'Exponenziere:', h:['Eine Exponentialfunktion EINER Exponentialfunktion!'],
      o:[
      ['y = C·e<sup>(eˣ)</sup>',1,'Eine Exponentialfunktion EINER Exponentialfunktion!'],
      ['y = C·e<sup>x</sup>',0,'Das eˣ bleibt im Exponenten — vereinfache es nicht weg.','konzept'],
      ['y = e<sup>x</sup> + C',0,'Nach dem Exponenzieren wird +C zu ×C.','konstante']]},
     {q:'Setze y(0) = 1 ein:', h:['e^(e⁰) = e¹ = e.'],
      o:[
      ['C = 1/e',1,'1 = C·e^(e⁰) = C·e → C = 1/e. Also y = e^(eˣ−1).'],
      ['C = 1',0,'e^(e⁰) = e¹ = e — nicht 1!','anfangswert'],
      ['C = e',0,'1 = C·e → C = 1/e.','anfangswert']]},
     {q:'Verglichen mit e^(x²/2) wächst diese Lösung …', h:['eˣ überholt jedes Polynom.'],
      o:[
      ['Schneller — eˣ schlägt x²/2 schließlich.',1,'Die Exponentialfunktion der Exponentialfunktion ist der Endgegner des Wachstums.'],
      ['Langsamer',0,'eˣ überholt jedes Polynom — auch x²/2.','konzept'],
      ['Gleich',0,'Vergleiche die Exponenten: eˣ vs. x²/2.','konzept']]}
    ],
    fact:'Eine Doppel-Exponentialfunktion: e^(eˣ−1) startet höflich bei 1, überschreitet 140 vor x = 1,8 und ist bei x = 3 über 100 Millionen.'}
  ]},

{ id:11, ch:4, name:'Die Gezeiten-Weite', tier:'Abitur',
  diag:{correct:['separable','linear'],
    why:'Der Trigonometriefaktor multipliziert y, also trennen sich die Variablen (separierbar); y′ − (trig)y = 0 ist auch linear. Trennen!'},
  exercises:[
  { eqHTML:'dy/dx = sin(x)·y', window:{xmin:-1,xmax:3.5,ymin:-1,ymax:5}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.sin(x)*y, sol:x=>Math.exp(1-Math.cos(x)), solHTML:'y = e<sup>1 − cos x</sup>',
    merk:'∫sin x dx = −cos x: das Minus ist leicht zu vergessen.',
    steps:[
     {q:'Trenne:', h:['Das sin x wandert mit zu dx.'],
      o:[
      ['dy/y = sin x dx',1,'Das sin x wandert mit zu dx.'],
      ['dy/y = cos x dx',0,'Die rechte Seite ist sin x, nicht cos x.','konzept'],
      ['sin x dy = y dx',0,'Dividiere durch y — sin x bleibt rechts.','konzept']]},
     {q:'Integriere:', h:['∫sin x dx = −cos x.'],
      o:[
      ['ln|y| = −cos x + C',1,'∫sin x dx = −cos x. Dieses Minus ist leicht zu vergessen!'],
      ['ln|y| = cos x + C',0,'∫sin x dx = −cos x.','vorzeichen'],
      ['ln|y| = sin x + C',0,'Das ist die Ableitung von sin, nicht die Stammfunktion.','konzept']]},
     {q:'Exponenziere:', h:['Der Kosinus reitet im Exponenten.'],
      o:[
      ['y = C·e<sup>−cos x</sup>',1,'Der Kosinus reitet im Exponenten.'],
      ['y = C·cos x',0,'Exponenzieren tötet den Logarithmus, nicht den Kosinus.','log'],
      ['y = C·e<sup>cos x</sup>',0,'Das Minus bleibt.','vorzeichen']]},
     {q:'Setze y(0) = 1 ein — Vorsicht, cos 0 = 1:', h:['e^(−cos 0) = e⁻¹.'],
      o:[
      ['C = e',1,'1 = C·e⁻¹ → C = e. Also y = e^(1 − cos x). Heimtückisch!'],
      ['C = 1',0,'cos 0 = 1, nicht 0 — also e^(−cos 0) = e⁻¹.','anfangswert'],
      ['C = 1/e',0,'Kehre sorgfältig um: C = 1/e⁻¹ = e.','anfangswert']]},
     {q:'Wo erreicht y sein Maximum auf [0, 2π]?', h:['Wo ist cos x = −1?'],
      o:[
      ['x = π, wo y = e² ≈ 7,4',1,'cos π = −1 → Exponent 1 − (−1) = 2.'],
      ['x = π/2',0,'cos(π/2) = 0 → y = e, nicht das Maximum.','anfangswert'],
      ['x = 2π',0,'cos 2π = 1 → y = 1, zurück zum Start.','anfangswert']]}
    ],
    fact:'Die Lösung atmet mit der Sinuswelle — Wachstum auf jeder sin x > 0-Strecke, Pause an jedem Nulldurchgang.'},

  { eqHTML:'dy/dx = cos(x)·y', window:{xmin:-1,xmax:2.6,ymin:-1,ymax:3.5}, x0:0, y0:1, xT:Math.PI/2,
    f:(x,y)=>Math.cos(x)*y, sol:x=>Math.exp(Math.sin(x)), solHTML:'y = e<sup>sin x</sup>',
    merk:'∫cos x dx = sin x.',
    steps:[
     {q:'Trenne:', h:['Das cos x wandert mit zu dx.'],
      o:[
      ['dy/y = cos x dx',1,'Das cos x wandert mit zu dx.'],
      ['dy/y = sin x dx',0,'Die rechte Seite ist cos x.','konzept'],
      ['cos x dy = y dx',0,'Dividiere durch y.','konzept']]},
     {q:'Integriere:', h:['∫cos x dx = sin x.'],
      o:[
      ['ln|y| = sin x + C',1,'∫cos x dx = sin x.'],
      ['ln|y| = −sin x + C',0,'Das ist ∫−cos x dx.','vorzeichen'],
      ['ln|y| = −cos x + C',0,'Das ist ∫sin x dx — hier steht cos x.','konzept']]},
     {q:'Exponenziere:', h:['Der Sinus reitet im Exponenten.'],
      o:[
      ['y = C·e<sup>sin x</sup>',1,'Der Sinus reitet im Exponenten.'],
      ['y = C·sin x',0,'Exponenzieren tötet den Logarithmus, nicht den Sinus.','log'],
      ['y = C·e<sup>cos x</sup>',0,'Die Stammfunktion war sin x.','konzept']]},
     {q:'Setze y(0) = 1 ein:', h:['sin 0 = 0.'],
      o:[
      ['C = 1',1,'1 = C·e^(sin 0) = C·e⁰ = C. Diesmal kein heimtückisches e!'],
      ['C = e',0,'sin 0 = 0 — der Exponent verschwindet, also C = 1.','anfangswert'],
      ['C = 0',0,'Dann wäre y ≡ 0.','anfangswert']]},
     {q:'Wo erreicht y sein Maximum auf [0, 2π]?', h:['Wo ist sin x = 1?'],
      o:[
      ['x = π/2, wo y = e',1,'sin(π/2) = 1 → Exponent 1.'],
      ['x = π',0,'sin π = 0 → y = 1.','anfangswert'],
      ['x = 2π',0,'sin 2π = 0 → y = 1.','anfangswert']]}
    ],
    fact:'cos x treibt die Gezeit: Wachstum bis π/2, Pause am Scheitel, dann Zerfall — ein atmender Exponent.'},

  { eqHTML:'dy/dx = sin(x)·y', window:{xmin:-1,xmax:3.5,ymin:-1,ymax:10}, x0:0, y0:2, xT:2,
    f:(x,y)=>Math.sin(x)*y, sol:x=>2*Math.exp(1-Math.cos(x)), solHTML:'y = 2e<sup>1 − cos x</sup>',
    merk:'Doppelte Amplitude, gleicher Rhythmus.',
    steps:[
     {q:'Trenne:', h:['Gleiche Trennung.'],
      o:[
      ['dy/y = sin x dx',1,'Gleiche Trennung — die 2 ändert hier nichts.'],
      ['dy/y = cos x dx',0,'Die rechte Seite ist sin x.','konzept'],
      ['sin x dy = y dx',0,'Dividiere durch y.','konzept']]},
     {q:'Integriere:', h:['Das Minus ist die Falle.'],
      o:[
      ['ln|y| = −cos x + C',1,'Das Minus ist die Falle.'],
      ['ln|y| = cos x + C',0,'∫sin x dx = −cos x.','vorzeichen'],
      ['ln|y| = sin x + C',0,'Das ist die Ableitung.','konzept']]},
     {q:'Exponenziere:', h:['Kosinus im Exponenten.'],
      o:[
      ['y = C·e<sup>−cos x</sup>',1,'Kosinus im Exponenten.'],
      ['y = C·cos x',0,'Der Logarithmus stirbt, nicht der Kosinus.','log'],
      ['y = 2C·e<sup>−cos x</sup>',0,'Die 2 entscheidet die AW, nicht diesen Schritt.','anfangswert']]},
     {q:'Setze y(0) = 2 ein:', h:['2 = C·e⁻¹.'],
      o:[
      ['C = 2e',1,'2 = C·e⁻¹ → C = 2e. Heimtückisch!'],
      ['C = 2',0,'cos 0 = 1, also e^(−cos 0) = e⁻¹.','anfangswert'],
      ['C = 2/e',0,'Kehre sorgfältig um: C = 2/e⁻¹ = 2e.','anfangswert']]},
     {q:'Wo erreicht y sein Maximum auf [0, 2π]?', h:['cos π = −1.'],
      o:[
      ['x = π, wo y = 2e² ≈ 14,8',1,'cos π = −1 → Exponent 2.'],
      ['x = π/2',0,'cos(π/2) = 0 → y = 2e.','anfangswert'],
      ['x = 2π',0,'Zurück zum Start: y = 2.','anfangswert']]}
    ],
    fact:'Doppelte Amplitude, gleicher Rhythmus: Die Gezeit hebt die ganze Kurve auf 2e² ≈ 14,8 am Scheitel.'},

  { eqHTML:'dy/dx = 2cos(x)·y', window:{xmin:-1,xmax:2.6,ymin:-1,ymax:8.5}, x0:0, y0:1, xT:Math.PI/2,
    f:(x,y)=>2*Math.cos(x)*y, sol:x=>Math.exp(2*Math.sin(x)), solHTML:'y = e<sup>2 sin x</sup>',
    merk:'Die 2 gehört in den Exponenten.',
    steps:[
     {q:'Trenne:', h:['Das ganze 2cos x wandert mit.'],
      o:[
      ['dy/y = 2cos x dx',1,'Das ganze 2cos x wandert mit zu dx.'],
      ['dy/y = cos x dx',0,'Die rechte Seite ist 2cos x.','konstante'],
      ['dy/y = 2 sin x dx',0,'Das ist die Ableitung, nicht der Faktor.','konzept']]},
     {q:'Integriere:', h:['∫2cos x dx = 2 sin x.'],
      o:[
      ['ln|y| = 2 sin x + C',1,'∫2cos x dx = 2 sin x.'],
      ['ln|y| = sin x + C',0,'Vergiss die 2 nicht.','konstante'],
      ['ln|y| = −2cos x + C',0,'Das ist ∫2 sin x dx.','konzept']]},
     {q:'Exponenziere:', h:['Doppelter Schwung im Exponenten.'],
      o:[
      ['y = C·e<sup>2 sin x</sup>',1,'Doppelter Schwung im Exponenten.'],
      ['y = 2C·e<sup>sin x</sup>',0,'Die 2 gehört in den Exponenten.','konzept'],
      ['y = C·e<sup>sin x</sup>',0,'Behalte die 2 im Exponenten.','konstante']]},
     {q:'Setze y(0) = 1 ein:', h:['sin 0 = 0.'],
      o:[
      ['C = 1',1,'1 = C·e⁰.'],
      ['C = 2',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = e',0,'sin 0 = 0 — kein heimtückisches e hier.','anfangswert']]},
     {q:'Wo erreicht y sein Maximum auf [0, 2π]?', h:['sin(π/2) = 1.'],
      o:[
      ['x = π/2, wo y = e² ≈ 7,4',1,'sin(π/2) = 1 → Exponent 2.'],
      ['x = π',0,'sin π = 0 → y = 1.','anfangswert'],
      ['x = π/4',0,'sin(π/4) ≈ 0,71 → y = e^1,41, nicht das Maximum.','anfangswert']]}
    ],
    fact:'Eine stärkere Gezeit: Der Exponent schwingt doppelt so weit und gipfelt bei e².'}
  ]},

{ id:12, ch:4, name:'Der Logistische Thron', tier:'Abitur',
  diag:{correct:['separable','autonomous','substitution'],
    why:'Die berühmte logistische Familie: autonom, separierbar (Partialbrüche) — und heimlich auch Bernoulli. Der Endgegner.'},
  exercises:[
  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, x0:0, y0:0.5, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+Math.exp(-x)), solHTML:'y = 1/(1 + e<sup>−x</sup>)',
    merk:'Partialbrüche: 1/(y(1−y)) = 1/y + 1/(1−y).',
    steps:[
     {q:'Trenne — das Produkt muss zuerst zerlegt werden:', h:['Beide Faktoren rutschen unter das dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Beide Faktoren rutschen unter das dy.'],
      ['dy/y = (1 − y) dx',0,'Der Faktor (1 − y) muss die LINKE Seite teilen.','konzept'],
      ['dy/(1 − y) = y dx',0,'Sowohl y als auch (1 − y) gehören nach unten.','konzept']]},
     {q:'Partialbrüche: 1/(y(1 − y)) = …', h:['Setze wieder zusammen und prüfe.'],
      o:[
      ['1/y + 1/(1 − y)',1,'Prüfe durch Zusammenführen: ((1−y) + y)/(y(1−y)) = 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Zusammengeführt: (1 − y − y)/(y(1−y)) — das ergibt nicht 1.','vorzeichen'],
      ['1/(y + 1)',0,'Das ist ein völlig anderer Nenner.','konzept']]},
     {q:'Integriere:', h:['∫1/(1−y) dy = −ln|1−y| (Kettenregel-Minus).'],
      d:'Zwischenschritte: ∫1/y dy = ln|y| und ∫1/(1−y) dy = −ln|1−y| (Substitution u = 1−y, du = −dy — daher das Minus). Zusammen: ln|y| − ln|1−y| = x + C.',
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'1/y → ln|y|; 1/(1−y) → −ln|1−y| (Kettenregel-Minus).'],
      ['ln|y| + ln|1 − y| = x + C',0,'∫1/(1−y) dy = −ln|1 − y|.','vorzeichen'],
      ['ln|y/(1 − y)| = ln C',0,'Die rechte Seite integriert zu x + C.','konzept']]},
     {q:'Exponenziere:', h:['Der Logarithmus eines Quotienten wird zum Quotienten.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'Der Logarithmus eines Quotienten wird zum Quotienten.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Logarithmen machen aus Quotienten QUOTIENTEN, keine Produkte.','log'],
      ['y = C·e<sup>x</sup>(1 − C·e<sup>x</sup>)',0,'Schritt für Schritt — exponenziere zuerst.','konzept']]},
     {q:'Stelle nach y um (oder erkenne die Standardform):', h:['Kehre den Quotienten um.'],
      d:'Zwischenschritte: y/(1−y) = Ce<sup>x</sup> → y = Ce<sup>x</sup>(1−y) = Ce<sup>x</sup> − yCe<sup>x</sup> → y(1 + Ce<sup>x</sup>) = Ce<sup>x</sup> → y = Ce<sup>x</sup>/(1+Ce<sup>x</sup>) | teile durch Ce<sup>x</sup> → y = 1/(1 + e<sup>−x</sup>/C) = 1/(1 + C′e<sup>−x</sup>).',
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'Die klassische logistische S-Kurve!'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Wachstum vorwärts braucht e⁻ˣ im Nenner.','vorzeichen'],
      ['y = C·e<sup>x</sup>/(1 − C·e<sup>x</sup>)',0,'Vorzeichenrutscher beim Umstellen.','vorzeichen']]},
     {q:'Setze y(0) = ½ ein und bestimme die Kapazitätsgrenze:', h:['½ = 1/(1+C).'],
      o:[
      ['C = 1, und y → 1 für x → ∞',1,'½ = 1/(1+C) → C = 1. Dann e⁻ˣ → 0, also y → 1. Thron gesichert! 👑'],
      ['C = 2, und y → 2',0,'½ = 1/(1+C) → C = 1; und das Plateau liegt bei y = 1.','anfangswert'],
      ['C = 1, und y → ∞',0,'e⁻ˣ verschwindet, also y → 1/(1+0) = 1.','konzept']]}
    ],
    fact:'Die logistische Kurve: langsamer Start, explosiver Mittelteil, anmutiges Plateau. Populationen, Epidemien, Gerüchte — und du hast sie gerade bezwungen.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4.5,ymin:-0.4,ymax:1.5}, x0:0, y0:0.25, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+3*Math.exp(-x)), solHTML:'y = 1/(1 + 3e<sup>−x</sup>)',
    merk:'Tieferer Start: späterer Wendepunkt, gleiches Plateau.',
    steps:[
     {q:'Trenne:', h:['Beide Faktoren unter das dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Beide Faktoren unter das dy.'],
      ['dy/y = (1 − y) dx',0,'Der Faktor (1 − y) teilt die LINKE Seite.','konzept'],
      ['dy/(1 − y) = y dx',0,'Beide Faktoren nach unten.','konzept']]},
     {q:'Partialbrüche:', h:['Wieder 1/y + 1/(1−y).'],
      o:[
      ['1/y + 1/(1 − y)',1,'Führt zusammen zu 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Baut den Zähler 1 nicht wieder auf.','vorzeichen'],
      ['1/(y − 1)',0,'Anderer Nenner.','konzept']]},
     {q:'Integriere:', h:['Kettenregel-Minus beim zweiten Logarithmus.'],
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'Kettenregel-Minus beim zweiten Logarithmus.'],
      ['ln|y| + ln|1 − y| = x + C',0,'Der zweite Term trägt ein Minus.','vorzeichen'],
      ['ln|y(1 − y)| = x + C',0,'Es ist eine Differenz von Logarithmen.','log']]},
     {q:'Exponenziere:', h:['Quotient, kein Produkt.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'Quotient, kein Produkt.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Logarithmen machen Quotienten zu Quotienten.','log'],
      ['y = C·e<sup>x</sup>',0,'Exponenziere die ganze Gleichung.','konzept']]},
     {q:'Stelle nach y um:', h:['S-Kurven-Form.'],
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'Die S-Kurven-Form.'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Wachstum vorwärts braucht e⁻ˣ.','vorzeichen'],
      ['y = 1 − C·e<sup>−x</sup>',0,'Das ist die Gleichgewichtsform aus dem linearen Kapitel — die Logistische stellt zu einem Quotienten um.','konzept']]},
     {q:'Setze y(0) = ¼ ein, dann die Kapazitätsgrenze:', h:['¼ = 1/(1+C).'],
      o:[
      ['C = 3, und y → 1',1,'¼ = 1/(1+C) → 1+C = 4 → C = 3.'],
      ['C = 4, und y → 1',0,'¼ = 1/(1+C) → C = 3.','anfangswert'],
      ['C = ¾, und y → ¾',0,'Kehre zuerst beide Seiten um: C = 3.','anfangswert']]}
    ],
    fact:'Ein langsamerer Start (¼): Die S-Kurve braucht länger bis zum Wendepunkt, aber der Thron bei y = 1 wartet.'},

  { eqHTML:'dy/dx = y(2 − y)', window:{xmin:-2.5,xmax:3.5,ymin:-0.5,ymax:2.6}, x0:0, y0:1, xT:2,
    f:(x,y)=>y*(2-y), sol:x=>2/(1+Math.exp(-2*x)), solHTML:'y = 2/(1 + e<sup>−2x</sup>)',
    merk:'Kapazität 2, Tempo 2.',
    steps:[
     {q:'Trenne:', h:['Beide Faktoren unter das dy.'],
      o:[
      ['dy / (y(2 − y)) = dx',1,'Beide Faktoren unter das dy.'],
      ['dy/y = (2 − y) dx',0,'Der Faktor (2 − y) teilt die LINKE Seite.','konzept'],
      ['dy/(2 − y) = y dx',0,'Beide Faktoren nach unten.','konzept']]},
     {q:'Partialbrüche: 1/(y(2 − y)) = …', h:['Prüfe durch Zusammenführen.'],
      o:[
      ['1/(2y) + 1/(2(2 − y))',1,'Prüfe: (2−y+y)/(2y(2−y)) = 1/(y(2−y)). ✓'],
      ['1/y + 1/(2 − y)',0,'Führt zusammen zu 2/(y(2−y)) — um den Faktor 2 daneben.','konstante'],
      ['1/(y + 2)',0,'Anderer Nenner.','konzept']]},
     {q:'Integriere:', h:['Die ½ kommen von den Partialbrüchen.'],
      o:[
      ['½ln|y| − ½ln|2 − y| = x + C',1,'Die ½ stammen aus den Partialbrüchen.'],
      ['½ln|y| + ½ln|2 − y| = x + C',0,'Der zweite Term trägt ein Minus.','vorzeichen'],
      ['ln|y| − ln|2 − y| = x + C',0,'Vergiss die ½ der Brüche nicht.','konstante']]},
     {q:'Multipliziere mit 2, dann exponenziere:', h:['ln|y/(2−y)| = 2x + C.'],
      o:[
      ['y/(2 − y) = C·e<sup>2x</sup>',1,'ln|y/(2−y)| = 2x + C → Quotient = Ce²ˣ.'],
      ['y/(2 − y) = C·e<sup>x</sup>',0,'Nach Multiplikation mit 2 ist die rechte Seite 2x.','konstante'],
      ['y(2 − y) = C·e<sup>2x</sup>',0,'Quotient, kein Produkt.','log']]},
     {q:'Stelle nach y um:', h:['Kapazität 2.'],
      o:[
      ['y = 2/(1 + C·e<sup>−2x</sup>)',1,'Kapazität 2, Tempo 2 — die S-Kurven-Form.'],
      ['y = 1/(1 + C·e<sup>−2x</sup>)',0,'Die Kapazität ist hier 2, nicht 1.','anfangswert'],
      ['y = 2/(1 + C·e<sup>2x</sup>)',0,'Wachstum vorwärts braucht die zerfallende Exponentialfunktion.','vorzeichen']]},
     {q:'Setze y(0) = 1 ein, dann die Kapazitätsgrenze:', h:['1 = 2/(1+C).'],
      o:[
      ['C = 1, und y → 2',1,'1 = 2/(1+C) → C = 1. Der Thron steht bei y = 2.'],
      ['C = 2, und y → 2',0,'1 = 2/(1+C) → C = 1.','anfangswert'],
      ['C = 1, und y → 1',0,'Das Plateau entspricht der Kapazität: 2.','anfangswert']]}
    ],
    fact:'Ein höheres Königreich: Kapazitätsgrenze 2, und die Annäherung läuft mit doppelter Geschwindigkeit (e⁻²ˣ).'},

  { eqHTML:'dy/dx = 2y(1 − y)', window:{xmin:-2.5,xmax:3,ymin:-0.4,ymax:1.5}, x0:0, y0:0.5, xT:2,
    f:(x,y)=>2*y*(1-y), sol:x=>1/(1+Math.exp(-2*x)), solHTML:'y = 1/(1 + e<sup>−2x</sup>)',
    merk:'Gleiche Kapazität, steilerer Anstieg.',
    steps:[
     {q:'Trenne:', h:['Die 2 muss mit rüber.'],
      o:[
      ['dy / (y(1 − y)) = 2 dx',1,'Die 2 muss mit rüberkommen.'],
      ['dy / (y(1 − y)) = dx',0,'Vergiss die 2 nicht.','konstante'],
      ['dy/y = 2(1 − y) dx',0,'Das Produkt teilt die LINKE Seite.','konzept']]},
     {q:'Partialbrüche:', h:['Gleiche Zerlegung wie die klassische Logistische.'],
      o:[
      ['1/y + 1/(1 − y)',1,'Gleiche Zerlegung wie die klassische logistische Gleichung.'],
      ['1/y − 1/(1 − y)',0,'Baut die 1 nicht wieder auf.','vorzeichen'],
      ['2/y + 2/(1 − y)',0,'Die 2 bleibt rechts bei dx.','konstante']]},
     {q:'Integriere:', h:['Die rechte Seite integriert zu 2x.'],
      o:[
      ['ln|y| − ln|1 − y| = 2x + C',1,'Die rechte Seite integriert zu 2x.'],
      ['ln|y| − ln|1 − y| = x + C',0,'Die 2 verdoppelt die rechte Seite.','konstante'],
      ['ln|y| + ln|1 − y| = 2x + C',0,'Der zweite Logarithmus trägt ein Minus.','vorzeichen']]},
     {q:'Exponenziere:', h:['Quotient = Ce²ˣ.'],
      o:[
      ['y/(1 − y) = C·e<sup>2x</sup>',1,'Quotient gleich Ce²ˣ.'],
      ['y/(1 − y) = C·e<sup>x</sup>',0,'Die rechte Seite war 2x.','konstante'],
      ['y(1 − y) = C·e<sup>2x</sup>',0,'Quotient, kein Produkt.','log']]},
     {q:'Stelle nach y um:', h:['Gleiche Kapazität.'],
      o:[
      ['y = 1/(1 + C·e<sup>−2x</sup>)',1,'Gleiche Kapazität, steilerer Aufstieg.'],
      ['y = 1/(1 + C·e<sup>−x</sup>)',0,'Der Exponent läuft mit 2x.','konstante'],
      ['y = 2/(1 + C·e<sup>−2x</sup>)',0,'Die Kapazität bleibt 1.','anfangswert']]},
     {q:'Setze y(0) = ½ ein:', h:['½ = 1/(1+C).'],
      o:[
      ['C = 1 — und die S-Kurve ist doppelt so steil',1,'½ = 1/(1+C) → C = 1.'],
      ['C = 2',0,'½ = 1/(1+C) → C = 1.','anfangswert'],
      ['C = ½',0,'Kehre zuerst beide Seiten um.','anfangswert']]}
    ],
    fact:'Doppeltempo-Logistik: gleiche Kapazität, steilerer Wendepunkt — die klassische Epidemie-Kurve.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:3.5,ymin:-0.3,ymax:1.4}, x0:0, y0:0.75, xT:2,
    f:(x,y)=>y*(1-y), sol:x=>3/(3+Math.exp(-x)), solHTML:'y = 3/(3 + e<sup>−x</sup>)',
    merk:'Über dem Wendepunkt starten: kein Drama, nur Gleiten.',
    steps:[
     {q:'Trenne:', h:['Beide Faktoren unter das dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Beide Faktoren unter das dy.'],
      ['dy/y = (1 − y) dx',0,'Der Faktor (1 − y) teilt die LINKE Seite.','konzept'],
      ['dy/(1 − y) = y dx',0,'Beide Faktoren nach unten.','konzept']]},
     {q:'Partialbrüche:', h:['Wieder 1/y + 1/(1−y).'],
      o:[
      ['1/y + 1/(1 − y)',1,'Führt zusammen zu 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Baut die 1 nicht wieder auf.','vorzeichen'],
      ['1/(y + 1)',0,'Anderer Nenner.','konzept']]},
     {q:'Integriere:', h:['Kettenregel-Minus.'],
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'Kettenregel-Minus beim zweiten Logarithmus.'],
      ['ln|y| + ln|1 − y| = x + C',0,'Der zweite Term trägt ein Minus.','vorzeichen'],
      ['ln|y(1 − y)| = x + C',0,'Es ist eine Differenz von Logarithmen.','log']]},
     {q:'Exponenziere:', h:['Quotient.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'Quotientenform.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Quotient, kein Produkt.','log'],
      ['y = C·e<sup>x</sup>(1 − y)',0,'Exponenziere die ganze linke Seite.','konzept']]},
     {q:'Stelle nach y um:', h:['S-Kurven-Form.'],
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'Die S-Kurven-Form.'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Wachstum vorwärts braucht e⁻ˣ.','vorzeichen'],
      ['y = C·e<sup>x</sup> − 1',0,'Stelle den Quotienten sauber um.','konzept']]},
     {q:'Setze y(0) = ¾ ein:', h:['¾ = 1/(1+C).'],
      o:[
      ['C = ⅓',1,'¾ = 1/(1+C) → 1+C = 4/3 → C = ⅓.'],
      ['C = ¾',0,'Kehre zuerst beide Seiten um: 1+C = 4/3.','anfangswert'],
      ['C = 4/3',0,'Das ist 1+C, nicht C.','anfangswert']]}
    ],
    fact:'Über dem Mittelpunkt gestartet: kein dramatischer Wendepunkt — ein anmutiger Gleitflug zur Krone.'}
  ]},

{ id:18, ch:4, name:'Das Orakel-Feld', hideEq:true, tier:'Abitur',
  exercises:[
  { eqHTML:'dy/dx = 1 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>1-y, sol:x=>1+2*Math.exp(-x), solHTML:'y = 1 + 2e<sup>−x</sup>',
    merk:'Gleichgewicht, Stabilität und Autonomie — alles am Feld ablesbar.',
    steps:[
     {q:'Diesmal keine Gleichung — LIES das Feld. Wo kippen die Pfeile von aufwärts zu abwärts?', h:['Suche die Höhe, in der die Pfeile waagerecht werden.'],
      o:[
      ['y = 1',1,'Darüber zeigen die Pfeile nach unten, darunter nach oben — das Gleichgewicht.'],
      ['y = 0',0,'Unter y = 0 zeigen die Pfeile noch nach oben — der Umschlag liegt höher.','konzept'],
      ['y = 3',0,'Das ist nur der Start der Spur.','anfangswert']]},
     {q:'Ist dieses Feld autonom (unabhängig von x)?', h:['Vergleiche zwei Spalten.'],
      o:[
      ['Ja — jede Pfeilspalte sieht identisch aus',1,'Das Muster wiederholt sich von links nach rechts: Nur y zählt.'],
      ['Nein — die Pfeile ändern sich mit wachsendem x',0,'Schielen horizontal: Nichts ändert sich.','konzept'],
      ['Ohne Gleichung nicht zu erkennen',0,'Vergleiche beliebige zwei Spalten — sie stimmen überein.','konzept']]},
     {q:'Über y = 1 zeigen die Pfeile nach unten; darunter nach oben. Das Gleichgewicht ist:', h:['Wohin zeigen die Pfeile?'],
      o:[
      ['Stabil — ein Magnet',1,'Die Pfeile zeigen von beiden Seiten DARAUF zu.'],
      ['Instabil — ein Messerschneiden',0,'Die Pfeile zeigen darauf zu, nicht davon weg.','konzept'],
      ['Halbstabil',0,'Halbstabil bräuchte beide Seiten in dieselbe Richtung — hier konvergieren sie.','konzept']]}
    ],
    fact:'Du hast gerade eine Differentialgleichung von ihrem Feld abgelesen: Gleichgewicht, Stabilität, Autonomie — alles ohne ein einziges Symbol.'},

  { eqHTML:'dy/dx = y − 1', window:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>y-1, sol:x=>1-2*Math.exp(x), solHTML:'y = 1 − 2e<sup>x</sup>',
    merk:'Gleiche Höhe, entgegengesetzte Persönlichkeit.',
    steps:[
     {q:'Lies das Feld: Wo liegt das Gleichgewicht?', h:['Wo werden die Pfeile waagerecht?'],
      o:[
      ['y = 1',1,'Die Pfeile kippen dort — aber achte auf die RICHTUNG.'],
      ['y = −1',0,'Das ist die Starthöhe.','anfangswert'],
      ['y = 0',0,'Bei y = 0 zeigen die Pfeile nach unten — kein Umschlag.','konzept']]},
     {q:'Unter y = 1 zeigen die Pfeile nach UNTEN, darüber nach OBEN. Klassifiziere:', h:['Wohin zeigt der Fluss?'],
      o:[
      ['Instabil — Pfeile zeigen WEG von y = 1',1,'Ein Messerschneiden: Alles rutscht herunter.'],
      ['Stabil',0,'Stabil bräuchte Pfeile, die von beiden Seiten darauf zeigen.','konzept'],
      ['Halbstabil',0,'Die beiden Seiten sind sich uneinig — das ist instabil, nicht halb.','konzept']]},
     {q:'Die Spur startet bei y = −1, unter dem Gleichgewicht. Sage ihre Zukunft voraus:', h:['Wohin zeigt der Fluss unter y = 1?'],
      o:[
      ['Stürzt ab, weg von y = 1, immer schneller',1,'Das Feld beschleunigt, je tiefer y fällt — Instabilität in Aktion.'],
      ['Steigt auf Richtung y = 1',0,'Unter y = 1 zeigen die Pfeile nach UNTEN.','konzept'],
      ['Bleibt flach',0,'Nur AUF dem Gleichgewicht ist das Feld flach.','konzept']]}
    ],
    fact:'Gleiches Gleichgewicht wie im letzten Feld, entgegengesetzte Persönlichkeit — die Pfeilrichtungen sind alles.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, x0:0, y0:0.5, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+Math.exp(-x)), solHTML:'y = 1/(1 + e<sup>−x</sup>)',
    merk:'Zwei Gleichgewichte: eines stabil, eines instabil.',
    steps:[
     {q:'Lies das Feld: Wie viele Gleichgewichte (Pfeil-Umschlaglinien) gibt es?', h:['Scanne jede Höhe.'],
      o:[
      ['Zwei — bei y = 0 und y = 1',1,'Beide Linien zeigen einen Umschlag der Pfeilrichtung.'],
      ['Eins — bei y = 1',0,'Schau nochmal nahe der x-Achse: Auch dort kippen die Pfeile.','konzept'],
      ['Keines',0,'Scanne jede Höhe — zwei Umschläge.','konzept']]},
     {q:'Zwischen 0 und 1 zeigen die Pfeile nach oben; unter 0 und über 1 nach unten. Welche Gleichgewichte sind stabil?', h:['Wohin konvergiert der Fluss?'],
      o:[
      ['y = 1 stabil, y = 0 instabil',1,'Die Pfeile konvergieren von beiden Seiten auf 1 und divergieren von 0.'],
      ['Beide stabil',0,'Unter y = 0 zeigen die Pfeile nach UNTEN — weg von 0.','konzept'],
      ['y = 0 stabil, y = 1 instabil',0,'Prüfe dazwischen: Die Pfeile zeigen AUFWÄRTS Richtung 1, nicht davon weg.','konzept']]},
     {q:'Die Spur startet bei y = 0,5, zwischen den Gleichgewichten. Sage ihre Form voraus:', h:['Wohin fließt es?'],
      o:[
      ['Eine S-Kurve, die auf y = 1 steigt',1,'Langsamer Start, steile Mitte, anmutiges Plateau — die Logistische.'],
      ['Eine Gerade zu y = 1',0,'Das Feld ist nahe beiden Gleichgewichten flach — die Kurve biegt.','konzept'],
      ['Ein Sturz zu y = 0',0,'Zwischen 0 und 1 zeigen die Pfeile nach OBEN.','konzept']]}
    ],
    fact:'Zwei Gleichgewichte, eines stabil: Das Feld selbst erzählte dir die logistische Geschichte, noch vor jeder Algebra.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:4}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>x*y, sol:x=>Math.exp(x*x/2), solHTML:'y = e<sup>x²/2</sup>',
    merk:'Vorzeichen von xy: Quadrantendiagnose.',
    steps:[
     {q:'Lies das Feld: In welchen Quadranten zeigen die Pfeile nach oben?', h:['Das Vorzeichen von x·y prüfen.'],
      o:[
      ['Erster und dritter Quadrant (x und y gleiches Vorzeichen)',1,'Dort ist x·y > 0 — Aufwärtsfluss.'],
      ['Zweiter und vierter Quadrant',0,'Dort ist x·y < 0 — Abwärtsfluss.','vorzeichen'],
      ['Überall',0,'Nur wo x·y > 0.','konzept']]},
     {q:'Ist dieses Feld autonom?', h:['Ändern sich die Spalten mit x?'],
      o:[
      ['Nein — links zeigen die Pfeile nach unten, rechts nach oben',1,'Das Vorzeichen von x zählt: kein autonomes Feld.'],
      ['Ja',0,'Vergleiche die Spalten links und rechts der y-Achse — sie unterscheiden sich.','konzept'],
      ['Nicht erkennbar',0,'Verfolge eine horizontale Linie — die Pfeile drehen.','konzept']]},
     {q:'Die Spur startet bei (0, 1) und läuft nach rechts. Sage ihre Zukunft voraus:', h:['Rechts von null: x·y > 0.'],
      o:[
      ['Sie beschleunigt nach oben — super-exponentielles Wachstum',1,'Je weiter rechts, desto steiler: e^(x²/2).'],
      ['Sie fällt zurück auf y = 0',0,'Rechts von null zeigt das Feld nach oben.','konzept'],
      ['Sie bleibt konstant',0,'Nur auf y = 0 ist das Feld flach.','konzept']]}
    ],
    fact:'Quadranten lesen: Das Vorzeichen von xy verrät die Flussrichtung — eine der wichtigsten Richtungsfeld-Fertigkeiten des Abiturs.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-2.6,xmax:2.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=4-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − x²)',
    merk:'Rotierendes Feld = geschlossene Kurven.',
    steps:[
     {q:'Lies das Feld: Ist es autonom?', h:['Vergleiche Spalten.'],
      o:[
      ['Nein — die Spalten ändern sich deutlich mit x',1,'Links der Achse neigen sich die Pfeile in die eine, rechts in die andere Richtung: x zählt.'],
      ['Ja',0,'Vergleiche die Spalten ganz links und ganz rechts — sie unterscheiden sich.','konzept'],
      ['Unentscheidbar',0,'Verfolge eine horizontale Linie — die Pfeile rotieren.','konzept']]},
     {q:'Die Pfeile scheinen um den Ursprung zu rotieren. Die Lösungskurven sind höchstwahrscheinlich:', h:['Was zeichnet ein rotierendes Feld?'],
      o:[
      ['Zurückgebogene Bögen — Kreise um den Ursprung',1,'Ein rotierendes Feld zeichnet geschlossene Kurven.'],
      ['Gerade Strahlen nach außen',0,'Nichts zeigt radial — das Feld wirbelt.','konzept'],
      ['Exponentielle Ausbrüche',0,'Die Pfeile fächern nicht auf; sie drehen.','konzept']]}
    ],
    fact:'Ein rotierendes Feld bedeutet geschlossene Bahnen — kein Gleichgewicht irgendwo, nur ewige Zirkulation.'}
  ]},

{ id:19, ch:4, name:'Der Eindeutigkeits-Riss', tier:'Hochschule',
  diag:{correct:['separable','autonomous'],
    why:'Separierbar und autonom — aber Achtung bei y = 0: Dort benimmt sich das Feld schlecht, und Existenz oder Eindeutigkeit können scheitern.'},
  exercises:[
  { eqHTML:'dy/dx = √y', window:{xmin:0,xmax:2.5,ymin:-0.5,ymax:1.8}, x0:0, y0:0, xT:2, nonUnique:true,
    f:(x,y)=> y<0?NaN:Math.sqrt(y), sol:x=>x*x/4, solHTML:'y = x²/4',
    merk:'Picard–Lindelöf braucht eine BESCHRÄNKTE y-Ableitung von f.',
    steps:[
     {q:'Eindeutigkeit braucht eine beschränkte Ableitung ∂f/∂y. Für f = √y: Ist ∂f/∂y = 1/(2√y) stetig bei y = 0?', h:['Was tut 1/(2√y) bei y → 0?'],
      o:[
      ['Nein — es explodiert bei y = 0. Eindeutigkeit ist dort NICHT garantiert',1,'Picard–Lindelöf braucht eine beschränkte y-Ableitung.'],
      ['Ja — √y ist überall stetig',0,'f selbst ist stetig, aber seine y-ABLEITUNG explodiert bei 0.','konzept'],
      ['Eindeutigkeit hängt nie von Ableitungen ab',0,'Der Satz braucht genau diese beschränkte Ableitung — das ganze Kleingedruckte.','konzept']]},
     {q:'Wie viele Lösungen gehen durch (0, 0)?', h:['Prüfe y ≡ 0 und y = x²/4.'],
      o:[
      ['Unendlich viele: y ≡ 0, y = x²/4 und jede verzögerte Verknüpfung der beiden',1,'Warte so lange auf der Achse, wie du willst, und löse dich dann ab.'],
      ['Genau eine',0,'Sowohl y ≡ 0 als auch y = x²/4 erfüllen die DGL und die AW.','konzept'],
      ['Keine',0,'y ≡ 0 funktioniert offensichtlich.','konzept']]},
     {q:'Trenne und löse, um den nicht-trivialen Ast zu finden (dy/√y = dx):', h:['∫dy/√y = 2√y.'],
      o:[
      ['2√y = x + C, also y = x²/4 (mit C = 0)',1,'∫dy/√y = 2√y — dann quadrieren.'],
      ['y = x²/2 + C',0,'∫dy/√y = 2√y — quadriere das Ergebnis, wirf es nicht weg.','potenzregel'],
      ['y = √x + C',0,'2√y = x + C → quadriere beide Seiten.','konzept']]}
    ],
    fact:'Bei y = 0 ist die y-Ableitung des Feldes unendlich — Lösungen können sich von y ≡ 0 lösen, wann immer sie wollen. Eindeutigkeit ist ein Privileg, kein Recht.'},

  { eqHTML:'dy/dx = 1/y', window:{xmin:-0.4,xmax:2.5,ymin:-0.5,ymax:2.6}, x0:0, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:1/y, sol:x=>Math.sqrt(2*x+1), solHTML:'y = √(2x + 1)',
    merk:'Wo das Feld undefiniert ist, gibt es keine Existenz.',
    steps:[
     {q:'Wo ist dieses Feld undefiniert?', h:['Division durch …?'],
      o:[
      ['y = 0 — Division durch Null',1,'Das Feld hat auf der x-Achse keine Pfeile.'],
      ['x = 0',0,'Nur y steht im Nenner.','konzept'],
      ['Überall — es ist keine Funktion',0,'Abseits von y = 0 ist alles bestens.','konzept']]},
     {q:'Kann eine Lösung jemals y = 0 kreuzen?', h:['Welche Steigung bräuchte sie dort?'],
      o:[
      ['Nein — das Feld existiert dort nicht; Lösungen sind auf eine Seite gefangen',1,'Ein Kreuzen bräuchte eine Steigung bei y = 0 — die gibt es nicht.'],
      ['Ja, mit einer scharfen Ecke',0,'Keine Ableitung am Kreuzungspunkt — keine Lösung.','konzept'],
      ['Ja, glatt',0,'Ein Kreuzen bräuchte y′ bei y = 0 — undefiniert.','konzept']]},
     {q:'Was wäre, wenn die AW y(0) = 0 wäre?', h:['Existiert dort ein Pfeil?'],
      o:[
      ['Keine Lösung existiert — das Feld hat bei y = 0 keinen Pfeil',1,'Die Existenz scheitert zuerst: Es gibt nichts, dem man von (0, 0) aus folgen könnte.'],
      ['Genau eine Lösung',0,'Eindeutigkeit kommt gar nicht auf — die Existenz selbst scheitert bei y = 0.','konzept'],
      ['Unendlich viele Lösungen',0,'Das passiert, wenn Existenz gilt, aber Eindeutigkeit scheitert (wie bei √y). Hier gibt es gar keinen Pfeil.','konzept']]},
     {q:'Trenne und löse (y(0) = 1):', h:['Multipliziere mit y.'],
      o:[
      ['y dy = dx → y²/2 = x + C → y = √(2x + 1)',1,'C = ½; der positive Ast kommt von der AW.'],
      ['dy/y = dx → y = eˣ',0,'Multipliziere mit y — das y kommt nach oben.','konzept'],
      ['y = √(x + 1)',0,'y²/2 = x + ½ → y² = 2x + 1.','potenzregel']]}
    ],
    fact:'Lösungen leben exakt dort, wo das Feld lebt: y = √(2x+1) wird bei (−½, 0) geboren und stirbt, falls sie je zurückkehrt.'},

  { eqHTML:'dy/dx = 3y<sup>2/3</sup>', window:{xmin:0,xmax:1.8,ymin:-0.5,ymax:4}, x0:0, y0:0, xT:1.5, nonUnique:true,
    f:(x,y)=>3*Math.cbrt(y*y), sol:x=>x*x*x, solHTML:'y = x³',
    merk:'Zu flaches Feld bei y = 0: Lösungen ununterscheidbar.',
    steps:[
     {q:'Prüfe ∂f/∂y = 2y<sup>−1/3</sup> bei y = 0:', h:['Negative Potenzen bei Null.'],
      o:[
      ['Es explodiert — Eindeutigkeit kann scheitern',1,'y⁻¹ᐟ³ → ∞ für y → 0.'],
      ['Es ist null — völlig harmlos',0,'Negative Potenzen explodieren bei null.','konzept'],
      ['Es ist stetig',0,'y⁻¹ᐟ³ hat bei 0 eine vertikale Asymptote.','konzept']]},
     {q:'Trenne (dy/y<sup>2/3</sup> = 3 dx) und integriere:', h:['∫y⁻²ᐟ³ dy = 3y¹ᐟ³.'],
      o:[
      ['3y<sup>1/3</sup> = 3x + C → y<sup>1/3</sup> = x + C′',1,'∫y⁻²ᐟ³ dy = 3y¹ᐟ³ — die 3en kürzen sich.'],
      ['y<sup>1/3</sup> = 3x + C',0,'Die linke Seite integriert zu 3y¹ᐟ³ — dividiere durch 3.','potenzregel'],
      ['ln|y| = 3x + C',0,'Nur dy/y ergibt einen Logarithmus.','log']]},
     {q:'Setze y(0) = 0 ein und löse:', h:['0 = 0 + C′.'],
      o:[
      ['C′ = 0, also y = x³',1,'0 = 0 + C′ → C′ = 0.'],
      ['y = x³ + 1',0,'0 = 0 + C′ → C′ = 0.','anfangswert'],
      ['y = (x + 1)³',0,'C′ = 0 — keine Verschiebung.','anfangswert']]},
     {q:'Aber y ≡ 0 erfüllt ebenfalls die DGL und die AW. Durch (0,0) gehen:', h:['Verzögerte Abflüge.'],
      o:[
      ['Unendlich viele — y = 0 eine Weile, dann (x − c)³',1,'Für jede Wartezeit c ≥ 0 gibt es eine Verknüpfung.'],
      ['Genau zwei',0,'Für jede Wartezeit gibt es eine weitere.','konzept'],
      ['Genau eine',0,'y ≡ 0 und y = x³ sind schon zwei.','konzept']]}
    ],
    fact:'y = x³ und y ≡ 0 durch denselben Punkt — das Feld ist bei y = 0 zu flach, um sie zu unterscheiden.'}
  ]},

{ id:26, ch:4, name:'Die Ernte', tier:'Hochschule',
  diag:{correct:['separable','autonomous'],
    why:'Logistisch mit Abgabe — autonom und separierbar, aber die Gleichgewichte verschieben sich mit wachsender Ernte. Beobachte sie kollidieren.'},
  exercises:[
  { eqHTML:'dy/dx = y(1 − y) − 3/16', window:{xmin:-0.5,xmax:8,ymin:-0.05,ymax:1.05}, x0:0, y0:0.5, xT:6,
    f:(x,y)=>y*(1-y)-3/16, sol:x=>(1+3*Math.exp(x/2))/(4*(1+Math.exp(x/2))), solHTML:'y = (1 + 3e<sup>x/2</sup>) / (4(1 + e<sup>x/2</sup>))',
    merk:'Nachhaltige Ernte: h < ¼ lässt ein stabiles Gleichgewicht.',
    steps:[
     {q:'Finde die Gleichgewichte — wo gilt y(1−y) = 3/16?', h:['Löse die quadratische Gleichung.'],
      o:[
      ['y = ¼ und y = ¾',1,'y² − y + 3/16 = 0 → y = (1 ± ½)/2.'],
      ['Nur y = ½',0,'Das ist die kritische Ernte — hier gibt es zwei.','anfangswert'],
      ['Keines',0,'Die Diskriminante 1 − 4(3/16) = ¼ > 0 — zwei Wurzeln.','konzept']]},
     {q:'Zwischen ¼ und ¾: Ist y(1−y) größer oder kleiner als 3/16?', h:['Prüfe bei y = ½.'],
      o:[
      ['Größer — die Pfeile zeigen zwischen den Gleichgewichten NACH OBEN',1,'y(1−y) gipfelt bei ¼ > 3/16 in der Mitte des Intervalls.'],
      ['Kleiner — Pfeile nach unten',0,'Bei y = ½: y(1−y) = ¼ > 3/16 — aufwärts!','konzept'],
      ['Gleich — Pfeile flach',0,'Nur BEI ¼ und ¾ ist das Feld flach.','konzept']]},
     {q:'Also ist das Stabilitätsbild:', h:['Zwischen ihnen: aufwärts.'],
      o:[
      ['¼ instabil, ¾ stabil',1,'Dazwischen aufwärts, außen abwärts — das klassische Paar.'],
      ['Beide stabil',0,'Zwischen ihnen zeigen die Pfeile nach oben — ¼ stößt ab.','konzept'],
      ['Beide instabil',0,'Über ¾ zeigen die Pfeile nach unten — ¾ zieht an.','konzept']]},
     {q:'Start bei y(0) = ½ (zwischen den Gleichgewichten): Die Population …', h:['Wohin fließt es?'],
      o:[
      ['Steigt Richtung ¾ — der nachhaltige Ertrag',1,'Die Ernte ist überlebbar: Etabliere dich bei ¾, Ertrag 3/16 für immer.'],
      ['Fällt auf ¼ und stürzt ab',0,'Zwischen den Gleichgewichten zeigt das Feld nach OBEN.','konzept'],
      ['Bleibt bei ½',0,'Bei y = ½ ist das Feld NICHT flach: ¼ − 3/16 = 1/16 > 0.','konzept']]},
     {q:'Erhöhe die Ernte auf exakt h = ¼. Die beiden Gleichgewichte würden …', h:['Die Diskriminante schrumpft.'],
      o:[
      ['Zu einem halbstabilen Punkt bei y = ½ verschmelzen',1,'Das Messerschneiden — die nächste Übung.'],
      ['Getrennt bleiben',0,'Die Lücke zwischen ihnen schrumpft mit wachsendem h.','konzept'],
      ['Komplett verschwinden',0,'Sie verschwinden erst für h > ¼ — bei genau ¼ berühren sie sich.','konzept']]}
    ],
    fact:'Nachhaltige Ernte: Jedes h < ¼ lässt ein stabiles Gleichgewicht über ½ — die Population siedelt sich dort an und der Ertrag läuft für immer.'},

  { eqHTML:'dy/dx = y(1 − y) − ¼', window:{xmin:-1,xmax:16,ymin:0.42,ymax:0.7}, x0:0, y0:0.6, xT:15,
    f:(x,y)=>y*(1-y)-0.25, sol:x=>0.5+1/(x+10), solHTML:'y = ½ + 1/(x + 10)',
    merk:'Kritische Ernte: Doppelwurzel, halbstabil.',
    steps:[
     {q:'Gleichgewichte von y′ = y(1−y) − ¼:', h:['Diskriminante prüfen.'],
      o:[
      ['Genau eines: y = ½ (eine Doppelwurzel)',1,'y² − y + ¼ = (y − ½)².'],
      ['Zwei: ¼ und ¾',0,'Das war h = 3/16.','anfangswert'],
      ['Keines',0,'Keins passiert nur für h > ¼.','konzept']]},
     {q:'Faktorisiere: y′ = −(y − ½)². Das Vorzeichen von y′:', h:['Ein perfektes Quadrat wechselt nie das Vorzeichen.'],
      o:[
      ['Negativ auf BEIDEN Seiten von ½ — immer abwärts',1,'Ein perfektes Quadrat wechselt nie das Vorzeichen.'],
      ['Positiv unterhalb, negativ oberhalb',0,'Das würde ½ stabil machen — aber −(y−½)² ≤ 0 überall.','konzept'],
      ['Positiv auf beiden Seiten',0,'−(y−½)² ≤ 0 überall.','konzept']]},
     {q:'Also ist y = ½:', h:['Von oben: Annäherung. Von unten: Abstoßung.'],
      o:[
      ['Halbstabil — von oben angenähert, von unten abstoßend',1,'Pfeile nach unten auf beiden Seiten: oben fällt es darauf zu, unten fällt es davon weg.'],
      ['Stabil',0,'Unterhalb ½ bewegt sich der Fluss WEG (abwärts).','konzept'],
      ['Instabil',0,'Von oben wird es TATSÄCHLICH angenähert — das ist das „halb“.','konzept']]},
     {q:'Löse: dy/(y−½)² = −dx ergibt:', h:['∫du/u² = −1/u.'],
      o:[
      ['y = ½ + 1/(x + C)',1,'−1/(y−½) = −x + C → umkehren.'],
      ['y = ½ + ln(x + C)',0,'∫du/u² = −1/u — eine Potenz, kein Logarithmus.','log'],
      ['y = ½ + e⁻ˣ',0,'Das Integral von 1/u² ist −1/u, keine Exponentialfunktion.','konzept']]},
     {q:'Setze y(0) = 0,6 ein:', h:['0,1 = 1/C.'],
      o:[
      ['C = 10 — y = ½ + 1/(x + 10)',1,'0,1 = 1/C → C = 10.'],
      ['C = 0,1',0,'1/(y−½) = x + C: bei x = 0 gilt 1/0,1 = 10 = C.','anfangswert'],
      ['C = 5',0,'y(0) − ½ = 0,1 = 1/C → C = 10.','anfangswert']]}
    ],
    fact:'Die kritische Ernte h = ¼: Die Gleichgewichte sind zu einem einzigen Messerschneiden verschmolzen. Etwas härter — und die Population stürzt ab.'},

  { eqHTML:'dy/dx = y(1 − y) − 5/16', window:{xmin:-0.5,xmax:8,ymin:-0.15,ymax:1.15}, x0:0, y0:1, xT:7,
    f:(x,y)=>y*(1-y)-5/16, sol:x=>0.5+0.25*Math.tan(Math.atan(2)-x/4), solHTML:'y = ½ + ¼·tan(arctan 2 − x/4)',
    merk:'Überernte: kein Gleichgewicht, Aussterben in endlicher Zeit.',
    steps:[
     {q:'Gleichgewichte von y′ = y(1−y) − 5/16:', h:['Diskriminante 1 − 5/4.'],
      o:[
      ['Keines — die Diskriminante 1 − 5/4 ist negativ',1,'y(1−y) gipfelt bei ¼ < 5/16: Die Ernte schlägt das Wachstum.'],
      ['Zwei, bei ¼ und ¾',0,'Das ist h = 3/16.','anfangswert'],
      ['Eins, bei ½',0,'Die Doppelwurzel passiert exakt bei h = ¼.','konzept']]},
     {q:'Da y(1−y) ≤ ¼ < 5/16 für alle y:', h:['Vergleiche Maximum und Ernte.'],
      o:[
      ['y′ < 0 überall — das Feld zeigt auf jeder Höhe nach unten',1,'Keine Zuflucht: Der Rückgang ist universell.'],
      ['y′ > 0 nahe y = 1',0,'Selbst am Gipfel y = ½ gilt y(1−y) = ¼ < 5/16.','konzept'],
      ['y′ = 0 irgendwo',0,'¼ < 5/16 — die Parabel erreicht die Ernte-Linie nie.','konzept']]},
     {q:'Sage die Zukunft der Population ab y(0) = 1 voraus:', h:['Kein Gleichgewicht zum Verweilen.'],
      o:[
      ['Sinkt und erreicht null — Aussterben — in endlicher Zeit',1,'Nahe y = 0 ist das Feld ≈ −5/16, unerbittlich abwärts.'],
      ['Sinkt, aber stabilisiert sich',0,'Es gibt kein Gleichgewicht, auf dem man sich einpendeln könnte.','konzept'],
      ['Stabilisiert sich beim alten Gleichgewicht ¾',0,'¾ wurde ausradiert — bei y = ¾: 0,75·0,25 − 0,3125 = −0,125 < 0.','konzept']]},
     {q:'Substituiere w = y − ½. Die Gleichung wird zu:', h:['Quadrat ergänzen.'],
      o:[
      ['w′ = −(w² + 1/16)',1,'Quadrat ergänzen: y − y² = ¼ − (y−½)².'],
      ['w′ = −w²',0,'Die Konstante überlebt: ¼ − 5/16 = −1/16.','konstante'],
      ['w′ = −(w² − 1/16)',0,'Vorzeichen: y − y² − 5/16 = ¼ − w² − 5/16 = −(w² + 1/16).','vorzeichen']]},
     {q:'Das Arkustangens-Integral ergibt w = ¼·tan(C − x/4). Aussterben (y = 0) passiert bei:', h:['tan(arctan 2 − x/4) = −2.'],
      o:[
      ['x = 8·arctan(2) ≈ 8,9',1,'tan(arctan 2 − x/4) = −2 → x = 8 arctan 2.'],
      ['x = 4',0,'Prüfe: Bei x = 4 gilt tan(arctan2 − 1) = tan(0,107) ≈ 0,11 — noch positiv.','anfangswert'],
      ['Nie — y nähert sich 0 asymptotisch',0,'Das Feld nahe y = 0 ist ≈ −5/16, nicht ≈ 0 — es pflügt hindurch.','konzept']]}
    ],
    fact:'Überernte: Ohne verbliebenes Gleichgewicht ist der Rückgang unaufhaltsam — die Population erreicht null nahe x ≈ 8,9, und das Modell (mit der Art) endet.'}
  ]},

{ id:28, ch:4, name:'Eulers Werkstatt', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Wachstum und Zerfall — aber diesmal läufst du die Tangenten selbst. Eulers Verfahren, von Hand. Und Heun als Verbesserung.'},
  exercises:[
  { eqHTML:'dy/dx = y', window:{xmin:-1,xmax:1.4,ymin:-0.5,ymax:4.2}, x0:0, y0:1, xT:1,
    f:(x,y)=>y, sol:x=>Math.exp(x), solHTML:'y = e<sup>x</sup>',
    merk:'Euler läuft Tangenten; auf konvexen Kurven unterschätzt er immer.',
    steps:[
     {q:'Eulers Verfahren, h = 0,5, ab (0, 1). Schritt 1: y₁ = y₀ + h·f(0, y₀):', h:['Die Steigung bei (0,1) ist f = y₀ = 1.'],
      o:[
      ['y₁ = 1 + 0,5·1 = 1,5',1,'Folge der Tangente eine halbe Einheit.'],
      ['y₁ = 1 + 0,5·0 = 1',0,'f(0, 1) = y₀ = 1 — die Steigung ist 1, nicht 0.','konzept'],
      ['y₁ = 1,25',0,'h·f = 0,5 × 1 = 0,5.','potenzregel']]},
     {q:'Schritt 2: y₂ = y₁ + h·f(0,5, y₁):', h:['Die Steigung am NEUEN Punkt ist f = y₁.'],
      o:[
      ['y₂ = 1,5 + 0,5·1,5 = 2,25',1,'Jeder Schritt multipliziert mit 1,5.'],
      ['y₂ = 1,5 + 0,5·1 = 2',0,'Die Steigung am NEUEN Punkt ist f = y₁ = 1,5.','konzept'],
      ['y₂ = 2,5',0,'1,5 × 1,5 = 2,25.','potenzregel']]},
     {q:'Der wahre Wert: e¹ ≈ 2,718. Eulers 2,25 ist:', h:['Konvexe Kurve: Tangenten darunter.'],
      o:[
      ['Zu niedrig — eˣ ist konvex, also tauchen Tangenten darunter ab',1,'Jede Tangente unterschreitet eine nach oben gebogene Kurve.'],
      ['Zu hoch',0,'2,25 < 2,718 — er unterschätzt.','konzept'],
      ['Exakt',0,'2,25 ≠ 2,718.','konzept']]},
     {q:'Halbiere den Schritt: h = 0,25 ergibt y₄ = 1,25⁴ ≈ 2,44. Mit schrumpfendem h:', h:['Vergleiche 2,44 mit 2,25 und 2,718.'],
      o:[
      ['Die Schätzung klettert gegen e — der Fehler schrumpft mit h',1,'Euler ist von erster Ordnung: Halbiere h, halbiere den Fehler.'],
      ['Der Fehler bleibt gleich',0,'2,44 liegt näher an 2,718 als 2,25.','konzept'],
      ['Die Schätzung fällt weiter',0,'Kleinere Schritte schmiegen sich enger an die Kurve.','konzept']]},
     {q:'Heun-Verfahren, erster Schritt ab (0,1), h = 0,5: Erst Probe y* = 1 + 0,5·1 = 1,5, dann y₁ = 1 + 0,5·(1 + 1,5)/2 =', h:['Mittle die Steigungen an Anfang und Probe.'],
      o:[
      ['1,625 — näher an e<sup>0,5</sup> ≈ 1,649 als Eulers 1,5',1,'Heun mittelt die Steigungen — Fehler zweiter Ordnung!'],
      ['1,5 — dasselbe wie Euler',0,'Heun mittelt ZWEI Steigungen, nicht eine.','konzept'],
      ['1,75',0,'(1 + 1,5)/2 = 1,25; 1 + 0,5·1,25 = 1,625.','potenzregel']]}
    ],
    fact:'Euler läuft Tangenten; auf einer konvexen Kurve taucht jede darunter ab. Heun mittelt zwei Steigungen und ist gleich um eine ganze Fehlerordnung besser. Schalte das 📐 Overlay in der Spur ein und vergleiche!'},

  { eqHTML:'dy/dx = −y', window:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:3.5}, x0:0, y0:3, xT:2,
    f:(x,y)=>-y, sol:x=>3*Math.exp(-x), solHTML:'y = 3e<sup>−x</sup>',
    merk:'(1 − h)^(1/h) → e⁻¹: Aus diskret wird kontinuierlich.',
    steps:[
     {q:'Euler, h = 0,5, ab (0, 3). Schritt 1:', h:['Die Tangente fällt mit −3.'],
      o:[
      ['y₁ = 3 − 0,5·3 = 1,5',1,'Die Tangente fällt mit −3.'],
      ['y₁ = 3 − 0,5·1,5 = 2,25',0,'Ein Schritt nach dem anderen: y₁ = 3 + 0,5·(−3) = 1,5.','konzept'],
      ['y₁ = 2,5',0,'h·f = 0,5 × (−3) = −1,5.','potenzregel']]},
     {q:'Schritt 2:', h:['Die Steigung am neuen Punkt ist −y₁.'],
      o:[
      ['y₂ = 1,5 − 0,5·1,5 = 0,75',1,'Die Steigung am neuen Punkt ist −y₁ = −1,5.'],
      ['y₂ = 1,5 − 0,5·3 = 0',0,'Die Steigung wird am NEUEN Punkt ausgewertet: −y₁ = −1,5.','konzept'],
      ['y₂ = 1,0',0,'1,5 × 0,5 = 0,75.','potenzregel']]},
     {q:'Wahrer Wert bei x = 1: 3e⁻¹ ≈ 1,10. Eulers 0,75 ist:', h:['Die Zerfallskurve ist konvex.'],
      o:[
      ['Zu niedrig — die Zerfallskurve ist konvex, also schneiden Tangenten darunter hindurch',1,'Die Kurve flacht beim Fallen ab; Geraden überschießen den Fall.'],
      ['Zu hoch',0,'0,75 < 1,10.','konzept'],
      ['Exakt',0,'0,75 ≠ 1,10.','konzept']]},
     {q:'Mit Schritt h multipliziert jeder Schritt y mit (1 − h). Nach n = x/h Schritten: y = 3(1−h)^(x/h). Für h → 0 strebt dies gegen:', h:['(1 − h)^(1/h) → ?'],
      o:[
      ['3e⁻ˣ — die wahre Lösung',1,'(1 − h)^(1/h) → e⁻¹: Aus diskret wird kontinuierlich.'],
      ['0',0,'Der Grenzwert von (1−h)^(x/h) ist e⁻ˣ, nicht 0.','konzept'],
      ['3',0,'Nur für exakt h = 0 — der Grenzwert ist die Exponentialfunktion.','konzept']]},
     {q:'Also ist Eulers Zerfall:', h:['0,75 vs. 1,10.'],
      o:[
      ['Etwas zu schnell — er unterschreitet eine konvex fallende Kurve',1,'Jede Tangente taucht unter die abflachende Kurve ab.'],
      ['Etwas zu langsam',0,'0,75 vs. 1,10 — er ist zu tief gefallen.','konzept'],
      ['Mal schnell, mal langsam',0,'Auf dieser konvexen Kurve ist er immer zu niedrig.','konzept']]}
    ],
    fact:'(1 − h)^(1/h) → e⁻¹: Eulers Treppe konvergiert gegen die Exponentialfunktion — aus diskret wird kontinuierlich für h → 0.'}
  ]},

/* ===== KAPITEL 5 · DIE SUBSTITUTIONS-FESTUNG ===== */

{ id:14, ch:5, name:'Das Bernoulli-Ungeheuer', tier:'Hochschule',
  diag:{correct:['substitution'],
    why:'Bernoulli — eine herrenlose Potenz von y ist das Erkennungsmerkmal. Substituiere v = y^(1−n), um zu linearisieren.'},
  exercises:[
  { eqHTML:'dy/dx + y = y²', window:{xmin:-1,xmax:0.6,ymin:0.5,ymax:5.5}, x0:0, y0:2, xT:0.4,
    f:(x,y)=>y*y-y, sol:x=>1/(1-Math.exp(x)/2), solHTML:'y = 1/(1 − e<sup>x</sup>/2)',
    diag:{correct:['separable','autonomous','substitution'],
      why:'Bernoulli (n = 2) — und die rechte Seite y² − y trennt sich auch (separierbar) und hängt nur von y ab (autonom). Wir reiten die Substitution.'},
    merk:'v = y^(1−n) verwandelt Potenzen in lineare Gleichungen.',
    steps:[
     {q:'Bernoulli-Check: y′ + Py = Q·yⁿ. Hier ist n = ?', h:['Welche Potenz von y steht rechts?'],
      o:[
      ['n = 2',1,'Die rechte Seite trägt y².'],
      ['n = 1',0,'Dann wäre sie linear — aber rechts steht y².','konzept'],
      ['n = 0',0,'y⁰ = 1 — die rechte Seite ist ein Quadrat.','konzept']]},
     {q:'Substituiere v = y<sup>(1−n)</sup>. Mit n = 2:', h:['1 − 2 = −1.'],
      o:[
      ['v = 1/y',1,'v = y⁻¹ — Kehrwerte zähmen das Quadrat.'],
      ['v = y²',0,'Das ist yⁿ selbst — wir brauchen y^(1−n).','konzept'],
      ['v = √y',0,'Das wäre n = ½-Denken — wir brauchen y⁻¹.','konzept']]},
     {q:'Dividiere die Gleichung durch y² und schreibe in v um (mit v′ = −y′/y²):', h:['y′/y² + 1/y = 1 → −v′ + v = 1.'],
      o:[
      ['v′ − v = −1',1,'y′/y² + 1/y = 1 → −v′ + v = 1 → v′ − v = −1. LINEAR in v!'],
      ['v′ + v = −1',0,'Vorzeichen prüfen: −v′ + v = 1 kippt zu v′ − v = −1.','vorzeichen'],
      ['v′ = v²',0,'Der Sinn der Substitution ist es, die Gleichung zu LINEARISIEREN.','konzept']]},
     {q:'Löse die lineare Gleichung für v (μ = e⁻ˣ):', h:['(e⁻ˣv)′ = −e⁻ˣ.'],
      o:[
      ['v = 1 + C·eˣ',1,'(e⁻ˣv)′ = −e⁻ˣ → e⁻ˣv = e⁻ˣ + C.'],
      ['v = 1 + C·e⁻ˣ',0,'Nach Division durch e⁻ˣ reitet das C als eˣ mit.','konzept'],
      ['v = −1 + C·eˣ',0,'Die Partikulärlösung von v′ − v = −1 ist v = 1.','konstante']]},
     {q:'Setze v = 1/y zurück und wende y(0) = 2 an:', h:['v(0) = ½.'],
      o:[
      ['y = 1/(1 − eˣ/2)',1,'v(0) = ½ = 1 + C → C = −½.'],
      ['y = 1/(1 + eˣ/2)',0,'C = −½ — das Minus überlebt.','vorzeichen'],
      ['y = 1 − eˣ/2',0,'v ist der KEHRWERT von y — drehe ihn um.','konzept']]},
     {q:'Das ist heimlich die Logistische y′ = y(y − 1). Start bei y = 2 (über dem Gleichgewicht y = 1): Die Lösung …', h:['Über y = 1 zeigen die Pfeile nach oben.'],
      o:[
      ['Explodiert bei x = ln 2 — Flucht aus einem instabilen Gleichgewicht',1,'Über y = 1 zeigen die Pfeile nach oben: Ausbruch.'],
      ['Setzt sich auf y = 1 fest',0,'Pfeile über y = 1 zeigen nach OBEN — davon weg.','konzept'],
      ['Zerfällt zu 0',0,'0 ist das ferne Gleichgewicht; du bist auf der falschen Seite von 1.','konzept']]}
    ],
    fact:'Bernoullis Substitution v = y^(1−n) verwandelt Potenzen in lineare Gleichungen — und entlarvte hier eine aus dem Ruder laufende Logistische.'},

  { eqHTML:'dy/dx + y = x·y²', window:{xmin:-0.5,xmax:2.5,ymin:0,ymax:1.5}, x0:0, y0:1, xT:2,
    f:(x,y)=>x*y*y-y, sol:x=>1/(x+1), solHTML:'y = 1/(x + 1)',
    merk:'Mit C = 0 kollabiert die Substitution zur schlichten 1/(x+1).',
    steps:[
     {q:'Bernoulli-Check: Die rechte Seite ist x·y², also n = ?', h:['Potenz von y rechts.'],
      o:[
      ['n = 2',1,'y′ + y = x·y² — Lehrbuch-Bernoulli.'],
      ['n = 1',0,'Linear hätte kein y².','konzept'],
      ['n = x',0,'n ist die POTENZ von y, nicht der Koeffizient.','konzept']]},
     {q:'Substituiere:', h:['n = 2 → v = y⁻¹.'],
      o:[
      ['v = 1/y',1,'n = 2 → v = y⁻¹.'],
      ['v = 1/y²',0,'Das ist y⁻² — für n = 3.','konzept'],
      ['v = xy',0,'Die Substitution hängt nur von der Potenz von y ab.','konzept']]},
     {q:'Dividiere durch y² und schreibe in v um:', h:['−v′ + v = x → v′ − v = −x.'],
      o:[
      ['v′ − v = −x',1,'y′/y² + 1/y = x → −v′ + v = x → v′ − v = −x.'],
      ['v′ + v = −x',0,'Kehre sorgfältig um: −v′ + v = x → v′ − v = −x.','vorzeichen'],
      ['v′ − v = x',0,'Hole v rüber: rechts landet −x.','vorzeichen']]},
     {q:'Löse für v (μ = e⁻ˣ, partiell integrieren):', h:['∫−xe⁻ˣ dx = (x+1)e⁻ˣ.'],
      o:[
      ['v = x + 1 + C·eˣ',1,'(e⁻ˣv)′ = −xe⁻ˣ → e⁻ˣv = (x+1)e⁻ˣ + C.'],
      ['v = x + C·eˣ',0,'∫−xe⁻ˣ dx = (x+1)e⁻ˣ — die +1 zählt.','konstante'],
      ['v = −x + 1 + C·eˣ',0,'Partiell ergibt (x+1)e⁻ˣ.','konzept']]},
     {q:'Wende y(0) = 1 an (also v(0) = 1):', h:['1 = 0 + 1 + C.'],
      o:[
      ['C = 0 — also y = 1/(x + 1)',1,'1 = 0 + 1 + C → C = 0.'],
      ['C = 1',0,'1 = 1 + C → C = 0.','anfangswert'],
      ['C = −1',0,'v(0) = 1 = 1 + C → C = 0.','anfangswert']]}
    ],
    fact:'Mit C = 0 kollabiert die exotische Substitution zur schlichten y = 1/(x+1) — schicke Wege können zu vertrauten Orten führen.'},

  { eqHTML:'dy/dx + y = y³', window:{xmin:-1,xmax:2,ymin:0,ymax:1}, x0:0, y0:0.5, xT:1.5,
    f:(x,y)=>y*y*y-y, sol:x=>1/Math.sqrt(1+3*Math.exp(2*x)), solHTML:'y = 1/√(1 + 3e<sup>2x</sup>)',
    diag:{correct:['separable','autonomous','substitution'],
      why:'Bernoulli mit n = 3 — und y³ − y trennt sich auch. Die Substitution ist das allgemeine Werkzeug.'},
    merk:'n = 3 verdoppelt das Exponenten-Spiel.',
    steps:[
     {q:'Bernoulli-Check: n = ?', h:['Kubus!'],
      o:[
      ['n = 3',1,'Die rechte Seite trägt y³.'],
      ['n = 2',0,'Kubus, nicht Quadrat.','konzept'],
      ['n = 1',0,'Linear hätte kein y³.','konzept']]},
     {q:'Substituiere v = y<sup>(1−n)</sup> = y<sup>−2</sup>. Dann gilt v′ = −2y<sup>−3</sup>y′. Dividiere die Gleichung durch y³:', h:['y′/y³ + 1/y² = 1 → −v′/2 + v = 1.'],
      o:[
      ['v′ − 2v = −2',1,'y′/y³ + 1/y² = 1 → −v′/2 + v = 1 → v′ − 2v = −2.'],
      ['v′ + 2v = −2',0,'Kehre sorgfältig um: −v′/2 + v = 1 → v′ − 2v = −2.','vorzeichen'],
      ['v′ − 2v = 2',0,'Hole v rüber: −2 landet rechts.','vorzeichen']]},
     {q:'Löse für v (μ = e⁻²ˣ):', h:['(e⁻²ˣv)′ = −2e⁻²ˣ.'],
      o:[
      ['v = 1 + C·e²ˣ',1,'(e⁻²ˣv)′ = −2e⁻²ˣ → e⁻²ˣv = e⁻²ˣ + C.'],
      ['v = 1 + C·e⁻²ˣ',0,'Nach Division durch e⁻²ˣ reitet das C als e²ˣ mit.','konzept'],
      ['v = −2 + C·e²ˣ',0,'Die Partikulärlösung von v′ − 2v = −2 ist v = 1.','konstante']]},
     {q:'Setze y(0) = ½ an (also v(0) = 1/y² = 4):', h:['4 = 1 + C.'],
      o:[
      ['C = 3',1,'4 = 1 + C → C = 3.'],
      ['C = 4',0,'Subtrahiere die 1: C = 3.','anfangswert'],
      ['C = ¼',0,'v(0) = 1/y(0)² = 4, nicht ¼.','potenzregel']]},
     {q:'Löse nach y auf:', h:['v = y⁻² ⇒ y = v^(−½).'],
      o:[
      ['y = 1/√(1 + 3e²ˣ)',1,'v = y⁻², also y = v^(−½) — die Kehrwert-Wurzel.'],
      ['y = 1/(1 + 3e²ˣ)',0,'v = y⁻² — ziehe eine Wurzel, bilde nicht nur den Kehrwert.','potenzregel'],
      ['y = √(1 + 3e²ˣ)',0,'y ist der Kehrwert der Wurzel.','konzept']]}
    ],
    fact:'n = 3 verdoppelt das Exponenten-Spiel: Die Lösung taucht wie e⁻ˣ gegen 0 — jede Potenz von y hinterlässt einen Fingerabdruck.'}
  ]},

{ id:15, ch:5, name:'Das Homogene Hochland', tier:'Hochschule',
  diag:{correct:['substitution'],
    why:'Grad null in x und y — nur das Verhältnis y/x zählt. Substituiere v = y/x.'},
  exercises:[
  { eqHTML:'dy/dx = (x + y)/x', window:{xmin:0.3,xmax:2.6,ymin:0,ymax:4.3}, x0:1, y0:1, xT:2.2,
    f:(x,y)=>1+y/x, sol:x=>x*Math.log(x)+x, solHTML:'y = x ln x + x',
    diag:{correct:['linear','substitution'],
      why:'Doppelter Weg: homogen (Grad 0) → v = y/x, oder linear mit P(x) = −1/x. Die Substitution ist der landschaftliche Weg — nimm ihn.'},
    merk:'Homogene DGL: nur y/x zählt — skaliere beide Achsen, das Feld bleibt gleich.',
    steps:[
     {q:'Schreibe um, um das Verhältnis y/x freizulegen:', h:['Dividiere jeden Term durch x.'],
      o:[
      ['y′ = 1 + y/x',1,'Dividiere jeden Term durch x.'],
      ['y′ = x + y',0,'Dividiere JEDEN Term durch x.','konzept'],
      ['y′ = (1 + y)/x',0,'Das x teilt die ganze rechte Seite: 1 + y/x.','konzept']]},
     {q:'Substituiere v = y/x (also y = vx und y′ = v + xv′):', h:['Beide Seiten tragen ein +v.'],
      o:[
      ['v + xv′ = 1 + v',1,'Beide Seiten tragen ein +v — sie kürzen sich.'],
      ['v + xv′ = 1',0,'Die rechte Seite behält ihr +v.','konzept'],
      ['xv′ = 1 + v',0,'Die linke Seite ist v + xv′ — das v erscheint doppelt.','konzept']]},
     {q:'Die v kürzen sich. Jetzt:', h:['xv′ = 1.'],
      o:[
      ['xv′ = 1, also dv = dx/x',1,'Separierbar in v! Dividiere durch x.'],
      ['xv′ = v',0,'Die v kürzten sich — nur 1 bleibt.','konzept'],
      ['v′ = 1',0,'Dividiere durch x: v′ = 1/x.','konzept']]},
     {q:'Integriere:', h:['∫dx/x = ln|x|.'],
      o:[
      ['v = ln|x| + C',1,'∫dx/x = ln|x|.'],
      ['v = x + C',0,'∫dx/x = ln|x|.','log'],
      ['v = 1/x + C',0,'Das ist die Ableitung von ln x.','konzept']]},
     {q:'Setze v = y/x zurück und wende y(1) = 1 an:', h:['1 = 1·(0 + C).'],
      o:[
      ['y = x ln x + x',1,'y = x(ln x + C) und 1 = 1·(0 + C) → C = 1.'],
      ['y = ln x + C',0,'Multipliziere alles mit x.','konzept'],
      ['y = x ln x + 1',0,'Das C wird mit x multipliziert: C = 1 ergibt +x.','konzept']]}
    ],
    fact:'Homogene Gleichungen interessieren nur das Verhältnis y/x — skaliere beide Achsen und das Feld sieht identisch aus.'},

  { eqHTML:'dy/dx = (y² + xy)/x²', window:{xmin:0.5,xmax:1.8,ymin:0,ymax:4.6}, x0:1, y0:1, xT:1.5,
    f:(x,y)=>(y*y+x*y)/(x*x), sol:x=>x/(1-Math.log(x)), solHTML:'y = x/(1 − ln x)',
    merk:'Nach der Substitution: dv/v² = dx/x — das Minus nicht vergessen.',
    steps:[
     {q:'Lege das Verhältnis frei (dividiere durch x²):', h:['y²/x² = (y/x)².'],
      o:[
      ['y′ = (y/x)² + y/x',1,'y²/x² = (y/x)² und xy/x² = y/x.'],
      ['y′ = y² + y',0,'Dividiere jeden Term durch x².','konzept'],
      ['y′ = (y² + y)/x²',0,'Auch der xy-Term wird dividiert — ergibt y/x.','konzept']]},
     {q:'Substituiere v = y/x (y = vx, y′ = v + xv′):', h:['Die rechte Seite behält beide Terme.'],
      o:[
      ['v + xv′ = v² + v',1,'Die rechte Seite behält beide Terme.'],
      ['v + xv′ = v²',0,'Das +v überlebt die Substitution.','konstante'],
      ['xv′ = v² + v',0,'Die linke Seite trägt v + xv′.','konzept']]},
     {q:'Kürze und trenne:', h:['xv′ = v².'],
      o:[
      ['dv/v² = dx/x',1,'xv′ = v² — die v kürzen sich links.'],
      ['dv/v = dx/x',0,'Nach dem Kürzen steht v² unten.','potenzregel'],
      ['v² dv = dx/x',0,'Dividiere durch v², multipliziere nicht.','konzept']]},
     {q:'Integriere:', h:['∫v⁻² dv = −v⁻¹.'],
      o:[
      ['−1/v = ln|x| + C',1,'∫v⁻² dv = −v⁻¹ — das Minus beachten.'],
      ['ln|v| = ln|x| + C',0,'Nur dv/v ergibt einen Logarithmus — hier steht dv/v².','log'],
      ['1/v = ln|x| + C',0,'∫v⁻² dv = −v⁻¹.','vorzeichen']]},
     {q:'Setze zurück und wende y(1) = 1 an (also v(1) = 1):', h:['−1 = 0 + C.'],
      o:[
      ['y = x/(1 − ln x)',1,'−1 = 0 + C → C = −1; y = −x/(ln x − 1).'],
      ['y = x/(1 + ln x)',0,'C = −1 — das Minus dreht den Nenner.','vorzeichen'],
      ['y = 1 − ln x',0,'Multipliziere mit x, dann kehre v um.','konzept']]}
    ],
    fact:'Die Lösung entweicht bei x = e ins Unendliche — die Substitution zähmte die Gleichung, nicht den Blow-up.'},

  { eqHTML:'dy/dx = (x² + y²)/(xy)', window:{xmin:0.6,xmax:2.2,ymin:0.4,ymax:3.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>(x*x+y*y)/(x*y), sol:x=>x*Math.sqrt(1+2*Math.log(x)), solHTML:'y = x√(1 + 2 ln x)',
    merk:'x²/(xy) = x/y — richtig kippen!',
    steps:[
     {q:'Lege das Verhältnis frei:', h:['Spalte den Bruch auf.'],
      o:[
      ['y′ = x/y + y/x',1,'x²/(xy) = x/y und y²/(xy) = y/x.'],
      ['y′ = 1 + y²/x²',0,'x²/(xy) = x/y — kippe ihn richtig.','konzept'],
      ['y′ = (x + y)²/x',0,'Spalte den Bruch zuerst.','konzept']]},
     {q:'Substituiere v = y/x:', h:['Die rechte Seite behält 1/v UND v.'],
      o:[
      ['v + xv′ = 1/v + v',1,'Die rechte Seite behält sowohl 1/v als auch v.'],
      ['v + xv′ = 1/v',0,'Das +v überlebt.','konstante'],
      ['xv′ = 1/v',0,'Die linke Seite ist v + xv′.','konzept']]},
     {q:'Kürze und trenne:', h:['Multipliziere mit v.'],
      o:[
      ['v dv = dx/x',1,'xv′ = 1/v — multipliziere mit v.'],
      ['dv/v = dx/x',0,'Nach dem Kürzen steht v oben.','potenzregel'],
      ['dv = v dx/x',0,'Multipliziere mit v: v dv = dx/x.','konzept']]},
     {q:'Integriere:', h:['∫v dv = v²/2.'],
      o:[
      ['v²/2 = ln|x| + C',1,'∫v dv = v²/2.'],
      ['ln|v| = ln|x| + C',0,'Es ist v dv, nicht dv/v.','log'],
      ['v² = ln|x| + C',0,'∫v dv = v²/2 — behalte die ½.','potenzregel']]},
     {q:'Setze zurück (v = y/x) und wende y(1) = 1 an:', h:['½ = 0 + C.'],
      o:[
      ['y² = x²(1 + 2 ln x)',1,'½ = 0 + C → C = ½; multipliziere mit 2x².'],
      ['y = x(1 + 2 ln x)',0,'v² = 1 + 2 ln x, und y = xv — quadriere die Klammer.','potenzregel'],
      ['y² = x² + 2 ln x',0,'Multipliziere die GANZE Gleichung mit 2x².','konzept']]},
     {q:'Ziehe die positive Wurzel (y(1) = 1 > 0):', h:['Positive AW → positiver Ast.'],
      o:[
      ['y = x√(1 + 2 ln x)',1,'Die AW ist positiv — positiver Ast.'],
      ['y = √(1 + 2 ln x)',0,'Multipliziere mit x, ziehe nicht nur die Wurzel.','konzept'],
      ['y = −x√(1 + 2 ln x)',0,'Die AW ist positiv — positiver Ast.','vorzeichen']]}
    ],
    fact:'y = x√(1 + 2 ln x): Die Substitution verwandelte ein Gewirr von Quadraten in eine schlichte Potenzregel.'}
  ]},

/* ===== KAPITEL 6 · DAS EXAKTE IMPERIUM ===== */

{ id:16, ch:6, name:'Die Potentialfelder', tier:'Hochschule',
  diag:{correct:['exact','substitution'],
    why:'M_y = N_x — die Form ist eine perfekte Ableitung dF. (Auch homogen — v = y/x wäre ein zweiter Weg — aber das Potential ist der landschaftliche.)'},
  exercises:[
  { eqHTML:'2xy dx + x² dy = 0', window:{xmin:0.7,xmax:2.5,ymin:0,ymax:2.2}, x0:1, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:-2*y/x, sol:x=>1/(x*x), solHTML:'x²y = 1 → y = 1/x²',
    diag:{correct:['separable','linear','exact','substitution'],
      why:'Vierfacher Weg: Die Variablen trennen sich (separierbar), M_y = 2x = N_x (exakt), dy/dx = −2y/x ist linear — und homogen ist sie auch. Wir jagen das Potential.'},
    merk:'Exakt heißt M_y = N_x — dann ist die Lösung eine Niveaukurve von F.',
    steps:[
     {q:'Exaktheitstest — berechne M_y und N_x für M = 2xy, N = x²:', h:['Differenziere nach der JEWEILS ANDEREN Variable.'],
      o:[
      ['M_y = 2x = N_x — exakt!',1,'Die gemischten partiellen Ableitungen stimmen überein.'],
      ['M_y = 2y, N_x = x — nicht exakt',0,'∂(2xy)/∂y = 2x — das y differenziert sich weg.','konzept'],
      ['M_y = 2xy, N_x = x²',0,'Differenziere nach der ANDEREN Variable.','konzept']]},
     {q:'Finde das Potential F mit F_x = M. Integriere 2xy nach x:', h:['y ist beim x-Integrieren eine Konstante.'],
      o:[
      ['F = x²y + g(y)',1,'Behandle y beim Integrieren nach x als Konstante.'],
      ['F = x²y²/2 + g(y)',0,'∫2xy dx = x²y — das y schaut nur zu.','potenzregel'],
      ['F = 2xy + g(y)',0,'∫2x dx = x².','potenzregel']]},
     {q:'Gleiche F_y = N = x² ab, um g(y) zu finden:', h:['F_y = x² + g′.'],
      o:[
      ['g′(y) = 0 — also ist g konstant',1,'F_y = x² + g′ = x² ✓.'],
      ['g(y) = y²',0,'Dann wäre F_y = x² + 2y ≠ x².','konzept'],
      ['g(y) = xy',0,'g hängt nur von y ab.','konzept']]},
     {q:'Die Gleichung sagt dF = 0, also:', h:['F ist das PRODUKT x²y.'],
      o:[
      ['x²y = C',1,'F ist das Produkt x²y.'],
      ['x² + y = C',0,'F ist das Produkt, nicht die Summe.','konzept'],
      ['x²y² = C',0,'Das Potential ist x²y.','potenzregel']]},
     {q:'Setze y(1) = 1 ein:', h:['C = x²y am Punkt.'],
      o:[
      ['y = 1/x²',1,'C = 1.'],
      ['y = 1/x',0,'C = x²y = 1 — dividiere dann durch x².','potenzregel'],
      ['y = x²',0,'1 = C·1² → C = 1, und y = C/x².','anfangswert']]}
    ],
    fact:'Exaktheit ist ein Gratis-Lunch: Wenn M_y = N_x, ist die Lösung eine Niveaukurve des Potentials F.'},

  { eqHTML:'(2x + y) dx + (x + 2y) dy = 0', window:{xmin:-1.2,xmax:1.2,ymin:-1.2,ymax:1.3}, x0:0, y0:1, xT:0.9,
    f:(x,y)=>-(2*x+y)/(x+2*y),
    sol:x=>{const t=4-3*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x² + xy + y² = 1',
    merk:'Exakte Formen verstecken Kegelschnitte.',
    steps:[
     {q:'Exaktheitstest für M = 2x + y, N = x + 2y:', h:['Beide gemischten Ableitungen sind 1.'],
      o:[
      ['M_y = 1 = N_x — exakt!',1,'Beide gemischten partiellen Ableitungen sind 1.'],
      ['M_y = 2, N_x = 2y',0,'∂(2x+y)/∂y = 1.','konzept'],
      ['M_y = 2x, N_x = x',0,'Differenziere nach der ANDEREN Variable.','konzept']]},
     {q:'Integriere M = 2x + y nach x:', h:['∫(2x + y)dx = x² + xy.'],
      o:[
      ['F = x² + xy + g(y)',1,'∫(2x + y)dx = x² + xy.'],
      ['F = x² + xy + y²',0,'Noch nicht — g(y) entscheidet N.','konzept'],
      ['F = 2x + xy + g(y)',0,'∫2x dx = x².','potenzregel']]},
     {q:'Gleiche F_y = x + 2y ab:', h:['F_y = x + g′.'],
      o:[
      ['g(y) = y² — also F = x² + xy + y²',1,'F_y = x + g′ = x + 2y → g′ = 2y.'],
      ['g(y) = 2y',0,'Dann wäre F_y = x + 2y + 2y — zu viel.','konstante'],
      ['g(y) = xy',0,'g hängt nur von y ab.','konzept']]},
     {q:'Niveaukurven F = C; setze y(0) = 1 an:', h:['F(0,1) = 1.'],
      o:[
      ['x² + xy + y² = 1 — eine Ellipse!',1,'Bei (0,1): F = 1.'],
      ['x² + xy + y² = 0',0,'Bei (0,1): F = 1.','anfangswert'],
      ['x² + y² = 1 — ein Kreis',0,'Der xy-Term kippt sie in eine Ellipse.','konzept']]},
     {q:'Löse die quadratische Gleichung y² + xy + (x² − 1) = 0 für den Ast durch (0, 1):', h:['Mitternachtsformel; die +Wurzel behält y(0) = 1.'],
      o:[
      ['y = (−x + √(4 − 3x²))/2',1,'Mitternachtsformel; die +Wurzel behält y(0) = 1.'],
      ['y = (−x − √(4 − 3x²))/2',0,'Das ist der untere Ast — y(0) = −1.','vorzeichen'],
      ['y = (x + √(4 − 3x²))/2',0,'b = +x in der Formel ergibt −x vorn.','vorzeichen']]}
    ],
    fact:'Gekippte Ellipsen x² + xy + y² = C — exakte Gleichungen verstecken Kegelschnitte vor aller Augen.'},

  { eqHTML:'(3x² + y) dx + (x + 2y) dy = 0', window:{xmin:0,xmax:1.45,ymin:0,ymax:2.2}, x0:1, y0:1, xT:1.2,
    f:(x,y)=>-(3*x*x+y)/(x+2*y),
    sol:x=>{const t=12+x*x-4*x*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x³ + xy + y² = 3',
    merk:'Kubik trifft Quadrat.',
    steps:[
     {q:'Exaktheitstest für M = 3x² + y, N = x + 2y:', h:['Beide gemischten Ableitungen sind 1.'],
      o:[
      ['M_y = 1 = N_x — exakt!',1,'Beide gemischten partiellen Ableitungen sind 1.'],
      ['M_y = 3x, N_x = 1',0,'∂(3x²+y)/∂y = 1.','konzept'],
      ['M_y = 1, N_x = 2',0,'∂(x+2y)/∂x = 1.','konzept']]},
     {q:'Integriere M nach x:', h:['∫(3x² + y)dx = x³ + xy.'],
      o:[
      ['F = x³ + xy + g(y)',1,'∫(3x² + y)dx = x³ + xy.'],
      ['F = x³ + xy + y²',0,'g(y) entscheidet N — noch nicht.','konzept'],
      ['F = 3x² + xy + g(y)',0,'∫3x² dx = x³.','potenzregel']]},
     {q:'Gleiche F_y = x + 2y ab:', h:['F_y = x + g′.'],
      o:[
      ['g(y) = y² — also F = x³ + xy + y²',1,'F_y = x + g′ = x + 2y ✓.'],
      ['g(y) = 2y²',0,'Dann wäre F_y = x + 4y.','konstante'],
      ['g(y) = y',0,'Dann wäre F_y = x + 1.','konstante']]},
     {q:'Setze y(1) = 1 an:', h:['F(1,1) = 1 + 1 + 1.'],
      o:[
      ['x³ + xy + y² = 3',1,'1 + 1 + 1 = 3.'],
      ['x³ + xy + y² = 1',0,'F(1,1) = 3.','anfangswert'],
      ['x³ + xy + y² = 0',0,'F(1,1) = 3.','anfangswert']]},
     {q:'Löse die quadratische Gleichung für den Ast durch (1, 1):', h:['y² + xy + (x³ − 3) = 0.'],
      o:[
      ['y = (−x + √(12 + x² − 4x³))/2',1,'y² + xy + (x³ − 3) = 0 → Mitternachtsformel.'],
      ['y = (−x − √(12 + x² − 4x³))/2',0,'Dieser Ast ergibt y(1) = −2.','vorzeichen'],
      ['y = (x + √(12 + x² − 4x³))/2',0,'Die Formel ergibt −x vorn.','vorzeichen']]}
    ],
    fact:'Kubiken treffen Quadraten: Die Niveaukurven von x³ + xy + y² wölben sich und tauchen — das Feld erinnert sich an beide.'}
  ]},

{ id:27, ch:6, name:'Die Fast-Exakten', tier:'Hochschule',
  diag:{correct:['substitution'],
    why:'Grad null in x und y — nur das Verhältnis y/x zählt. (Es gibt einen versteckten zweiten Weg: die Exaktheit reparieren.)'},
  exercises:[
  { eqHTML:'2y dx + x dy = 0', window:{xmin:0.65,xmax:2.3,ymin:0,ymax:5}, x0:1, y0:2, xT:2,
    f:(x,y)=> x===0?NaN:-2*y/x, sol:x=>2/(x*x), solHTML:'x²y = 2 → y = 2/x²',
    diag:{correct:['separable','linear','substitution'],
      why:'Dreifacher Weg: Sie trennt sich, sie ist linear (P = 2/x), sie ist homogen — und ihre Differentialform lässt sich zur Exaktheit reparieren. Wir nehmen den Reparaturweg.'},
    merk:'(M_y − N_x)/N nur von x abhängig ⇒ integrierender Faktor μ(x).',
    steps:[
     {q:'Exaktheitstest für M = 2y, N = x:', h:['∂x/∂x = 1.'],
      o:[
      ['M_y = 2, aber N_x = 1 — NICHT exakt',1,'Die gemischten partiellen Ableitungen sind sich uneinig.'],
      ['M_y = 2 = N_x — exakt',0,'∂x/∂x = 1, nicht 2.','konzept'],
      ['M_y = 2y, N_x = x',0,'Differenziere nach der ANDEREN Variable.','konzept']]},
     {q:'Berechne (M_y − N_x)/N:', h:['Dividiere durch N = x.'],
      o:[
      ['(2 − 1)/x = 1/x — eine Funktion von x allein!',1,'Wenn das passiert, existiert ein integrierender Faktor μ(x).'],
      ['(2 − 1)/y = 1/y',0,'Dividiere durch N = x, den Koeffizienten von dy.','konzept'],
      ['(1 − 2)/x = −1/x',0,'M_y − N_x = 2 − 1 = +1.','vorzeichen']]},
     {q:'Der integrierende Faktor:', h:['Exponenziere das INTEGRAL.'],
      o:[
      ['μ = e^∫(1/x)dx = x',1,'Multiplikation mit x wird die Form reparieren.'],
      ['μ = 1/x',0,'Exponenziere das INTEGRAL: e^(ln x) = x.','konzept'],
      ['μ = eˣ',0,'∫(1/x)dx = ln x — der Faktor ist x.','log']]},
     {q:'Multipliziere mit x: 2xy dx + x² dy = 0. Jetzt:', h:['Prüfe die gemischten Ableitungen.'],
      o:[
      ['M_y = 2x = N_x — exakt, mit Potential F = x²y',1,'Die Reparatur hat geklappt — wieder eine perfekte Ableitung.'],
      ['Noch nicht exakt',0,'∂(2xy)/∂y = 2x = ∂(x²)/∂x ✓.','konzept'],
      ['Exakt, mit F = xy²',0,'∫2xy dx = x²y — das y schaut nur zu.','konzept']]},
     {q:'Setze y(1) = 2 in x²y = C ein:', h:['1²·2 = C.'],
      o:[
      ['C = 2 — y = 2/x²',1,'Die Niveaukurve der reparierten Form.'],
      ['C = 2 — y = 2x²',0,'y = C/x², nicht Cx².','potenzregel'],
      ['C = 4',0,'1²·2 = 2 = C.','anfangswert']]}
    ],
    fact:'Wenn (M_y − N_x)/N nur von x abhängt, repariert μ(x) = e^∫(M_y−N_x)/N dx die Form. Hier war die ganze Reparatur schlicht: mit x multiplizieren.'},

  { eqHTML:'(2x² + xy) dx + (x² + 2xy) dy = 0', window:{xmin:0.4,xmax:2.1,ymin:-0.1,ymax:2.0}, x0:1, y0:1, xT:1.6,
    f:(x,y)=>{const d=x*x+2*x*y; return d===0?NaN:-(2*x*x+x*y)/d;},
    sol:x=>{const t=12-3*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x² + xy + y² = 3',
    merk:'Durch x teilen — und ein Kegelschnitt taucht auf.',
    steps:[
     {q:'Exaktheitstest für M = 2x² + xy, N = x² + 2xy:', h:['∂(2x²+xy)/∂y = x; ∂(x²+2xy)/∂x = 2x + 2y.'],
      o:[
      ['M_y = x, N_x = 2x + 2y — NICHT exakt',1,'Sie sind fast überall uneinig.'],
      ['M_y = 2x, N_x = 2x — exakt',0,'∂(2x²+xy)/∂y = x; ∂(x²+2xy)/∂x = 2x + 2y.','konzept'],
      ['M_y = x, N_x = x — exakt',0,'∂(x²+2xy)/∂x = 2x + 2y.','konzept']]},
     {q:'Berechne (M_y − N_x)/N:', h:['Der Zähler faktorisiert als −(x + 2y).'],
      o:[
      ['(x − 2x − 2y)/(x² + 2xy) = −1/x — nur x!',1,'Der Zähler faktorisiert als −(x + 2y) und kürzt sich.'],
      ['+1/x',0,'M_y − N_x = x − (2x + 2y) = −(x + 2y) — negativ.','vorzeichen'],
      ['−1/y',0,'Dividiere durch N = x² + 2xy — das (x + 2y) kürzt sich, übrig bleibt −1/x.','konzept']]},
     {q:'Der integrierende Faktor:', h:['e^(−ln x) = 1/x.'],
      o:[
      ['μ = e^(−∫dx/x) = 1/x',1,'Diesmal eine Division — die Kehrwert-Reparatur.'],
      ['μ = x',0,'Das gilt für +1/x — hier ist der Exponent negativ.','vorzeichen'],
      ['μ = x²',0,'e^(−ln x) = 1/x.','log']]},
     {q:'Multipliziere mit 1/x: (2x + y) dx + (x + 2y) dy = 0. Das ist:', h:['Bekannte Potentialform!'],
      o:[
      ['Exakt — M_y = 1 = N_x, mit F = x² + xy + y²',1,'Ein vertrautes gekippt-elliptisches Potential.'],
      ['Noch nicht exakt',0,'∂(2x+y)/∂y = 1 = ∂(x+2y)/∂x ✓.','konzept'],
      ['Exakt, mit F = x² + y²',0,'Vergiss den xy-Kreuzterm nicht.','konstante']]},
     {q:'Setze y(1) = 1 an:', h:['1 + 1 + 1 = C.'],
      o:[
      ['x² + xy + y² = 3',1,'1 + 1 + 1 = 3.'],
      ['x² + xy + y² = 1',0,'F(1,1) = 3.','anfangswert'],
      ['x² + xy + y² = 9',0,'Addiere: 1 + 1 + 1.','anfangswert']]}
    ],
    fact:'Durch x teilen, und das Gewirr wird eine gekippte Ellipse — der integrierende Faktor half nicht nur, er enthüllte einen versteckten Kegelschnitt.'}
  ]},

/* ===== KAPITEL 7 · DIE REAL-WELT-REICHE ===== */

{ id:17, ch:7, name:'Newtons Ofen', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Wieder ein Dreifach-Talent — und das Gleichgewicht hat eine physikalische Bedeutung: Raumtemperatur oder Endgeschwindigkeit. Die Physik ist schlicht Anziehung darauf.'},
  exercises:[
  { eqHTML:'dy/dx = −½(y − 20)', window:{xmin:-1,xmax:6,ymin:0,ymax:100}, x0:0, y0:90, xT:5,
    f:(x,y)=>-0.5*(y-20), sol:x=>20+70*Math.exp(-x/2), solHTML:'y = 20 + 70e<sup>−x/2</sup>',
    merk:'Abkühlung: Die Lücke zur Umgebung zerfällt exponentiell.',
    steps:[
     {q:'Kaffee bei 90° in einem 20°-Raum. Wo liegt das Gleichgewicht — die Temperatur, auf die das Feld zuläuft?', h:['Newtons Gesetz: Die Lücke zur Umgebung zerfällt.'],
      o:[
      ['y = 20 — die Raumtemperatur',1,'Newtons Gesetz: Die Lücke zur Umgebung zerfällt.'],
      ['y = 90',0,'Das ist die Starttemperatur, nicht das Ziel.','anfangswert'],
      ['y = 0',0,'Bei y = 0: y′ = −½(−20) = 10 — aufwärts fließend.','konzept']]},
     {q:'Trenne:', h:['Ziehe zuerst die 20 ab.'],
      o:[
      ['dy/(y − 20) = −½ dx',1,'Ziehe zuerst die 20 ab: Der Nenner ist (y − 20).'],
      ['dy/y = −½ dx',0,'Die Umgebung 20 muss zuerst weichen.','konstante'],
      ['dy/(20 − y) = −½ dx',0,'1/(20−y) = −1/(y−20) — das Kippen des Nenners kippt auch das Vorzeichen.','vorzeichen']]},
     {q:'Integriere:', h:['∫−½ dx = −x/2.'],
      o:[
      ['ln|y − 20| = −x/2 + C',1,'∫−½ dx = −x/2.'],
      ['ln|y − 20| = −x + C',0,'Die ½ überlebt: ∫−½dx = −x/2.','konstante'],
      ['−1/(y − 20) = −x/2 + C',0,'Es integriert zu einem Logarithmus.','log']]},
     {q:'Löse nach y auf:', h:['Umgebung plus zerfallende Lücke.'],
      o:[
      ['y = 20 + C·e<sup>−x/2</sup>',1,'Gleichgewicht plus eine zerfallende Lücke.'],
      ['y = C·e<sup>−x/2</sup>',0,'Vergiss die Umgebung 20 nicht.','konstante'],
      ['y = 20 + C·e<sup>−x</sup>',0,'Die ½ lebt im Exponenten.','konstante']]},
     {q:'Setze y(0) = 90 ein:', h:['90 = 20 + C.'],
      o:[
      ['C = 70',1,'90 = 20 + C.'],
      ['C = 90',0,'Ziehe zuerst die Raumtemperatur ab.','anfangswert'],
      ['C = 45',0,'90 − 20 = 70 — keine Halbierung.','potenzregel']]},
     {q:'Nach langer Zeit (x → ∞) wird der Kaffee:', h:['Exponentialfunktionen landen nie.'],
      o:[
      ['Nähert sich 20° — ohne ihn je ganz zu erreichen',1,'e^(−x/2) → 0, aber landet nie.'],
      ['Erreicht exakt 20° in endlicher Zeit',0,'Exponentialfunktionen zerfallen für immer, ohne zu landen.','konzept'],
      ['Kühlt unter 20° weiter ab',0,'Das Feld drückt von unten ZURÜCK Richtung 20.','konzept']]}
    ],
    fact:'Newtons Abkühlungsgesetz: Die Lücke zur Raumtemperatur zerfällt exponentiell. Dein Kaffee ist immer 70·e^(−x/2) über 20°.'},

  { eqHTML:'dy/dx = −(y − 5)', window:{xmin:-0.5,xmax:4,ymin:0,ymax:45}, x0:0, y0:40, xT:3.5,
    f:(x,y)=>-(y-5), sol:x=>5+35*Math.exp(-x), solHTML:'y = 5 + 35e<sup>−x</sup>',
    merk:'Temperatur und Isotope vergessen beide exponentiell.',
    steps:[
     {q:'Suppe bei 40° im 5°-Kühlschrank. Das Gleichgewicht ist:', h:['Alles fließt zur Umgebung.'],
      o:[
      ['y = 5 — Kühlschranktemperatur',1,'Alles fließt zur Umgebungstemperatur.'],
      ['y = 40',0,'Das ist der Start.','anfangswert'],
      ['y = 0',0,'Bei y = 0: y′ = 5 — aufwärts fließend.','konzept']]},
     {q:'Trenne:', h:['Ziehe zuerst die 5 ab.'],
      o:[
      ['dy/(y − 5) = −dx',1,'Ziehe zuerst die 5 ab.'],
      ['dy/y = −dx',0,'Die Umgebung 5 muss zuerst weichen.','konstante'],
      ['dy = −(y − 5) dx',0,'Noch gemischt — dividiere durch (y − 5).','konzept']]},
     {q:'Integriere und löse:', h:['Logarithmus, dann exponenzieren.'],
      o:[
      ['ln|y − 5| = −x + C → y = 5 + C·e⁻ˣ',1,'Logarithmus, dann exponenzieren.'],
      ['ln|y − 5| = x + C',0,'∫−dx = −x.','vorzeichen'],
      ['y = 5 + C·e⁻⁵ˣ',0,'Die Rate ist 1, nicht 5.','konstante']]},
     {q:'Setze y(0) = 40 ein:', h:['40 = 5 + C.'],
      o:[
      ['C = 35',1,'40 = 5 + C.'],
      ['C = 40',0,'Ziehe zuerst die Kühlschranktemperatur ab.','anfangswert'],
      ['C = 8',0,'40 − 5 = 35.','potenzregel']]},
     {q:'Pro Zeiteinheit multipliziert sich die Lücke zu 5° mit:', h:['e⁻¹ ≈ 0,37.'],
      o:[
      ['1/e ≈ 0,37',1,'e⁻ˣ — etwa 63 % der Lücke verschwindet pro Zeiteinheit.'],
      ['½',0,'Das ist Halbwertszeit-Denken — hier ist es e⁻¹ pro Einheit.','konzept'],
      ['e ≈ 2,72',0,'Die Lücke SCHRUMPFT.','vorzeichen']]}
    ],
    fact:'Dieselbe Mathematik wie radioaktiver Zerfall — Temperatur-Lücken und Isotope vergessen beide exponentiell.'},

  { eqHTML:'dy/dx = (60 − y)/2', window:{xmin:-0.5,xmax:5,ymin:0,ymax:70}, x0:0, y0:10, xT:4,
    f:(x,y)=>(60-y)/2, sol:x=>60-50*Math.exp(-x/2), solHTML:'y = 60 − 50e<sup>−x/2</sup>',
    merk:'Erwärmen ist Abkühlen mit negativer Lücke.',
    steps:[
     {q:'Ein kaltes Getränk bei 10° in einem 60°-Raum. Schreibe in „Lücken“-Form um:', h:['(60 − y)/2 = −(y − 60)/2.'],
      o:[
      ['y′ = −½(y − 60)',1,'(60 − y)/2 = −(y − 60)/2 — Erwärmen ist Abkühlen rückwärts.'],
      ['y′ = ½(y − 60)',0,'(60−y)/2 = −(y−60)/2 — achte auf das Vorzeichen.','vorzeichen'],
      ['y′ = ½(y + 60)',0,'Die Lücke ist (y − 60), mit einem Minus.','konzept']]},
     {q:'Das Gleichgewicht ist:', h:['Wohin fließt das Feld?'],
      o:[
      ['y = 60 — der Raum',1,'Das Feld fließt zur Umgebungstemperatur.'],
      ['y = 10',0,'Das ist der Start.','anfangswert'],
      ['y = 30',0,'Bei y = 30: y′ = 15 — fließt noch aufwärts.','konzept']]},
     {q:'Löse (trennen, integrieren, exponenzieren):', h:['Gleiches Rezept wie Abkühlen.'],
      o:[
      ['y = 60 + C·e<sup>−x/2</sup>',1,'Dieselbe Formel wie beim Abkühlen.'],
      ['y = 60 + C·e<sup>x/2</sup>',0,'Auch Erwärmen heißt: Die Lücke ZERFÄLLT.','vorzeichen'],
      ['y = C·e<sup>−x/2</sup>',0,'Vergiss die Umgebung 60 nicht.','konstante']]},
     {q:'Setze y(0) = 10 ein:', h:['10 = 60 + C.'],
      o:[
      ['C = −50 — negativ, weil wir UNTER dem Gleichgewicht starten',1,'10 = 60 + C → C = −50.'],
      ['C = 50',0,'10 = 60 + C → C = −50.','vorzeichen'],
      ['C = 10',0,'Ziehe zuerst die 60 ab.','anfangswert']]},
     {q:'Die Lösung steigt Richtung 60. Überschwingt sie je?', h:['Erste Ordnung kann nicht oszillieren.'],
      o:[
      ['Nie — exponentielle Annäherung ohne Überschwingen',1,'Gleichungen erster Ordnung können nicht oszillieren.'],
      ['Einmal, dann Einpendeln',0,'Überschwingen bräuchte eine zweite Ableitung — wir haben nur y′.','konzept'],
      ['Für immer, oszillierend',0,'Oszillation ist ein Phänomen zweiter Ordnung.','konzept']]}
    ],
    fact:'Erwärmen ist nur Abkühlen mit negativer Lücke: y = 60 − 50e^(−x/2) klettert dieselbe Exponentialkurve, gespiegelt.'},

  { eqHTML:'dv/dx = 10 − v', window:{xmin:-0.5,xmax:5,ymin:0,ymax:12}, x0:0, y0:0, xT:4,
    f:(x,y)=>10-y, sol:x=>10*(1-Math.exp(-x)), solHTML:'v = 10(1 − e<sup>−x</sup>)',
    merk:'Endgeschwindigkeit = stabiles Gleichgewicht mit dramatischem Namen.',
    steps:[
     {q:'Ein Fallschirmspringer: Gravitation zieht mit 10 m/s², Luftwiderstand drückt mit v zurück. Das Gleichgewicht hat einen berühmten Namen:', h:['Wo halten Gravitation und Widerstand die Waage?'],
      o:[
      ['Endgeschwindigkeit — v = 10',1,'Wo Gravitation und Widerstand sich ausgleichen.'],
      ['Fluchtgeschwindigkeit',0,'Nichts flieht hier — das Feld konvergiert.','konzept'],
      ['Das Gleichgewicht ist 0',0,'Bei v = 0: v′ = 10 — hart fallend.','konzept']]},
     {q:'Trenne:', h:['Der ganze Term (10 − v) teilt die linke Seite.'],
      o:[
      ['dv/(10 − v) = dx',1,'Der ganze Term (10 − v) teilt die linke Seite.'],
      ['dv/v = dx',0,'Der Nenner ist (10 − v).','konzept'],
      ['dv = (10 − v) dx',0,'Noch gemischt.','konzept']]},
     {q:'Integriere:', h:['u = 10 − v bringt das Kettenregel-Minus.'],
      o:[
      ['−ln|10 − v| = x + C',1,'u = 10 − v bringt das Kettenregel-Minus.'],
      ['ln|10 − v| = x + C',0,'Das Minus von du fehlt.','vorzeichen'],
      ['1/(10 − v) = x + C',0,'Es ist ein Logarithmus.','log']]},
     {q:'Löse nach v auf:', h:['10 − v = Ce⁻ˣ.'],
      o:[
      ['v = 10 − C·e⁻ˣ',1,'Exponenziere: 10 − v = C·e⁻ˣ.'],
      ['v = 10 + C·e⁻ˣ',0,'10 − v = Ce⁻ˣ → v = 10 − Ce⁻ˣ.','vorzeichen'],
      ['v = C·e⁻ˣ',0,'Vergiss die Endgeschwindigkeit 10 nicht.','konstante']]},
     {q:'Setze v(0) = 0 ein:', h:['0 = 10 − C.'],
      o:[
      ['C = 10 — also v = 10(1 − e⁻ˣ)',1,'0 = 10 − C → C = 10.'],
      ['C = 0',0,'0 = 10 − C → C = 10.','anfangswert'],
      ['C = 10 — also v = 10e⁻ˣ',0,'v = 10 − 10e⁻ˣ — die Lücke zu 10 zerfällt.','vorzeichen']]}
    ],
    fact:'Endgeschwindigkeit ist nur ein stabiles Gleichgewicht mit dramatischem Namen: Gravitation und Luftwiderstand sind sich über 10 m/s einig.'}
  ]},

{ id:25, ch:7, name:'Der Angewandte Archipel', tier:'Abitur',
  diag:{correct:['separable','autonomous','linear'],
    why:'Dreifach begabt, jedes einzelne — Tanks, Schaltkreise und Isotope laufen alle auf demselben Motor.'},
  exercises:[
  { eqHTML:'dA/dx = 1 − A/10', window:{xmin:-1,xmax:22,ymin:-1,ymax:11.5}, x0:0, y0:0, xT:20,
    f:(x,y)=>1-y/10, sol:x=>10*(1-Math.exp(-x/10)), solHTML:'A = 10(1 − e<sup>−x/10</sup>)',
    merk:'Mischung: dA/dt = Zufluss − Abfluss. Erst modellieren, dann lösen.',
    steps:[
     {q:'Ein 50-L-Tank: 5 L/min fließen HINEIN mit 0,2 kg/L Salz; 5 L/min laufen ab, gut durchmischt. Stelle die DGL auf:', h:['Zufluss: 5·0,2. Abfluss: 5·(A/50).'],
      o:[
      ['dA/dx = 1 − A/10',1,'Zufluss 5·0,2 = 1 kg/min; Abfluss 5·(A/50) = A/10 kg/min.'],
      ['dA/dx = 1 − A/5',0,'Die Abflusskonzentration ist A/50, mal 5 L/min → A/10.','konzept'],
      ['dA/dx = 5 − A/10',0,'Zufluss ist 5 × 0,2 = 1 kg/min, nicht 5.','konstante']]},
     {q:'Das Gleichgewicht — die stationäre Salzmenge:', h:['Setze 1 − A/10 = 0.'],
      o:[
      ['A = 10 kg',1,'1 − A/10 = 0. Der Tank sättigt bei 10.'],
      ['A = 5 kg',0,'Setze 1 − A/10 = 0 → A = 10.','anfangswert'],
      ['A = 50 kg',0,'50 ist das Volumen, nicht die Salzlade.','konzept']]},
     {q:'Löse (sie ist linear — oder trenne):', h:['Gleichgewicht plus zerfallende Lücke.'],
      o:[
      ['A = 10 + C·e<sup>−x/10</sup>',1,'Gleichgewicht plus eine zerfallende Lücke.'],
      ['A = 10 + C·e<sup>−10x</sup>',0,'Die Rate ist 1/10 — der Exponent ist −x/10.','konstante'],
      ['A = C·e<sup>−x/10</sup>',0,'Vergiss das Gleichgewicht 10 nicht.','konstante']]},
     {q:'Setze A(0) = 0 an (zu Beginn pures Wasser):', h:['0 = 10 + C.'],
      o:[
      ['C = −10 — A = 10(1 − e<sup>−x/10</sup>)',1,'Leer starten heißt eine NEGATIVE Lücke.'],
      ['C = 10',0,'0 = 10 + C → C = −10.','vorzeichen'],
      ['C = 0',0,'Dann wäre A ≡ 10 — aber der Tank startet rein.','anfangswert']]},
     {q:'Nach sehr langer Zeit:', h:['Die Lücke zerfällt für immer.'],
      o:[
      ['A nähert sich 10 kg, ohne ganz anzukommen',1,'Die Lücke 10e^(−x/10) zerfällt für immer.'],
      ['A erreicht exakt 10 kg',0,'Exponentialfunktionen landen nie.','konzept'],
      ['A wächst über 10 hinaus',0,'Über 10 zeigt das Feld nach unten.','konzept']]}
    ],
    fact:'Der Tank hinkt seinem Gleichgewicht für immer um 10e^(−x/10) kg hinterher — dieselbe exponentielle Lücke wie abkühlender Kaffee und fallende Fallschirmspringer. Eine Gleichung, viele Kostüme.'},

  { eqHTML:'dv/dx = (12 − v)/2', window:{xmin:-0.5,xmax:7,ymin:-1,ymax:13.5}, x0:0, y0:0, xT:6,
    f:(x,y)=>(12-y)/2, sol:x=>12*(1-Math.exp(-x/2)), solHTML:'v = 12(1 − e<sup>−x/2</sup>)',
    merk:'RC-Glied: Lücke zerfällt wie e^(−x/RC).',
    steps:[
     {q:'Ein Kondensator lädt über einen Widerstand aus einer 12-V-Quelle (Zeitkonstante RC = 2). Die DGL:', h:['Die Lücke zur Quelle zerfällt mit 1/RC.'],
      o:[
      ['dv/dx = (12 − v)/2',1,'Die Lücke zur Quelle zerfällt mit Rate 1/RC.'],
      ['dv/dx = 12 − v/2',0,'Die GANZE Lücke (12 − v) wird durch 2 geteilt.','konzept'],
      ['dv/dx = (v − 12)/2',0,'Laden SCHLIESST die Lücke — das Vorzeichen läuft Richtung 12.','vorzeichen']]},
     {q:'Das Gleichgewicht:', h:['Setze (12 − v)/2 = 0.'],
      o:[
      ['v = 12 — die Quellspannung',1,'Der Kondensator kann nie mehr erreichen, als ihn speist.'],
      ['v = 6',0,'Setze (12 − v)/2 = 0 → v = 12.','anfangswert'],
      ['v = 0',0,'Bei v = 0 zeigt das Feld nach OBEN — Laden.','konzept']]},
     {q:'Löse mit v(0) = 0:', h:['C = −12 in v = 12 + Ce^(−x/2).'],
      o:[
      ['v = 12(1 − e<sup>−x/2</sup>)',1,'C = −12 in v = 12 + Ce^(−x/2).'],
      ['v = 12(1 − e<sup>−2x</sup>)',0,'Die Zeitkonstante ist 2 → Exponent −x/2.','konstante'],
      ['v = 12e<sup>−x/2</sup>',0,'Das zerfällt von 12 — wir starten bei 0 und steigen.','konzept']]},
     {q:'Nach einer Zeitkonstante (x = 2) ist die Lücke zu 12 geschrumpft auf:', h:['e⁻¹ ≈ 37 %.'],
      o:[
      ['e⁻¹ ≈ 37 % ihrer ursprünglichen Größe',1,'Etwa 63 % geladen — die klassische Faustregel.'],
      ['50 %',0,'Exponentiell, nicht halbierend: Der Faktor ist e⁻¹.','konzept'],
      ['e⁻¹ ≈ 63 %',0,'Fast — 63 % der Lücke sind WEG, 37 % BLEIBEN.','konzept']]},
     {q:'Überschwingt die Spannung je 12?', h:['Systeme erster Ordnung nähern sich monoton.'],
      o:[
      ['Nie — Systeme erster Ordnung nähern sich monoton',1,'Keine Trägheit, kein Überschwingen.'],
      ['Einmal, dann Einpendeln',0,'Überschwingen bräuchte eine zweite Ableitung — ein Schaltkreis erster Ordnung hat keine.','konzept'],
      ['Für immer, nachklingend',0,'Das wäre ein LC-Kreis — füge erst eine Spule hinzu!','konzept']]}
    ],
    fact:'Kondensatorladen ist abkühlender Kaffee rückwärts: Die Lücke zum Ziel zerfällt immer wie e^(−x/RC). Eine Zeitkonstante = 63 % des Weges.'},

  { eqHTML:'dy/dx = −(ln2/10)·y', window:{xmin:-1,xmax:42,ymin:-0.1,ymax:1.15}, x0:0, y0:1, xT:20,
    f:(x,y)=>-(Math.LN2/10)*y, sol:x=>Math.pow(2,-x/10), solHTML:'y = 2<sup>−x/10</sup>',
    merk:'Halbwertszeit T ⇒ k = ln2/T.',
    steps:[
     {q:'Ein Isotop hat eine Halbwertszeit von 10 (Jahrhunderten): y(10) = ½. Mit y = Ce^(kx) und y(0) = 1 finde k:', h:['e^(10k) = ½ → logarithmieren.'],
      o:[
      ['k = −ln2/10 ≈ −0,069',1,'e^(10k) = ½ → 10k = −ln 2.'],
      ['k = −ln10/2',0,'Logarithmiere BEIDE Seiten: 10k = −ln 2.','log'],
      ['k = −10 ln2',0,'Dividiere durch 10: k = −ln2/10.','konstante']]},
     {q:'Also lautet die DGL:', h:['y′ = ky.'],
      o:[
      ['dy/dx = −(ln2/10)·y',1,'Eine sanfte Zerfallsrate ≈ 0,069 pro Jahrhundert.'],
      ['dy/dx = −(ln10/2)·y',0,'k = −ln2/10 aus der Halbwertszeit.','anfangswert'],
      ['dy/dx = −10·ln2·y',0,'Das ist 100× zu schnell.','konstante']]},
     {q:'Die Lösung:', h:['Jede 10 Einheiten halbiert sich y.'],
      o:[
      ['y = 2<sup>−x/10</sup>',1,'Jede 10 Einheiten halbiert sich y — als Zweierpotenz geschrieben.'],
      ['y = e<sup>−10x</sup>',0,'Die Rate ist ln2/10 ≈ 0,069, nicht 10.','anfangswert'],
      ['y = 10<sup>−x/2</sup>',0,'Halbieren heißt Basis 2, Exponent −x/10.','konzept']]},
     {q:'Eine Probe mit ¼ des Isotops ist wie alt?', h:['¼ = (½)².'],
      o:[
      ['x = 20 — zwei Halbwertszeiten',1,'¼ = (½)².'],
      ['x = 10',0,'Eine Halbwertszeit lässt ½, nicht ¼.','konzept'],
      ['x = 40',0,'Vier Halbwertszeiten würden 1/16 lassen.','konzept']]},
     {q:'Verglichen mit y′ = −y (k = −1) zerfällt dieses Isotop:', h:['1/0,069 ≈ 14,5.'],
      o:[
      ['~14× langsamer',1,'1/0,069 ≈ 14,5.'],
      ['Gleich schnell',0,'k ≈ 0,069 vs. 1 — weit sanfter.','konzept'],
      ['Schneller',0,'Kleines |k| heißt langsamer Zerfall.','konzept']]}
    ],
    fact:'Halbwertszeit 10, k = ln2/10 ≈ 0,069: Nach 20 Jahrhunderten bleibt ein Viertel, nach 40 nur 6 %. Archäologie ist nur Logarithmen.'}
  ]},

/* ===== KAPITEL 8 · DIE PHASEN-EBENEN ===== */

{ id:20, ch:8, name:'Der Oszillator-Abgrund', vec:true, tier:'Hochschule',
  diag:{correct:['secondorder'],
    why:'y″ taucht auf — linear zweiter Ordnung. Wandle in ein System um und betritt die Phasenebene: horizontal = y, vertikal = y′.'},
  exercises:[
  { eqHTML:'y″ = −y', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-1.5,xmax:1.5,ymin:-1.5,ymax:1.5}, x0:1, y0:0, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.28,
    f:(x,y)=>[y,-x], solHTML:'y = cos x',
    merk:'y″ = −y: In der (y, y′)-Ebene ist jede Bahn ein Kreis.',
    steps:[
     {q:'Wandle in ein System erster Ordnung um: Setze v = y′. Dann:', h:['y″ = v′.'],
      o:[
      ['y′ = v, v′ = −y',1,'y″ = v′ und die Gleichung sagt y″ = −y.'],
      ['y′ = −v, v′ = y',0,'y″ = v′ = −y — behalte das Minus bei y.','vorzeichen'],
      ['y′ = y, v′ = −v',0,'v ist die ABLEITUNG von y, keine Kopie.','konzept']]},
     {q:'Finde die Gleichgewichte des Systems:', h:['Beide Komponenten null setzen.'],
      o:[
      ['Nur (0, 0) — der Ursprung',1,'Setze sowohl v als auch −y null.'],
      ['(1, 0) und (0, 1)',0,'Bei (1,0): v′ = −1 — in Bewegung.','konzept'],
      ['Überall auf der v-Achse',0,'v′ = −y = 0 verlangt y = 0, UND y′ = v = 0.','konzept']]},
     {q:'Charakteristische Gleichung von y″ + y = 0:', h:['−y rüberholen: +y.'],
      o:[
      ['r² + 1 = 0',1,'Hole −y rüber: y″ + y = 0.'],
      ['r² − 1 = 0',0,'Das wäre y″ = y.','vorzeichen'],
      ['r + 1 = 0',0,'y″ trägt r² bei.','konzept']]},
     {q:'Die Wurzeln sind r = ±i. Die allgemeine Lösung ist:', h:['Rein imaginäre Wurzeln → Oszillation.'],
      o:[
      ['y = C₁cos x + C₂sin x',1,'Rein imaginäre Wurzeln → Oszillation.'],
      ['y = C₁eˣ + C₂e⁻ˣ',0,'Das sind die REELLEN Wurzeln (r = ±1).','konzept'],
      ['y = C₁ + C₂x',0,'Das ist der Doppelwurzel-Fall r = 0.','konzept']]},
     {q:'Setze y(0) = 1, y′(0) = 0 an:', h:['1 = C₁; y′(0) = C₂.'],
      o:[
      ['y = cos x',1,'1 = C₁; y′ = −C₁sin + C₂cos → 0 = C₂.'],
      ['y = sin x',0,'sin 0 = 0 ≠ 1.','anfangswert'],
      ['y = cos x + sin x',0,'y′(0) = 1 ≠ 0.','anfangswert']]},
     {q:'In der Phasenebene (horizontal y, vertikal y′) zeichnet diese Lösung:', h:['Erste Bewegung: v = −sin x < 0.'],
      o:[
      ['Einen Kreis — im Uhrzeigersinn',1,'Von (1,0) aus taucht die Geschwindigkeit zuerst ab: v = −sin x < 0.'],
      ['Einen Kreis — gegen den Uhrzeigersinn',0,'Prüfe die erste Bewegung: v wird negativ — abwärts auf dem Bildschirm.','konzept'],
      ['Eine nach innen laufende Spirale',0,'Keine Dämpfung — die Energie stirbt nie.','konzept']]}
    ],
    fact:'y″ = −y ist die perfekte Feder: In der (y, y′)-Ebene ist jede Bahn ein Kreis — ein ewiger Handel zwischen Position und Geschwindigkeit.'},

  { eqHTML:'y″ + 2y′ + y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.3,xmax:1.2,ymin:-0.55,ymax:1.2}, x0:1, y0:0, tGoal:3, tFull:6, goalR:0.16,
    f:(x,y)=>[y,-2*y-x], solHTML:'y = (1 + x)e<sup>−x</sup>',
    merk:'Doppelwurzel ⇒ der Extra-Faktor x.',
    steps:[
     {q:'Charakteristische Gleichung:', h:['y″ → r², 2y′ → 2r, y → 1.'],
      o:[
      ['r² + 2r + 1 = 0',1,'y″ → r², 2y′ → 2r, y → 1.'],
      ['r² + 2r = 0',0,'Der y-Term trägt +1 bei.','konstante'],
      ['r² + r + 1 = 0',0,'Der y′-Koeffizient ist 2.','konstante']]},
     {q:'Faktorisiere:', h:['Perfektes Quadrat.'],
      o:[
      ['(r + 1)² = 0 — eine doppelte reelle Wurzel r = −1',1,'Perfektes Quadrat.'],
      ['(r + 2)(r − 1) = 0',0,'Ausmultipliziert: r² + r − 2 ≠ r² + 2r + 1.','konzept'],
      ['r = ±i',0,'Das wäre keine Dämpfung — aber wir haben ein 2y′-Glied.','konzept']]},
     {q:'Doppelte Wurzel: Die allgemeine Lösung ist:', h:['Die Doppelwurzel erzwingt das extra x.'],
      o:[
      ['y = (C₁ + C₂x)e⁻ˣ',1,'Die doppelte Wurzel erzwingt das zusätzliche x.'],
      ['y = C₁e⁻ˣ + C₂eˣ',0,'Nur bei verschiedenen Wurzeln.','konzept'],
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',0,'Das sind komplexe Wurzeln.','konzept']]},
     {q:'Setze y(0) = 1, y′(0) = 0 an:', h:['y(0) = C₁; y′(0) = C₂ − C₁.'],
      o:[
      ['C₁ = 1, C₂ = 1 — y = (1 + x)e⁻ˣ',1,'y(0) = C₁ = 1; y′(0) = C₂ − C₁ = 0 → C₂ = 1.'],
      ['C₁ = 1, C₂ = 0',0,'y′(0) = C₂ − C₁ = 0 erzwingt C₂ = 1.','anfangswert'],
      ['C₁ = 0, C₂ = 1',0,'y(0) = C₁ = 1.','anfangswert']]},
     {q:'Das ist kritische Dämpfung — die Masse:', h:['Goldilocks-Zone der Dämpfung.'],
      o:[
      ['Kehrt so schnell wie möglich zur Ruhe zurück, ohne zu oszillieren',1,'Die Goldilocks-Zone der Dämpfung.'],
      ['Oszilliert um 0',0,'Keine komplexen Wurzeln — keine Oszillation.','konzept'],
      ['Überschwingt einmal',0,'(1+x)e⁻ˣ > 0 für x > −1 — sie kreuzt null nie.','konzept']]}
    ],
    fact:'Kritische Dämpfung: Die Doppelwurzel r = −1 zeigt sich als das extra x in (1+x)e⁻ˣ — der schnellste Totstop, den die Natur erlaubt.'},

  { eqHTML:'y″ = y', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.6,xmax:2.8,ymin:-0.6,ymax:2.8}, x0:1, y0:0, tGoal:1, tFull:1.6, goalR:0.3,
    f:(x,y)=>[y,x], solHTML:'y = cosh x',
    merk:'Vorzeichen umdrehen: Kreise werden Hyperbeln — der Sattel.',
    steps:[
     {q:'Wandle in ein System um (v = y′):', h:['y″ = v′ = y.'],
      o:[
      ['y′ = v, v′ = y',1,'y″ = v′ = y.'],
      ['y′ = −v, v′ = −y',0,'Die Gleichung sagt y″ = +y.','vorzeichen'],
      ['y′ = y, v′ = v',0,'v ist die Ableitung von y.','konzept']]},
     {q:'Charakteristische Gleichung und Wurzeln:', h:['r² − 1 = 0.'],
      o:[
      ['r² − 1 = 0 → r = ±1 — reell, entgegengesetzte Vorzeichen',1,'Ein Sattel entsteht.'],
      ['r² + 1 = 0 → r = ±i',0,'Das ist y″ = −y.','vorzeichen'],
      ['r² − 2r + 1 = 0 → r = 1 doppelt',0,'Hier gibt es kein y′-Glied.','konzept']]},
     {q:'Allgemeine Lösung:', h:['Verschiedene reelle Wurzeln.'],
      o:[
      ['y = C₁eˣ + C₂e⁻ˣ',1,'Verschiedene reelle Wurzeln.'],
      ['y = (C₁ + C₂x)eˣ',0,'Das wäre eine Doppelwurzel.','konzept'],
      ['y = C₁cos x + C₂sin x',0,'Das sind imaginäre Wurzeln.','konzept']]},
     {q:'Setze y(0) = 1, y′(0) = 0 an:', h:['C₁ + C₂ = 1 und C₁ − C₂ = 0.'],
      o:[
      ['C₁ = C₂ = ½ — y = ½(eˣ + e⁻ˣ) = cosh x',1,'C₁ + C₂ = 1 und C₁ − C₂ = 0.'],
      ['y = sinh x',0,'sinh 0 = 0 ≠ 1.','anfangswert'],
      ['y = eˣ',0,'y′(0) = 1 ≠ 0.','anfangswert']]},
     {q:'In der Phasenebene ist die Bahn y² − v² = 1:', h:['Sattel-Signatur.'],
      o:[
      ['Eine Hyperbel — das Kennzeichen eines Sattels',1,'Kippe das Vorzeichen von y″ = −y und die Kreise platzen zu Hyperbeln.'],
      ['Ein Kreis',0,'Kreise gehören zu y″ = −y.','konzept'],
      ['Eine Spirale',0,'Es gibt keinen Dämpfungsterm.','konzept']]}
    ],
    fact:'y″ = y ist die umgedrehte Feder: Die Phasenebenen-Kreise von y″ = −y werden zu Hyperbeln — der Sattel, Ursprung aller Instabilität.'}
  ]},

{ id:31, ch:8, name:'Der Überdämpfte', vec:true, tier:'Hochschule',
  diag:{correct:['secondorder'],
    why:'y″ mit starker Dämpfung — zwei verschiedene negative reelle Wurzeln. Der dritte Dämpfungsfall neben kritisch und unterdämpft.'},
  exercises:[
  { eqHTML:'y″ + 3y′ + 2y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.2,xmax:1.1,ymin:-0.5,ymax:1.1}, x0:1, y0:0, tGoal:3, tFull:4, goalR:0.18,
    f:(x,y)=>[y,-2*x-3*y], solHTML:'y = 2e<sup>−x</sup> − e<sup>−2x</sup>',
    merk:'Überdämpft: zwei reelle negative Wurzeln — langsamer als kritisch!',
    steps:[
     {q:'Charakteristische Gleichung:', h:['r² + 3r + 2 = 0.'],
      o:[
      ['r² + 3r + 2 = 0',1,'y″ → r², 3y′ → 3r, 2y → 2.'],
      ['r² + 3r = 0',0,'Der y-Term trägt +2 bei.','konstante'],
      ['r² + 2r + 3 = 0',0,'Der y′-Koeffizient ist 3.','konstante']]},
     {q:'Faktorisiere und finde die Wurzeln:', h:['(r+1)(r+2).'],
      o:[
      ['(r + 1)(r + 2) = 0 → r = −1 und r = −2',1,'Zwei verschiedene reelle negative Wurzeln: ÜBERdämpft.'],
      ['(r + 3)² = 0 → r = −3 doppelt',0,'Das wäre kritische Dämpfung.','konzept'],
      ['r = (−3 ± i)/2',0,'Die Diskriminante 9 − 8 = 1 > 0 — reelle Wurzeln.','konzept']]},
     {q:'Die allgemeine Lösung ist:', h:['Zwei verschiedene reelle Wurzeln.'],
      o:[
      ['y = C₁e⁻ˣ + C₂e⁻²ˣ',1,'Zwei verschiedene reelle Wurzeln.'],
      ['y = (C₁ + C₂x)e⁻ˣ',0,'Das wäre die Doppelwurzel.','konzept'],
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',0,'Das wären komplexe Wurzeln.','konzept']]},
     {q:'Setze y(0) = 1, y′(0) = 0 an:', h:['C₁ + C₂ = 1; −C₁ − 2C₂ = 0.'],
      o:[
      ['C₁ = 2, C₂ = −1 — y = 2e⁻ˣ − e⁻²ˣ',1,'C₁ + C₂ = 1 und −C₁ − 2C₂ = 0 → C₁ = 2, C₂ = −1.'],
      ['C₁ = 1, C₂ = 0',0,'Dann wäre y′(0) = −1 ≠ 0.','anfangswert'],
      ['C₁ = ½, C₂ = ½',0,'Prüfe y′(0): −½ − 1 = −1,5 ≠ 0.','anfangswert']]},
     {q:'Verglichen mit der kritisch gedämpften (1+x)e⁻ˣ kehrt diese Lösung …', h:['Der e⁻²ˣ-Term stirbt schnell, der e⁻ˣ-Term lingeriert.'],
      o:[
      ['Langsamer zurück — der e⁻ˣ-Term dominiert das Ende',1,'Überdämpfung ist paradoxerweise LANGSAMER als kritische Dämpfung: Der e⁻ˣ-Rest lingeriert.'],
      ['Schneller zurück',0,'Der langsamste Term e⁻ˣ setzt das Ende-Tempo.','konzept'],
      ['Oszillierend',0,'Reelle Wurzeln — keine Oszillation.','konzept']]}
    ],
    fact:'Überdämpfung: Zwei reelle negative Wurzeln, und die Lösung kehrt LANGSAMER zurück als bei kritischer Dämpfung — zu viel Dämpfung bremst auch den Rückweg.'}
  ]},

{ id:21, ch:8, name:'Die Ökologische Weite', vec:true, tier:'Hochschule',
  diag:{correct:['system'],
    why:'Zwei Unbekannte, die sich gemeinsam entwickeln — ein System. Willkommen in der Phasenebene von Räuber und Beute.'},
  exercises:[
  { eqHTML:'x′ = x(1 − y), y′ = y(x − 1)', icHTML:'x(0) = 2, y(0) = ½',
    window:{xmin:-0.2,xmax:3.2,ymin:-0.2,ymax:3.2}, x0:2, y0:0.5, tGoal:2, goalR:0.35,
    f:(x,y)=>[x*(1-y), y*(x-1)], solHTML:'geschlossene Bahn um (1, 1)',
    merk:'Lotka–Volterra: geschlossene Bahnen, ewiger Kreislauf.',
    steps:[
     {q:'Finde die Gleichgewichte (sowohl x′ = 0 ALS AUCH y′ = 0):', h:['x′ = 0 auf x = 0 oder y = 1; y′ = 0 auf y = 0 oder x = 1.'],
      o:[
      ['(0, 0) und (1, 1)',1,'x′ = 0 auf x = 0 oder y = 1; y′ = 0 auf y = 0 oder x = 1.'],
      ['Nur (1, 1)',0,'(0,0) funktioniert auch — beide Populationen ausgestorben.','konzept'],
      ['Nur (0, 0)',0,'(1,1) funktioniert auch — der Koexistenzpunkt.','konzept']]},
     {q:'Die Nullklinen x′ = 0 sind die Geraden:', h:['Wo hört die Beute auf, sich zu ändern?'],
      o:[
      ['x = 0 und y = 1',1,'Die Beute stoppt ihre Änderung auf diesen Geraden.'],
      ['x = 1 und y = 0',0,'Das sind die RÄUBER-Nullklinen.','konzept'],
      ['x = y',0,'Keine Nullkline dieses Systems.','konzept']]},
     {q:'Start bei (2, ½): Beute x = 2, Räuber y = ½. Wohin bewegt sich der Zustand?', h:['Berechne x′ und y′ am Startpunkt.'],
      o:[
      ['Rechts und aufwärts — Beute wächst (wenige Räuber), Räuber wachsen (viel Futter)',1,'x′ = 2(½) = 1 > 0 und y′ = ½(1) = ½ > 0.'],
      ['Links und abwärts',0,'Beide Ableitungen sind positiv bei (2, ½).','vorzeichen'],
      ['Gerade nach oben',0,'x′ = 1 — die Beute wächst auch.','konzept']]},
     {q:'Die Bahnen von Lotka–Volterra sind:', h:['Gibt es Dämpfung?'],
      o:[
      ['Geschlossene Schleifen um (1, 1) — Populationen kreisen für immer',1,'Keine Art gewinnt: der ewige Tanz.'],
      ['Spiralen nach (1, 1)',0,'Kein Dämpfungsterm — der Kreislauf zerfällt nie.','konzept'],
      ['Ausbrüche ins Unendliche',0,'Die Invariante x + y − ln x − ln y fängt jede Bahn.','konzept']]}
    ],
    fact:'Lotka–Volterra: Luchse und Hasen, Räuber und Beute — geschlossene Bahnen bedeuten: Der Kreislauf wiederholt sich für immer, angetrieben von nichts.'},

  { eqHTML:'x′ = x(1 − y), y′ = y(x − 1)', icHTML:'x(0) = 1,5, y(0) = 1,8',
    window:{xmin:-0.2,xmax:3.2,ymin:-0.2,ymax:3.2}, x0:1.5, y0:1.8, tGoal:2, goalR:0.35,
    f:(x,y)=>[x*(1-y), y*(x-1)], solHTML:'geschlossene Bahn um (1, 1)',
    merk:'Erhaltungsgröße V = x + y − ln x − ln y.',
    steps:[
     {q:'Dieses System hat eine Erhaltungsgröße. Prüfe V = x + y − ln x − ln y:', h:['Multipliziere aus: x′(1−1/x) + y′(1−1/y).'],
      o:[
      ['dV/dt = 0 — V ist auf jeder Bahn konstant',1,'x′(1−1/x) + y′(1−1/y) = (1−y)(x−1) + (x−1)(y−1) = 0. ✓'],
      ['dV/dt = 1',0,'Multipliziere beide Terme aus — sie heben sich exakt auf.','konzept'],
      ['V existiert nur nahe (1,1)',0,'Sie ist auf JEDER Bahn im positiven Quadranten erhalten.','konzept']]},
     {q:'Weil V erhalten bleibt, sind die Bahnen:', h:['Erhaltungsgröße = Niveaukurven.'],
      o:[
      ['Niveaukurven von V — geschlossene Schleifen um (1, 1)',1,'Eine Erhaltungsgröße fängt die Bewegung auf einer Schleife ein.'],
      ['Spiralen nach außen',0,'Erhaltung verbietet Drift.','konzept'],
      ['Geraden',0,'Niveaukurven von V krümmen sich um das Minimum bei (1,1).','konzept']]},
     {q:'Start bei (1,5; 1,8) — mehr Räuber, als die Beute ernähren kann. Was passiert zuerst?', h:['Prüfe x′ bei y = 1,8.'],
      o:[
      ['Beute schrumpft (x′ < 0), Räuber folgen später nach unten',1,'x′ = 1,5(1 − 1,8) < 0 — das Festmahl endet.'],
      ['Beute wächst weiter',0,'Mit y = 1,8 > 1 wird die Beute schneller gefressen, als sie sich vermehrt.','konzept'],
      ['Räuber sterben sofort',0,'y′ = 1,8(0,5) > 0 — vorerst genug Futter.','konzept']]},
     {q:'Der Punkt (0, 0) ist was für ein Gleichgewicht?', h:['Die Achsen sind die stabilen/instabilen Richtungen.'],
      o:[
      ['Ein Sattel — ausgestorbene Beute bei überlebenden Räubern fällt auf ihn; ausgestorbene Räuber lassen die Beute explodieren',1,'Die Achsen sind die stabilen/instabilen Richtungen.'],
      ['Eine stabile Spirale',0,'Nichts spiralt auf den Achsen.','konzept'],
      ['Ein Zentrum',0,'Zentren haben geschlossene Schleifen um sich — nicht hier.','konzept']]}
    ],
    fact:'Eine Erhaltungsgröße, unendlich viele geschlossene Bahnen: Das Lotka–Volterra-Invariante V = x + y − ln x − ln y ist die Energie der Ökologie.'}
  ]},

{ id:22, ch:8, name:'Der Spiral-Abgrund', vec:true, tier:'Hochschule',
  diag:{correct:['secondorder'],
    why:'y″ taucht auf — ein gedämpfter Oszillator zweiter Ordnung. In die Phasenebene, wo Dämpfung zur Spirale wird.'},
  exercises:[
  { eqHTML:'y″ + 2y′ + 2y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.35,xmax:1.15,ymin:-0.75,ymax:1.15}, x0:1, y0:0, tGoal:Math.PI, tFull:Math.PI*2, goalR:0.22,
    f:(x,y)=>[y,-2*x-2*y], solHTML:'y = e<sup>−x</sup>(cos x + sin x)',
    merk:'Komplexe Wurzeln α ± βi: e^αx mal Sinus/Cosinus.',
    steps:[
     {q:'Charakteristische Gleichung von y″ + 2y′ + 2y = 0:', h:['r² + 2r + 2.'],
      o:[
      ['r² + 2r + 2 = 0',1,'y″ → r², 2y′ → 2r, 2y → 2.'],
      ['r² + 2r = 0',0,'Der y-Term trägt +2 bei.','konstante'],
      ['r² + r + 2 = 0',0,'Der y′-Koeffizient ist 2.','konstante']]},
     {q:'Löse die quadratische Gleichung (Diskriminante 4 − 8 = −4):', h:['(−2 ± 2i)/2.'],
      o:[
      ['r = −1 ± i',1,'(−2 ± 2i)/2 — komplexe Wurzeln mit Realteil −1.'],
      ['r = 1 ± i',0,'−b/2 = −1 — der Realteil ist negativ.','vorzeichen'],
      ['r = −1 ± 2i',0,'√(−4) = 2i, und die 2 kürzt sich: −1 ± i.','konstante']]},
     {q:'Komplexe Wurzeln α ± βi geben welche allgemeine Lösung?', h:['Realteil in den Exponenten, Imaginärteil ist die Frequenz.'],
      o:[
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',1,'Realteil −1 in die Exponentialfunktion, Imaginärteil 1 ist die Frequenz.'],
      ['y = eˣ(C₁cos x + C₂sin x)',0,'Der Realteil −1 gehört in den Exponenten.','vorzeichen'],
      ['y = e⁻ˣ(C₁cos 2x + C₂sin 2x)',0,'Die Frequenz ist β = 1, nicht 2.','konstante']]},
     {q:'Setze y(0) = 1 und y′(0) = 0 an:', h:['y(0) = C₁; y′(0) = −C₁ + C₂.'],
      o:[
      ['C₁ = 1, C₂ = 1 — y = e⁻ˣ(cos x + sin x)',1,'y(0) = C₁ = 1; y′(0) = −C₁ + C₂ = 0 → C₂ = 1.'],
      ['C₁ = 1, C₂ = 0',0,'y′(0) = −C₁ + C₂ = 0 erzwingt C₂ = 1.','anfangswert'],
      ['C₁ = 1, C₂ = −1',0,'y′(0) = −C₁ + C₂ — mit C₂ = −1 wäre das −2 ≠ 0.','anfangswert']]},
     {q:'In der Phasenebene machen komplexe Wurzeln mit negativem Realteil den Ursprung zu einem:', h:['Rotation von ±i, Anziehung von −1.'],
      o:[
      ['Spiralförmige Senke — jede Bahn spiralt nach innen',1,'Rotation von ±i, Anziehung vom −1.'],
      ['Spiralförmige Quelle',0,'Der Realteil ist negativ — nach innen, nicht nach außen.','vorzeichen'],
      ['Zentrum',0,'Ein Zentrum bräuchte Realteil exakt 0 — rein ±i.','konzept']]},
     {q:'Nach einer vollen Periode 2π hat die Amplitude der Schwingung den Faktor …', h:['Die Hüllkurve e⁻ˣ bei 2π.'],
      o:[
      ['e⁻²π ≈ 0,002 multipliziert — praktisch tot',1,'Die Hüllkurve e⁻ˣ, ausgewertet bei 2π.'],
      ['e⁻π ≈ 0,043',0,'Das ist der Zerfall einer halben Periode.','konzept'],
      ['½',0,'Exponentieller Zerfall, keine Halbierung — der Faktor ist e⁻²π.','konzept']]}
    ],
    fact:'Unterdrämpft: Der Oszillator klingelt wie eine Glocke unter Wasser — jede volle Schwingung ist e⁻²π ≈ 0,2 % der letzten. In der Phasenebene: eine Spiralsenke.'},

  { eqHTML:'y″ + 2y′ + 2y = 0', icHTML:'y(0) = 0, y′(0) = 1',
    window:{xmin:-0.15,xmax:0.45,ymin:-0.25,ymax:1.15}, x0:0, y0:1, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.16,
    f:(x,y)=>[y,-2*x-2*y], solHTML:'y = e<sup>−x</sup> sin x',
    merk:'Gleiche Spiralsenke, anderer Einstieg.',
    steps:[
     {q:'Die charakteristischen Wurzeln sind r = −1 ± i (gleiche Gleichung). Die allgemeine Lösung ist:', h:['Gleiche Familie — die AW wählt das Mitglied.'],
      o:[
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',1,'Gleiche Familie — die Anfangsbedingungen wählen das Mitglied.'],
      ['y = e⁻ˣ(C₁cos x − C₂sin x)',0,'Beide Trigo-Terme reiten auf demselben e⁻ˣ.','vorzeichen'],
      ['y = C₁e⁻ˣ + C₂eˣ',0,'Das sind reelle Wurzeln — unsere sind komplex.','konzept']]},
     {q:'Setze y(0) = 0 an:', h:['cos 0 = 1.'],
      o:[
      ['C₁ = 0, also y = C₂e⁻ˣ sin x',1,'cos 0 = 1 tötet den ersten Term.'],
      ['C₂ = 0, also y = C₁e⁻ˣ cos x',0,'y(0) = C₁ — für 0 muss C₁ verschwinden.','anfangswert'],
      ['C₁ = C₂',0,'Nur C₁ wird durch y(0) = 0 festgenagelt.','konzept']]},
     {q:'Setze y′(0) = 1 an (differentiiere C₂e⁻ˣ sin x):', h:['y′ = C₂e⁻ˣ(cos x − sin x).'],
      o:[
      ['C₂ = 1 — y = e⁻ˣ sin x',1,'y′ = C₂e⁻ˣ(cos x − sin x), also y′(0) = C₂.'],
      ['C₂ = −1',0,'y′(0) = +C₂ — kein Minus.','vorzeichen'],
      ['C₂ = 0',0,'Dann wäre y ≡ 0, aber y′(0) = 1.','anfangswert']]},
     {q:'Die Hüllkurve der Schwingung:', h:['|sin x| ≤ 1.'],
      o:[
      ['y lebt zwischen −e⁻ˣ und e⁻ˣ',1,'|sin x| ≤ 1, also wird e⁻ˣ sin x von ±e⁻ˣ eingesperrt.'],
      ['y lebt zwischen −1 und 1',0,'Der e⁻ˣ-Zerfall zieht die Falle mit wachsendem x enger.','konzept'],
      ['y lebt zwischen ±eˣ',0,'Zerfall, kein Wachstum — die Hüllkurve schrumpft.','vorzeichen']]},
     {q:'Der erste Gipfel liegt bei x = π/4, wo y =', h:['e^(−π/4)·sin(π/4).'],
      o:[
      ['e<sup>−π/4</sup>·sin(π/4) ≈ 0,32',1,'Das Produkt einer sterbenden Exponentialfunktion und eines steigenden Sinus.'],
      ['1',0,'Die Hüllkurve ist bei π/4 schon unter 1 gefallen.','anfangswert'],
      ['0,5',0,'e^(−π/4) ≈ 0,456, mal √2/2 ≈ 0,707 — etwa 0,32.','potenzregel']]}
    ],
    fact:'Gleiche Spiralsenke, anderer Platz: Jede Anfangsbedingung ist ein anderer Einstieg auf dieselbe nach innen laufende Spirale — die Hüllkurve e⁻ˣ regiert sie alle.'}
  ]},

{ id:23, ch:8, name:'Der Gleichgewichts-Zoo', vec:true, tier:'Hochschule',
  diag:{correct:['system'],
    why:'Zwei Unbekannte, geradlinige Regeln — ein lineares System. Die Eigenwerte entscheiden über die Persönlichkeit des Ursprungs.'},
  exercises:[
  { eqHTML:'x′ = x, y′ = −2y', icHTML:'x(0) = 0,4, y(0) = 1,2',
    window:{xmin:-0.3,xmax:1.5,ymin:-0.3,ymax:1.6}, x0:0.4, y0:1.2, tGoal:1, tFull:1.4, goalR:0.15,
    f:(x,y)=>[x,-2*y], solHTML:'Bahn: x²y = 0,192',
    merk:'Sattel: rein längs der stabilen Achse, raus längs der instabilen.',
    steps:[
     {q:'Das System ist diagonal — lies die Eigenwerte ab:', h:['Diagonale ablesen.'],
      o:[
      ['λ = 1 und −2',1,'x′ = x wächst (λ = 1), y′ = −2y zerfällt (λ = −2).'],
      ['λ = 1 und 2',0,'y′ = −2y — der zweite Eigenwert ist negativ.','vorzeichen'],
      ['λ = −1 und −2',0,'x′ = +x — der erste Eigenwert ist positiv.','vorzeichen']]},
     {q:'Eigenwerte mit entgegengesetzten Vorzeichen machen den Ursprung zu einem:', h:['Eine Richtung zieht an, eine stößt ab.'],
      o:[
      ['Sattel',1,'Eine Richtung zieht an, die andere stößt ab.'],
      ['Knoten-Senke',0,'Eine Senke bräuchte beide Eigenwerte negativ.','konzept'],
      ['Spirale',0,'Spiralen bräuchten komplexe Eigenwerte — diese sind reell.','konzept']]},
     {q:'Welche Achse ist die STABILE Richtung (Fluss Richtung 0)?', h:['Negativer Eigenwert = Anziehung.'],
      o:[
      ['Die y-Achse — λ = −2 zieht y auf 0',1,'Lösungen auf der y-Achse stürzen in den Ursprung.'],
      ['Die x-Achse',0,'Dort gilt λ = 1 — die x-Achse stößt ab.','vorzeichen'],
      ['Beide Achsen',0,'Nur die y-Achse hat einen negativen Eigenwert.','konzept']]},
     {q:'Bahnen erhalten x²y (Prüfe: d/dt(x²y) = 2x²y + x²(−2y) = 0). Durch (0,4; 1,2):', h:['0,4² · 1,2.'],
      o:[
      ['x²y = 0,192',1,'0,16 × 1,2 — Bahnen sind Kurven y = 0,192/x².'],
      ['x²y = 0,48',0,'Das ist xy — die Invariante quadriert das x.','potenzregel'],
      ['xy² = 0,48',0,'Quadriere das x, nicht das y: d/dt(x²y) = 0.','potenzregel']]},
     {q:'Sage deine Spur von (0,4; 1,2) voraus:', h:['Die instabile Richtung gewinnt langfristig.'],
      o:[
      ['x wächst, während y kollabiert — die Bahn schmiegt sich an die x-Achse und entweicht nach rechts',1,'Die instabile Richtung gewinnt auf lange Sicht.'],
      ['Die Bahn spiralt in den Ursprung',0,'Reelle Eigenwerte — keine Rotation.','konzept'],
      ['Die Bahn nähert sich der y-Achse',0,'Die y-Richtung zerfällt; die Bahn verlässt sie.','konzept']]}
    ],
    fact:'Ein Sattel: Rein schweben entlang der stabilen Achse, rausgeschleudert entlang der instabilen. Bahnen erinnern sich für immer an x²y = C.'},

  { eqHTML:'x′ = −x, y′ = −3y', icHTML:'x(0) = 1, y(0) = 1',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:1.3}, x0:1, y0:1, tGoal:2, tFull:3, goalR:0.15,
    f:(x,y)=>[-x,-3*y], solHTML:'Bahn: y = x³',
    merk:'Knoten: Alle Bahnen tangential zur LANGSAMEN Richtung.',
    steps:[
     {q:'Eigenwerte von x′ = −x, y′ = −3y:', h:['Beide negativ.'],
      o:[
      ['λ = −1 und −3',1,'Beide negativ — alles fließt in den Ursprung.'],
      ['λ = 1 und 3',0,'Beide Vorzeichen sind hier negativ.','vorzeichen'],
      ['λ = −1 und 3',0,'y′ = −3y — beide zerfallen.','vorzeichen']]},
     {q:'Beide Eigenwerte negativ → der Ursprung ist ein:', h:['Keine Rotation, alles nach innen.'],
      o:[
      ['Knoten-Senke',1,'Keine Rotation (reelle Wurzeln), alles nach innen.'],
      ['Sattel',0,'Ein Sattel bräuchte entgegengesetzte Vorzeichen.','konzept'],
      ['Spiralsenke',0,'Reelle Eigenwerte können nicht spiralen.','konzept']]},
     {q:'Für t → ∞ nähern sich die Bahnen dem Ursprung tangential zu welcher Richtung?', h:['Die schnelle Komponente stirbt zuerst.'],
      o:[
      ['Der x-Achse — die LANGSAME Richtung (λ = −1)',1,'Die schnelle Komponente e⁻³ᵗ stirbt zuerst; e⁻ᵗ lingeriert.'],
      ['Der y-Achse — der schnellen Richtung',0,'Schneller Zerfall verschwindet schnell — Bahnen schmiegen sich nicht daran.','konzept'],
      ['Keiner bevorzugten Richtung',0,'Die Raten unterscheiden sich, also dominiert eine den Zugang.','konzept']]},
     {q:'Eliminiere t (x = e⁻ᵗ, y = e⁻³ᵗ):', h:['(e⁻ᵗ)³ = e⁻³ᵗ.'],
      o:[
      ['y = x³',1,'(e⁻³ᵗ) = (e⁻ᵗ)³.'],
      ['y = 3x',0,'Kubiere, multipliziere nicht: e⁻³ᵗ = (e⁻ᵗ)³.','potenzregel'],
      ['y = x',0,'Die Raten unterscheiden sich — die Bahn krümmt sich.','konzept']]},
     {q:'Von (1, 1) aus macht die Spur:', h:['y = x³ fällt schneller als x.'],
      o:[
      ['Krümmt sich in den Ursprung, flacher werdend auf der x-Achse',1,'y = x³ taucht schneller als x.'],
      ['Eine Gerade in den Ursprung',0,'Nur die Achsen selbst gehen gerade hinein.','konzept'],
      ['Kreist den Ursprung',0,'Keine komplexen Eigenwerte — keine Rotation.','konzept']]}
    ],
    fact:'Verschiedene negative Eigenwerte machen einen Knoten: Jede Bahn knallt tangential zur langsamen Richtung in den Ursprung — der schnelle Zerfall stirbt zuerst.'},

  { eqHTML:'x′ = x − y, y′ = x + y', icHTML:'x(0) = 0,5, y(0) = 0',
    window:{xmin:-0.3,xmax:1.6,ymin:-0.3,ymax:1.6}, x0:0.5, y0:0, tGoal:1, tFull:1.3, goalR:0.16,
    f:(x,y)=>[x-y,x+y], solHTML:'Bahn: r = ½eᵗ, gegen den Uhrzeigersinn',
    merk:'Spiralquelle: Rotation vom Imaginärteil, Explosion vom positiven Realteil.',
    steps:[
     {q:'Die Matrix [[1, −1], [1, 1]] hat Spur 2 und Determinante 2. Die Eigenwerte sind:', h:['λ² − 2λ + 2 = 0.'],
      o:[
      ['λ = 1 ± i',1,'λ² − 2λ + 2 = 0 → (2 ± √(−4))/2.'],
      ['λ = −1 ± i',0,'−Spur/2 = +1 — der Realteil ist positiv.','vorzeichen'],
      ['λ = ±i',0,'Rein imaginär bräuchte Spur 0 — hier ist sie 2.','konstante']]},
     {q:'Komplexe Eigenwerte mit POSITIVEM Realteil machen den Ursprung zu einem:', h:['Rotation plus Explosion.'],
      o:[
      ['Spiralförmige Quelle',1,'Rotation von ±i, Explosion vom +1.'],
      ['Spiralsenke',0,'Positiver Realteil drückt nach außen.','vorzeichen'],
      ['Zentrum',0,'Ein Zentrum bräuchte Realteil 0.','konzept']]},
     {q:'Wohin dreht die Rotation? Werte das Feld bei (1, 0) aus:', h:['x′ = 1, y′ = 1.'],
      o:[
      ['(1, 1) — aufwärts und rechts: gegen den Uhrzeigersinn',1,'Das Feld zeigt „nach vorn und herum“ um den Kreis.'],
      ['(1, −1) — abwärts und rechts: im Uhrzeigersinn',0,'x′ = 1 − 0 = 1, y′ = 1 + 0 = 1 — beide positiv.','konzept'],
      ['(−1, 0) — rein nach links',0,'Berechne: x′ = x − y = 1, y′ = x + y = 1.','konzept']]},
     {q:'Der Abstand zum Ursprung wächst wie:', h:['Der Realteil treibt das Wachstum.'],
      o:[
      ['eᵗ — nach einer Zeiteinheit ×e ≈ 2,72',1,'Der Realteil 1 treibt das Wachstum.'],
      ['t — linear',0,'Komplexe Eigenwerte bedeuten exponentiellen Radius.','konzept'],
      ['Er bleibt konstant',0,'Das wäre ein Zentrum — der Realteil ist +1.','konzept']]},
     {q:'Sage deine Spur von (0,5; 0) voraus:', h:['Folge den Pfeilen — raus und herum.'],
      o:[
      ['Spiralt nach außen, gegen den Uhrzeigersinn',1,'Folge den Pfeilen — raus und herum.'],
      ['Spiralt nach innen',0,'Der Realteil ist positiv — nach außen.','vorzeichen'],
      ['Entweicht geradlinig entlang der x-Achse',0,'Es gibt keine reellen Eigenvektoren — nichts geht gerade.','konzept']]}
    ],
    fact:'Spiralförmige Quelle: Rotation vom Imaginärteil, Explosion vom positiven Realteil. Laufe die Zeit rückwärts und sie wird zur Spiralsenke.'}
  ]},

{ id:24, ch:8, name:'Die Konkurrierenden Kolonien', vec:true, tier:'Hochschule',
  diag:{correct:['system'],
    why:'Zwei konkurrierende Arten — ein nichtlineares System. Nullklinen und Gleichgewichte erzählen die Geschichte.'},
  exercises:[
  { eqHTML:'x′ = x(2 − x − y/2), y′ = y(2 − x/2 − y)', icHTML:'x(0) = 0,3, y(0) = 0,8',
    window:{xmin:-0.2,xmax:2.3,ymin:-0.2,ymax:2.3}, x0:0.3, y0:0.8, tGoal:4, tFull:6, goalR:0.22,
    f:(x,y)=>[x*(2-x-y/2), y*(2-x/2-y)], solHTML:'Bahn in den Koexistenz-Knoten (4/3, 4/3)',
    merk:'Selbstbegrenzung stabilisiert Koexistenz.',
    steps:[
     {q:'Finde ALLE Gleichgewichte (x′ = 0 UND y′ = 0):', h:['Achsen geben drei; die Nullklinen schneiden sich bei (4/3, 4/3).'],
      o:[
      ['(0,0), (2,0), (0,2) und (4/3, 4/3)',1,'Die Achsen geben drei; die Nullklinen 2x+y=4 und x+2y=4 schneiden sich bei (4/3, 4/3).'],
      ['Nur (0, 0) und (4/3, 4/3)',0,'(2,0) und (0,2) funktionieren auch — eine Art allein auf ihrer Kapazität.','konzept'],
      ['Nur (4/3, 4/3)',0,'Drei weitere leben auf den Achsen.','konzept']]},
     {q:'Die x-Nullklinen (wo x′ = 0) sind:', h:['x(2 − x − y/2) = 0.'],
      o:[
      ['x = 0 und 2x + y = 4',1,'x(2 − x − y/2) = 0.'],
      ['x = 0 und x + 2y = 4',0,'Das sind die y-Nullklinen.','konzept'],
      ['y = 0 und x = 2',0,'y = 0 ist eine y-Nullkline, und die gene ist 2x + y = 4.','konzept']]},
     {q:'Jede Art begrenzt SICH SELBST (Koeffizient 1) stärker als die andere (½). Der Koexistenzpunkt (4/3, 4/3) ist:', h:['Selbstbegrenzung dämpft die Ausschläge.'],
      o:[
      ['Stabil — ein echter Attraktor',1,'Selbstbegrenzung dämpft die Ausschläge: Bahnen setzen sich fest.'],
      ['Ein Sattel — eine Art gewinnt',0,'Gegenseitige Begrenzung ist schwächer als Selbstbegrenzung, also gewinnt keine.','konzept'],
      ['Ein Zentrum — neutrale Zyklen',0,'Das ist Lotka–Volterra; Selbstbegrenzung hier tötet die Zyklen.','konzept']]},
     {q:'Start bei (0,3; 0,8) — wenige von jeder — sage die Zukunft voraus:', h:['Der Knoten zieht alles Nahe an.'],
      o:[
      ['Beide wachsen und setzen sich bei Koexistenz (4/3, 4/3) fest',1,'Der Knoten zieht alles in der Nähe an.'],
      ['x verdrängt y',0,'Keine kann die andere hier ausschließen.','konzept'],
      ['Ewige Zyklen um (4/3, 4/3)',0,'Reelle Eigenwerte — kein Zyklus.','konzept']]},
     {q:'Verglichen mit Lotka–Volterra verwandelt die Selbstbegrenzung das neutrale Zentrum in:', h:['Die −x²- und −y²-Terme entleeren die „Energie“.'],
      o:[
      ['Einen stabilen Knoten — Zyklen sterben aus',1,'Die −x²- und −y²-Terme entleeren die „Energie“.'],
      ['Ein größeres Zentrum',0,'Selbstbegrenzung ist dissipativ — sie kann Zyklen nicht erhalten.','konzept'],
      ['Eine Quelle',0,'Sie zieht an, stößt nicht ab.','konzept']]}
    ],
    fact:'Selbstbegrenzung stabilisiert Koexistenz: Weil jede Art sich selbst (1) mehr zügelt als ihre Rivalin (½), zieht der Koexistenzknoten wirklich an — keine ewigen Zyklen mehr.'},

  { eqHTML:'x′ = x(2 − x − y/2), y′ = y(2 − x/2 − y)', icHTML:'x(0) = 1,8, y(0) = 0,3',
    window:{xmin:-0.2,xmax:2.3,ymin:-0.2,ymax:2.3}, x0:1.8, y0:0.3, tGoal:4, tFull:6, goalR:0.22,
    f:(x,y)=>[x*(2-x-y/2), y*(2-x/2-y)], solHTML:'Bahn in den Koexistenz-Knoten (4/3, 4/3)',
    merk:'Nullklinen wie eine Karte lesen: Zwischen ihnen zeigt das Feld nach oben-rechts.',
    steps:[
     {q:'Bei (1,8; 0,3): x′ = 1,8(2 − 1,8 − 0,15) = 0,09 — kaum Bewegung. Warum?', h:['2x + y = 3,9 ≈ 4.'],
      o:[
      ['x sitzt fast auf seiner Nullkline 2x + y = 4 (hier 3,9)',1,'Selbstbegrenzung: x ist nahe seiner Solo-Kapazität.'],
      ['x ist nahe dem Aussterben',0,'x = 1,8 ist groß — es ist Selbst-Verdrängung, nicht Seltenheit.','konzept'],
      ['Die Räuber haben sie gefressen',0,'y = 0,3 ist klein — Konkurrenz, nicht Prädation.','konzept']]},
     {q:'Unterdessen gilt y′ = 0,3(2 − 0,9 − 0,3) = 0,24 — y wächst frei. Warum?', h:['x + 2y = 2,4 ≪ 4.'],
      o:[
      ['y ist weit von seiner Nullkline x + 2y = 4 entfernt (hier 2,4)',1,'Reichlich Platz für die y-Population.'],
      ['y hat keine Nullkline',0,'Jede Art hat eine: x + 2y = 4.','konzept'],
      ['y begrenzt sich selbst weniger als x',0,'Beide selbstbegrenzen mit Koeffizient 1 — es ist die Position, die zählt.','konzept']]},
     {q:'Mit wachsendem y kreuzt das Paar die Nullkline 2x + y = 4. Dann wird x′:', h:['Über die Nullkline kippt das Vorzeichen.'],
      o:[
      ['Negativ — x wird unter 2 zurückgedrängt',1,'Verdrängung durch y addiert sich zur Selbst-Verdrängung von x.'],
      ['Positiv — x entweicht ins Unendliche',0,'Jenseits der Nullkline drückt das Feld x nach unten.','vorzeichen'],
      ['Für immer null — x friert ein',0,'Nur AUF der Nullkline gilt x′ = 0.','konzept']]},
     {q:'Der Endzustand dieser Geschichte:', h:['Der stabile Knoten gewinnt.'],
      o:[
      ['Koexistenz bei (4/3, 4/3)',1,'Der stabile Knoten gewinnt — keine Art verliert.'],
      ['x gewinnt, y stirbt aus',0,'(2, 0) ist ein Sattel — nicht das Ziel von hier.','konzept'],
      ['Oszillation für immer',0,'Reelle Eigenwerte — keine Zyklen.','konzept']]}
    ],
    fact:'Lies die Nullklinen wie eine Karte: Zwischen ihnen zeigt das Feld nach oben-rechts; das Kreuzen einer kippt das Vorzeichen einer Komponente. Die Schnittstelle ist Schicksal.'}
  ]},

{ id:30, ch:8, name:'Die Randwertaufgabe', vec:true, tier:'Hochschule',
  diag:{correct:['secondorder'],
    why:'y″ mit Bedingungen an ZWEI verschiedenen Stellen — eine Randwertaufgabe, kein Anfangswertproblem. Die Phasenebene zeigt, ob eine Lösung existiert.'},
  exercises:[
  { eqHTML:'y″ + y = 0', icHTML:'y(0) = 0, y(π/2) = 1',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:1.3}, x0:0, y0:1, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.2,
    f:(x,y)=>[y,-x], solHTML:'y = sin x',
    merk:'RWA: zwei Bedingungen an zwei Stellen — die Lösung kann existieren oder nicht.',
    steps:[
     {q:'Allgemeine Lösung von y″ + y = 0:', h:['Rein imaginäre Wurzeln.'],
      o:[
      ['y = C₁cos x + C₂sin x',1,'Rein imaginäre Wurzeln ±i → Oszillation.'],
      ['y = C₁eˣ + C₂e⁻ˣ',0,'Das wäre y″ − y = 0.','vorzeichen'],
      ['y = C₁ + C₂x',0,'Das wäre y″ = 0.','konzept']]},
     {q:'Erste Randbedingung y(0) = 0:', h:['cos 0 = 1, sin 0 = 0.'],
      o:[
      ['C₁ = 0 — also y = C₂ sin x',1,'cos 0 = 1 tötet den ersten Term.'],
      ['C₂ = 0',0,'y(0) = C₁ — für 0 muss C₁ verschwinden.','anfangswert'],
      ['C₁ = C₂',0,'Nur C₁ wird hier festgelegt.','konzept']]},
     {q:'Zweite Randbedingung y(π/2) = 1:', h:['sin(π/2) = 1.'],
      o:[
      ['C₂ = 1 — y = sin x. Die Randwertaufgabe hat GENAU eine Lösung',1,'C₂·sin(π/2) = C₂ = 1.'],
      ['C₂ = 0 — keine Lösung',0,'sin(π/2) = 1, also C₂ = 1 — eine Lösung existiert.','anfangswert'],
      ['Unendlich viele Lösungen',0,'Beide Randbedingungen bestimmen beide Konstanten.','konzept']]},
     {q:'In der Phasenebene startet die Bahn bei (y, y′) = (0, 1) und muss bei x = π/2 …', h:['Wo ist die Bahn nach einer Vierteldrehung?'],
      o:[
      ['… bei (1, 0) ankommen — eine Vierteldrehung des Kreises',1,'Der Kreis wird exakt eine Vierteldrehung pro π/2 zurückgelegt.'],
      ['… bei (0, −1) ankommen',0,'Das wäre eine halbe Drehung.','konzept'],
      ['… zurück im Ursprung',0,'Kreise verlassen den Ursprung nie wieder.','konzept']]}
    ],
    fact:'Randwertaufgabe gelöst: y = sin x erfüllt beide Ränder. In der Phasenebene ist es eine Vierteldrehung des Einheitskreises — die Randbedingung wählt den Startwinkel.'},

  { eqHTML:'y″ + y = 0', icHTML:'y(0) = 1, y(π) = −1',
    window:{xmin:-1.3,xmax:1.3,ymin:-1.3,ymax:1.3}, x0:1, y0:0, tGoal:Math.PI, tFull:Math.PI*2, goalR:0.2,
    f:(x,y)=>[y,-x], solHTML:'y = cos x',
    merk:'Gleiche Gleichung, andere Ränder — andere Bahn.',
    steps:[
     {q:'Erste Randbedingung y(0) = 1:', h:['cos 0 = 1.'],
      o:[
      ['C₁ = 1 — y = cos x + C₂ sin x',1,'cos 0 = 1: C₁ = 1.'],
      ['C₁ = 0',0,'y(0) = C₁ = 1.','anfangswert'],
      ['C₂ = 1',0,'C₂ wird erst durch die zweite Randbedingung festgelegt.','konzept']]},
     {q:'Zweite Randbedingung y(π) = −1:', h:['cos π = −1, sin π = 0.'],
      o:[
      ['C₂ beliebig? Nein — sin π = 0, also ist die Bedingung schon erfüllt: C₂ = 0 und y = cos x',1,'cos π = −1 ✓ und sin π = 0 — die Bedingung verlangt nichts Neues: y = cos x.'],
      ['C₂ = 1',0,'sin π = 0 — der C₂-Term verschwindet bei x = π.','anfangswert'],
      ['Keine Lösung',0,'cos π = −1 erfüllt die Bedingung bereits.','konzept']]},
     {q:'Hätte die zweite Randbedingung stattdessen y(π) = 1 gelautet:', h:['cos π = −1 ≠ 1.'],
      o:[
      ['Keine Lösung — cos π = −1 kann nie +1 sein',1,'Randwertaufgaben können scheitern: Nicht jede Randkombination ist erfüllbar.'],
      ['Genau eine Lösung',0,'cos π = −1 ≠ +1 — die Bedingung ist unerfüllbar.','konzept'],
      ['Unendlich viele',0,'Unendlich viele Lösungen passieren, wenn die Bedingung nichts festnagelt — hier ist sie unmöglich.','konzept']]},
     {q:'In der Phasenebene: Start (1, 0), Ziel nach einer halben Drehung:', h:['Halber Kreis.'],
      o:[
      ['(−1, 0) — eine halbe Kreisumdrehung',1,'Eine halbe Umdrehung des Einheitskreises: von (1,0) nach (−1,0).'],
      ['(1, 0) — zurück am Start',0,'Das wäre eine volle Drehung.','konzept'],
      ['(0, −1)',0,'Das wäre eine Vierteldrehung.','konzept']]}
    ],
    fact:'Dieselbe Gleichung, andere Ränder: y = cos x statt sin x. Und die dritte Randkombination y(π) = 1 hätte gar KEINE Lösung — Randwertaufgaben sind wählerischer als Anfangswertprobleme.'}
  ]},

{ id:32, ch:8, name:'Der Doppelte Tank', vec:true, tier:'Hochschule',
  diag:{correct:['system'],
    why:'Zwei gekoppelte Tanks — ein lineares System. Die Eigenwerte −1 und −3 machen den Ursprung zu einem Knoten.'},
  exercises:[
  { eqHTML:'x′ = −2x + y, y′ = x − 2y', icHTML:'x(0) = 1, y(0) = 2',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:2.3}, x0:1, y0:2, tGoal:2.5, tFull:4, goalR:0.18,
    f:(x,y)=>[-2*x+y, x-2*y], solHTML:'Bahn: 1,5e⁻ᵗ(1,1) − 0,5e⁻³ᵗ(1,−1)',
    merk:'Kopplung: Jeder Tank speist den anderen — Knoten-Senke.',
    steps:[
     {q:'Zwei Tanks: Salz wandert aus Tank x mit Rate 2 in Tank y und umgekehrt mit Rate 1. Das Modell:', h:['Verlust −2x, Gewinn +y.'],
      o:[
      ['x′ = −2x + y, y′ = x − 2y',1,'Verlust −2x, Gewinn vom Nachbarn +y — symmetrisch.'],
      ['x′ = −2x − y, y′ = −x − 2y',0,'Der Zustrom vom Nachbarn ist positiv, nicht negativ.','vorzeichen'],
      ['x′ = 2x + y, y′ = x + 2y',0,'Salz VERLÄSST jeden Tank — negative Vorzeichen.','vorzeichen']]},
     {q:'Die Matrix [[−2, 1], [1, −2]] hat Eigenwerte:', h:['Spur −4, Determinante 3 → λ² + 4λ + 3.'],
      o:[
      ['λ = −1 und λ = −3',1,'λ² + 4λ + 3 = (λ+1)(λ+3) — beide negativ: Knoten-Senke.'],
      ['λ = 1 und λ = 3',0,'Beide Vorzeichen sind negativ.','vorzeichen'],
      ['λ = −1 ± i',0,'Die Diskriminante 16 − 12 = 4 > 0 — reelle Eigenwerte.','konzept']]},
     {q:'Die Eigenvektoren sind (1, 1) für λ = −1 und (1, −1) für λ = −3. Zerlege den Start (1, 2):', h:['a(1,1) + b(1,−1) = (1,2).'],
      o:[
      ['a = 1,5 und b = −0,5',1,'a + b = 1 und a − b = 2 → a = 1,5, b = −0,5.'],
      ['a = 1 und b = 1',0,'Prüfe: (1+1, 1−1) = (2, 0) ≠ (1, 2).','anfangswert'],
      ['a = 2 und b = −1',0,'Prüfe: (2−1, 2+1) = (1, 3) ≠ (1, 2).','anfangswert']]},
     {q:'Die Lösung ist also:', h:['Jeder Eigenvektor zerfällt mit seinem Eigenwert.'],
      o:[
      ['x(t) = 1,5e⁻ᵗ − 0,5e⁻³ᵗ, y(t) = 1,5e⁻ᵗ + 0,5e⁻³ᵗ',1,'1,5e⁻ᵗ(1,1) − 0,5e⁻³ᵗ(1,−1) — aufgeschlüsselt.'],
      ['x(t) = 1,5e⁻ᵗ + 0,5e⁻³ᵗ, y(t) = 1,5e⁻ᵗ − 0,5e⁻³ᵗ',0,'b = −0,5 — die Vorzeichen sind getauscht.','vorzeichen'],
      ['x(t) = e⁻ᵗ, y(t) = 2e⁻ᵗ',0,'Beide Eigenrichtungen sind im Start vertreten.','konzept']]},
     {q:'Für große t dominiert der LANGSAMERE Zerfall e⁻ᵗ. Die Bahn nähert sich dem Ursprung tangential zu:', h:['Die e⁻³ᵗ-Richtung stirbt zuerst.'],
      o:[
      ['Der Geraden y = x (Richtung (1,1))',1,'Die e⁻³ᵗ-Komponente stirbt zuerst; übrig bleibt die (1,1)-Richtung.'],
      ['Der Geraden y = −x',0,'Das ist die SCHNELLE Richtung — sie verschwindet zuerst.','konzept'],
      ['Keiner Richtung',0,'Die Raten unterscheiden sich, also dominiert eine.','konzept']]}
    ],
    fact:'Zwei gekoppelte Tanks, Eigenwerte −1 und −3: Beide Salzkonzentrationen zerfallen, aber die Differenz (Richtung (1,−1)) stirbt dreimal so schnell wie der Mittelwert (Richtung (1,1)).'}
  ]}
];

const CHAPTERS_DE = [
 {name:'Die Exponential-Wildnis', desc:'Wachstum & Zerfall — y′ = ky und Freunde'},
 {name:'Die Separierbaren Reiche', desc:'Hyperbeln, Kreise, Blow-up & der e^{x−y}-Kniff'},
 {name:'Die Lineare Legion', desc:'Gleichgewichte & der integrierende Faktor'},
 {name:'Boss-Felder', desc:'Gemischte Techniken, versteckte Felder, Eindeutigkeit, Ernten & Euler/Heun'},
 {name:'Die Substitutions-Festung', desc:'Bernoulli-Potenzen & homogene Verhältnisse'},
 {name:'Das Exakte Imperium', desc:'Potentialfunktionen, gekippte Kegelschnitte & Fast-Exakt-Reparaturen'},
 {name:'Die Real-Welt-Reiche', desc:'Abkühlung, Mischung, Schaltkreise, Isotope & Endgeschwindigkeit'},
 {name:'Die Phasen-Ebenen', desc:'Oszillatoren, Randwertaufgaben, lineare Systeme & Ökologie'}
];

const FORMULAS_DE = [
 {ch:1, items:['<span class="math">y′ = ky ⟹ y = Ce<sup>kx</sup></span>',
   'k &gt; 0 Wachstum, k &lt; 0 Zerfall; Halbwertszeit = ln2/|k|',
   'C = y(0) — die Konstante kopiert den Start']},
 {ch:2, items:['<span class="math">dy/g(y) = f(x)dx ⟹ G(y) = F(x) + C</span>',
   '<span class="math">∫dy/y = ln|y|</span>, <span class="math">∫dy/y² = −1/y</span>',
   'x/y-Familie → Hyperbeln; −x/y → Kreise',
   'Blow-up: <span class="math">y′ = y² ⟹ y = 1/(C−x)</span>',
   'Abitur-Kniff: <span class="math">e<sup>x−y</sup> = eˣ·e⁻ʸ</span> trennt sich']},
 {ch:3, items:['<span class="math">y′ + P(x)y = Q(x)</span>, μ = e^∫P dx, <span class="math">(μy)′ = μQ</span>',
   'Gleichgewichte: stabil (Pfeile darauf zu), instabil (davon weg)',
   'μ kann x oder 1/x sein — nicht nur Exponentialfunktionen']},
 {ch:4, items:['<span class="math">y′ = f(x)·y ⟹ y = Ce^∫f dx</span>',
   'Logistisch: <span class="math">y′ = y(1−y) ⟹ y = 1/(1+Ce⁻ˣ)</span>',
   'Felder lesen: Gleichgewichte, Autonomie (identische Spalten), Stabilität',
   'Ernte h: Gleichgewichte verschmelzen bei h = ¼, verschwinden darüber',
   'Euler: <span class="math">yₙ₊₁ = yₙ + h·f(xₙ, yₙ)</span> — Fehler ~ O(h)',
   'Heun: <span class="math">yₙ₊₁ = yₙ + ½h(fₙ + f(xₙ₊₁, yₙ + h·fₙ))</span> — O(h²)']},
 {ch:5, items:['Bernoulli <span class="math">y′ + Py = Qyⁿ</span>: substituiere <span class="math">v = y<sup>1−n</sup></span> → linear',
   'Homogen: substituiere <span class="math">v = y/x</span>, also <span class="math">y′ = v + xv′</span>']},
 {ch:6, items:['<span class="math">M dx + N dy = 0</span> exakt ⟺ <span class="math">M_y = N_x</span>',
   'Finde F mit F_x = M, F_y = N; Lösung ist <span class="math">F = C</span>',
   'Fast-exakt: Wenn <span class="math">(M_y − N_x)/N = g(x)</span>, dann repariert <span class="math">μ(x) = e^∫g dx</span>']},
 {ch:7, items:['Newton-Abkühlung: <span class="math">y′ = −k(y − A) ⟹ y = A + Ce<sup>−kx</sup></span>',
   'Endgeschwindigkeit = das stabile Gleichgewicht',
   'Mischung: dA/dt = Zufluss − Abfluss · RC: Lücke zerfällt wie e<sup>−x/RC</sup> · Halbwertszeit → k = ln2/T']},
 {ch:8, items:['<span class="math">y″ + py′ + qy = 0</span> → charakteristisch <span class="math">r² + pr + q = 0</span>',
   'Reell verschieden: Ce^rx · Doppelt: (C₁+C₂x)e^rx · Komplex α±βi: e^αx(cos βx, sin βx)',
   'Dämpfung: unter (komplex) · kritisch (Doppelwurzel) · über (zwei reelle) — über ist am langsamsten!',
   'Phasenebene (y, y′): Zentrum = Kreise, Sattel = Hyperbeln, Dämpfung = Spirale',
   'Randwertaufgabe: zwei Bedingungen an zwei Stellen — kann unlösbar sein!',
   'Lineare Systeme: λ reell entgegengesetzt → Sattel · beide &lt; 0 → Knoten-Senke · komplex → Spirale (Re λ &lt; 0 = Senke)',
   'Lotka–Volterra: <span class="math">x′ = x(1−y), y′ = y(x−1)</span>; Invariante x + y − ln x − ln y']}
];

const FEHLER_DE = [
 {tag:'vorzeichen', title:'Vorzeichenfehler', items:[
   'Das Kettenregel-Minus beim Integrieren von 1/(a − y) oder ∫sin x dx = −cos x',
   'Beim Rüberholen von Termen: −y wird +y (und umgekehrt)',
   'Nach dem Exponenzieren: aus „+C“ wird „×C“, nie „−C“']},
 {tag:'potenzregel', title:'Potenzregel-Fallen', items:[
   '∫x dx = x²/2 — die ½ vergessen ist DER Klassiker',
   '∫y³ dy = y⁴/4 — der Vorfaktor 1/(n+1) fehlt oft',
   '√(x² + C) ≠ x + C — nie eine Wurzel über einer Summe aufteilen']},
 {tag:'konstante', title:'Konstanten & Integrationskonstante', items:[
   'Nach dem Exponenzieren wird +C zu ×C',
   'Konstante Faktoren wandern MIT (dy/y = 3 dx, nicht dy/y = dx)',
   'C = y(0) — die Konstante kopiert den Startwert, ohne Umkehrung']},
 {tag:'log', title:'Logarithmus-Fallen', items:[
   'Nur dy/y integriert zu ln|y| — bei negativem y braucht es die Betragsstriche',
   'Exponenzieren tilgt den Logarithmus, aber nicht sin/cos im Exponenten',
   'Logarithmus einer Summe ≠ Summe der Logarithmen — der ln umfasst ALLES']},
 {tag:'anfangswert', title:'Anfangsbedingung falsch eingesetzt', items:[
   'Erst die allgemeine Lösung bilden, DANN die AW einsetzen',
   'Gleichgewicht abziehen, bevor C bestimmt wird (y = A + Ce⁻ˣ)',
   'Bei trigonometrischen AW: cos 0 = 1, sin 0 = 0 — nicht vertauschen']},
 {tag:'konzept', title:'Konzeptfehler', items:[
   'Trennen heißt: ALLE y-Terme links, ALLE x-Terme rechts',
   'Lösungen können Gleichgewichte nicht kreuzen (Eindeutigkeit)',
   'Systeme erster Ordnung können nicht oszillieren — dafür braucht es y″']}
];

/* ---------- Feld-Quiz ---------- */
const FIELDQUIZ_DE = [
 {eq:'dy/dx = −x/y', why:'Die Pfeile rotieren um den Ursprung — Lösungen sind Kreise.',
  opts:[
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:1, note:''},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'Dieser nach außen fächernde Fächer von der x-Achse ist y′ = 2y.'},
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:0, note:'Flach entlang y = 0, beidseitig steigend — das ist y′ = y².'},
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:0, note:'Das ist das Rampen-Feld von y′ = x − y.'}]},
 {eq:'dy/dx = x/y', why:'Die Pfeile steigen in der rechten Hälfte vom Ursprung weg — Hyperbeln.',
  opts:[
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:1, note:''},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'Diese Pfeile rotieren um den Ursprung — das ist y′ = −x/y (Kreise).'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'Dieser nach außen fächernde Fächer von der x-Achse ist y′ = 2y.'},
   {f:(x,y)=>y*(1-y), w:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, ok:0, note:'Zwei Umschlaglinien bei y = 0 und y = 1 — die Logistische y′ = y(1−y).'}]},
 {eq:'dy/dx = y²', why:'Flach entlang y = 0, beidseitig steigend — ungebremstes Wachstum.',
  opts:[
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:1, note:''},
   {f:(x,y)=>-y*y, w:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:1.5}, ok:0, note:'Das ist y′ = −y² — Zerfall Richtung Achse von oben.'},
   {f:(x,y)=>1+y*y, w:{xmin:-1,xmax:1.3,ymin:-1.7,ymax:4.6}, ok:0, note:'Immer aufwärts, steiler werdend — das ist y′ = 1 + y² (das tan-Feld).'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'Dieser nach außen fächernde Fächer von der x-Achse ist y′ = 2y.'}]},
 {eq:'dy/dx = 1 − y', why:'Umschlaglinie bei y = 1: Pfeile darüber nach unten, darunter nach oben — ein stabiles Gleichgewicht.',
  opts:[
   {f:(x,y)=>1-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:1, note:''},
   {f:(x,y)=>y-1, w:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, ok:0, note:'Das ist y′ = y − 1 — der INSTABILE Zwilling (Pfeile über y = 1 nach oben).'},
   {f:(x,y)=>3-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4.2}, ok:0, note:'Gleiche Form, aber der Umschlag liegt bei y = 3 — das ist y′ = 3 − y.'},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'Diese Pfeile rotieren um den Ursprung — das ist y′ = −x/y (Kreise).'}]},
 {eq:'dy/dx = y(1 − y)', why:'Zwei Umschlaglinien bei y = 0 und y = 1 — das logistische S-Feld.',
  opts:[
   {f:(x,y)=>y*(1-y), w:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, ok:1, note:''},
   {f:(x,y)=>1-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:0, note:'Nur EINE Umschlaglinie, bei y = 1 — das ist y′ = 1 − y.'},
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:0, note:'Flach entlang y = 0, beidseitig steigend — das ist y′ = y².'},
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:0, note:'Pfeile steigen in der rechten Hälfte vom Ursprung weg — y′ = x/y (Hyperbeln).'}]},
 {eq:'dy/dx = x·y', why:'Aufwärts im ersten und dritten Quadranten, abwärts in den anderen — das Vorzeichen von xy.',
  opts:[
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:1, note:''},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'Dieser nach außen fächernde Fächer von der x-Achse ist y′ = 2y.'},
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:0, note:'Das ist das Rampen-Feld von y′ = x − y.'},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'Diese Pfeile rotieren um den Ursprung — das ist y′ = −x/y (Kreise).'}]},
 {eq:'dy/dx = x − y', why:'Eine diagonale Umschlaglinie y = x, die Pfeile kreuzen sie abwärts — das Rampen-Feld.',
  opts:[
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:1, note:''},
   {f:(x,y)=>1-x+y, w:{xmin:-1.2,xmax:1.1,ymin:-1,ymax:7}, ok:0, note:'Das ist y′ = 1 − x + y — die aus dem Ruder laufende Rampe (Spiegel von x − y).'},
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:0, note:'Aufwärts im ersten und dritten Quadranten, abwärts in den anderen — y′ = xy.'},
   {f:(x,y)=>-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:0, note:'Reiner Zerfall Richtung x-Achse — y′ = −y.'}]},
 {eq:'dy/dx = sin(x)·y', why:'Die Pfeile atmen von links nach rechts — Wachstums- und Zerfalls-Strecken: ein Gezeiten-Feld.',
  opts:[
   {f:(x,y)=>Math.sin(x)*y, w:{xmin:-1,xmax:3.5,ymin:-1,ymax:5}, ok:1, note:''},
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:0, note:'Aufwärts im ersten und dritten Quadranten, abwärts in den anderen — y′ = xy.'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'Dieser nach außen fächernde Fächer von der x-Achse ist y′ = 2y.'},
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:0, note:'Pfeile steigen in der rechten Hälfte vom Ursprung weg — y′ = x/y (Hyperbeln).'}]}
];

/* ---------- Primer ---------- */
const PRIMER_DE = [
 {h:'1 · Was ist eine Ableitung?',
  p:'Wenn eine Kurve an einem Punkt steil nach oben läuft, ist ihre <b>Ableitung</b> y′ dort groß und positiv. Die Ableitung ist die <b>Steigung</b> — ein Zahlwert, der an jedem Punkt der Kurve anders sein kann. Flach? y′ = 0. Steil aufwärts? y′ groß.'},
 {h:'2 · Was ist eine Differentialgleichung?',
  p:'Eine <b>Differentialgleichung</b> (DGL) verrät dir nicht, wie die Kurve aussieht. Sie verrät dir nur, welche <b>Steigung</b> die Kurve an jedem Punkt haben muss. Beispiel dy/dx = 2y heißt: „Wo immer du bist, steige mit dem Doppelten deiner Höhe.“ Deine Aufgabe: eine Kurve finden, die dieser Regel überall gehorcht.'},
 {h:'3 · Das Richtungsfeld — probiere es!',
  p:'Zeichnen wir an viele Punkte einen kleinen Strich mit genau der vorgeschriebenen Steigung — das ist das <b>Richtungsfeld</b>, die Landkarte der DGL. <b>Probiere es rechts:</b> Ziehe vom pulsierenden Punkt aus und folge den Strichen bis zur goldenen Linie. Du zeichnest gerade eine echte Lösung! (Feld: dy/dx = 1 − y)', canvas:true},
 {h:'4 · Und so funktioniert SlopeQuest',
  p:'Jedes Feld im Spiel ist eine DGL. Du <b>diagnostizierst</b> sie (welche Familie?), <b>sagst ihre Zukunft voraus</b> (liest das Feld), <b>löst</b> sie Schritt für Schritt, <b>spurst</b> die Lösung mit dem Finger — und vergleichst am Ende mit der Wahrheit. Keine Vorkenntnisse nötig: Fachbegriffe wie <i>separierbar</i> oder <i>Gleichgewicht</i> erklären sich beim Spielen — und das 📖-Glossar (im Spiel oben) erklärt jeden Begriff auf Klick.'}
];

/* ---------- Statische HTML-Texte (data-i18n) ---------- */
const HTML_DE = {
  tagline:'Meistere Differentialgleichungen — ein Richtungsfeld nach dem anderen',
  mapTitle:'Wähle dein Feld',
  howtoTitle:'Spielanleitung',
  howtoIntro:'Jedes Level ist ein <b>Richtungsfeld</b> — eine Karte der Differentialgleichung. Jeder kleine Strich zeigt die Richtung, in die eine Lösung an diesem Punkt fließt. Deine Aufgabe: Diagnostizieren, vorhersagen, lösen, dann spuren.',
  howto1t:'DIAGNOSE', howto1p:'Klassifiziere die Gleichung. Vorsicht — manche Gleichungen gehören zu mehreren Familien, und jede gültige Antwort zählt!',
  howto2t:'VORHERSAGE', howto2p:'Bevor du rechnest: Lies die Pfeile am Startpunkt ab und sage voraus, was die Kurve dort tut. Diese Phase ist kostenlos — sie trainiert das Feld-Lesen.',
  howto3t:'LÖSEN', howto3p:'Wähle in jedem Schritt den richtigen nächsten Zug. Falsche Züge kosten Fokus — lies das Feedback, es ist der schnellste Weg zu lernen. Nach einer richtigen Antwort werden auch die falschen Optionen erklärt, und bei sprunghaften Schritten kannst du die <b>Zwischenschritte</b> aufklappen. Festgefahren? Der 💡 Hinweis hilft dreistufig: konzeptuell, strategisch, und als Nudge entfernt er eine falsche Option. Fachbegriffe im Text sind <b>anklickbar</b> — das 📖 Glossar oben erklärt sie sofort.',
  howto4t:'SPUR', howto4p:'Ziehe vom pulsierenden Punkt aus und folge den Pfeilen, bis du die goldene Ziellinie kreuzt (oder den goldenen Ring erreichst, in den Phasen-Ebenen). Du zeichnest die echte Lösungskurve! Pfeiltasten funktionieren auch (⌫ macht rückgängig), und das 📐 Overlay zeigt die klassische numerische Näherung — Euler oder Heun.',
  howto5t:'AUFLÖSUNG', howto5p:'Sieh die wahre Kurve gegen deine Spur — plus die ganze Lösungsfamilie, ein y-gegen-t-Replay bei Phasenfeldern und eine Erklärung, was dein Ergebnis bedeutet. Sterne kommen aus behaltenem Fokus + Spur-Genauigkeit. Festgefahren? Schau nach — aber es kostet einen Stern.',
  howtoFooter:'Noch nie etwas von Differentialgleichungen gehört? Starte mit <b>🧭 Erste Schritte</b> auf dem Titelbildschirm. Spätere Kapitel verstecken die Gleichung (lies das Feld!), brechen die Eindeutigkeit und betreten die <b>Phasenebene</b> — zwei Variablen, die gemeinsam tanzen. Die Gemischte Wiederholung vermischt alles Gesehene, das 🔎 <b>Feld-Quiz</b> dreht das Spiel um, und in den 📖 <b>Formelkarten</b> warten <b>Typische Fehler</b> — gesammelt aus deinen eigenen Fehlern, klickbar für gezieltes Üben.',
  howtoClose:'Verstanden!',
  settingsTitle:'Einstellungen',
  sndLabel:'Soundeffekte', sndDesc:'Synthetisierte Signale und Klänge',
  practiceLabel:'Praxismodus', practiceDesc:'Kein Fokusverlust, keine Sterne oder XP gespeichert — reines Üben',
  freeRespLabel:'Freie Antwort (Tippen)', freeRespDesc:'Tippe deine Antwort, bevor die Auswahl erscheint — tiefere Verankerung',
  resetLabel:'Fortschritt zurücksetzen', resetDesc:'Löscht alle Sterne, XP und das Fehlerprotokoll',
  resetBtn:'Zurücksetzen',
  langLabel:'Sprache', langDesc:'Wird beim Start automatisch aus der Browser-Präferenz gewählt',
  settingsClose:'Fertig',
  formulasTitle:'📖 Formelkarten &amp; Typische Fehler',
  quizTitle:'🔎 Feld-Quiz',
  primerTitle:'🧭 Erste Schritte',
  glossaryTitle:'📖 Glossar',
  glossaryIntro:'Alle Fachbegriffe auf einen Blick — im Spiel sind sie in Feedbacktexten anklickbar.',
  close:'Schließen'
};

/* ---------- Registrierung ---------- */
I18N.de = {
  strings: STRINGS_DE,
  glossary: GLOSSARY_DE,
  types: TYPES_DE,
  levels: LEVELS_DE,
  chapters: CHAPTERS_DE,
  formulas: FORMULAS_DE,
  fehler: FEHLER_DE,
  quiz: FIELDQUIZ_DE,
  primer: PRIMER_DE,
  html: HTML_DE
};
