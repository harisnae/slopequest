'use strict';
/* =========================================================
   SLOPEQUEST — ENGLISH CONTENT BUNDLE
   Registered into I18N.en (see i18n.js).
   Structure is IDENTICAL to content-de.js — same level IDs,
   same exercise order, same number of steps/options, same
   error tags, same math (f, sol, window, x0, y0, xT …).
   Only the text fields differ.
   ========================================================= */

/* ---------- UI strings ---------- */
const STRINGS_EN = {
  play:'▶&nbsp; Play', howto:'How to Play', settings:'⚙ Settings',
  primer:'🧭 First Steps', glossaryBtn:'📖 Glossary',
  back:'⌂', quit:'✕', mixed:'🎲 Mixed Review',
  quiz:'🔎 Field Quiz', formulas:'📖 Formula Cards', errors:'⚠ Common Mistakes',
  focus:'FOCUS', focusUnit:'Focus', goal:'GOAL',
  fieldOf:'Field {a}/{b}', practiceTag:'PRACTICE',
  hint:'💡 Hint', nudgeCost:'−8 Focus',
  peek:'👁 Peek at the Solution', peekCost:'−1 ★', peekFree:'Practice',
  euler:'📐 Euler Overlay', heun:'📐 Method',
  nullclines:'Nullclines', eqShow:'◈ Equilibria', retrace:'↺ Restart Trace',
  retry:'↻ Try Again', next:'Next Field ▸', nextMixed:'🎲 Another Random Field ▸',
  map:'🗺 Map', practiceNote:'PRACTICE MODE — no stars or XP saved',
  outOfFocus:'FOCUS LOST', failMsg:'The field overwhelmed you. Every mistake taught you something — read the feedback and try again.',
  weakSpots:'⚠ WEAK SPOTS — your most-missed fields (clickable: targeted practice)',
  weakTag:'Field {a} · {b} — {n} mistakes ▸ practice',
  unlocked:'fields unlocked — all open', fieldsMapped:'{a}/{b} fields mapped',
  quizDone:'🎯 You matched <b>{s} / {n}</b> fields correctly.', quizAgain:'↻ Again',
  quizQ:'which slope field is it?',
  reset:'Reset', resetMsg:'Really delete all progress (stars, XP and error log)?',
  phaseDiag:'PHASE 1 · DIAGNOSE', phasePredict:'PREDICT · READ THE FIELD',
  phaseSolve:'PHASE 2 · SOLVE', phaseTrace:'PHASE 3 · TRACE', phaseReveal:'PHASE 4 · REVEAL',
  diagQ:'Study the field. What kind of equation is this?',
  stepOf:'Step {a} of {b}', solution:'SOLUTION', fullRecap:'📋 FULL SOLUTION',
  scoreFocus:'Focus', scoreAdh:'Field Match', scoreEnd:'Endpoint Accuracy', scoreXP:'XP Earned',
  scoreExplTitle:'📊 What does your result mean?',
  merkLabel:'Key idea',
  explAdhHigh:'Your trace followed the arrows almost perfectly — you read the field, not just the algebra.',
  explAdhMid:'Your trace followed the field well, with deviations mainly in steep regions — moving faster than the arrows there?',
  explAdhLow:'Your trace deviated noticeably from the field. Next time: drag more slowly and “walk” each arrow one by one.',
  explEndHigh:'The endpoint hit the true curve very precisely.',
  explEndMid:'The endpoint was close to the true curve — a glance at the goal line while crossing helps.',
  explEndLow:'The endpoint was farther from the true curve — the 📐 overlay during the trace helps with aiming.',
  startDot:'Start at the pulsing point!', continueLine:'Continue at the end of your line',
  cleared:'Trace cleared — start at the point', peekToast:'The true curve glows briefly …',
  hintElim:'💡 One wrong option was removed — read the survivors carefully.',
  hintStage1:'💡 Hint (conceptual): ', hintStage2:'💡 Hint (strategic): ',
  tipTrace:'Tip: Move slowly and let the field guide your finger. The Euler overlay shows the classic h-step approximation.',
  traceQ:'Press &amp; drag from the <b>pulsing point</b> (or use the arrow keys — ⌫ undoes), follow the arrows and',
  traceGoalLine:'cross the <b class="gold">golden goal line</b>. You are drawing the true solution curve!',
  traceGoalRing:'reach the <b class="gold">golden goal ring</b>. You are drawing the true trajectory!',
  fieldQuizIntro:'Match each equation to its slope field. Read the arrows — equilibria, symmetry and flow direction give everything away.',
  formulaIntro:'Earn a ⭐ in a chapter to unlock its card.',
  errIntro:'The classic pitfalls — collected from your own mistakes. Clickable: targeted practice.',
  errPractice:'Practice these mistakes ▸',
  mapNote:'All {n} fields are open — jump in anywhere, drill your weak spots or try the Field Quiz.',
  predictQ:'Before you calculate: look at the arrows right at the pulsing starting point. What does the solution do there?',
  predictUp:'It rises', predictDown:'It falls', predictFlat:'It is flat (equilibrium)',
  predictGood:'✔ Exactly — the arrows at the start show it to you. You read the future of the curve straight from the field, no algebra needed.',
  predictBad:'✘ Look once more at the arrows right at the starting point — they point {d}.',
  predictDirUp:'upward', predictDirDown:'downward', predictDirFlat:'horizontally',
  predictNote:'This phase costs no focus — it trains reading the field.',
  detailSummary:'Show intermediate steps',
  whyWrongTitle:'Why the others are wrong:',
  freeResp:'Free Response (Typing)', freeRespDesc:'Type your answer before the choices appear — deeper retention',
  freeCheck:'Check', freeShow:'Show Choices', freePlaceholder:'e.g. y = C·e^2x',
  freeMiss:'Not quite — now compare the options and find the difference.',
  freeGood:'✔ Typed exactly right! ',
  phaseFirst:'PHASE PLANE: horizontal = position y · vertical = velocity y′ — your point is both at once!',
  primerHint:'Drag from the blue point to the golden line ➜',
  primerDone:"Let's go!", primerDoneMsg:'🎉 This is exactly how you solve every exercise in SlopeQuest — you just drew a solution curve!',
  eqOverlay:'Equilibrium', eqStable:'stable', eqUnstable:'unstable',
  on:'on', off:'off'
};

/* ---------- Glossary (English terms) ---------- */
const GLOSSARY_EN = {
 'derivative':'The slope of a curve at a point. y′ (read “y prime”) tells you how fast y changes as x grows.',
 'differential equation':'An equation that describes a function through its derivative: it doesn’t reveal the curve itself, only the slope the curve must have at every point.',
 'slope field':'The map of a differential equation: at many points, small dashes with the prescribed slope. A solution curve follows the dashes like a river follows its bed.',
 'separable':'An ODE is separable if ALL y-terms (with dy) can be moved to one side and ALL x-terms (with dx) to the other — then each side can be integrated separately.',
 'autonomous':'The right-hand side depends ONLY on y — no x allowed. In the slope field, every column looks identical. Autonomous equations have equilibria (horizontal lines).',
 'equilibrium':'A y-value where y′ = 0 — the solution stays there forever. In the field: a line of horizontal arrows.',
 'stable':'An equilibrium is stable when the arrows point toward it from both sides — solutions are attracted (like cooling coffee toward room temperature).',
 'unstable':'An equilibrium is unstable when the arrows point away from it — the tiniest nudge drives the solution off (like a pencil balanced on its tip).',
 'initial condition':'The known starting point y(x₀) = y₀. It picks exactly one curve from the solution family and determines the constant C.',
 'integrating factor':'μ(x) = e^∫P dx. With it, the left side of a linear ODE becomes a perfect derivative (μy)′ — the central trick of chapter 3.',
 'homogeneous':'An ODE in which only the ratio y/x appears (degree 0). Substitute v = y/x — the equation becomes separable.',
 'exact':'A differential form M dx + N dy = 0 is exact if M_y = N_x. Then a potential F exists, and the solutions are the level curves F = C.',
 'Bernoulli':'An ODE of the form y′ + Py = Q·yⁿ. The stray power of y is the nuisance — substitute v = y^(1−n), and the equation becomes linear.',
 'nullcline':'A curve on which one component of a system vanishes (x′ = 0 or y′ = 0). There the field points purely vertically or horizontally. Nullclines cross at equilibria.',
 'phase plane':'The plane of states (y, y′) or (x, y) of a system. Each orbit is the entire life story of a solution — circles mean oscillation, spirals mean damping.',
 'blow-up':'The solution reaches infinity at finite x (e.g. y′ = y²). Exponential growth, by contrast, is “infinity at infinity” — an important difference!',
 'damping':'A y′ term in y″ + py′ + qy = 0 that drains energy: underdamped (spiral), critically damped (fastest return), overdamped (paradoxically slower than critical).',
 'Euler’s method':'Follow the tangent step by step: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). Simple, but error ~ O(h) — always too low on convex curves.',
 'Heun’s method':'Improved Euler: average the slopes at the start and at the probe. Error ~ O(h²) — a whole order of magnitude better.',
 'logistic':'Growth with a capacity limit: y′ = y(1−y). The S-curve — populations, epidemics, rumors. Two equilibria: 0 (unstable) and 1 (stable).'
};

/* ---------- Equation families (diagnosis choices) ---------- */
const TYPES_EN = [
 {id:'separable',  label:'Separable — separation of variables',
  miss:'Check the separation condition: can ALL y-terms (with dy) REALLY move to one side and all x-terms (with dx) to the other? If any mixed term remains, the path is blocked.'},
 {id:'linear',     label:'Linear — integrating factor',
  miss:'Linear means: y appears only to the first power and is only multiplied by (never divided by) functions of x. Check BOTH the power AND the position of y.'},
 {id:'autonomous', label:'Autonomous — equilibrium analysis',
  miss:'Autonomous means the right-hand side depends ONLY on y — no x allowed. Compare two columns of the field: are they identical?'},
 {id:'substitution', label:'Substitution (Bernoulli / homogeneous)',
  miss:'Substitution pays off when a power of y is in the way (Bernoulli) or only the ratio y/x appears (homogeneous). Check whether one of these patterns really applies.'},
 {id:'exact',      label:'Exact — potential function',
  miss:'Exact means M_y = N_x (the mixed partial derivatives agree). First write the equation in the form M dx + N dy = 0, then check the condition.'},
 {id:'secondorder',label:'Linear second order',
  miss:'Count the derivatives: second order requires y″ (or an equivalent system). It is missing here.'},
 {id:'system',     label:'System of equations',
  miss:'A system needs TWO unknown functions evolving together. There is only one here.'}
];

/* =========================================================
   LEVELS — math identical to content-de.js, English text
   ========================================================= */
const LEVELS_EN = [

/* ===== CHAPTER 1 · THE EXPONENTIAL WILDERNESS ===== */

{ id:1, ch:1, name:'First Contact', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Triple-gifted — separable (fastest route), autonomous (only y appears) and even linear. We separate the variables.'},
  exercises:[
  { eqHTML:'dy/dx = 2y', window:{xmin:-2,xmax:1.2,ymin:-2,ymax:6}, x0:0, y0:1, xT:0.8,
    f:(x,y)=>2*y, sol:x=>Math.exp(2*x), solHTML:'y = e<sup>2x</sup>',
    merk:'For y′ = ky, k is the growth rate — it moves into the exponent.',
    steps:[
     {q:'Separate the variables — every y to the left, every x to the right:', h:['What must you do so that y stands alone with dy?','Divide both sides by y.'],
      o:[
      ['dy/y = 2 dx',1,'Clean separation. Each side now contains only one variable.'],
      ['dy/y² = dx',0,'Divide by y, not by y² — we need dy/y.','potenzregel'],
      ['dy = 2y dx',0,'That is the original equation — the y must move across with dy.','konzept']]},
     {q:'Integrate both sides:', h:['What is ∫ dy/y?','dy/y integrates to ln|y|; ∫2 dx = 2x.'],
      d:'Intermediate steps: ∫dy/y = ln|y| + C₁ and ∫2 dx = 2x + C₂. The two integration constants merge into ONE new C.',
      o:[
      ['ln|y| = 2x + C',1,'∫dy/y = ln|y| and ∫2 dx = 2x.'],
      ['y = 2x + C',0,'The left side is not y — dy/y integrates to ln|y|.','log'],
      ['ln|y| = x² + C',0,'∫2 dx = 2x, not x² — the 2 is a constant.','potenzregel']]},
     {q:'Exponentiate to isolate y:', h:['What happens to +C after exponentiating?','+C becomes ×C.'],
      d:'Intermediate steps: e<sup>ln|y|</sup> = y and e<sup>2x+C</sup> = e<sup>2x</sup>·e<sup>C</sup>. Write e<sup>C</sup> as a new constant C — “+C” becomes “×C”.',
      o:[
      ['y = C·e<sup>2x</sup>',1,'e<sup>ln|y|</sup> = y, and the constant rides along as a factor.'],
      ['y = e<sup>2x</sup> + C',0,'After exponentiating, “+C” becomes “×C”.','konstante'],
      ['y = C·ln(2x)',0,'Exponentiating kills the logarithm — no ln survives.','log']]},
     {q:'Apply the initial condition y(0) = 1:', h:['What is e⁰?','e⁰ = 1, so 1 = C.'],
      o:[
      ['C = 1',1,'1 = C·e⁰ = C. The curve is y = e<sup>2x</sup>.'],
      ['C = 0',0,'Then y ≡ 0 — but our curve starts at height 1.','anfangswert'],
      ['C = 2',0,'Substitute: 1 = C·e⁰, so C = 1.','anfangswert']]}
    ],
    fact:'Exponential growth: the larger y gets, the faster it grows. Watch the arrows of the field fan outward.'},

  { eqHTML:'dy/dx = 3y', window:{xmin:-1.5,xmax:1,ymin:-2,ymax:7.5}, x0:0, y0:1, xT:0.6,
    f:(x,y)=>3*y, sol:x=>Math.exp(3*x), solHTML:'y = e<sup>3x</sup>',
    merk:'The rate k travels as a factor in front of x into the exponent.',
    steps:[
     {q:'Separate the variables:', h:['The 3 belongs with dx.'],
      o:[
      ['dy/y = 3 dx',1,'The 3 belongs with dx.'],
      ['dy/y = dx',0,'Don’t forget the 3.','konstante'],
      ['3 dy = y dx',0,'Divide by y — the 3 stays on the right.','konzept']]},
     {q:'Integrate both sides:', h:['Constants integrate to constant multiples of x.'],
      o:[
      ['ln|y| = 3x + C',1,'∫3 dx = 3x — constants ride along.'],
      ['ln|y| = x³ + C',0,'That would be ∫3x² dx — but there is no x here.','potenzregel'],
      ['ln|3y| = x + C',0,'The 3 cancels: dy/y, not dy/(3y).','konstante']]},
     {q:'Exponentiate:', h:['Where does the 3 go?'],
      d:'Intermediate steps: e<sup>ln|y|</sup> = e<sup>3x+C</sup> = e<sup>C</sup>·e<sup>3x</sup> → y = C·e<sup>3x</sup> with C = e<sup>C_old</sup>.',
      o:[
      ['y = C·e<sup>3x</sup>',1,'The growth rate lives in the exponent.'],
      ['y = 3C·e<sup>x</sup>',0,'The 3 belongs in the exponent, not out front.','konzept'],
      ['y = C·3x',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = 1:', h:['e⁰ = 1.'],
      o:[
      ['C = 1',1,'1 = C·e⁰ = C.'],
      ['C = 3',0,'The 3 is already in the exponent — C = 1.','anfangswert'],
      ['C = ⅓',0,'No division — C copies the starting value.','anfangswert']]}
    ],
    fact:'Rate 3: steeper than rate 2. In y′ = ky, the constant k is the growth rate.'},

  { eqHTML:'dy/dx = 2y', window:{xmin:-1.5,xmax:0.9,ymin:-2,ymax:8}, x0:0, y0:2, xT:0.5,
    f:(x,y)=>2*y, sol:x=>2*Math.exp(2*x), solHTML:'y = 2e<sup>2x</sup>',
    merk:'The starting height only decides C — the shape stays the same.',
    steps:[
     {q:'Separate the variables:', h:['Same separation as always.'],
      o:[
      ['dy/y = 2 dx',1,'Same separation as always — the 2 stays on the right.'],
      ['dy = 2y dx',0,'Still entangled — divide by y.','konzept'],
      ['dy/y² = 2 dx',0,'Divide by y, not by y².','potenzregel']]},
     {q:'Integrate both sides:', h:['The starting height does NOT enter the integration.'],
      o:[
      ['ln|y| = 2x + C',1,'The starting height never enters the integration.'],
      ['ln|y| = x² + C',0,'∫2 dx = 2x, not x².','potenzregel'],
      ['ln|2y| = x + C',0,'The 2 cancels: dy/y.','konstante']]},
     {q:'Exponentiate:', h:['+C becomes ×C.'],
      o:[
      ['y = C·e<sup>2x</sup>',1,'The initial condition decides C only later.'],
      ['y = 2C·e<sup>x</sup>',0,'The 2 belongs in the exponent.','konzept'],
      ['y = e<sup>2x</sup> + C',0,'After exponentiating, +C becomes ×C.','konstante']]},
     {q:'Apply y(0) = 2:', h:['C copies the starting value.'],
      o:[
      ['C = 2',1,'2 = C·e⁰ = C.'],
      ['C = 1',0,'C copies the starting value: C = 2.','anfangswert'],
      ['C = 4',0,'No doubling — C is exactly y(0).','anfangswert']]}
    ],
    fact:'Double the starting height, double the curve — the shape is identical.'},

  { eqHTML:'dy/dx = y', window:{xmin:-1.5,xmax:1.4,ymin:-2,ymax:11}, x0:0, y0:3, xT:1,
    f:(x,y)=>y, sol:x=>3*Math.exp(x), solHTML:'y = 3e<sup>x</sup>',
    merk:'k = 1: the pure exponential.',
    steps:[
     {q:'Separate the variables:', h:['Coefficient 1 — the simplest separation.'],
      o:[
      ['dy/y = dx',1,'Coefficient 1 — the simplest separation of all.'],
      ['dy = y dx',0,'Still entangled — divide by y.','konzept'],
      ['dy/y² = dx',0,'Divide by y, not by y².','potenzregel']]},
     {q:'Integrate both sides:', h:['∫dx = x.'],
      o:[
      ['ln|y| = x + C',1,'∫dx = x.'],
      ['ln|y| = x²/2 + C',0,'∫1·dx = x, not x²/2.','potenzregel'],
      ['y = x + C',0,'The left side integrates to ln|y|.','log']]},
     {q:'Exponentiate:', h:['e undoes ln.'],
      o:[
      ['y = C·e<sup>x</sup>',1,'eˣ itself — the most famous solution family.'],
      ['y = e<sup>x</sup> + C',0,'After exponentiating, +C becomes ×C.','konstante'],
      ['y = C·x',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = 3:', h:['C = y(0).'],
      o:[
      ['C = 3',1,'3 = C·e⁰. So y = 3eˣ.'],
      ['C = ⅓',0,'C copies the value — no inversion.','anfangswert'],
      ['C = 0',0,'Then y ≡ 0 — but we start at 3.','anfangswert']]}
    ],
    fact:'k = 1: the pure exponential. Every solution is a vertical stretch of eˣ.'},

  { eqHTML:'dy/dx = 2y', window:{xmin:-1.2,xmax:0.6,ymin:-4,ymax:0.5}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>2*y, sol:x=>-Math.exp(2*x), solHTML:'y = −e<sup>2x</sup>',
    merk:'The absolute value in ln|y| catches negative y.',
    steps:[
     {q:'Separate the variables:', h:['The separation doesn’t care about the sign of y.'],
      o:[
      ['dy/y = 2 dx',1,'The separation doesn’t care about the sign of y.'],
      ['dy/y = −2 dx',0,'The right side is +2 — the sign of y is irrelevant for separating.','vorzeichen'],
      ['dy = 2y dx',0,'Still entangled — divide by y.','konzept']]},
     {q:'Integrate both sides:', h:['Negative y needs the absolute value in the logarithm.'],
      o:[
      ['ln|y| = 2x + C',1,'The absolute value cleanly catches negative y.'],
      ['ln(y) = 2x + C',0,'y is negative here — ln needs the absolute value bars.','log'],
      ['y = 2x + C',0,'The left side integrates to ln|y|.','log']]},
     {q:'Exponentiate:', h:['C carries the sign.'],
      o:[
      ['y = C·e<sup>2x</sup>',1,'C will simply come out negative.'],
      ['y = −C·e<sup>2x</sup>',0,'Let C carry the sign — no extra minus needed.','vorzeichen'],
      ['y = C·e<sup>−2x</sup>',0,'Growth, not decay — the exponent stays +2x.','vorzeichen']]},
     {q:'Apply y(0) = −1:', h:['C copies the (negative) starting value.'],
      o:[
      ['C = −1',1,'−1 = C·e⁰. The curve plunges away from the axis!'],
      ['C = 1',0,'−1 = C·e⁰ — C copies the (negative) value.','anfangswert'],
      ['C = −½',0,'No inversion — C = y(0).','anfangswert']]}
    ],
    fact:'Below the axis, growth runs backwards: the curve plunges away from 0. For k > 0 the x-axis is unstable — it repels from both sides.'}
  ]},

{ id:2, ch:1, name:'The Decay Channel', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Separable, autonomous and linear — all at once. Separation is the fast route.'},
  exercises:[
  { eqHTML:'dy/dx = −y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>-y, sol:x=>3*Math.exp(-x), solHTML:'y = 3e<sup>−x</sup>',
    merk:'Negative exponent = decay. The minus travels into the integral.',
    steps:[
     {q:'Separate the variables:', h:['The minus moves to the right side.'],
      o:[
      ['dy/y = −dx',1,'The minus travels to the right side.'],
      ['dy/y = dx',0,'The right side is −1 — keep the sign.','vorzeichen'],
      ['dy = −y dx',0,'Still entangled — divide by y.','konzept']]},
     {q:'Integrate both sides:', h:['∫−dx = −x.'],
      o:[
      ['ln|y| = −x + C',1,'∫−dx = −x. Signs matter!'],
      ['ln|y| = x + C',0,'∫−dx = −x, not x.','vorzeichen'],
      ['y = −x + C',0,'The left side integrates to ln|y|.','log']]},
     {q:'Exponentiate:', h:['The negative exponent stays.'],
      d:'Intermediate steps: e<sup>ln|y|</sup> = e<sup>−x+C</sup> = e<sup>C</sup>·e<sup>−x</sup> → y = C·e<sup>−x</sup>. The sign of y now lives in C.',
      o:[
      ['y = C·e<sup>−x</sup>',1,'A negative exponent means decay.'],
      ['y = C·e<sup>x</sup>',0,'The −x stays in the exponent.','vorzeichen'],
      ['y = −C·x',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = 3:', h:['C = y(0).'],
      o:[
      ['C = 3',1,'y = 3e<sup>−x</sup> — decay like radioactivity.'],
      ['C = −3',0,'3 = C·e⁰ = C.','anfangswert'],
      ['C = 1/3',0,'No division — C copies the starting value.','anfangswert']]}
    ],
    fact:'Every solution decays toward 0 — the x-axis is a stable equilibrium. The arrows fold inward.'},

  { eqHTML:'dy/dx = −2y', window:{xmin:-1,xmax:2.5,ymin:-1,ymax:5}, x0:0, y0:4, xT:1.5,
    f:(x,y)=>-2*y, sol:x=>4*Math.exp(-2*x), solHTML:'y = 4e<sup>−2x</sup>',
    merk:'Larger |k| = faster decay.',
    steps:[
     {q:'Separate the variables:', h:['Minus and 2 both move right.'],
      o:[
      ['dy/y = −2 dx',1,'Minus and 2 both move right.'],
      ['dy/y = 2 dx',0,'The right side is −2 — keep the sign.','vorzeichen'],
      ['dy = −2y dx',0,'Still entangled — divide by y.','konzept']]},
     {q:'Integrate both sides:', h:['∫−2 dx = −2x.'],
      o:[
      ['ln|y| = −2x + C',1,'∫−2 dx = −2x.'],
      ['ln|y| = 2x + C',0,'Sign! ∫−2 dx = −2x.','vorzeichen'],
      ['ln|y| = −x² + C',0,'That would be ∫−2x dx — but there is no x here.','potenzregel']]},
     {q:'Exponentiate:', h:['Faster decay than e⁻ˣ.'],
      o:[
      ['y = C·e<sup>−2x</sup>',1,'Negative exponent — faster decay than e⁻ˣ.'],
      ['y = C·e<sup>2x</sup>',0,'The −2x stays in the exponent.','vorzeichen'],
      ['y = −2C·e<sup>x</sup>',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = 4:', h:['C = y(0).'],
      o:[
      ['C = 4',1,'4 = C·e⁰. So y = 4e<sup>−2x</sup>.'],
      ['C = −4',0,'4 = C·e⁰ = C.','anfangswert'],
      ['C = 2',0,'C copies the starting value.','anfangswert']]}
    ],
    fact:'Rate −2: the curve loses half its height every ~0.35 units — twice as fast as rate −1.'},

  { eqHTML:'dy/dx = −3y', window:{xmin:-0.8,xmax:1.6,ymin:-0.5,ymax:2.8}, x0:0, y0:2, xT:1,
    f:(x,y)=>-3*y, sol:x=>2*Math.exp(-3*x), solHTML:'y = 2e<sup>−3x</sup>',
    merk:'Steep plunge, then a long flat tail.',
    steps:[
     {q:'Separate the variables:', h:['Minus and 3 both move right.'],
      o:[
      ['dy/y = −3 dx',1,'Minus and 3 both move right.'],
      ['dy/y = 3 dx',0,'Keep the sign.','vorzeichen'],
      ['3 dy = −y dx',0,'Divide by y — the 3 stays on the right.','konzept']]},
     {q:'Integrate both sides:', h:['∫−3 dx = −3x.'],
      o:[
      ['ln|y| = −3x + C',1,'∫−3 dx = −3x.'],
      ['ln|y| = 3x + C',0,'Sign!','vorzeichen'],
      ['ln|y| = −3x²/2 + C',0,'That would be ∫−3x dx — no x present.','potenzregel']]},
     {q:'Exponentiate:', h:['The 3 stays in the exponent.'],
      o:[
      ['y = C·e<sup>−3x</sup>',1,'Steep decay in the exponent.'],
      ['y = C·e<sup>3x</sup>',0,'Decay, not growth.','vorzeichen'],
      ['y = 3C·e<sup>−x</sup>',0,'The 3 stays in the exponent.','konzept']]},
     {q:'Apply y(0) = 2:', h:['C = y(0).'],
      o:[
      ['C = 2',1,'2 = C·e⁰.'],
      ['C = −2',0,'Positive start, positive C.','anfangswert'],
      ['C = 6',0,'C copies the starting value.','anfangswert']]}
    ],
    fact:'Rate −3: a steep first plunge, then a long flat tail along the x-axis.'},

  { eqHTML:'dy/dx = −y', window:{xmin:-1,xmax:3,ymin:-2.5,ymax:1}, x0:0, y0:-2, xT:2,
    f:(x,y)=>-y, sol:x=>-2*Math.exp(-x), solHTML:'y = −2e<sup>−x</sup>',
    merk:'Below the axis, decay reverses: rise.',
    steps:[
     {q:'Separate the variables:', h:['The sign of y doesn’t matter.'],
      o:[
      ['dy/y = −dx',1,'The separation doesn’t care about the sign of y.'],
      ['dy/y = dx',0,'The right side is −1.','vorzeichen'],
      ['dy = −y dx',0,'Divide by y to separate.','konzept']]},
     {q:'Integrate both sides:', h:['Absolute value bars!'],
      o:[
      ['ln|y| = −x + C',1,'The absolute value cleanly catches negative y.'],
      ['ln(y) = −x + C',0,'y is negative here — ln needs the absolute value bars.','log'],
      ['y = −x + C',0,'The left side is ln|y|.','log']]},
     {q:'Exponentiate:', h:['C carries the sign.'],
      o:[
      ['y = C·e<sup>−x</sup>',1,'C will simply come out negative.'],
      ['y = −C·e<sup>−x</sup>',0,'Let C carry the sign.','vorzeichen'],
      ['y = C·e<sup>x</sup>',0,'Decay, not growth.','vorzeichen']]},
     {q:'Apply y(0) = −2:', h:['C = y(0).'],
      o:[
      ['C = −2',1,'−2 = C·e⁰. The curve climbs toward 0 from below!'],
      ['C = 2',0,'−2 = C·e⁰ — C copies the (negative) value.','anfangswert'],
      ['C = −½',0,'No inversion — C = y(0).','anfangswert']]}
    ],
    fact:'Below the axis, decay runs backwards: the curve climbs toward 0. The x-axis attracts from both sides.'}
  ]},

/* ===== CHAPTER 2 · THE SEPARABLE REALMS ===== */

{ id:4, ch:2, name:'The Hyperbola Gate', tier:'A-Level',
  diag:{correct:['separable','substitution'],
    why:'The x on top and the y below separate perfectly. (The equation is also homogeneous — v = y/x would work — but separation is the shortcut.)'},
  exercises:[
  { eqHTML:'dy/dx = x/y', window:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+1), solHTML:'y = √(x² + 1)',
    merk:'x/y type: multiply by y — then both sides square.',
    steps:[
     {q:'Separate — multiply both sides by y:', h:['Instead of dividing: multiply by y.'],
      o:[
      ['y dy = x dx',1,'Multiplying by y clears the denominator — no fractions needed!'],
      ['dy/y = x dx',0,'That is dividing. We want to multiply by y.','konzept'],
      ['dy = x/y dx',0,'Still entangled — the y must move across.','konzept']]},
     {q:'Integrate both sides:', h:['∫y dy = y²/2.'],
      d:'Intermediate steps: left ∫y dy = y²/2 (power rule: exponent +1, divide by the new exponent). Right ∫x dx = x²/2. Each side gets its own antiderivative.',
      o:[
      ['y²/2 = x²/2 + C',1,'∫y dy = y²/2 — don’t forget the left side!'],
      ['y = x²/2 + C',0,'The left side integrates to y²/2, not y.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Only dy/y integrates to a logarithm.','log']]},
     {q:'Multiply by 2:', h:['Powers become squares.'],
      d:'Intermediate steps: y²/2 = x²/2 + C | ·2 → y² = x² + 2C. Write 2C as a new constant C — constants may be renamed at any time.',
      o:[
      ['y² = x² + C',1,'A family of hyperbolas!'],
      ['y = x + C',0,'√(x² + C) ≠ x + C — never split a root over a sum.','potenzregel'],
      ['2y = 2x + C',0,'Multiply the WHOLE equation by 2 — powers become squares.','konzept']]},
     {q:'Apply y(0) = 1:', h:['1² = 0 + C.'],
      o:[
      ['C = 1',1,'y² = x² + 1 — a hyperbola opening upward.'],
      ['C = −1',0,'1 = 0² + C → C = 1.','anfangswert'],
      ['C = 2',0,'Substitute the point: 1² = 0 + C.','anfangswert']]},
     {q:'Why do we keep only the positive root y = +√(x²+1)?', h:['Can a solution cross y = 0?'],
      o:[
      ['The initial condition y(0) = 1 > 0 fixes the sign — solutions cannot cross y = 0.',1,'Exactly — uniqueness pins you to one branch.'],
      ['Both roots are valid simultaneously',0,'A solution is ONE curve; the IC picks the branch.','konzept'],
      ['The sign changes with x',0,'Solutions cannot switch branches — that would break the ODE.','konzept']]}
    ],
    fact:'The solutions are hyperbolas y² − x² = C. Flip the field upside down — it looks the same. Symmetry!'},

  { eqHTML:'dy/dx = x/y', window:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.6}, x0:0, y0:2, xT:2,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+4), solHTML:'y = √(x² + 4)',
    merk:'Higher start = wider hyperbola branch.',
    steps:[
     {q:'Separate — multiply by y:', h:['Multiply, don’t divide.'],
      o:[
      ['y dy = x dx',1,'The y clears the denominator.'],
      ['dy/y = x dx',0,'Multiply, don’t divide.','konzept'],
      ['dy = x/y dx',0,'Still entangled.','konzept']]},
     {q:'Integrate both sides:', h:['Both sides square.'],
      o:[
      ['y²/2 = x²/2 + C',1,'Both sides square.'],
      ['y = x²/2 + C',0,'The left side is y²/2.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Multiply by 2:', h:['Squares, not doublings.'],
      o:[
      ['y² = x² + C',1,'The hyperbola family again.'],
      ['y = x + C',0,'Never split a root over a sum.','potenzregel'],
      ['2y = 2x + C',0,'Powers become squares, not doublings.','konzept']]},
     {q:'Apply y(0) = 2:', h:['2² = 0 + C.'],
      o:[
      ['C = 4',1,'4 = 0 + C. So y = √(x² + 4).'],
      ['C = 2',0,'2² = 0 + C → C = 4.','anfangswert'],
      ['C = 16',0,'Square the 2, don’t double it.','potenzregel']]},
     {q:'Why only the positive root?', h:['The IC pins the branch.'],
      o:[
      ['y(0) = 2 > 0 fixes the branch — solutions cannot cross y = 0.',1,'Uniqueness pins the sign.'],
      ['Both roots are valid simultaneously',0,'The IC picks one branch.','konzept'],
      ['The sign jumps at every zero of x',0,'Branch switches would break the ODE.','konzept']]}
    ],
    fact:'Same family, higher branch: y² − x² = 4 — another hyperbola.'},

  { eqHTML:'dy/dx = x/y', window:{xmin:-3.2,xmax:3.2,ymin:-1,ymax:4.8}, x0:0, y0:3, xT:2.5,
    f:(x,y)=> y===0?NaN:x/y, sol:x=>Math.sqrt(x*x+9), solHTML:'y = √(x² + 9)',
    merk:'The starting height IS the hyperbola parameter.',
    steps:[
     {q:'Separate — multiply by y:', h:['Multiply by y to empty the fraction.'],
      o:[
      ['y dy = x dx',1,'Multiply by y to empty the fraction.'],
      ['dy/y = x dx',0,'Multiply, don’t divide.','konzept'],
      ['dy = x/y dx',0,'Still entangled.','konzept']]},
     {q:'Integrate both sides:', h:['Both sides square.'],
      o:[
      ['y²/2 = x²/2 + C',1,'Both sides square.'],
      ['y = x²/2 + C',0,'Left side is y²/2.','potenzregel'],
      ['ln|y| = x²/2 + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Multiply by 2:', h:['Squares.'],
      o:[
      ['y² = x² + C',1,'Hyperbolas.'],
      ['y = x + C',0,'Never split a root.','potenzregel'],
      ['2y = 2x + C',0,'Squares, not doublings.','konzept']]},
     {q:'Apply y(0) = 3:', h:['3² = 0 + C.'],
      o:[
      ['C = 9',1,'9 = 0 + C. So y = √(x² + 9).'],
      ['C = 3',0,'3² = 0 + C → C = 9.','anfangswert'],
      ['C = 6',0,'Square the 3, don’t double it.','potenzregel']]},
     {q:'Why only the positive root?', h:['IC pins the branch.'],
      o:[
      ['y(0) = 3 > 0 fixes the branch.',1,'The IC pins the sign.'],
      ['Both roots are valid simultaneously',0,'One curve, one branch.','konzept'],
      ['The sign changes with x',0,'Branches cannot be swapped.','konzept']]}
    ],
    fact:'y² − x² = 9: higher start — the whole hyperbola lifts with it.'},

  { eqHTML:'dy/dx = 2x/y', window:{xmin:-2.4,xmax:2.4,ymin:-1,ymax:4.4}, x0:0, y0:2, xT:2,
    f:(x,y)=> y===0?NaN:2*x/y, sol:x=>Math.sqrt(2*x*x+4), solHTML:'y = √(2x² + 4)',
    merk:'∫2x dx = x² — the 2 cancels the power rule’s ½.',
    steps:[
     {q:'Separate — multiply by y:', h:['The whole 2x comes across.'],
      o:[
      ['y dy = 2x dx',1,'The whole 2x comes across.'],
      ['dy/y = 2x dx',0,'Multiply, don’t divide.','konzept'],
      ['y dy = x dx',0,'The right side is 2x, not x.','konstante']]},
     {q:'Integrate both sides:', h:['∫2x dx = x².'],
      o:[
      ['y²/2 = x² + C',1,'∫2x dx = x² — the 2 cancels the power rule’s ½.'],
      ['y²/2 = 2x² + C',0,'∫2x dx = x², not 2x².','potenzregel'],
      ['y = x² + C',0,'The left side is y²/2.','potenzregel']]},
     {q:'Multiply by 2:', h:['Carry the 2 along.'],
      o:[
      ['y² = 2x² + C',1,'A squashed hyperbola.'],
      ['y² = x² + C',0,'Carry the 2 across.','konstante'],
      ['2y = 4x + C',0,'Squares, not doublings.','konzept']]},
     {q:'Apply y(0) = 2:', h:['2² = 0 + C.'],
      o:[
      ['C = 4',1,'4 = 0 + C. So y = √(2x² + 4).'],
      ['C = 2',0,'2² = 0 + C → C = 4.','anfangswert'],
      ['C = 8',0,'Square the 2, don’t double it.','potenzregel']]},
     {q:'Why only the positive root?', h:['IC pins the branch.'],
      o:[
      ['y(0) = 2 > 0 fixes the branch.',1,'The IC pins the sign.'],
      ['Both roots are valid simultaneously',0,'One curve, one branch.','konzept'],
      ['The sign changes with x',0,'Branches cannot be swapped.','konzept']]}
    ],
    fact:'y² − 2x² = 4: a squashed hyperbola — steeper walls than the classic x².'},

  { eqHTML:'dy/dx = 2x/y³', window:{xmin:-2,xmax:2,ymin:-0.5,ymax:2.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=> y===0?NaN:2*x/(y*y*y), sol:x=>Math.pow(4*x*x+1,0.25), solHTML:'y = (4x² + 1)<sup>¼</sup>',
    diag:{correct:['separable'],
      why:'The y³ below blocks the homogeneous trick v = y/x — but the variables still separate cleanly.'},
    merk:'y³ below ⇒ multiply by y³; ∫y³ dy = y⁴/4.',
    steps:[
     {q:'Separate — multiply by y³:', h:['The third power clears the denominator.'],
      o:[
      ['y³ dy = 2x dx',1,'The third power clears the denominator.'],
      ['dy/y³ = 2x dx',0,'Multiply, don’t divide.','konzept'],
      ['y dy = 2x dx',0,'It says y³ below — bring the whole third power across.','potenzregel']]},
     {q:'Integrate both sides:', h:['∫y³ dy = y⁴/4.'],
      o:[
      ['y⁴/4 = x² + C',1,'∫y³ dy = y⁴/4 and ∫2x dx = x².'],
      ['y⁴ = x² + C',0,'The power rule gives y⁴/4 — don’t forget the ¼.','potenzregel'],
      ['y³/3 = x² + C',0,'∫y³ dy = y⁴/4 — the power rises by one.','potenzregel']]},
     {q:'Multiply by 4:', h:['The WHOLE equation times 4.'],
      o:[
      ['y⁴ = 4x² + C',1,'This time quartic level curves!'],
      ['y² = 4x² + C',0,'Multiply the WHOLE equation by 4 — y⁴/4 becomes y⁴.','potenzregel'],
      ['4y = 8x + C',0,'Powers, not multiples.','konzept']]},
     {q:'Apply y(0) = 1:', h:['1⁴ = 0 + C.'],
      o:[
      ['C = 1',1,'1 = 0 + C. So y⁴ = 4x² + 1.'],
      ['C = 4',0,'1⁴ = 0 + C → C = 1.','anfangswert'],
      ['C = ¼',0,'Substitute: 1⁴ = C.','anfangswert']]}
    ],
    fact:'y⁴ = 4x² + 1: for large x the curve hugs √(2x) — the fourth power flattens the hyperbola’s walls.'}
  ]},

{ id:5, ch:2, name:'The Circle Sound', tier:'A-Level',
  diag:{correct:['separable','substitution'],
    why:'Separable — and also homogeneous (only the ratio y/x appears). The minus sign bends the solutions back: circles or ellipses.'},
  exercises:[
  { eqHTML:'dy/dx = −x/y', window:{xmin:-2.6,xmax:2.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=4-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − x²)',
    merk:'−x/y ⇒ x² + y² = C: circles around the origin.',
    steps:[
     {q:'Separate:', h:['Multiply by y, keep the minus.'],
      o:[
      ['y dy = −x dx',1,'Multiply by y, keep the minus.'],
      ['dy/y = −x dx',0,'Multiply by y — don’t divide.','konzept'],
      ['y dy = x dx',0,'The minus must survive the journey.','vorzeichen']]},
     {q:'Integrate:', h:['∫−x dx = −x²/2.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Both sides square.'],
      ['y²/2 = x²/2 + C',0,'∫−x dx = −x²/2 — sign!','vorzeichen'],
      ['y = −x² + C',0,'The left side is y²/2.','potenzregel']]},
     {q:'Multiply by 2 and collect the squares:', h:['−x² becomes +x² when rearranged.'],
      d:'Intermediate steps: y²/2 = −x²/2 + C | ·2 → y² = −x² + 2C | +x² → x² + y² = 2C = C′. Moving −x² across flips its sign — that gives the circle sum.',
      o:[
      ['x² + y² = C',1,'A circle! Every solution is a circle around the origin.'],
      ['x² − y² = C',0,'Moving −x² across makes it +x².','vorzeichen'],
      ['x + y = C',0,'Squares, not first powers.','potenzregel']]},
     {q:'Apply y(0) = 2:', h:['0² + 2² = C.'],
      o:[
      ['C = 4',1,'A circle of radius 2 — trace the arc!'],
      ['C = 2',0,'0² + 2² = 4 → C = 4.','anfangswert'],
      ['C = 16',0,'Square the 2, don’t double it.','potenzregel']]}
    ],
    fact:'The field is radial — the arrows circle the origin. Closed curves mean: no equilibrium anywhere.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-3.4,xmax:3.4,ymin:-3.4,ymax:3.4}, x0:0, y0:3, xT:2,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=9-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(9 − x²)',
    merk:'The starting height IS the radius.',
    steps:[
     {q:'Separate:', h:['Multiply by y, keep the minus.'],
      o:[
      ['y dy = −x dx',1,'Multiply by y, keep the minus.'],
      ['dy/y = −x dx',0,'Multiply, don’t divide.','konzept'],
      ['y dy = x dx',0,'Keep the minus.','vorzeichen']]},
     {q:'Integrate:', h:['Both sides square.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Both sides square.'],
      ['y²/2 = x²/2 + C',0,'Sign error.','vorzeichen'],
      ['y = −x² + C',0,'Left side is y²/2.','potenzregel']]},
     {q:'Multiply by 2 and collect:', h:['Sum, not difference.'],
      o:[
      ['x² + y² = C',1,'Circles again — the IC sets the radius.'],
      ['x² − y² = C',0,'It becomes a sum, not a difference.','vorzeichen'],
      ['x + y = C',0,'Squares, not first powers.','potenzregel']]},
     {q:'Apply y(0) = 3:', h:['0² + 3² = C.'],
      o:[
      ['C = 9',1,'A circle of radius 3.'],
      ['C = 3',0,'0² + 3² = 9 → C = 9.','anfangswert'],
      ['C = 6',0,'Square the 3, don’t double it.','potenzregel']]}
    ],
    fact:'This time radius 3 — the starting height IS the radius.'},

  { eqHTML:'dy/dx = −2x/y', window:{xmin:-1.6,xmax:1.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.2,
    f:(x,y)=> y===0?NaN:-2*x/y,
    sol:x=>{const t=4-2*x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − 2x²)',
    merk:'Not every radial-looking field gives circles — here: an ellipse.',
    steps:[
     {q:'Separate:', h:['The whole −2x comes across.'],
      o:[
      ['y dy = −2x dx',1,'The whole −2x comes across.'],
      ['dy/y = −2x dx',0,'Multiply, don’t divide.','konzept'],
      ['y dy = 2x dx',0,'Keep the minus.','vorzeichen']]},
     {q:'Integrate:', h:['∫−2x dx = −x².'],
      o:[
      ['y²/2 = −x² + C',1,'∫−2x dx = −x² — the 2 cancels the power rule’s ½.'],
      ['y²/2 = −2x² + C',0,'∫−2x dx = −x², not −2x².','potenzregel'],
      ['y = −x² + C',0,'Left side is y²/2.','potenzregel']]},
     {q:'Multiply by 2 and collect:', h:['Carry the 2 along.'],
      o:[
      ['2x² + y² = C',1,'An ellipse! A squashed circle.'],
      ['x² + y² = C',0,'Carry the 2 across.','konstante'],
      ['2x + y = C',0,'Squares, not first powers.','potenzregel']]},
     {q:'Apply y(0) = 2:', h:['0 + 2² = C.'],
      o:[
      ['C = 4',1,'0 + 4 = C. So 2x² + y² = 4.'],
      ['C = 2',0,'0 + 2² = 4 → C = 4.','anfangswert'],
      ['C = 8',0,'Square the 2, don’t double it.','potenzregel']]}
    ],
    fact:'2x² + y² = 4 — an ellipse! Not every radial-looking field yields circles.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-4.4,xmax:4.4,ymin:-4.4,ymax:4.4}, x0:0, y0:4, xT:2.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=16-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(16 − x²)',
    merk:'Largest circle, gentlest arc.',
    steps:[
     {q:'Separate:', h:['Multiply by y, keep the minus.'],
      o:[
      ['y dy = −x dx',1,'Multiply by y, keep the minus.'],
      ['dy/y = −x dx',0,'Multiply, don’t divide.','konzept'],
      ['y dy = x dx',0,'Keep the minus.','vorzeichen']]},
     {q:'Integrate:', h:['Both sides square.'],
      o:[
      ['y²/2 = −x²/2 + C',1,'Both sides square.'],
      ['y²/2 = x²/2 + C',0,'Sign error.','vorzeichen'],
      ['y = −x² + C',0,'Left side is y²/2.','potenzregel']]},
     {q:'Multiply by 2 and collect:', h:['Sum.'],
      o:[
      ['x² + y² = C',1,'The largest circle yet.'],
      ['x² − y² = C',0,'Sum, not difference.','vorzeichen'],
      ['x + y = C',0,'Squares, not first powers.','potenzregel']]},
     {q:'Apply y(0) = 4:', h:['0² + 4² = C.'],
      o:[
      ['C = 16',1,'0 + 16 = C. Radius 4.'],
      ['C = 4',0,'0² + 4² = 16 → C = 16.','anfangswert'],
      ['C = 8',0,'Square the 4, don’t double it.','potenzregel']]}
    ],
    fact:'Radius 4: the largest sea yet — a long, gentle arc to trace.'}
  ]},

{ id:6, ch:2, name:'The Blow-Up Bay', tier:'A-Level',
  diag:{correct:['separable','autonomous'],
    why:'Only y appears (autonomous) and the variables separate (separable). Not linear — the y² breaks linearity.'},
  exercises:[
  { eqHTML:'dy/dx = y²', window:{xmin:-1,xmax:0.85,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:0.5,
    f:(x,y)=>y*y, sol:x=>1/(1-x), solHTML:'y = 1/(1 − x)',
    merk:'∫y⁻² dy = −y⁻¹: the sign flip is THE classic trap.',
    steps:[
     {q:'Separate:', h:['Negative powers stay below.'],
      o:[
      ['dy/y² = dx',1,'y⁻² dy = dx — the negative power stays below.'],
      ['dy/y = dx',0,'That holds for y¹ — here we divide by y².','potenzregel'],
      ['y² dy = dx',0,'The other way: divide by y².','konzept']]},
     {q:'Integrate — careful with the negative power:', h:['∫y⁻² dy = −y⁻¹.'],
      d:'Intermediate steps: power rule with exponent −2: new exponent −1, divided by −1 → y⁻¹/(−1) = −y⁻¹. The minus comes from the denominator of the power rule!',
      o:[
      ['−1/y = x + C',1,'∫y⁻² dy = −y⁻¹. The sign flip is the classic trap.'],
      ['1/y = x + C',0,'∫y⁻² = −y⁻¹ — mind the minus.','vorzeichen'],
      ['ln|y| = x + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Invert to solve for y:', h:['Take reciprocals of both sides.'],
      d:'Intermediate steps: −1/y = x + C | reciprocals of both sides: y = −1/(x + C). Careful: the reciprocal of a sum stays a sum in the denominator — never split it!',
      o:[
      ['y = −1/(x + C)',1,'Take reciprocals of both sides.'],
      ['y = 1/(x + C)',0,'Keep the minus: −1/y = x + C.','vorzeichen'],
      ['y = ln(x + C)',0,'No logarithm involved.','log']]},
     {q:'Apply y(0) = 1:', h:['Solve 1 = −1/C.'],
      o:[
      ['C = −1',1,'1 = −1/C → C = −1, so y = 1/(1 − x).'],
      ['C = 1',0,'Check: −1/(0 + C) = 1 requires C = −1.','anfangswert'],
      ['C = 0',0,'That would be division by zero!','anfangswert']]},
     {q:'What happens as x → 1⁻?', h:['What does the denominator 1 − x do?'],
      o:[
      ['y → ∞ — a vertical asymptote. The solution explodes in finite time.',1,'Unlike eˣ, this curve reaches infinity at finite x!'],
      ['y → 0, gently',0,'The denominator 1 − x approaches zero …','konzept'],
      ['y oscillates',0,'Nothing oscillates here — just a denominator running through zero.','konzept']]}
    ],
    fact:'Blow-up in finite time: the solution reaches infinity at x = 1. Stop tracing before you fall off the edge!'},

  { eqHTML:'dy/dx = y²', window:{xmin:-1,xmax:1.5,ymin:-0.5,ymax:2.2}, x0:0, y0:0.5, xT:1,
    f:(x,y)=>y*y, sol:x=>1/(2-x), solHTML:'y = 1/(2 − x)',
    merk:'Lower start = more runway until blow-up.',
    steps:[
     {q:'Separate:', h:['Negative power stays below.'],
      o:[
      ['dy/y² = dx',1,'Negative power stays below.'],
      ['dy/y = dx',0,'That holds for y¹.','potenzregel'],
      ['y² dy = dx',0,'The other way: divide by y².','konzept']]},
     {q:'Integrate:', h:['The sign flip is the trap.'],
      o:[
      ['−1/y = x + C',1,'The sign flip is the trap.'],
      ['1/y = x + C',0,'Mind the minus.','vorzeichen'],
      ['ln|y| = x + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Invert:', h:['Reciprocals of both sides.'],
      o:[
      ['y = −1/(x + C)',1,'Reciprocals of both sides.'],
      ['y = 1/(x + C)',0,'Keep the minus.','vorzeichen'],
      ['y = ln(x + C)',0,'No logarithm here.','log']]},
     {q:'Apply y(0) = ½:', h:['Solve ½ = −1/C.'],
      o:[
      ['C = −2',1,'½ = −1/C → C = −2. So y = 1/(2 − x).'],
      ['C = 2',0,'½ = −1/C — solve carefully: C = −2.','anfangswert'],
      ['C = −½',0,'First take reciprocals of both sides.','anfangswert']]},
     {q:'Where does this solution explode?', h:['Where does 2 − x = 0?'],
      o:[
      ['x = 2 — where the denominator 2 − x becomes zero.',1,'A gentler start buys more runway.'],
      ['x = 1',0,'That was the y(0) = 1 variant — this one starts at ½.','anfangswert'],
      ['It never explodes',0,'Every denominator eventually hits zero.','konzept']]}
    ],
    fact:'A gentler start (½) buys time: the blow-up moves from x = 1 to x = 2.'},

  { eqHTML:'dy/dx = y²', window:{xmin:-0.5,xmax:0.45,ymin:-1,ymax:6}, x0:0, y0:2, xT:0.3,
    f:(x,y)=>y*y, sol:x=>2/(1-2*x), solHTML:'y = 2/(1 − 2x)',
    merk:'Higher start, earlier doom.',
    steps:[
     {q:'Separate:', h:['Negative power below.'],
      o:[
      ['dy/y² = dx',1,'Negative power below.'],
      ['dy/y = dx',0,'That holds for y¹.','potenzregel'],
      ['y² dy = dx',0,'Divide by y².','konzept']]},
     {q:'Integrate:', h:['∫y⁻² = −y⁻¹.'],
      o:[
      ['−1/y = x + C',1,'∫y⁻² = −y⁻¹.'],
      ['1/y = x + C',0,'Mind the minus.','vorzeichen'],
      ['ln|y| = x + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Invert:', h:['Reciprocals.'],
      o:[
      ['y = −1/(x + C)',1,'Reciprocals.'],
      ['y = 1/(x + C)',0,'Keep the minus.','vorzeichen'],
      ['y = −(x + C)',0,'No — invert, don’t negate.','konzept']]},
     {q:'Apply y(0) = 2:', h:['Solve 2 = −1/C.'],
      o:[
      ['C = −½',1,'2 = −1/C → C = −½. So y = 2/(1 − 2x).'],
      ['C = ½',0,'2 = −1/C — the minus counts.','vorzeichen'],
      ['C = −2',0,'Invert carefully: C = −½.','anfangswert']]},
     {q:'Where does it explode?', h:['Where does 1 − 2x = 0?'],
      o:[
      ['x = ½ — where 1 − 2x = 0.',1,'Higher start, earlier doom.'],
      ['x = 2',0,'That is the y(0) = ½ variant.','anfangswert'],
      ['x = 1',0,'That is the y(0) = 1 variant.','anfangswert']]}
    ],
    fact:'Higher start, earlier doom: blow-up at x = ½. The larger y, the earlier the explosion.'},

  { eqHTML:'dy/dx = 2y²', window:{xmin:-0.6,xmax:0.45,ymin:-0.8,ymax:3.2}, x0:0, y0:1, xT:0.3,
    f:(x,y)=>2*y*y, sol:x=>1/(1-2*x), solHTML:'y = 1/(1 − 2x)',
    merk:'The 2 on the right travels into the integral.',
    steps:[
     {q:'Separate:', h:['The 2 must come across.'],
      o:[
      ['dy/y² = 2 dx',1,'The 2 must come across.'],
      ['dy/y = 2 dx',0,'That holds for y¹.','potenzregel'],
      ['y² dy = 2 dx',0,'Divide by y².','konzept']]},
     {q:'Integrate:', h:['∫2 dx = 2x.'],
      o:[
      ['−1/y = 2x + C',1,'∫2 dx = 2x, and the left side flips the sign.'],
      ['−1/y = x² + C',0,'∫2 dx = 2x, not x².','potenzregel'],
      ['1/y = 2x + C',0,'Mind the minus on the left.','vorzeichen']]},
     {q:'Invert:', h:['Reciprocals of both sides.'],
      o:[
      ['y = −1/(2x + C)',1,'Reciprocals of both sides.'],
      ['y = 1/(2x + C)',0,'Keep the minus.','vorzeichen'],
      ['y = −2/(x + C)',0,'The 2 stays with x — don’t shift it.','konzept']]},
     {q:'Apply y(0) = 1:', h:['Solve 1 = −1/C.'],
      o:[
      ['C = −1',1,'1 = −1/C → C = −1. So y = 1/(1 − 2x).'],
      ['C = 1',0,'1 = −1/C requires C = −1.','anfangswert'],
      ['C = −2',0,'Invert carefully: C = −1.','anfangswert']]},
     {q:'Where does it explode?', h:['Where does 1 − 2x = 0?'],
      o:[
      ['x = ½ — where 1 − 2x = 0.',1,'The same cliff as before, reached just as fast.'],
      ['x = 1',0,'Check the denominator: 1 − 2x = 0 at x = ½.','anfangswert'],
      ['x = 2',0,'Check the denominator.','anfangswert']]}
    ],
    fact:'Doubling the right side keeps the blow-up point but doubles the urgency everywhere else.'},

  { eqHTML:'dy/dx = y²', window:{xmin:-0.5,xmax:3,ymin:-1.5,ymax:0.5}, x0:0, y0:-1, xT:2,
    f:(x,y)=>y*y, sol:x=>-1/(x+1), solHTML:'y = −1/(x + 1)',
    merk:'y = 0 can be semi-stable: attracted from below, repelled from above.',
    steps:[
     {q:'Separate:', h:['Negative y doesn’t change the separation.'],
      o:[
      ['dy/y² = dx',1,'Same separation — negative y changes nothing.'],
      ['dy/y = dx',0,'That holds for y¹.','potenzregel'],
      ['y² dy = dx',0,'Divide by y².','konzept']]},
     {q:'Integrate:', h:['The sign flip, as always.'],
      o:[
      ['−1/y = x + C',1,'The sign flip is the trap, as always.'],
      ['1/y = x + C',0,'Mind the minus.','vorzeichen'],
      ['ln|y| = x + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Invert:', h:['Reciprocals of both sides.'],
      o:[
      ['y = −1/(x + C)',1,'Reciprocals of both sides.'],
      ['y = 1/(x + C)',0,'Keep the minus.','vorzeichen'],
      ['y = ln(x + C)',0,'No logarithm here.','log']]},
     {q:'Apply y(0) = −1:', h:['Solve −1 = −1/C.'],
      o:[
      ['C = 1',1,'−1 = −1/C → C = 1. So y = −1/(x + 1).'],
      ['C = −1',0,'−1 = −1/(0 + C) → C = 1.','anfangswert'],
      ['C = 0',0,'Division by zero!','anfangswert']]},
     {q:'What happens as x → ∞?', h:['The denominator grows.'],
      o:[
      ['y → 0 from below — y = 0 is semi-stable: attracted from below, blasted away from above.',1,'Below the axis the field lifts you gently toward 0 — above it, the breakout is explosive.'],
      ['y → −∞',0,'The denominator GROWS — the fraction shrinks.','konzept'],
      ['y crosses beyond 0',0,'Solutions can never cross y = 0 — the field is defined there, but the flow becomes zero.','konzept']]}
    ],
    fact:'Semi-stable equilibrium: y = 0 attracts from below and repels from above. One line, two personalities.'},

  { eqHTML:'dy/dx = −y²', window:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:1.5}, x0:0, y0:1, xT:2,
    f:(x,y)=>-y*y, sol:x=>1/(x+1), solHTML:'y = 1/(x + 1)',
    merk:'Sign flip of y²: explosion becomes gentle fading.',
    steps:[
     {q:'Separate:', h:['The minus travels to dx.'],
      o:[
      ['dy/y² = −dx',1,'The minus travels to dx.'],
      ['dy/y² = dx',0,'The right side is −1 — keep the sign.','vorzeichen'],
      ['y² dy = −dx',0,'Divide by y².','konzept']]},
     {q:'Integrate:', h:['Both sides now carry a minus.'],
      o:[
      ['−1/y = −x + C',1,'Both sides now carry a minus.'],
      ['−1/y = x + C',0,'∫−dx = −x.','vorzeichen'],
      ['1/y = −x + C',0,'The left side flips the sign too.','vorzeichen']]},
     {q:'Invert and rearrange (first multiply by −1):', h:['Both minuses cancel.'],
      o:[
      ['y = 1/(x + C)',1,'−1/y = −x + C → 1/y = x − C → y = 1/(x + C′).'],
      ['y = −1/(x + C)',0,'First multiply by −1 — both minuses cancel.','vorzeichen'],
      ['y = 1/(1 − x)',0,'That is the blow-up cousin — check the signs.','vorzeichen']]},
     {q:'Apply y(0) = 1:', h:['Solve 1 = 1/C.'],
      o:[
      ['C = 1',1,'1 = 1/C → C = 1. So y = 1/(x + 1).'],
      ['C = −1',0,'1 = 1/(0 + C) → C = 1.','anfangswert'],
      ['C = 0',0,'Division by zero!','anfangswert']]},
     {q:'Does this solution explode for x > 0?', h:['The denominator only grows.'],
      o:[
      ['Never — the denominator only grows. It decays like 1/x.',1,'Flipping the sign of y² turns the explosion into a slow fade.'],
      ['At x = 1',0,'The denominator is x + 1 — its zero is at x = −1, behind us.','anfangswert'],
      ['At x = −1',0,'True — but that is backward in time, not forward.','konzept']]}
    ],
    fact:'y′ = −y² is blow-up in reverse: no cliff ahead, just an ever-slower glide toward zero.'},

  { eqHTML:'dy/dx = 1 + y²', window:{xmin:-1,xmax:1.3,ymin:-1.7,ymax:4.6}, x0:0, y0:0, xT:1,
    f:(x,y)=>1+y*y, sol:x=>Math.tan(x), solHTML:'y = tan x',
    merk:'∫dy/(1+y²) = arctan y — the tangent lurks.',
    steps:[
     {q:'Separate:', h:['The whole term (1 + y²) slides under the dy.'],
      o:[
      ['dy/(1 + y²) = dx',1,'The whole term (1 + y²) slides under the dy.'],
      ['dy/y² = (1 + y²) dx',0,'Divide by (1 + y²) — everything slides below.','konzept'],
      ['(1 + y²) dy = dx',0,'The other way: (1 + y²) divides the LEFT side.','konzept']]},
     {q:'Integrate — recognize the arctangent:', h:['Which integral gives arctan?'],
      o:[
      ['arctan(y) = x + C',1,'∫dy/(1+y²) = arctan y — the inverse tangent integral.'],
      ['ln|1 + y²| = x + C',0,'That is ∫y/(1+y²) dy — but the top is a 1.','log'],
      ['−1/(1 + y²) = x + C',0,'That is the DERIVATIVE of arctan, not the integral.','konzept']]},
     {q:'Solve for y:', h:['Apply tan to both sides.'],
      o:[
      ['y = tan(x + C)',1,'Apply tan to both sides.'],
      ['y = arctan(x + C)',0,'Undo the arctangent — apply tan.','konzept'],
      ['y = tan x + C',0,'The C lives INSIDE the tangent.','konstante']]},
     {q:'Apply y(0) = 0:', h:['tan C = 0.'],
      o:[
      ['C = 0',1,'0 = tan C → C = 0. So y = tan x.'],
      ['C = 1',0,'tan C = 0 forces C = 0.','anfangswert'],
      ['C = π/2',0,'tan(π/2) is undefined!','anfangswert']]},
     {q:'Where does this solution explode?', h:['Where does tan have vertical asymptotes?'],
      o:[
      ['x = π/2 ≈ 1.57 — tan has vertical asymptotes.',1,'A smooth, always-positive field — and still the solution explodes in finite time!'],
      ['It never explodes',0,'tan x has asymptotes at ±π/2.','konzept'],
      ['x = 1',0,'tan 1 ≈ 1.56 — perfectly finite.','anfangswert']]}
    ],
    fact:'Even a gentle-looking field can hide a cliff: tan x explodes at x = π/2, just like 1/(1−x) at x = 1.'}
  ]},

{ id:29, ch:2, name:'The Substitution Gorge', tier:'A-Level',
  diag:{correct:['separable'],
    why:'e^{x−y} looks terrifying — but as eˣ·e⁻ʸ the variables separate perfectly. A classic exam trick.'},
  exercises:[
  { eqHTML:'dy/dx = e<sup>x−y</sup>', window:{xmin:-1,xmax:1.5,ymin:0,ymax:2.2}, x0:0, y0:1, xT:1,
    f:(x,y)=>Math.exp(x-y), sol:x=>Math.log(Math.exp(x)+Math.E-1), solHTML:'y = ln(e<sup>x</sup> + e − 1)',
    merk:'e^{x−y} = eˣ · e⁻ʸ — separate first, then fear.',
    steps:[
     {q:'Split the right side using the exponent rule:', h:['How can e^{x−y} be broken up?'],
      o:[
      ['e<sup>x−y</sup> = e<sup>x</sup>·e<sup>−y</sup>',1,'A difference in the exponent becomes a product — now the variables separate!'],
      ['e<sup>x−y</sup> = e<sup>x</sup> − e<sup>y</sup>',0,'Subtracting exponents means multiplying, not subtracting.','konzept'],
      ['e<sup>x−y</sup> = e<sup>x/y</sup>',0,'x − y is a difference, not a quotient.','konzept']]},
     {q:'Separate the variables:', h:['Move eʸ to the left.'],
      o:[
      ['e<sup>y</sup> dy = e<sup>x</sup> dx',1,'Multiply by eʸ — the exponential is its own integral.'],
      ['dy/e<sup>y</sup> = e<sup>x</sup> dx',0,'e^{−y} must move LEFT — multiply by eʸ.','konzept'],
      ['dy = e<sup>x−y</sup> dx',0,'Still entangled — split the exponents first.','konzept']]},
     {q:'Integrate both sides:', h:['The exponential integrates to itself.'],
      d:'Intermediate steps: ∫e<sup>y</sup> dy = e<sup>y</sup> (the exponential is its own antiderivative!) and ∫e<sup>x</sup> dx = e<sup>x</sup>.',
      o:[
      ['e<sup>y</sup> = e<sup>x</sup> + C',1,'∫eʲ dy = eʲ and ∫eˣ dx = eˣ.'],
      ['e<sup>y</sup>/y = e<sup>x</sup> + C',0,'eʲ integrates to eʲ — no factor of y.','konzept'],
      ['y·e<sup>y</sup> = e<sup>x</sup> + C',0,'No product rule — eʲ stays eʲ.','konzept']]},
     {q:'Apply y(0) = 1:', h:['e¹ = e⁰ + C.'],
      o:[
      ['C = e − 1',1,'e = 1 + C → C = e − 1 ≈ 1.72.'],
      ['C = 1',0,'e¹ = e⁰ + C → C = e − 1.','anfangswert'],
      ['C = 0',0,'Substitute: e = 1 + C.','anfangswert']]},
     {q:'Solve for y:', h:['Take logarithms of both sides.'],
      o:[
      ['y = ln(e<sup>x</sup> + e − 1)',1,'Take logarithms — done!'],
      ['y = e<sup>x</sup> + e − 1',0,'The ln is missing: eʲ = … means y = ln(…).','log'],
      ['y = ln(e<sup>x</sup>) + e − 1',0,'The ln covers the WHOLE sum.','log']]}
    ],
    fact:'The exam trick: e^{x−y} = eˣ·e⁻ʲ separate like oil and water. For large x the solution grows like x + ln(1 − 1/e) — nearly linear!'},

  { eqHTML:'dy/dx = e<sup>−y</sup>', window:{xmin:-1,xmax:3,ymin:0,ymax:2.2}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.exp(-y), sol:x=>Math.log(x+Math.E), solHTML:'y = ln(x + e)',
    merk:'Autonomous AND separable — multiply e⁻ʲ to the left.',
    steps:[
     {q:'Separate the variables:', h:['Multiply by eʲ.'],
      o:[
      ['e<sup>y</sup> dy = dx',1,'Multiply by eʲ — the right side becomes plain dx.'],
      ['dy/e<sup>y</sup> = dx',0,'That is the same — but eʲ belongs on the left as a factor.','konzept'],
      ['dy = e<sup>−y</sup> dx',0,'Still entangled.','konzept']]},
     {q:'Integrate both sides:', h:['∫eʲ dy = eʲ.'],
      o:[
      ['e<sup>y</sup> = x + C',1,'∫eʲ dy = eʲ and ∫dx = x.'],
      ['e<sup>y</sup> = x²/2 + C',0,'∫dx = x, not x²/2.','potenzregel'],
      ['y = x + C',0,'The left side integrates to eʲ.','konzept']]},
     {q:'Apply y(0) = 1:', h:['e¹ = 0 + C.'],
      o:[
      ['C = e',1,'e = 0 + C → C = e.'],
      ['C = 1',0,'e¹ = C, not 1 = C.','anfangswert'],
      ['C = 0',0,'Substitute: e = C.','anfangswert']]},
     {q:'Solve for y:', h:['Take logarithms.'],
      o:[
      ['y = ln(x + e)',1,'Take logarithms — done. The curve grows like a logarithm: ever slower.'],
      ['y = e<sup>x+e</sup>',0,'Take logarithms, don’t exponentiate.','log'],
      ['y = ln(x) + e',0,'The ln covers the WHOLE sum.','log']]}
    ],
    fact:'Logarithmic growth: the solution e⁻ʲ = dx becomes y = ln(x + e) — the opposite of explosion, an eternal flattening.'}
  ]},

/* ===== CHAPTER 3 · THE LINEAR LEGION ===== */

{ id:7, ch:3, name:'The Equilibrium Isle', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Another triple talent. Autonomous thinking gives the quickest insight: find the equilibrium first.'},
  exercises:[
  { eqHTML:'dy/dx = 1 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>1-y, sol:x=>1+2*Math.exp(-x), solHTML:'y = 1 + 2e<sup>−x</sup>',
    merk:'Equilibrium + decaying deviation = the standard form.',
    steps:[
     {q:'Find the equilibrium first — where does y′ = 0 hold?', h:['Set 1 − y = 0.'],
      o:[
      ['y = 1',1,'Above it the arrows point down, below they point up: stable!'],
      ['y = 0',0,'At y = 0 we have y′ = 1 — not an equilibrium.','anfangswert'],
      ['y = −1',0,'At y = −1 we have y′ = 2 — fast flow.','anfangswert']]},
     {q:'Separate:', h:['The whole term (1 − y) divides the left side.'],
      o:[
      ['dy/(1 − y) = dx',1,'The whole term (1 − y) divides the left side.'],
      ['dy/y = dx',0,'The denominator is (1 − y), not y.','konzept'],
      ['dy = (1 − y) dx',0,'Still mixed — divide by (1 − y).','konzept']]},
     {q:'Integrate:', h:['Substitute u = 1 − y: chain rule minus!'],
      o:[
      ['−ln|1 − y| = x + C',1,'Substitution u = 1 − y: ∫dy/(1−y) = −ln|1−y|.'],
      ['ln|1 − y| = x + C',0,'The chain rule supplies a minus.','vorzeichen'],
      ['1/(1 − y) = x + C',0,'It integrates to a logarithm.','log']]},
     {q:'Solve for y:', h:['Equilibrium 1 plus a decay term.'],
      o:[
      ['y = 1 + C·e<sup>−x</sup>',1,'The equilibrium 1 plus a decaying disturbance.'],
      ['y = C·e<sup>−x</sup>',0,'Don’t forget the equilibrium 1.','konstante'],
      ['y = 1 + C·e<sup>x</sup>',0,'Decay, not growth — check the sign.','vorzeichen']]},
     {q:'Apply y(0) = 3:', h:['3 = 1 + C.'],
      o:[
      ['C = 2',1,'3 = 1 + C → C = 2. The curve relaxes toward y = 1.'],
      ['C = 3',0,'3 = 1 + C → C = 2.','anfangswert'],
      ['C = 1',0,'First subtract the equilibrium: C = 3 − 1.','anfangswert']]}
    ],
    fact:'Stable equilibrium: every solution, high or low, is herded toward y = 1. The arrows all point home.'},

  { eqHTML:'dy/dx = 2 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:6}, x0:0, y0:5, xT:2,
    f:(x,y)=>2-y, sol:x=>2+3*Math.exp(-x), solHTML:'y = 2 + 3e<sup>−x</sup>',
    merk:'Equilibrium first, then separate.',
    steps:[
     {q:'Find the equilibrium — where y′ = 0:', h:['Set 2 − y = 0.'],
      o:[
      ['y = 2',1,'Arrows above point down, below point up: stable.'],
      ['y = 0',0,'At y = 0 we have y′ = 2.','anfangswert'],
      ['y = 5',0,'That is the starting height, not the equilibrium.','anfangswert']]},
     {q:'Separate:', h:['The whole term (2 − y) divides the left side.'],
      o:[
      ['dy/(2 − y) = dx',1,'The whole term (2 − y) divides the left side.'],
      ['dy/y = dx',0,'The denominator is (2 − y).','konzept'],
      ['dy = (2 − y) dx',0,'Still mixed.','konzept']]},
     {q:'Integrate:', h:['u = 2 − y brings a minus.'],
      o:[
      ['−ln|2 − y| = x + C',1,'u = 2 − y brings a minus.'],
      ['ln|2 − y| = x + C',0,'Chain rule minus missing.','vorzeichen'],
      ['1/(2 − y) = x + C',0,'It is a logarithm.','log']]},
     {q:'Solve for y:', h:['Equilibrium 2 plus a decay term.'],
      o:[
      ['y = 2 + C·e<sup>−x</sup>',1,'Equilibrium 2 plus a decaying disturbance.'],
      ['y = C·e<sup>−x</sup>',0,'Don’t forget the 2.','konstante'],
      ['y = 2 + C·e<sup>x</sup>',0,'Decay, not growth.','vorzeichen']]},
     {q:'Apply y(0) = 5:', h:['5 = 2 + C.'],
      o:[
      ['C = 3',1,'5 = 2 + C → C = 3.'],
      ['C = 5',0,'5 = 2 + C → C = 3.','anfangswert'],
      ['C = 2',0,'First subtract the equilibrium.','anfangswert']]}
    ],
    fact:'Equilibrium at y = 2: start high, get herded down. The same physics as cooling coffee.'},

  { eqHTML:'dy/dx = y − 1', window:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>y-1, sol:x=>1-2*Math.exp(x), solHTML:'y = 1 − 2e<sup>x</sup>',
    merk:'Unstable: arrows point AWAY from the equilibrium.',
    steps:[
     {q:'Find the equilibrium — where y′ = 0:', h:['Set y − 1 = 0.'],
      o:[
      ['y = 1',1,'y′ = 0 at y = 1 — but watch the arrows: they point AWAY. Unstable!'],
      ['y = 0',0,'At y = 0 we have y′ = −1.','anfangswert'],
      ['y = −1',0,'That is the starting height, not the equilibrium.','anfangswert']]},
     {q:'Separate:', h:['The whole term (y − 1) divides the left side.'],
      o:[
      ['dy/(y − 1) = dx',1,'The whole term (y − 1) divides the left side.'],
      ['dy/y = dx',0,'The denominator is (y − 1).','konzept'],
      ['dy = (y − 1) dx',0,'Still mixed.','konzept']]},
     {q:'Integrate:', h:['u = y − 1: NO chain rule minus this time!'],
      o:[
      ['ln|y − 1| = x + C',1,'u = y − 1: ∫du/u = ln|u| — no minus this time!'],
      ['−ln|y − 1| = x + C',0,'No chain rule minus: the inside is +y.','vorzeichen'],
      ['1/(y − 1) = x + C',0,'It is a logarithm.','log']]},
     {q:'Solve for y:', h:['A growing exponential.'],
      o:[
      ['y = 1 + C·e<sup>x</sup>',1,'A GROWING exponential — the instability becomes visible.'],
      ['y = 1 + C·e<sup>−x</sup>',0,'Growing, not decaying.','vorzeichen'],
      ['y = C·e<sup>x</sup>',0,'Don’t forget the 1.','konstante']]},
     {q:'Apply y(0) = −1:', h:['−1 = 1 + C.'],
      o:[
      ['C = −2',1,'−1 = 1 + C → C = −2.'],
      ['C = 2',0,'−1 = 1 + C → C = −2.','anfangswert'],
      ['C = −1',0,'First subtract the 1.','anfangswert']]}
    ],
    fact:'An UNSTABLE equilibrium: start below y = 1 and you slide away forever — like a pencil balanced on its tip.'},

  { eqHTML:'dy/dx = 3 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4.2}, x0:0, y0:1, xT:2,
    f:(x,y)=>3-y, sol:x=>3-2*Math.exp(-x), solHTML:'y = 3 − 2e<sup>−x</sup>',
    merk:'Starting below the equilibrium: the field lifts you up.',
    steps:[
     {q:'Find the equilibrium — where y′ = 0:', h:['Set 3 − y = 0.'],
      o:[
      ['y = 3',1,'Stable: arrows on both sides point toward it.'],
      ['y = 1',0,'That is the starting height.','anfangswert'],
      ['y = 0',0,'At y = 0 we have y′ = 3.','anfangswert']]},
     {q:'Separate:', h:['The whole term (3 − y) divides the left side.'],
      o:[
      ['dy/(3 − y) = dx',1,'The whole term (3 − y) divides the left side.'],
      ['dy/y = dx',0,'The denominator is (3 − y).','konzept'],
      ['dy = (3 − y) dx',0,'Still mixed.','konzept']]},
     {q:'Integrate:', h:['u = 3 − y brings the minus.'],
      o:[
      ['−ln|3 − y| = x + C',1,'u = 3 − y brings the minus.'],
      ['ln|3 − y| = x + C',0,'Chain rule minus missing.','vorzeichen'],
      ['1/(3 − y) = x + C',0,'It is a logarithm.','log']]},
     {q:'Solve for y:', h:['Equilibrium 3 plus a disturbance.'],
      o:[
      ['y = 3 + C·e<sup>−x</sup>',1,'Equilibrium 3 plus a disturbance.'],
      ['y = C·e<sup>−x</sup>',0,'Don’t forget the 3.','konstante'],
      ['y = 3 + C·e<sup>x</sup>',0,'Decay, not growth.','vorzeichen']]},
     {q:'Apply y(0) = 1:', h:['1 = 3 + C.'],
      o:[
      ['C = −2',1,'1 = 3 + C → C = −2. Negative C — starting BELOW the equilibrium.'],
      ['C = 2',0,'1 = 3 + C → C = −2.','anfangswert'],
      ['C = −4',0,'Subtract: C = 1 − 3 = −2.','anfangswert']]}
    ],
    fact:'Starting below the equilibrium: the field lifts you toward y = 3. Attraction works from both sides.'}
  ]},

{ id:8, ch:3, name:'The Catenary Coast', tier:'University',
  diag:{correct:['linear'],
    why:'The exponential term on the right blocks separation, and y appears only to the first power — linear. Time for the integrating factor.'},
  exercises:[
  { eqHTML:'dy/dx + y = e<sup>x</sup>', window:{xmin:-2,xmax:2,ymin:-1,ymax:3.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>Math.exp(x)-y, sol:x=>Math.cosh(x), solHTML:'y = ½(e<sup>x</sup> + e<sup>−x</sup>) = cosh x',
    merk:'μ = e^∫P dx — the integrating factor makes the left side a perfect derivative.',
    steps:[
     {q:'Compute the integrating factor μ(x):', h:['P(x) is the coefficient of y in standard form.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1, so μ = e^(∫1 dx) = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standard form is y′ + y = eˣ — P(x) = +1.','vorzeichen'],
      ['μ = x',0,'It is an exponential of an integral.','konzept']]},
     {q:'Multiply by eˣ. The left side collapses to:', h:['Product rule: (eˣy)′ = eˣy′ + eˣy.'],
      o:[
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',1,'The product rule makes the left side a perfect derivative — that is the whole magic of μ!'],
      ['(e<sup>x</sup>y)′ = 1',0,'eˣ · eˣ = e²ˣ on the right side.','konzept'],
      ['(e<sup>−x</sup>y)′ = e<sup>2x</sup>',0,'We multiplied by eˣ, not e⁻ˣ.','vorzeichen']]},
     {q:'Integrate both sides:', h:['∫e²ˣ dx = e²ˣ/2.'],
      d:'Intermediate steps: substitution u = 2x, du = 2 dx → ½∫e<sup>u</sup> du = ½e<sup>2x</sup>. The ½ comes from the chain rule (inner derivative 2).',
      o:[
      ['e<sup>x</sup>y = e<sup>2x</sup>/2 + C',1,'∫e²ˣ dx = e²ˣ/2 — the ½ comes from the chain rule.'],
      ['e<sup>x</sup>y = e<sup>2x</sup> + C',0,'The ½ is missing.','potenzregel'],
      ['e<sup>x</sup>y = 2e<sup>2x</sup> + C',0,'It is e²ˣ/2, not 2e²ˣ.','potenzregel']]},
     {q:'Solve for y:', h:['Divide EVERYTHING by eˣ.'],
      o:[
      ['y = e<sup>x</sup>/2 + C·e<sup>−x</sup>',1,'Divide everything by eˣ.'],
      ['y = e<sup>2x</sup>/2 + C',0,'Every term gets divided by eˣ.','konzept'],
      ['y = e<sup>x</sup> + C·e<sup>−x</sup>',0,'The ½ survives the division.','potenzregel']]},
     {q:'Apply y(0) = 1:', h:['1 = ½ + C.'],
      o:[
      ['C = ½',1,'1 = ½ + C → C = ½. So y = ½(eˣ + e⁻ˣ) = cosh x — the hanging-chain curve!'],
      ['C = 1',0,'1 = ½ + C → C = ½.','anfangswert'],
      ['C = 2',0,'First subtract the ½.','anfangswert']]}
    ],
    fact:'cosh x — the catenary — is the shape of a hanging chain: two exponentials woven into a graceful arc.'},

  { eqHTML:'dy/dx + y = e<sup>−x</sup>', window:{xmin:-1,xmax:3,ymin:-0.5,ymax:1.6}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.exp(-x)-y, sol:x=>(x+1)*Math.exp(-x), solHTML:'y = (x + 1)e<sup>−x</sup>',
    merk:'Resonance fingerprint: a polynomial riding a dying exponential.',
    steps:[
     {q:'Compute the integrating factor μ(x):', h:['P is the coefficient of y: +1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ. The e⁻ˣ on the right doesn’t matter here.'],
      ['μ = e<sup>−x</sup>',0,'P is the coefficient of y: +1.','vorzeichen'],
      ['μ = e<sup>2x</sup>',0,'P is 1, not 2.','anfangswert']]},
     {q:'Multiply by eˣ. The left side collapses to:', h:['eˣ · e⁻ˣ = ?'],
      o:[
      ['(e<sup>x</sup>y)′ = 1',1,'eˣ · e⁻ˣ = 1 — the right side collapses too!'],
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',0,'That is the eˣ-right-side case.','konzept'],
      ['(e<sup>x</sup>y)′ = e<sup>−x</sup>',0,'eˣ · e⁻ˣ = 1.','konzept']]},
     {q:'Integrate both sides:', h:['∫1 dx = x.'],
      o:[
      ['e<sup>x</sup>y = x + C',1,'∫1 dx = x.'],
      ['e<sup>x</sup>y = x²/2 + C',0,'∫1 dx = x.','potenzregel'],
      ['e<sup>x</sup>y = e<sup>x</sup> + C',0,'The right side became 1, not eˣ.','konzept']]},
     {q:'Solve for y:', h:['The x stays INSIDE the product.'],
      o:[
      ['y = (x + C)e<sup>−x</sup>',1,'Divide everything by eˣ — the x stays in the product.'],
      ['y = x + C·e<sup>−x</sup>',0,'The x is INSIDE the product — every term gets divided by eˣ.','konzept'],
      ['y = (x + C)e<sup>x</sup>',0,'Divide by eˣ, don’t multiply.','vorzeichen']]},
     {q:'Apply y(0) = 1:', h:['1 = (0 + C)·1.'],
      o:[
      ['C = 1',1,'1 = (0 + C)·1 → C = 1.'],
      ['C = 0',0,'1 = C·1 → C = 1.','anfangswert'],
      ['C = −1',0,'Substitute x = 0: 1 = C.','anfangswert']]}
    ],
    fact:'The curve decays from the start — but the x in (x+1)e⁻ˣ is the fingerprint of resonance: a polynomial riding a dying exponential.'},

  { eqHTML:'dy/dx + 2y = e<sup>x</sup>', window:{xmin:-1.5,xmax:2,ymin:-0.5,ymax:2.2}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>Math.exp(x)-2*y, sol:x=>Math.exp(x)/3+2*Math.exp(-2*x)/3, solHTML:'y = ⅓e<sup>x</sup> + ⅔e<sup>−2x</sup>',
    merk:'Fast decay chases slow growth — growth wins.',
    steps:[
     {q:'Compute the integrating factor μ(x):', h:['P(x) = 2.'],
      o:[
      ['μ = e<sup>2x</sup>',1,'P(x) = 2 → μ = e^(∫2 dx) = e²ˣ.'],
      ['μ = e<sup>x</sup>',0,'P is 2, not 1.','anfangswert'],
      ['μ = e<sup>−2x</sup>',0,'Standard form has +2y, so P = +2.','vorzeichen']]},
     {q:'Multiply by e²ˣ. The left side collapses to:', h:['e²ˣ · eˣ = e³ˣ.'],
      o:[
      ['(e<sup>2x</sup>y)′ = e<sup>3x</sup>',1,'e²ˣ · eˣ = e³ˣ.'],
      ['(e<sup>2x</sup>y)′ = e<sup>x</sup>',0,'Multiply the right side by e²ˣ too.','konzept'],
      ['(e<sup>2x</sup>y)′ = 2e<sup>3x</sup>',0,'e²ˣ · eˣ = e³ˣ — no extra 2.','konstante']]},
     {q:'Integrate both sides:', h:['∫e³ˣ dx = e³ˣ/3.'],
      o:[
      ['e<sup>2x</sup>y = e<sup>3x</sup>/3 + C',1,'∫e³ˣ dx = e³ˣ/3.'],
      ['e<sup>2x</sup>y = e<sup>3x</sup> + C',0,'The ⅓ is missing.','potenzregel'],
      ['e<sup>2x</sup>y = 3e<sup>3x</sup> + C',0,'It is e³ˣ/3.','potenzregel']]},
     {q:'Solve for y:', h:['Divide everything by e²ˣ.'],
      o:[
      ['y = e<sup>x</sup>/3 + C·e<sup>−2x</sup>',1,'Divide everything by e²ˣ.'],
      ['y = e<sup>3x</sup>/3 + C',0,'Every term gets divided by e²ˣ.','konzept'],
      ['y = e<sup>x</sup> + C·e<sup>−2x</sup>',0,'The ⅓ survives the division.','potenzregel']]},
     {q:'Apply y(0) = 1:', h:['1 = ⅓ + C.'],
      o:[
      ['C = ⅔',1,'1 = ⅓ + C → C = ⅔.'],
      ['C = ⅓',0,'1 = ⅓ + C → C = ⅔.','anfangswert'],
      ['C = −⅔',0,'Subtract the ⅓: C = 1 − ⅓.','anfangswert']]}
    ],
    fact:'Fast decay (e⁻²ˣ) chases slow growth (eˣ/3) — the disturbance dies and growth wins.'},

  { eqHTML:'dy/dx + y = e<sup>2x</sup>', window:{xmin:-1.5,xmax:1.4,ymin:-1.8,ymax:3.2}, x0:0, y0:0, xT:1,
    f:(x,y)=>Math.exp(2*x)-y, sol:x=>(Math.exp(2*x)-Math.exp(-x))/3, solHTML:'y = (e<sup>2x</sup> − e<sup>−x</sup>)/3',
    merk:'Starting from rest, the forcing takes over.',
    steps:[
     {q:'Compute the integrating factor μ(x):', h:['P is the coefficient of y, not the right side.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ. The e²ˣ on the right plays no role here.'],
      ['μ = e<sup>2x</sup>',0,'P is the coefficient of y, not the right side.','konzept'],
      ['μ = e<sup>−x</sup>',0,'Standard form has +y, so P = +1.','vorzeichen']]},
     {q:'Multiply by eˣ. The left side collapses to:', h:['eˣ · e²ˣ = e³ˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = e<sup>3x</sup>',1,'eˣ · e²ˣ = e³ˣ.'],
      ['(e<sup>x</sup>y)′ = e<sup>2x</sup>',0,'Multiply the right side by eˣ too.','konzept'],
      ['(e<sup>x</sup>y)′ = 3e<sup>3x</sup>',0,'No extra 3.','konstante']]},
     {q:'Integrate both sides:', h:['∫e³ˣ dx = e³ˣ/3.'],
      o:[
      ['e<sup>x</sup>y = e<sup>3x</sup>/3 + C',1,'∫e³ˣ dx = e³ˣ/3.'],
      ['e<sup>x</sup>y = e<sup>3x</sup> + C',0,'The ⅓ is missing.','potenzregel'],
      ['e<sup>x</sup>y = e<sup>2x</sup>/2 + C',0,'The right side became e³ˣ, not e²ˣ.','konzept']]},
     {q:'Solve for y:', h:['Divide everything by eˣ.'],
      o:[
      ['y = e<sup>2x</sup>/3 + C·e<sup>−x</sup>',1,'Divide everything by eˣ.'],
      ['y = e<sup>3x</sup>/3 + C',0,'Every term gets divided by eˣ.','konzept'],
      ['y = e<sup>2x</sup> + C·e<sup>−x</sup>',0,'The ⅓ survives.','potenzregel']]},
     {q:'Apply y(0) = 0:', h:['0 = ⅓ + C.'],
      o:[
      ['C = −⅓',1,'0 = ⅓ + C → C = −⅓.'],
      ['C = ⅓',0,'0 = ⅓ + C → C = −⅓.','vorzeichen'],
      ['C = 0',0,'Substitute x = 0: the left side is ⅓.','anfangswert']]}
    ],
    fact:'Starting from rest at zero, the e²ˣ forcing takes over — the solution climbs away.'}
  ]},

{ id:9, ch:3, name:'The Ramp', tier:'University',
  diag:{correct:['linear'],
    why:'Put it in standard form, then: the lone x blocks separation; y appears linearly. Integrating factor.'},
  exercises:[
  { eqHTML:'dy/dx = x − y', window:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, x0:0, y0:0, xT:2,
    f:(x,y)=>x-y, sol:x=>x-1+Math.exp(-x), solHTML:'y = x − 1 + e<sup>−x</sup>',
    merk:'The solution chases the ramp y = x − 1, with gap e⁻ˣ.',
    steps:[
     {q:'Put in standard form:', h:['The −y moves across as +y.'],
      o:[
      ['y′ + y = x',1,'Move the −y across as +y.'],
      ['y′ − y = x',0,'y′ = x − y → y′ + y = x. Sign!','vorzeichen'],
      ['y′ + x = y',0,'Group the y-terms LEFT with y′.','konzept']]},
     {q:'Integrating factor:', h:['P(x) = 1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standard form has +y, so P = +1.','vorzeichen'],
      ['μ = e<sup>x²/2</sup>',0,'P is 1, not x.','konzept']]},
     {q:'After multiplying by eˣ the equation reads:', h:['The right side becomes x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = x·e<sup>x</sup>',1,'Perfect derivative on the left — ready to integrate.'],
      ['(e<sup>x</sup>y)′ = e<sup>x</sup>',0,'The right side is x·eˣ.','konstante'],
      ['(e<sup>x</sup>y)′ = x',0,'The eˣ multiplies the WHOLE right side.','konzept']]},
     {q:'Integrate by parts (∫x eˣ dx):', h:['u = x, dv = eˣdx.'],
      o:[
      ['e<sup>x</sup>y = (x − 1)e<sup>x</sup> + C',1,'By parts with u = x, dv = eˣdx gives (x−1)eˣ.'],
      ['e<sup>x</sup>y = x²e<sup>x</sup>/2 + C',0,'eˣ doesn’t integrate like a power of x.','potenzregel'],
      ['e<sup>x</sup>y = x·e<sup>x</sup> + C',0,'By parts: the antiderivative is (x−1)eˣ.','konzept']]},
     {q:'Apply y(0) = 0:', h:['(0−1)e⁰ = −1.'],
      o:[
      ['C = 1',1,'0 = (0−1) + C → C = 1. So y = x − 1 + e⁻ˣ.'],
      ['C = −1',0,'0 = −1 + C → C = +1.','vorzeichen'],
      ['C = 0',0,'Substitute x = 0 into (x−1)eˣ: you get −1.','anfangswert']]}
    ],
    fact:'The solution chases the line y = x − 1 forever and closes the gap by exactly e⁻ˣ at every step.'},

  { eqHTML:'dy/dx = 2x − y', window:{xmin:-1,xmax:3,ymin:-2.5,ymax:3.2}, x0:0, y0:0, xT:2,
    f:(x,y)=>2*x-y, sol:x=>2*x-2+2*Math.exp(-x), solHTML:'y = 2x − 2 + 2e<sup>−x</sup>',
    merk:'Same ramp, double the slope.',
    steps:[
     {q:'Put in standard form:', h:['The −y becomes +y.'],
      o:[
      ['y′ + y = 2x',1,'Move the −y across as +y.'],
      ['y′ − y = 2x',0,'y′ = 2x − y → y′ + y = 2x.','vorzeichen'],
      ['y′ + 2x = y',0,'Group the y-terms LEFT.','konzept']]},
     {q:'Integrating factor:', h:['P is the coefficient of y.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>2x</sup>',0,'P is the coefficient of y, not the 2x.','konzept'],
      ['μ = e<sup>−x</sup>',0,'Standard form has +y.','vorzeichen']]},
     {q:'After multiplying by eˣ:', h:['The right side becomes 2x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = 2x·e<sup>x</sup>',1,'The eˣ multiplies the whole right side.'],
      ['(e<sup>x</sup>y)′ = 2x',0,'Don’t forget the eˣ.','konzept'],
      ['(e<sup>x</sup>y)′ = e<sup>x</sup>',0,'The right side is 2x·eˣ.','konstante']]},
     {q:'Integrate by parts (∫2x eˣ dx):', h:['u = 2x.'],
      o:[
      ['e<sup>x</sup>y = 2(x − 1)e<sup>x</sup> + C',1,'u = 2x: ∫2x eˣ dx = 2(x−1)eˣ.'],
      ['e<sup>x</sup>y = x²e<sup>x</sup> + C',0,'eˣ doesn’t integrate like a power.','potenzregel'],
      ['e<sup>x</sup>y = 2x·e<sup>x</sup> + C',0,'By parts gives 2(x−1)eˣ.','konzept']]},
     {q:'Apply y(0) = 0:', h:['2(−1)e⁰ = −2.'],
      o:[
      ['C = 2',1,'0 = 2(−1) + C → C = 2.'],
      ['C = −2',0,'0 = −2 + C → C = +2.','vorzeichen'],
      ['C = 0',0,'Substitute x = 0: you get −2.','anfangswert']]}
    ],
    fact:'The gap to the ramp y = 2x − 2 closes at exactly 2e⁻ˣ.'},

  { eqHTML:'dy/dx = x − y', window:{xmin:-0.5,xmax:3,ymin:-1.5,ymax:4}, x0:0, y0:2, xT:2,
    f:(x,y)=>x-y, sol:x=>x-1+3*Math.exp(-x), solHTML:'y = x − 1 + 3e<sup>−x</sup>',
    merk:'Same field, different start: only C changes.',
    steps:[
     {q:'Put in standard form:', h:['+y on the left.'],
      o:[
      ['y′ + y = x',1,'Move the −y across as +y.'],
      ['y′ − y = x',0,'Sign: it becomes +y on the left side.','vorzeichen'],
      ['y′ + x = y',0,'Group the y-terms LEFT.','konzept']]},
     {q:'Integrating factor:', h:['P = 1.'],
      o:[
      ['μ = e<sup>x</sup>',1,'P(x) = 1 → μ = eˣ.'],
      ['μ = e<sup>−x</sup>',0,'Standard form has +y.','vorzeichen'],
      ['μ = e<sup>x/2</sup>',0,'P is 1.','anfangswert']]},
     {q:'After multiplying by eˣ:', h:['Right side x·eˣ.'],
      o:[
      ['(e<sup>x</sup>y)′ = x·e<sup>x</sup>',1,'Same left side as before.'],
      ['(e<sup>x</sup>y)′ = x',0,'Keep the eˣ.','konzept'],
      ['(e<sup>x</sup>y)′ = 2e<sup>x</sup>',0,'The right side is x·eˣ.','anfangswert']]},
     {q:'Integrate by parts (∫x eˣ dx):', h:['(x−1)eˣ.'],
      o:[
      ['e<sup>x</sup>y = (x − 1)e<sup>x</sup> + C',1,'The same antiderivative as before.'],
      ['e<sup>x</sup>y = x·e<sup>x</sup> + C',0,'By parts gives (x−1)eˣ.','konzept'],
      ['e<sup>x</sup>y = x²/2·e<sup>x</sup> + C',0,'eˣ doesn’t integrate like a power.','potenzregel']]},
     {q:'Apply y(0) = 2:', h:['2 = −1 + C.'],
      o:[
      ['C = 3',1,'2 = (0−1) + C → C = 3.'],
      ['C = −3',0,'2 = −1 + C → C = 3.','vorzeichen'],
      ['C = 1',0,'Subtract: C = 2 + 1.','anfangswert']]}
    ],
    fact:'Same field as before, different launch: only C changed — the ramp is destiny.'},

  { eqHTML:'dy/dx = 1 − x + y', window:{xmin:-1.2,xmax:1.1,ymin:-1,ymax:7}, x0:0, y0:2, xT:0.8,
    f:(x,y)=>1-x+y, sol:x=>x+2*Math.exp(x), solHTML:'y = x + 2e<sup>x</sup>',
    merk:'Negative P: the factor becomes e⁻ˣ.',
    steps:[
     {q:'Put in standard form:', h:['The +y moves across as −y.'],
      o:[
      ['y′ − y = 1 − x',1,'Move the +y across with a sign change.'],
      ['y′ + y = 1 − x',0,'The y switches with a sign change: −y.','vorzeichen'],
      ['y′ + x = 1 + y',0,'Group the y-terms LEFT.','konzept']]},
     {q:'Integrating factor:', h:['P(x) = −1.'],
      o:[
      ['μ = e<sup>−x</sup>',1,'P(x) = −1 → μ = e⁻ˣ. A NEGATIVE exponent this time!'],
      ['μ = e<sup>x</sup>',0,'Standard form has −y, so P = −1.','vorzeichen'],
      ['μ = e<sup>x²/2</sup>',0,'P is −1, not x.','konzept']]},
     {q:'After multiplying by e⁻ˣ:', h:['The e⁻ˣ multiplies the whole right side.'],
      o:[
      ['(e<sup>−x</sup>y)′ = (1 − x)e<sup>−x</sup>',1,'The e⁻ˣ multiplies the whole right side.'],
      ['(e<sup>−x</sup>y)′ = e<sup>−x</sup>',0,'Don’t forget the (1 − x).','konstante'],
      ['(e<sup>x</sup>y)′ = (1 − x)e<sup>−x</sup>',0,'We multiplied by e⁻ˣ.','vorzeichen']]},
     {q:'Integrate (∫(1 − x)e⁻ˣ dx):', h:['Check by differentiating x·e⁻ˣ.'],
      o:[
      ['e<sup>−x</sup>y = x·e<sup>−x</sup> + C',1,'Check by differentiating: (x·e⁻ˣ)′ = (1 − x)e⁻ˣ. ✓'],
      ['e<sup>−x</sup>y = (1 − x)e<sup>−x</sup> + C',0,'Differentiate: you get −(2 − x)e⁻ˣ.','konzept'],
      ['e<sup>−x</sup>y = x²/2·e<sup>−x</sup> + C',0,'By parts gives x·e⁻ˣ.','potenzregel']]},
     {q:'Apply y(0) = 2:', h:['The left side is 0.'],
      o:[
      ['C = 2',1,'2 = 0 + C. So y = x + 2eˣ.'],
      ['C = −2',0,'2 = 0 + C → C = 2.','vorzeichen'],
      ['C = 0',0,'Substitute x = 0: the left side is 0.','anfangswert']]}
    ],
    fact:'A runaway ramp: the eˣ term wins and the solution escapes upward — the unstable cousin.'}
  ]},

{ id:13, ch:3, name:'The Variable Factor', tier:'University',
  diag:{correct:['linear'],
    why:'The lone x blocks separation, but y appears only to the first power — linear. This integrating factor won’t be a plain exponential.'},
  exercises:[
  { eqHTML:'dy/dx + y/x = x', window:{xmin:0.7,xmax:2.5,ymin:0,ymax:2.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>x-y/x, sol:x=>x*x/3+2/(3*x), solHTML:'y = x²/3 + 2/(3x)',
    merk:'P = 1/x ⇒ μ = x: factors need not be exponentials.',
    steps:[
     {q:'Read off P(x) — the coefficient of y in standard form:', h:['P multiplies y.'],
      o:[
      ['P(x) = 1/x',1,'The y-term is (1/x)·y.'],
      ['P(x) = x',0,'P multiplies y — the right side doesn’t count.','konzept'],
      ['P(x) = 1',0,'The coefficient of y is 1/x.','konzept']]},
     {q:'Integrating factor μ = e^∫P dx:', h:['∫(1/x) dx = ln x.'],
      o:[
      ['μ = x',1,'e^(ln x) = x — a first non-exponential factor!'],
      ['μ = e<sup>x</sup>',0,'∫(1/x) dx = ln x, not x.','log'],
      ['μ = 1/x',0,'Exponentiate the integral: e^(ln x) = x.','konzept']]},
     {q:'Multiply by x. The left side collapses to:', h:['x·y′ + y = (xy)′.'],
      o:[
      ['(xy)′ = x²',1,'x·y′ + y = (xy)′ — the product rule at work.'],
      ['(xy)′ = x',0,'x·x = x² on the right side.','potenzregel'],
      ['(x/y)′ = x²',0,'We multiplied by x, not divided.','konzept']]},
     {q:'Integrate:', h:['∫x² dx = x³/3.'],
      o:[
      ['xy = x³/3 + C',1,'∫x² dx = x³/3.'],
      ['xy = x² + C',0,'Power rule: ∫x² dx = x³/3.','potenzregel'],
      ['xy = 3x² + C',0,'It is x³/3.','potenzregel']]},
     {q:'Apply y(1) = 1:', h:['1·1 = 1/3 + C.'],
      o:[
      ['C = 2/3',1,'1·1 = 1/3 + C → C = 2/3.'],
      ['C = 1/3',0,'1 = 1/3 + C → C = 2/3.','anfangswert'],
      ['C = 2',0,'Subtract 1/3: C = 1 − 1/3.','anfangswert']]},
     {q:'Solve for y:', h:['EVERY term gets divided by x.'],
      o:[
      ['y = x²/3 + 2/(3x)',1,'Divide EVERY term by x.'],
      ['y = x²/3 + 2/3',0,'The C-term gets divided by x too.','konzept'],
      ['y = x³/3 + 2/3',0,'Divide by x, don’t just drop it.','konzept']]}
    ],
    fact:'P(x) = 1/x gives μ = x — integrating factors need not be straight exponentials.'},

  { eqHTML:'dy/dx − y/x = x', window:{xmin:0.5,xmax:1.8,ymin:0,ymax:5}, x0:1, y0:2, xT:1.5,
    f:(x,y)=>x+y/x, sol:x=>x*x+x, solHTML:'y = x² + x',
    merk:'P = −1/x ⇒ μ = 1/x: the reciprocal factor.',
    steps:[
     {q:'Read off P(x) — mind the sign:', h:['The y-term switches with a MINUS.'],
      o:[
      ['P(x) = −1/x',1,'The equation is y′ − (1/x)y = x.'],
      ['P(x) = 1/x',0,'The y-term switches with a MINUS.','vorzeichen'],
      ['P(x) = x',0,'P multiplies y, not the right side.','konzept']]},
     {q:'Integrating factor μ = e^∫(−1/x) dx:', h:['∫(−1/x) dx = −ln x.'],
      o:[
      ['μ = 1/x',1,'e^(−ln x) = 1/x — the reciprocal factor!'],
      ['μ = x',0,'That holds for P = +1/x. Here P = −1/x.','vorzeichen'],
      ['μ = e<sup>−x</sup>',0,'∫(−1/x) dx = −ln x.','log']]},
     {q:'Multiply by 1/x. The left side collapses to:', h:['(1/x)y′ − y/x² = (y/x)′.'],
      o:[
      ['(y/x)′ = 1',1,'(1/x)·y′ − y/x² = (y/x)′ — and on the right x·(1/x) = 1.'],
      ['(y/x)′ = x',0,'The right side gets multiplied by 1/x too.','konzept'],
      ['(xy)′ = 1',0,'We multiplied by 1/x, not x.','konzept']]},
     {q:'Integrate and apply y(1) = 2:', h:['2/1 = 1 + C.'],
      o:[
      ['y/x = x + C, and C = 1',1,'2/1 = 1 + C → C = 1.'],
      ['y/x = x + C, and C = 2',0,'2 = 1 + C → C = 1.','anfangswert'],
      ['y/x = x² + C',0,'∫1 dx = x.','potenzregel']]},
     {q:'Solve for y:', h:['Multiply the WHOLE right side by x.'],
      o:[
      ['y = x² + x',1,'Multiply everything by x.'],
      ['y = x + 1',0,'Multiply the WHOLE right side by x.','konzept'],
      ['y = x² + 1',0,'C = 1 multiplies x too: +x.','konzept']]}
    ],
    fact:'Same field family, opposite sign: μ = 1/x instead of x — and the solution is a clean parabola.'},

  { eqHTML:'dy/dx + 2y/x = 1', window:{xmin:0.7,xmax:2.2,ymin:0,ymax:1.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>1-2*y/x, sol:x=>x/3+2/(3*x*x), solHTML:'y = x/3 + 2/(3x²)',
    merk:'μ = x² smooths the equation; the disturbance C/x² fades.',
    steps:[
     {q:'Integrating factor μ = e^∫(2/x) dx:', h:['e^(2 ln x) = x².'],
      o:[
      ['μ = x²',1,'e^(2 ln x) = x².'],
      ['μ = 2x',0,'Exponentiate: e^(2 ln x) = x².','konzept'],
      ['μ = x',0,'That holds for P = 1/x — here P = 2/x.','anfangswert']]},
     {q:'Multiply by x². The left side collapses to:', h:['x²y′ + 2xy = (x²y)′.'],
      o:[
      ['(x²y)′ = x²',1,'x²y′ + 2xy = (x²y)′ ✓.'],
      ['(x²y)′ = 1',0,'The right side gets multiplied by x² too.','konzept'],
      ['(x²y)′ = 2x²',0,'No extra 2.','konstante']]},
     {q:'Integrate:', h:['∫x² dx = x³/3.'],
      o:[
      ['x²y = x³/3 + C',1,'∫x² dx = x³/3.'],
      ['x²y = x² + C',0,'Power rule.','potenzregel'],
      ['x²y = 3x³ + C',0,'It is x³/3.','potenzregel']]},
     {q:'Apply y(1) = 1:', h:['1 = 1/3 + C.'],
      o:[
      ['C = 2/3',1,'1 = 1/3 + C → C = 2/3.'],
      ['C = 1/3',0,'1 = 1/3 + C → C = 2/3.','anfangswert'],
      ['C = 2',0,'Subtract the 1/3.','anfangswert']]},
     {q:'Solve for y:', h:['EVERY term by x².'],
      o:[
      ['y = x/3 + 2/(3x²)',1,'Divide every term by x².'],
      ['y = x/3 + 2/3',0,'The C-term gets divided by x².','konzept'],
      ['y = x³/3 + 2/(3x²)',0,'The first term is x³/3 ÷ x² = x/3.','potenzregel']]}
    ],
    fact:'μ = x² tames the equation: every solution y = x/3 + C/x² stretches toward the line y = x/3 as the disturbance C/x² fades.'}
  ]},

/* ===== CHAPTER 4 · BOSS FIELDS ===== */

{ id:10, ch:4, name:'The Gaussian Gate', tier:'A-Level',
  diag:{correct:['separable','linear'],
    why:'Separable (x and y separate) and also linear (y′ − xy = 0). Separation is fastest.'},
  exercises:[
  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:4}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>x*y, sol:x=>Math.exp(x*x/2), solHTML:'y = e<sup>x²/2</sup>',
    merk:'∫x dx = x²/2 — forgetting the ½ is THE classic trap.',
    steps:[
     {q:'Separate:', h:['The x joins dx on the right.'],
      o:[
      ['dy/y = x dx',1,'The x joins dx on the right side.'],
      ['dy/y = dx',0,'The x belongs with dx on the right.','konstante'],
      ['x dy = y dx',0,'Divide by y — the x stays where it is.','konzept']]},
     {q:'Integrate — mind the power:', h:['∫x dx = x²/2.'],
      o:[
      ['ln|y| = x²/2 + C',1,'∫x dx = x²/2. Forgetting the ½ is THE classic trap.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2 — the ½ counts.','potenzregel'],
      ['ln|y| = x + C',0,'The right side is x dx, not dx.','konzept']]},
     {q:'Exponentiate:', h:['The ½ lives in the exponent.'],
      d:'Intermediate steps: e<sup>ln|y|</sup> = e<sup>x²/2 + C</sup> = e<sup>C</sup>·e<sup>x²/2</sup> → y = C·e<sup>x²/2</sup>. The ½ stays untouched in the exponent.',
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'The ½ lives in the exponent.'],
      ['y = C·e<sup>x²</sup>',0,'The ½ survives the exponentiation.','potenzregel'],
      ['y = C + x²/2',0,'Exponentiate — the logarithm vanishes completely.','log']]},
     {q:'Apply y(0) = 1:', h:['e⁰ = 1.'],
      o:[
      ['C = 1',1,'1 = C·e⁰. So y = e^(x²/2).'],
      ['C = ½',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = 0',0,'Then the curve would be flat zero.','anfangswert']]},
     {q:'Compared to plain eˣ, this solution grows …', h:['Compare the exponents x²/2 and x.'],
      o:[
      ['Faster — super-exponentially. e^(x²/2) leaves eˣ in the dust.',1,'The exponent itself grew — a whole new league of fast.'],
      ['Slower — the ½ dampens',0,'The ½ sits in the exponent of a square.','potenzregel'],
      ['At the same rate',0,'x²/2 overtakes x for x > 2.','konzept']]}
    ],
    fact:'e^(x²/2) is the cousin of the bell curve — its logarithm is a parabola. The field gets steeper the higher you climb.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:7.5}, x0:0, y0:2, xT:1.5,
    f:(x,y)=>x*y, sol:x=>2*Math.exp(x*x/2), solHTML:'y = 2e<sup>x²/2</sup>',
    merk:'Double the start, double the curve.',
    steps:[
     {q:'Separate:', h:['Same separation.'],
      o:[
      ['dy/y = x dx',1,'Same separation — the starting height changes nothing here.'],
      ['dy/y = dx',0,'The x belongs on the right.','konstante'],
      ['x dy = y dx',0,'Divide by y.','konzept']]},
     {q:'Integrate:', h:['The power rule’s ½ is the trap.'],
      o:[
      ['ln|y| = x²/2 + C',1,'The power rule’s ½ is the trap.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2.','potenzregel'],
      ['ln|y| = 2x + C',0,'The right side is x dx.','konzept']]},
     {q:'Exponentiate:', h:['The ½ stays inside.'],
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'The ½ lives inside.'],
      ['y = C·e<sup>x²</sup>',0,'Keep the ½.','potenzregel'],
      ['y = 2C·e<sup>x²/2</sup>',0,'The 2 decides the IC, not this step.','anfangswert']]},
     {q:'Apply y(0) = 2:', h:['C = y(0).'],
      o:[
      ['C = 2',1,'2 = C·e⁰.'],
      ['C = 1',0,'2 = C·e⁰ = C.','anfangswert'],
      ['C = 4',0,'C copies the value.','anfangswert']]},
     {q:'Compared to 2eˣ, this solution grows …', h:['x²/2 eventually beats every multiple of x.'],
      o:[
      ['Faster — super-exponentially.',1,'x²/2 eventually overtakes every multiple of x.'],
      ['Slower',0,'The square in the exponent wins in the long run.','konzept'],
      ['At the same rate',0,'Compare the exponents: x²/2 vs. x.','konzept']]}
    ],
    fact:'Double the start, double the curve: 2e^(x²/2) is just a stretched Gaussian gate.'},

  { eqHTML:'dy/dx = 2x·y', window:{xmin:-1.6,xmax:1.6,ymin:-1,ymax:5.2}, x0:0, y0:1, xT:1.2,
    f:(x,y)=>2*x*y, sol:x=>Math.exp(x*x), solHTML:'y = e<sup>x²</sup>',
    merk:'∫2x dx = x² — the 2 cancels the ½.',
    steps:[
     {q:'Separate:', h:['The whole 2x joins dx.'],
      o:[
      ['dy/y = 2x dx',1,'The whole 2x joins dx.'],
      ['dy/y = x dx',0,'The right side is 2x.','konstante'],
      ['2x dy = y dx',0,'Divide by y.','konzept']]},
     {q:'Integrate:', h:['∫2x dx = x².'],
      o:[
      ['ln|y| = x² + C',1,'∫2x dx = x² — the 2 cancels the power rule’s ½.'],
      ['ln|y| = x²/2 + C',0,'That is ∫x dx — here it says 2x.','potenzregel'],
      ['ln|y| = 2x + C',0,'The right side is 2x dx.','konzept']]},
     {q:'Exponentiate:', h:['No ½ this time — it canceled.'],
      o:[
      ['y = C·e<sup>x²</sup>',1,'No ½ this time — it canceled.'],
      ['y = C·e<sup>x²/2</sup>',0,'The 2 canceled the ½.','potenzregel'],
      ['y = C·2x',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = 1:', h:['C = y(0).'],
      o:[
      ['C = 1',1,'1 = C·e⁰.'],
      ['C = 2',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = ½',0,'C copies the value.','anfangswert']]},
     {q:'Compared to e^(x²/2), this solution grows …', h:['x² > x²/2 for x ≠ 0.'],
      o:[
      ['Faster — e^(x²) overtakes e^(x²/2).',1,'Larger exponent, faster growth.'],
      ['Slower',0,'x² > x²/2 for x ≠ 0.','konzept'],
      ['The same',0,'The exponents differ.','konzept']]}
    ],
    fact:'e^(x²): the bell curve’s cousin with the volume turned up.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-0.8,ymax:2.2}, x0:0, y0:0.5, xT:1.5,
    f:(x,y)=>x*y, sol:x=>0.5*Math.exp(x*x/2), solHTML:'y = ½e<sup>x²/2</sup>',
    merk:'The factor only scales — the exponent sets the pace.',
    steps:[
     {q:'Separate:', h:['Fractions separate like whole numbers.'],
      o:[
      ['dy/y = x dx',1,'Fractions separate like whole numbers.'],
      ['dy/y = dx',0,'The x belongs on the right.','konstante'],
      ['x dy = y dx',0,'Divide by y.','konzept']]},
     {q:'Integrate:', h:['The ½ is the trap.'],
      o:[
      ['ln|y| = x²/2 + C',1,'The ½ is the trap.'],
      ['ln|y| = x² + C',0,'∫x dx = x²/2.','potenzregel'],
      ['ln|y| = x/2 + C',0,'The right side is x dx.','konzept']]},
     {q:'Exponentiate:', h:['The ½ lives inside.'],
      o:[
      ['y = C·e<sup>x²/2</sup>',1,'The ½ lives inside.'],
      ['y = C·e<sup>x²</sup>',0,'Keep the ½.','potenzregel'],
      ['y = C + x²/2',0,'Exponentiate — the logarithm vanishes.','log']]},
     {q:'Apply y(0) = ½:', h:['C = y(0).'],
      o:[
      ['C = ½',1,'½ = C·e⁰.'],
      ['C = 2',0,'½ = C·e⁰ — C copies the value.','anfangswert'],
      ['C = 1',0,'C is y(0), i.e. ½.','anfangswert']]},
     {q:'Compared to e^(x²/2), this solution grows …', h:['Scaling doesn’t change the rate.'],
      o:[
      ['At the same rate — only half as tall.',1,'The constant only scales; the exponent sets the pace.'],
      ['Half as fast',0,'The rate lives in the exponent, which is unchanged.','konzept'],
      ['Twice as fast',0,'Scaling doesn’t change the growth rate.','konzept']]}
    ],
    fact:'Half the start: same super-exponential character, humbler scale.'},

  { eqHTML:'dy/dx = e<sup>x</sup>·y', window:{xmin:-1.5,xmax:1.3,ymin:-0.5,ymax:6}, x0:0, y0:1, xT:1,
    f:(x,y)=>Math.exp(x)*y, sol:x=>Math.exp(Math.exp(x)-1), solHTML:'y = e<sup>(eˣ − 1)</sup>',
    merk:'An exponential of an exponential — the final boss of growth.',
    steps:[
     {q:'Separate:', h:['The eˣ travels to dx.'],
      o:[
      ['dy/y = e<sup>x</sup> dx',1,'The eˣ travels to dx.'],
      ['dy/y = dx',0,'The eˣ belongs on the right.','konstante'],
      ['e<sup>x</sup> dy = y dx',0,'Divide by y — eˣ stays on the right.','konzept']]},
     {q:'Integrate:', h:['∫eˣ dx = eˣ.'],
      o:[
      ['ln|y| = e<sup>x</sup> + C',1,'∫eˣ dx = eˣ — the exponential is its own antiderivative.'],
      ['ln|y| = e<sup>x</sup>·x + C',0,'No product rule — just eˣ.','konzept'],
      ['ln|y| = x·e<sup>x</sup> + C',0,'∫eˣ dx = eˣ, plain and simple.','konzept']]},
     {q:'Exponentiate:', h:['An exponential OF an exponential!'],
      o:[
      ['y = C·e<sup>(eˣ)</sup>',1,'An exponential OF an exponential!'],
      ['y = C·e<sup>x</sup>',0,'The eˣ stays in the exponent — don’t simplify it away.','konzept'],
      ['y = e<sup>x</sup> + C',0,'After exponentiating, +C becomes ×C.','konstante']]},
     {q:'Apply y(0) = 1:', h:['e^(e⁰) = e¹ = e.'],
      o:[
      ['C = 1/e',1,'1 = C·e^(e⁰) = C·e → C = 1/e. So y = e^(eˣ−1).'],
      ['C = 1',0,'e^(e⁰) = e¹ = e — not 1!','anfangswert'],
      ['C = e',0,'1 = C·e → C = 1/e.','anfangswert']]},
     {q:'Compared to e^(x²/2), this solution grows …', h:['eˣ beats every polynomial.'],
      o:[
      ['Faster — eˣ eventually beats x²/2.',1,'The exponential of an exponential is the final boss of growth.'],
      ['Slower',0,'eˣ overtakes every polynomial — including x²/2.','konzept'],
      ['The same',0,'Compare the exponents: eˣ vs. x²/2.','konzept']]}
    ],
    fact:'A double exponential: e^(eˣ−1) starts politely at 1, passes 140 before x = 1.8, and exceeds 100 million at x = 3.'}
  ]},

{ id:11, ch:4, name:'The Tidal Expanse', tier:'A-Level',
  diag:{correct:['separable','linear'],
    why:'The trig factor multiplies y, so the variables separate (separable); y′ − (trig)y = 0 is also linear. Separate!'},
  exercises:[
  { eqHTML:'dy/dx = sin(x)·y', window:{xmin:-1,xmax:3.5,ymin:-1,ymax:5}, x0:0, y0:1, xT:2,
    f:(x,y)=>Math.sin(x)*y, sol:x=>Math.exp(1-Math.cos(x)), solHTML:'y = e<sup>1 − cos x</sup>',
    merk:'∫sin x dx = −cos x: the minus is easy to forget.',
    steps:[
     {q:'Separate:', h:['The sin x travels to dx.'],
      o:[
      ['dy/y = sin x dx',1,'The sin x travels to dx.'],
      ['dy/y = cos x dx',0,'The right side is sin x, not cos x.','konzept'],
      ['sin x dy = y dx',0,'Divide by y — sin x stays on the right.','konzept']]},
     {q:'Integrate:', h:['∫sin x dx = −cos x.'],
      o:[
      ['ln|y| = −cos x + C',1,'∫sin x dx = −cos x. This minus is easy to forget!'],
      ['ln|y| = cos x + C',0,'∫sin x dx = −cos x.','vorzeichen'],
      ['ln|y| = sin x + C',0,'That is the derivative of sin, not the antiderivative.','konzept']]},
     {q:'Exponentiate:', h:['The cosine rides in the exponent.'],
      o:[
      ['y = C·e<sup>−cos x</sup>',1,'The cosine rides in the exponent.'],
      ['y = C·cos x',0,'Exponentiating kills the logarithm, not the cosine.','log'],
      ['y = C·e<sup>cos x</sup>',0,'The minus stays.','vorzeichen']]},
     {q:'Apply y(0) = 1 — careful, cos 0 = 1:', h:['e^(−cos 0) = e⁻¹.'],
      o:[
      ['C = e',1,'1 = C·e⁻¹ → C = e. So y = e^(1 − cos x). Sneaky!'],
      ['C = 1',0,'cos 0 = 1, not 0 — so e^(−cos 0) = e⁻¹.','anfangswert'],
      ['C = 1/e',0,'Invert carefully: C = 1/e⁻¹ = e.','anfangswert']]},
     {q:'Where does y reach its maximum on [0, 2π]?', h:['Where is cos x = −1?'],
      o:[
      ['x = π, where y = e² ≈ 7.4',1,'cos π = −1 → exponent 1 − (−1) = 2.'],
      ['x = π/2',0,'cos(π/2) = 0 → y = e, not the maximum.','anfangswert'],
      ['x = 2π',0,'cos 2π = 1 → y = 1, back to the start.','anfangswert']]}
    ],
    fact:'The solution breathes with the sine wave — growth on every stretch where sin x > 0, a pause at every zero crossing.'},

  { eqHTML:'dy/dx = cos(x)·y', window:{xmin:-1,xmax:2.6,ymin:-1,ymax:3.5}, x0:0, y0:1, xT:Math.PI/2,
    f:(x,y)=>Math.cos(x)*y, sol:x=>Math.exp(Math.sin(x)), solHTML:'y = e<sup>sin x</sup>',
    merk:'∫cos x dx = sin x.',
    steps:[
     {q:'Separate:', h:['The cos x travels to dx.'],
      o:[
      ['dy/y = cos x dx',1,'The cos x travels to dx.'],
      ['dy/y = sin x dx',0,'The right side is cos x.','konzept'],
      ['cos x dy = y dx',0,'Divide by y.','konzept']]},
     {q:'Integrate:', h:['∫cos x dx = sin x.'],
      o:[
      ['ln|y| = sin x + C',1,'∫cos x dx = sin x.'],
      ['ln|y| = −sin x + C',0,'That is ∫−cos x dx.','vorzeichen'],
      ['ln|y| = −cos x + C',0,'That is ∫sin x dx — here it says cos x.','konzept']]},
     {q:'Exponentiate:', h:['The sine rides in the exponent.'],
      o:[
      ['y = C·e<sup>sin x</sup>',1,'The sine rides in the exponent.'],
      ['y = C·sin x',0,'Exponentiating kills the logarithm, not the sine.','log'],
      ['y = C·e<sup>cos x</sup>',0,'The antiderivative was sin x.','konzept']]},
     {q:'Apply y(0) = 1:', h:['sin 0 = 0.'],
      o:[
      ['C = 1',1,'1 = C·e^(sin 0) = C·e⁰ = C. No sneaky e this time!'],
      ['C = e',0,'sin 0 = 0 — the exponent vanishes, so C = 1.','anfangswert'],
      ['C = 0',0,'Then y ≡ 0.','anfangswert']]},
     {q:'Where does y reach its maximum on [0, 2π]?', h:['Where is sin x = 1?'],
      o:[
      ['x = π/2, where y = e',1,'sin(π/2) = 1 → exponent 1.'],
      ['x = π',0,'sin π = 0 → y = 1.','anfangswert'],
      ['x = 2π',0,'sin 2π = 0 → y = 1.','anfangswert']]}
    ],
    fact:'cos x drives the tide: growth until π/2, a pause at the crest, then decay — a breathing exponent.'},

  { eqHTML:'dy/dx = sin(x)·y', window:{xmin:-1,xmax:3.5,ymin:-1,ymax:10}, x0:0, y0:2, xT:2,
    f:(x,y)=>Math.sin(x)*y, sol:x=>2*Math.exp(1-Math.cos(x)), solHTML:'y = 2e<sup>1 − cos x</sup>',
    merk:'Double amplitude, same rhythm.',
    steps:[
     {q:'Separate:', h:['Same separation.'],
      o:[
      ['dy/y = sin x dx',1,'Same separation — the 2 changes nothing here.'],
      ['dy/y = cos x dx',0,'The right side is sin x.','konzept'],
      ['sin x dy = y dx',0,'Divide by y.','konzept']]},
     {q:'Integrate:', h:['The minus is the trap.'],
      o:[
      ['ln|y| = −cos x + C',1,'The minus is the trap.'],
      ['ln|y| = cos x + C',0,'∫sin x dx = −cos x.','vorzeichen'],
      ['ln|y| = sin x + C',0,'That is the derivative.','konzept']]},
     {q:'Exponentiate:', h:['Cosine in the exponent.'],
      o:[
      ['y = C·e<sup>−cos x</sup>',1,'Cosine in the exponent.'],
      ['y = C·cos x',0,'The logarithm dies, not the cosine.','log'],
      ['y = 2C·e<sup>−cos x</sup>',0,'The 2 decides the IC, not this step.','anfangswert']]},
     {q:'Apply y(0) = 2:', h:['2 = C·e⁻¹.'],
      o:[
      ['C = 2e',1,'2 = C·e⁻¹ → C = 2e. Sneaky!'],
      ['C = 2',0,'cos 0 = 1, so e^(−cos 0) = e⁻¹.','anfangswert'],
      ['C = 2/e',0,'Invert carefully: C = 2/e⁻¹ = 2e.','anfangswert']]},
     {q:'Where does y reach its maximum on [0, 2π]?', h:['cos π = −1.'],
      o:[
      ['x = π, where y = 2e² ≈ 14.8',1,'cos π = −1 → exponent 2.'],
      ['x = π/2',0,'cos(π/2) = 0 → y = 2e.','anfangswert'],
      ['x = 2π',0,'Back to the start: y = 2.','anfangswert']]}
    ],
    fact:'Double amplitude, same rhythm: the tide lifts the whole curve to 2e² ≈ 14.8 at the crest.'},

  { eqHTML:'dy/dx = 2cos(x)·y', window:{xmin:-1,xmax:2.6,ymin:-1,ymax:8.5}, x0:0, y0:1, xT:Math.PI/2,
    f:(x,y)=>2*Math.cos(x)*y, sol:x=>Math.exp(2*Math.sin(x)), solHTML:'y = e<sup>2 sin x</sup>',
    merk:'The 2 belongs in the exponent.',
    steps:[
     {q:'Separate:', h:['The whole 2cos x travels along.'],
      o:[
      ['dy/y = 2cos x dx',1,'The whole 2cos x travels to dx.'],
      ['dy/y = cos x dx',0,'The right side is 2cos x.','konstante'],
      ['dy/y = 2 sin x dx',0,'That is the derivative, not the factor.','konzept']]},
     {q:'Integrate:', h:['∫2cos x dx = 2 sin x.'],
      o:[
      ['ln|y| = 2 sin x + C',1,'∫2cos x dx = 2 sin x.'],
      ['ln|y| = sin x + C',0,'Don’t forget the 2.','konstante'],
      ['ln|y| = −2cos x + C',0,'That is ∫2 sin x dx.','konzept']]},
     {q:'Exponentiate:', h:['Double swing in the exponent.'],
      o:[
      ['y = C·e<sup>2 sin x</sup>',1,'Double swing in the exponent.'],
      ['y = 2C·e<sup>sin x</sup>',0,'The 2 belongs in the exponent.','konzept'],
      ['y = C·e<sup>sin x</sup>',0,'Keep the 2 in the exponent.','konstante']]},
     {q:'Apply y(0) = 1:', h:['sin 0 = 0.'],
      o:[
      ['C = 1',1,'1 = C·e⁰.'],
      ['C = 2',0,'1 = C·e⁰ = C.','anfangswert'],
      ['C = e',0,'sin 0 = 0 — no sneaky e here.','anfangswert']]},
     {q:'Where does y reach its maximum on [0, 2π]?', h:['sin(π/2) = 1.'],
      o:[
      ['x = π/2, where y = e² ≈ 7.4',1,'sin(π/2) = 1 → exponent 2.'],
      ['x = π',0,'sin π = 0 → y = 1.','anfangswert'],
      ['x = π/4',0,'sin(π/4) ≈ 0.71 → y = e^1.41, not the maximum.','anfangswert']]}
    ],
    fact:'A stronger tide: the exponent swings twice as far and peaks at e².'}
  ]},

{ id:12, ch:4, name:'The Logistic Throne', tier:'A-Level',
  diag:{correct:['separable','autonomous','substitution'],
    why:'The famous logistic family: autonomous, separable (partial fractions) — and secretly Bernoulli too. The final boss.'},
  exercises:[
  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, x0:0, y0:0.5, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+Math.exp(-x)), solHTML:'y = 1/(1 + e<sup>−x</sup>)',
    merk:'Partial fractions: 1/(y(1−y)) = 1/y + 1/(1−y).',
    steps:[
     {q:'Separate — the product must be split first:', h:['Both factors slide under the dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Both factors slide under the dy.'],
      ['dy/y = (1 − y) dx',0,'The factor (1 − y) must divide the LEFT side.','konzept'],
      ['dy/(1 − y) = y dx',0,'Both y and (1 − y) belong below.','konzept']]},
     {q:'Partial fractions: 1/(y(1 − y)) = …', h:['Recombine and check.'],
      o:[
      ['1/y + 1/(1 − y)',1,'Check by recombining: ((1−y) + y)/(y(1−y)) = 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Recombined: (1 − y − y)/(y(1−y)) — that doesn’t give 1.','vorzeichen'],
      ['1/(y + 1)',0,'That is a completely different denominator.','konzept']]},
     {q:'Integrate:', h:['∫1/(1−y) dy = −ln|1−y| (chain rule minus).'],
      d:'Intermediate steps: ∫1/y dy = ln|y| and ∫1/(1−y) dy = −ln|1−y| (substitution u = 1−y, du = −dy — hence the minus). Together: ln|y| − ln|1−y| = x + C.',
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'1/y → ln|y|; 1/(1−y) → −ln|1−y| (chain rule minus).'],
      ['ln|y| + ln|1 − y| = x + C',0,'∫1/(1−y) dy = −ln|1 − y|.','vorzeichen'],
      ['ln|y/(1 − y)| = ln C',0,'The right side integrates to x + C.','konzept']]},
     {q:'Exponentiate:', h:['The logarithm of a quotient becomes the quotient.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'The logarithm of a quotient becomes the quotient.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Logarithms turn quotients into QUOTIENTS, not products.','log'],
      ['y = C·e<sup>x</sup>(1 − C·e<sup>x</sup>)',0,'Step by step — exponentiate first.','konzept']]},
     {q:'Rearrange for y (or recognize the standard form):', h:['Invert the quotient.'],
      d:'Intermediate steps: y/(1−y) = Ce<sup>x</sup> → y = Ce<sup>x</sup>(1−y) = Ce<sup>x</sup> − yCe<sup>x</sup> → y(1 + Ce<sup>x</sup>) = Ce<sup>x</sup> → y = Ce<sup>x</sup>/(1+Ce<sup>x</sup>) | divide by Ce<sup>x</sup> → y = 1/(1 + e<sup>−x</sup>/C) = 1/(1 + C′e<sup>−x</sup>).',
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'The classic logistic S-curve!'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Forward growth needs e⁻ˣ in the denominator.','vorzeichen'],
      ['y = C·e<sup>x</sup>/(1 − C·e<sup>x</sup>)',0,'Sign slip while rearranging.','vorzeichen']]},
     {q:'Apply y(0) = ½ and find the capacity limit:', h:['½ = 1/(1+C).'],
      o:[
      ['C = 1, and y → 1 as x → ∞',1,'½ = 1/(1+C) → C = 1. Then e⁻ˣ → 0, so y → 1. Throne secured! 👑'],
      ['C = 2, and y → 2',0,'½ = 1/(1+C) → C = 1; and the plateau is at y = 1.','anfangswert'],
      ['C = 1, and y → ∞',0,'e⁻ˣ vanishes, so y → 1/(1+0) = 1.','konzept']]}
    ],
    fact:'The logistic curve: slow start, explosive middle, graceful plateau. Populations, epidemics, rumors — and you just conquered it.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4.5,ymin:-0.4,ymax:1.5}, x0:0, y0:0.25, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+3*Math.exp(-x)), solHTML:'y = 1/(1 + 3e<sup>−x</sup>)',
    merk:'Lower start: later inflection point, same plateau.',
    steps:[
     {q:'Separate:', h:['Both factors under the dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Both factors under the dy.'],
      ['dy/y = (1 − y) dx',0,'The factor (1 − y) divides the LEFT side.','konzept'],
      ['dy/(1 − y) = y dx',0,'Both factors below.','konzept']]},
     {q:'Partial fractions:', h:['Again 1/y + 1/(1−y).'],
      o:[
      ['1/y + 1/(1 − y)',1,'Recombines to 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Doesn’t rebuild the numerator 1.','vorzeichen'],
      ['1/(y − 1)',0,'Different denominator.','konzept']]},
     {q:'Integrate:', h:['Chain rule minus on the second logarithm.'],
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'Chain rule minus on the second logarithm.'],
      ['ln|y| + ln|1 − y| = x + C',0,'The second term carries a minus.','vorzeichen'],
      ['ln|y(1 − y)| = x + C',0,'It is a difference of logarithms.','log']]},
     {q:'Exponentiate:', h:['Quotient, not product.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'Quotient, not product.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Logarithms turn quotients into quotients.','log'],
      ['y = C·e<sup>x</sup>',0,'Exponentiate the whole equation.','konzept']]},
     {q:'Rearrange for y:', h:['S-curve form.'],
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'The S-curve form.'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Forward growth needs e⁻ˣ.','vorzeichen'],
      ['y = 1 − C·e<sup>−x</sup>',0,'That is the equilibrium form from the linear chapter — the logistic rearranges into a quotient.','konzept']]},
     {q:'Apply y(0) = ¼, then the capacity limit:', h:['¼ = 1/(1+C).'],
      o:[
      ['C = 3, and y → 1',1,'¼ = 1/(1+C) → 1+C = 4 → C = 3.'],
      ['C = 4, and y → 1',0,'¼ = 1/(1+C) → C = 3.','anfangswert'],
      ['C = ¾, and y → ¾',0,'First invert both sides: C = 3.','anfangswert']]}
    ],
    fact:'A slower start (¼): the S-curve takes longer to reach the inflection point, but the throne at y = 1 waits.'},

  { eqHTML:'dy/dx = y(2 − y)', window:{xmin:-2.5,xmax:3.5,ymin:-0.5,ymax:2.6}, x0:0, y0:1, xT:2,
    f:(x,y)=>y*(2-y), sol:x=>2/(1+Math.exp(-2*x)), solHTML:'y = 2/(1 + e<sup>−2x</sup>)',
    merk:'Capacity 2, tempo 2.',
    steps:[
     {q:'Separate:', h:['Both factors under the dy.'],
      o:[
      ['dy / (y(2 − y)) = dx',1,'Both factors under the dy.'],
      ['dy/y = (2 − y) dx',0,'The factor (2 − y) divides the LEFT side.','konzept'],
      ['dy/(2 − y) = y dx',0,'Both factors below.','konzept']]},
     {q:'Partial fractions: 1/(y(2 − y)) = …', h:['Check by recombining.'],
      o:[
      ['1/(2y) + 1/(2(2 − y))',1,'Check: (2−y+y)/(2y(2−y)) = 1/(y(2−y)). ✓'],
      ['1/y + 1/(2 − y)',0,'Recombines to 2/(y(2−y)) — off by a factor of 2.','konstante'],
      ['1/(y + 2)',0,'Different denominator.','konzept']]},
     {q:'Integrate:', h:['The ½s come from the partial fractions.'],
      o:[
      ['½ln|y| − ½ln|2 − y| = x + C',1,'The ½s come from the partial fractions.'],
      ['½ln|y| + ½ln|2 − y| = x + C',0,'The second term carries a minus.','vorzeichen'],
      ['ln|y| − ln|2 − y| = x + C',0,'Don’t forget the ½s of the fractions.','konstante']]},
     {q:'Multiply by 2, then exponentiate:', h:['ln|y/(2−y)| = 2x + C.'],
      o:[
      ['y/(2 − y) = C·e<sup>2x</sup>',1,'ln|y/(2−y)| = 2x + C → quotient = Ce²ˣ.'],
      ['y/(2 − y) = C·e<sup>x</sup>',0,'After multiplying by 2 the right side is 2x.','konstante'],
      ['y(2 − y) = C·e<sup>2x</sup>',0,'Quotient, not product.','log']]},
     {q:'Rearrange for y:', h:['Capacity 2.'],
      o:[
      ['y = 2/(1 + C·e<sup>−2x</sup>)',1,'Capacity 2, tempo 2 — the S-curve form.'],
      ['y = 1/(1 + C·e<sup>−2x</sup>)',0,'The capacity here is 2, not 1.','anfangswert'],
      ['y = 2/(1 + C·e<sup>2x</sup>)',0,'Forward growth needs the decaying exponential.','vorzeichen']]},
     {q:'Apply y(0) = 1, then the capacity limit:', h:['1 = 2/(1+C).'],
      o:[
      ['C = 1, and y → 2',1,'1 = 2/(1+C) → C = 1. The throne stands at y = 2.'],
      ['C = 2, and y → 2',0,'1 = 2/(1+C) → C = 1.','anfangswert'],
      ['C = 1, and y → 1',0,'The plateau equals the capacity: 2.','anfangswert']]}
    ],
    fact:'A higher kingdom: capacity limit 2, and the approach runs at double speed (e⁻²ˣ).'},

  { eqHTML:'dy/dx = 2y(1 − y)', window:{xmin:-2.5,xmax:3,ymin:-0.4,ymax:1.5}, x0:0, y0:0.5, xT:2,
    f:(x,y)=>2*y*(1-y), sol:x=>1/(1+Math.exp(-2*x)), solHTML:'y = 1/(1 + e<sup>−2x</sup>)',
    merk:'Same capacity, steeper rise.',
    steps:[
     {q:'Separate:', h:['The 2 must come across.'],
      o:[
      ['dy / (y(1 − y)) = 2 dx',1,'The 2 must come across.'],
      ['dy / (y(1 − y)) = dx',0,'Don’t forget the 2.','konstante'],
      ['dy/y = 2(1 − y) dx',0,'The product divides the LEFT side.','konzept']]},
     {q:'Partial fractions:', h:['Same decomposition as the classic logistic.'],
      o:[
      ['1/y + 1/(1 − y)',1,'Same decomposition as the classic logistic equation.'],
      ['1/y − 1/(1 − y)',0,'Doesn’t rebuild the 1.','vorzeichen'],
      ['2/y + 2/(1 − y)',0,'The 2 stays on the right with dx.','konstante']]},
     {q:'Integrate:', h:['The right side integrates to 2x.'],
      o:[
      ['ln|y| − ln|1 − y| = 2x + C',1,'The right side integrates to 2x.'],
      ['ln|y| − ln|1 − y| = x + C',0,'The 2 doubles the right side.','konstante'],
      ['ln|y| + ln|1 − y| = 2x + C',0,'The second logarithm carries a minus.','vorzeichen']]},
     {q:'Exponentiate:', h:['Quotient = Ce²ˣ.'],
      o:[
      ['y/(1 − y) = C·e<sup>2x</sup>',1,'Quotient equals Ce²ˣ.'],
      ['y/(1 − y) = C·e<sup>x</sup>',0,'The right side was 2x.','konstante'],
      ['y(1 − y) = C·e<sup>2x</sup>',0,'Quotient, not product.','log']]},
     {q:'Rearrange for y:', h:['Same capacity.'],
      o:[
      ['y = 1/(1 + C·e<sup>−2x</sup>)',1,'Same capacity, steeper climb.'],
      ['y = 1/(1 + C·e<sup>−x</sup>)',0,'The exponent runs with 2x.','konstante'],
      ['y = 2/(1 + C·e<sup>−2x</sup>)',0,'The capacity stays 1.','anfangswert']]},
     {q:'Apply y(0) = ½:', h:['½ = 1/(1+C).'],
      o:[
      ['C = 1 — and the S-curve is twice as steep',1,'½ = 1/(1+C) → C = 1.'],
      ['C = 2',0,'½ = 1/(1+C) → C = 1.','anfangswert'],
      ['C = ½',0,'First invert both sides.','anfangswert']]}
    ],
    fact:'Double-tempo logistics: same capacity, steeper inflection — the classic epidemic curve.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:3.5,ymin:-0.3,ymax:1.4}, x0:0, y0:0.75, xT:2,
    f:(x,y)=>y*(1-y), sol:x=>3/(3+Math.exp(-x)), solHTML:'y = 3/(3 + e<sup>−x</sup>)',
    merk:'Starting above the midpoint: no drama, just a glide.',
    steps:[
     {q:'Separate:', h:['Both factors under the dy.'],
      o:[
      ['dy / (y(1 − y)) = dx',1,'Both factors under the dy.'],
      ['dy/y = (1 − y) dx',0,'The factor (1 − y) divides the LEFT side.','konzept'],
      ['dy/(1 − y) = y dx',0,'Both factors below.','konzept']]},
     {q:'Partial fractions:', h:['Again 1/y + 1/(1−y).'],
      o:[
      ['1/y + 1/(1 − y)',1,'Recombines to 1/(y(1−y)). ✓'],
      ['1/y − 1/(1 − y)',0,'Doesn’t rebuild the 1.','vorzeichen'],
      ['1/(y + 1)',0,'Different denominator.','konzept']]},
     {q:'Integrate:', h:['Chain rule minus.'],
      o:[
      ['ln|y| − ln|1 − y| = x + C',1,'Chain rule minus on the second logarithm.'],
      ['ln|y| + ln|1 − y| = x + C',0,'The second term carries a minus.','vorzeichen'],
      ['ln|y(1 − y)| = x + C',0,'It is a difference of logarithms.','log']]},
     {q:'Exponentiate:', h:['Quotient.'],
      o:[
      ['y/(1 − y) = C·e<sup>x</sup>',1,'Quotient form.'],
      ['y(1 − y) = C·e<sup>x</sup>',0,'Quotient, not product.','log'],
      ['y = C·e<sup>x</sup>(1 − y)',0,'Exponentiate the whole left side.','konzept']]},
     {q:'Rearrange for y:', h:['S-curve form.'],
      o:[
      ['y = 1/(1 + C·e<sup>−x</sup>)',1,'The S-curve form.'],
      ['y = 1/(1 + C·e<sup>x</sup>)',0,'Forward growth needs e⁻ˣ.','vorzeichen'],
      ['y = C·e<sup>x</sup> − 1',0,'Rearrange the quotient cleanly.','konzept']]},
     {q:'Apply y(0) = ¾:', h:['¾ = 1/(1+C).'],
      o:[
      ['C = ⅓',1,'¾ = 1/(1+C) → 1+C = 4/3 → C = ⅓.'],
      ['C = ¾',0,'First invert both sides: 1+C = 4/3.','anfangswert'],
      ['C = 4/3',0,'That is 1+C, not C.','anfangswert']]}
    ],
    fact:'Starting above the midpoint: no dramatic inflection — a graceful glide to the crown.'}
  ]},

{ id:18, ch:4, name:'The Oracle Field', hideEq:true, tier:'A-Level',
  exercises:[
  { eqHTML:'dy/dx = 1 − y', window:{xmin:-1,xmax:3,ymin:-1,ymax:4}, x0:0, y0:3, xT:2,
    f:(x,y)=>1-y, sol:x=>1+2*Math.exp(-x), solHTML:'y = 1 + 2e<sup>−x</sup>',
    merk:'Equilibrium, stability and autonomy — all readable from the field.',
    steps:[
     {q:'No equation this time — READ the field. Where do the arrows flip from upward to downward?', h:['Find the height where the arrows become horizontal.'],
      o:[
      ['y = 1',1,'Above it the arrows point down, below they point up — the equilibrium.'],
      ['y = 0',0,'Below y = 0 the arrows still point up — the flip is higher.','konzept'],
      ['y = 3',0,'That is just the start of the trace.','anfangswert']]},
     {q:'Is this field autonomous (independent of x)?', h:['Compare two columns.'],
      o:[
      ['Yes — every arrow column looks identical',1,'The pattern repeats from left to right: only y matters.'],
      ['No — the arrows change as x grows',0,'Squint horizontally: nothing changes.','konzept'],
      ['Not determinable without the equation',0,'Compare any two columns — they match.','konzept']]},
     {q:'Above y = 1 the arrows point down; below they point up. The equilibrium is:', h:['Where do the arrows point?'],
      o:[
      ['Stable — a magnet',1,'The arrows point TOWARD it from both sides.'],
      ['Unstable — a knife edge',0,'The arrows point toward it, not away.','konzept'],
      ['Semi-stable',0,'Semi-stable would need both sides pointing the same way — here they converge.','konzept']]}
    ],
    fact:'You just read a differential equation from its field: equilibrium, stability, autonomy — all without a single symbol.'},

  { eqHTML:'dy/dx = y − 1', window:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, x0:0, y0:-1, xT:0.5,
    f:(x,y)=>y-1, sol:x=>1-2*Math.exp(x), solHTML:'y = 1 − 2e<sup>x</sup>',
    merk:'Same height, opposite personality.',
    steps:[
     {q:'Read the field: where is the equilibrium?', h:['Where do the arrows become horizontal?'],
      o:[
      ['y = 1',1,'The arrows flip there — but watch the DIRECTION.'],
      ['y = −1',0,'That is the starting height.','anfangswert'],
      ['y = 0',0,'At y = 0 the arrows point down — no flip.','konzept']]},
     {q:'Below y = 1 the arrows point DOWN, above they point UP. Classify:', h:['Where does the flow go?'],
      o:[
      ['Unstable — arrows point AWAY from y = 1',1,'A knife edge: everything slides down.'],
      ['Stable',0,'Stable would need arrows pointing toward it from both sides.','konzept'],
      ['Semi-stable',0,'The two sides disagree — that is unstable, not semi.','konzept']]},
     {q:'The trace starts at y = −1, below the equilibrium. Predict its future:', h:['Where does the flow point below y = 1?'],
      o:[
      ['Plunges down, away from y = 1, ever faster',1,'The field accelerates the lower y falls — instability in action.'],
      ['Rises toward y = 1',0,'Below y = 1 the arrows point DOWN.','konzept'],
      ['Stays flat',0,'Only ON the equilibrium is the field flat.','konzept']]}
    ],
    fact:'Same equilibrium as the last field, opposite personality — the arrow directions are everything.'},

  { eqHTML:'dy/dx = y(1 − y)', window:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, x0:0, y0:0.5, xT:3,
    f:(x,y)=>y*(1-y), sol:x=>1/(1+Math.exp(-x)), solHTML:'y = 1/(1 + e<sup>−x</sup>)',
    merk:'Two equilibria: one stable, one unstable.',
    steps:[
     {q:'Read the field: how many equilibria (arrow-flip lines) are there?', h:['Scan every height.'],
      o:[
      ['Two — at y = 0 and y = 1',1,'Both lines show a flip in arrow direction.'],
      ['One — at y = 1',0,'Look again near the x-axis: the arrows flip there too.','konzept'],
      ['None',0,'Scan every height — two flips.','konzept']]},
     {q:'Between 0 and 1 the arrows point up; below 0 and above 1 they point down. Which equilibria are stable?', h:['Where does the flow converge?'],
      o:[
      ['y = 1 stable, y = 0 unstable',1,'The arrows converge on 1 from both sides and diverge from 0.'],
      ['Both stable',0,'Below y = 0 the arrows point DOWN — away from 0.','konzept'],
      ['y = 0 stable, y = 1 unstable',0,'Check in between: the arrows point UP toward 1, not away.','konzept']]},
     {q:'The trace starts at y = 0.5, between the equilibria. Predict its shape:', h:['Where does it flow?'],
      o:[
      ['An S-curve rising toward y = 1',1,'Slow start, steep middle, graceful plateau — the logistic.'],
      ['A straight line to y = 1',0,'The field is flat near both equilibria — the curve bends.','konzept'],
      ['A plunge to y = 0',0,'Between 0 and 1 the arrows point UP.','konzept']]}
    ],
    fact:'Two equilibria, one stable: the field itself told you the logistic story, before any algebra.'},

  { eqHTML:'dy/dx = x·y', window:{xmin:-2,xmax:2,ymin:-1,ymax:4}, x0:0, y0:1, xT:1.5,
    f:(x,y)=>x*y, sol:x=>Math.exp(x*x/2), solHTML:'y = e<sup>x²/2</sup>',
    merk:'Sign of xy: quadrant diagnosis.',
    steps:[
     {q:'Read the field: in which quadrants do the arrows point up?', h:['Check the sign of x·y.'],
      o:[
      ['First and third quadrants (x and y same sign)',1,'There x·y > 0 — upward flow.'],
      ['Second and fourth quadrants',0,'There x·y < 0 — downward flow.','vorzeichen'],
      ['Everywhere',0,'Only where x·y > 0.','konzept']]},
     {q:'Is this field autonomous?', h:['Do the columns change with x?'],
      o:[
      ['No — on the left the arrows point down, on the right up',1,'The sign of x matters: not an autonomous field.'],
      ['Yes',0,'Compare the columns left and right of the y-axis — they differ.','konzept'],
      ['Not determinable',0,'Follow a horizontal line — the arrows turn.','konzept']]},
     {q:'The trace starts at (0, 1) and runs to the right. Predict its future:', h:['Right of zero: x·y > 0.'],
      o:[
      ['It accelerates upward — super-exponential growth',1,'The farther right, the steeper: e^(x²/2).'],
      ['It falls back to y = 0',0,'Right of zero the field points up.','konzept'],
      ['It stays constant',0,'Only on y = 0 is the field flat.','konzept']]}
    ],
    fact:'Reading quadrants: the sign of xy reveals the flow direction — one of the most important slope-field skills for exams.'},

  { eqHTML:'dy/dx = −x/y', window:{xmin:-2.6,xmax:2.6,ymin:-2.6,ymax:2.6}, x0:0, y0:2, xT:1.5,
    f:(x,y)=> y===0?NaN:-x/y,
    sol:x=>{const t=4-x*x; return t>=0?Math.sqrt(t):NaN;}, solHTML:'y = √(4 − x²)',
    merk:'Rotating field = closed curves.',
    steps:[
     {q:'Read the field: is it autonomous?', h:['Compare columns.'],
      o:[
      ['No — the columns change noticeably with x',1,'Left of the axis the arrows lean one way, right the other: x matters.'],
      ['Yes',0,'Compare the far-left and far-right columns — they differ.','konzept'],
      ['Undecidable',0,'Follow a horizontal line — the arrows rotate.','konzept']]},
     {q:'The arrows seem to rotate around the origin. The solution curves are most likely:', h:['What does a rotating field draw?'],
      o:[
      ['Bent-back arcs — circles around the origin',1,'A rotating field draws closed curves.'],
      ['Straight rays outward',0,'Nothing points radially — the field swirls.','konzept'],
      ['Exponential outbreaks',0,'The arrows don’t fan out; they turn.','konzept']]}
    ],
    fact:'A rotating field means closed orbits — no equilibrium anywhere, just eternal circulation.'}
  ]},

{ id:19, ch:4, name:'The Uniqueness Rift', tier:'University',
  diag:{correct:['separable','autonomous'],
    why:'Separable and autonomous — but careful at y = 0: the field misbehaves there, and existence or uniqueness can fail.'},
  exercises:[
  { eqHTML:'dy/dx = √y', window:{xmin:0,xmax:2.5,ymin:-0.5,ymax:1.8}, x0:0, y0:0, xT:2, nonUnique:true,
    f:(x,y)=> y<0?NaN:Math.sqrt(y), sol:x=>x*x/4, solHTML:'y = x²/4',
    merk:'Picard–Lindelöf needs a BOUNDED y-derivative of f.',
    steps:[
     {q:'Uniqueness needs a bounded derivative ∂f/∂y. For f = √y: is ∂f/∂y = 1/(2√y) continuous at y = 0?', h:['What does 1/(2√y) do as y → 0?'],
      o:[
      ['No — it explodes at y = 0. Uniqueness is NOT guaranteed there',1,'Picard–Lindelöf needs a bounded y-derivative.'],
      ['Yes — √y is continuous everywhere',0,'f itself is continuous, but its y-DERIVATIVE explodes at 0.','konzept'],
      ['Uniqueness never depends on derivatives',0,'The theorem needs exactly that bounded derivative — all the fine print.','konzept']]},
     {q:'How many solutions pass through (0, 0)?', h:['Check y ≡ 0 and y = x²/4.'],
      o:[
      ['Infinitely many: y ≡ 0, y = x²/4 and every delayed splice of the two',1,'Wait on the axis as long as you like, then peel off.'],
      ['Exactly one',0,'Both y ≡ 0 and y = x²/4 satisfy the ODE and the IC.','konzept'],
      ['None',0,'y ≡ 0 obviously works.','konzept']]},
     {q:'Separate and solve to find the non-trivial branch (dy/√y = dx):', h:['∫dy/√y = 2√y.'],
      o:[
      ['2√y = x + C, so y = x²/4 (with C = 0)',1,'∫dy/√y = 2√y — then square.'],
      ['y = x²/2 + C',0,'∫dy/√y = 2√y — square the result, don’t drop it.','potenzregel'],
      ['y = √x + C',0,'2√y = x + C → square both sides.','konzept']]}
    ],
    fact:'At y = 0 the field’s y-derivative is infinite — solutions can peel away from y ≡ 0 whenever they like. Uniqueness is a privilege, not a right.'},

  { eqHTML:'dy/dx = 1/y', window:{xmin:-0.4,xmax:2.5,ymin:-0.5,ymax:2.6}, x0:0, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:1/y, sol:x=>Math.sqrt(2*x+1), solHTML:'y = √(2x + 1)',
    merk:'Where the field is undefined, there is no existence.',
    steps:[
     {q:'Where is this field undefined?', h:['Division by …?'],
      o:[
      ['y = 0 — division by zero',1,'The field has no arrows on the x-axis.'],
      ['x = 0',0,'Only y is in the denominator.','konzept'],
      ['Everywhere — it is not a function',0,'Away from y = 0 everything is fine.','konzept']]},
     {q:'Can a solution ever cross y = 0?', h:['What slope would it need there?'],
      o:[
      ['No — the field doesn’t exist there; solutions are trapped on one side',1,'Crossing would need a slope at y = 0 — there is none.'],
      ['Yes, with a sharp corner',0,'No derivative at the crossing point — no solution.','konzept'],
      ['Yes, smoothly',0,'Crossing would need y′ at y = 0 — undefined.','konzept']]},
     {q:'What if the IC were y(0) = 0?', h:['Does an arrow exist there?'],
      o:[
      ['No solution exists — the field has no arrow at y = 0',1,'Existence fails first: there is nothing to follow from (0, 0).'],
      ['Exactly one solution',0,'Uniqueness never even comes up — existence itself fails at y = 0.','konzept'],
      ['Infinitely many solutions',0,'That happens when existence holds but uniqueness fails (like √y). Here there is no arrow at all.','konzept']]},
     {q:'Separate and solve (y(0) = 1):', h:['Multiply by y.'],
      o:[
      ['y dy = dx → y²/2 = x + C → y = √(2x + 1)',1,'C = ½; the positive branch comes from the IC.'],
      ['dy/y = dx → y = eˣ',0,'Multiply by y — the y comes out on top.','konzept'],
      ['y = √(x + 1)',0,'y²/2 = x + ½ → y² = 2x + 1.','potenzregel']]}
    ],
    fact:'Solutions live exactly where the field lives: y = √(2x+1) is born at (−½, 0) and dies if it ever returns.'},

  { eqHTML:'dy/dx = 3y<sup>2/3</sup>', window:{xmin:0,xmax:1.8,ymin:-0.5,ymax:4}, x0:0, y0:0, xT:1.5, nonUnique:true,
    f:(x,y)=>3*Math.cbrt(y*y), sol:x=>x*x*x, solHTML:'y = x³',
    merk:'Too flat a field at y = 0: solutions indistinguishable.',
    steps:[
     {q:'Check ∂f/∂y = 2y<sup>−1/3</sup> at y = 0:', h:['Negative powers at zero.'],
      o:[
      ['It explodes — uniqueness can fail',1,'y⁻¹ᐟ³ → ∞ as y → 0.'],
      ['It is zero — completely harmless',0,'Negative powers explode at zero.','konzept'],
      ['It is continuous',0,'y⁻¹ᐟ³ has a vertical asymptote at 0.','konzept']]},
     {q:'Separate (dy/y<sup>2/3</sup> = 3 dx) and integrate:', h:['∫y⁻²ᐟ³ dy = 3y¹ᐟ³.'],
      o:[
      ['3y<sup>1/3</sup> = 3x + C → y<sup>1/3</sup> = x + C′',1,'∫y⁻²ᐟ³ dy = 3y¹ᐟ³ — the 3s cancel.'],
      ['y<sup>1/3</sup> = 3x + C',0,'The left side integrates to 3y¹ᐟ³ — divide by 3.','potenzregel'],
      ['ln|y| = 3x + C',0,'Only dy/y gives a logarithm.','log']]},
     {q:'Apply y(0) = 0 and solve:', h:['0 = 0 + C′.'],
      o:[
      ['C′ = 0, so y = x³',1,'0 = 0 + C′ → C′ = 0.'],
      ['y = x³ + 1',0,'0 = 0 + C′ → C′ = 0.','anfangswert'],
      ['y = (x + 1)³',0,'C′ = 0 — no shift.','anfangswert']]},
     {q:'But y ≡ 0 also satisfies the ODE and the IC. Through (0,0) pass:', h:['Delayed departures.'],
      o:[
      ['Infinitely many — y = 0 for a while, then (x − c)³',1,'For every waiting time c ≥ 0 there is a splice.'],
      ['Exactly two',0,'For every waiting time there is another one.','konzept'],
      ['Exactly one',0,'y ≡ 0 and y = x³ are already two.','konzept']]}
    ],
    fact:'y = x³ and y ≡ 0 through the same point — the field is too flat at y = 0 to tell them apart.'}
  ]},

{ id:26, ch:4, name:'The Harvest', tier:'University',
  diag:{correct:['separable','autonomous'],
    why:'Logistic with a levy — autonomous and separable, but the equilibria shift as the harvest grows. Watch them collide.'},
  exercises:[
  { eqHTML:'dy/dx = y(1 − y) − 3/16', window:{xmin:-0.5,xmax:8,ymin:-0.05,ymax:1.05}, x0:0, y0:0.5, xT:6,
    f:(x,y)=>y*(1-y)-3/16, sol:x=>(1+3*Math.exp(x/2))/(4*(1+Math.exp(x/2))), solHTML:'y = (1 + 3e<sup>x/2</sup>) / (4(1 + e<sup>x/2</sup>))',
    merk:'Sustainable harvest: h < ¼ leaves a stable equilibrium.',
    steps:[
     {q:'Find the equilibria — where does y(1−y) = 3/16 hold?', h:['Solve the quadratic.'],
      o:[
      ['y = ¼ and y = ¾',1,'y² − y + 3/16 = 0 → y = (1 ± ½)/2.'],
      ['Only y = ½',0,'That is the critical harvest — here there are two.','anfangswert'],
      ['None',0,'The discriminant 1 − 4(3/16) = ¼ > 0 — two roots.','konzept']]},
     {q:'Between ¼ and ¾: is y(1−y) greater or less than 3/16?', h:['Check at y = ½.'],
      o:[
      ['Greater — the arrows point UP between the equilibria',1,'y(1−y) peaks at ¼ > 3/16 in the middle of the interval.'],
      ['Less — arrows down',0,'At y = ½: y(1−y) = ¼ > 3/16 — upward!','konzept'],
      ['Equal — arrows flat',0,'Only AT ¼ and ¾ is the field flat.','konzept']]},
     {q:'So the stability picture is:', h:['Between them: upward.'],
      o:[
      ['¼ unstable, ¾ stable',1,'Upward in between, downward outside — the classic pair.'],
      ['Both stable',0,'Between them the arrows point up — ¼ repels.','konzept'],
      ['Both unstable',0,'Above ¾ the arrows point down — ¾ attracts.','konzept']]},
     {q:'Start at y(0) = ½ (between the equilibria): the population …', h:['Where does it flow?'],
      o:[
      ['Rises toward ¾ — the sustainable yield',1,'The harvest is survivable: settle at ¾, yield 3/16 forever.'],
      ['Falls to ¼ and crashes',0,'Between the equilibria the field points UP.','konzept'],
      ['Stays at ½',0,'At y = ½ the field is NOT flat: ¼ − 3/16 = 1/16 > 0.','konzept']]},
     {q:'Raise the harvest to exactly h = ¼. The two equilibria would …', h:['The discriminant shrinks.'],
      o:[
      ['Merge into a single semi-stable point at y = ½',1,'The knife edge — the next exercise.'],
      ['Stay separate',0,'The gap between them shrinks as h grows.','konzept'],
      ['Disappear completely',0,'They disappear only for h > ¼ — at exactly ¼ they touch.','konzept']]}
    ],
    fact:'Sustainable harvest: every h < ¼ leaves a stable equilibrium above ½ — the population settles there and the yield runs forever.'},

  { eqHTML:'dy/dx = y(1 − y) − ¼', window:{xmin:-1,xmax:16,ymin:0.42,ymax:0.7}, x0:0, y0:0.6, xT:15,
    f:(x,y)=>y*(1-y)-0.25, sol:x=>0.5+1/(x+10), solHTML:'y = ½ + 1/(x + 10)',
    merk:'Critical harvest: double root, semi-stable.',
    steps:[
     {q:'Equilibria of y′ = y(1−y) − ¼:', h:['Check the discriminant.'],
      o:[
      ['Exactly one: y = ½ (a double root)',1,'y² − y + ¼ = (y − ½)².'],
      ['Two: ¼ and ¾',0,'That was h = 3/16.','anfangswert'],
      ['None',0,'None happens only for h > ¼.','konzept']]},
     {q:'Factor: y′ = −(y − ½)². The sign of y′:', h:['A perfect square never changes sign.'],
      o:[
      ['Negative on BOTH sides of ½ — always downward',1,'A perfect square never changes sign.'],
      ['Positive below, negative above',0,'That would make ½ stable — but −(y−½)² ≤ 0 everywhere.','konzept'],
      ['Positive on both sides',0,'−(y−½)² ≤ 0 everywhere.','konzept']]},
     {q:'So y = ½ is:', h:['From above: approach. From below: repulsion.'],
      o:[
      ['Semi-stable — approached from above, repelling from below',1,'Arrows down on both sides: above it falls onto it, below it falls away.'],
      ['Stable',0,'Below ½ the flow moves AWAY (downward).','konzept'],
      ['Unstable',0,'From above it IS approached — that is the “semi”.','konzept']]},
     {q:'Solve: dy/(y−½)² = −dx gives:', h:['∫du/u² = −1/u.'],
      o:[
      ['y = ½ + 1/(x + C)',1,'−1/(y−½) = −x + C → invert.'],
      ['y = ½ + ln(x + C)',0,'∫du/u² = −1/u — a power, not a logarithm.','log'],
      ['y = ½ + e⁻ˣ',0,'The integral of 1/u² is −1/u, not an exponential.','konzept']]},
     {q:'Apply y(0) = 0.6:', h:['0.1 = 1/C.'],
      o:[
      ['C = 10 — y = ½ + 1/(x + 10)',1,'0.1 = 1/C → C = 10.'],
      ['C = 0.1',0,'1/(y−½) = x + C: at x = 0, 1/0.1 = 10 = C.','anfangswert'],
      ['C = 5',0,'y(0) − ½ = 0.1 = 1/C → C = 10.','anfangswert']]}
    ],
    fact:'The critical harvest h = ¼: the equilibria have merged into a single knife edge. Any harder — and the population crashes.'},

  { eqHTML:'dy/dx = y(1 − y) − 5/16', window:{xmin:-0.5,xmax:8,ymin:-0.15,ymax:1.15}, x0:0, y0:1, xT:7,
    f:(x,y)=>y*(1-y)-5/16, sol:x=>0.5+0.25*Math.tan(Math.atan(2)-x/4), solHTML:'y = ½ + ¼·tan(arctan 2 − x/4)',
    merk:'Overharvest: no equilibrium, extinction in finite time.',
    steps:[
     {q:'Equilibria of y′ = y(1−y) − 5/16:', h:['Discriminant 1 − 5/4.'],
      o:[
      ['None — the discriminant 1 − 5/4 is negative',1,'y(1−y) peaks at ¼ < 5/16: the harvest beats the growth.'],
      ['Two, at ¼ and ¾',0,'That is h = 3/16.','anfangswert'],
      ['One, at ½',0,'The double root happens exactly at h = ¼.','konzept']]},
     {q:'Since y(1−y) ≤ ¼ < 5/16 for all y:', h:['Compare maximum and harvest.'],
      o:[
      ['y′ < 0 everywhere — the field points down at every height',1,'No refuge: the decline is universal.'],
      ['y′ > 0 near y = 1',0,'Even at the peak y = ½ we have y(1−y) = ¼ < 5/16.','konzept'],
      ['y′ = 0 somewhere',0,'¼ < 5/16 — the parabola never reaches the harvest line.','konzept']]},
     {q:'Predict the future of the population from y(0) = 1:', h:['No equilibrium to settle on.'],
      o:[
      ['Sinks and reaches zero — extinction — in finite time',1,'Near y = 0 the field is ≈ −5/16, relentlessly downward.'],
      ['Sinks but stabilizes',0,'There is no equilibrium to settle on.','konzept'],
      ['Stabilizes at the old equilibrium ¾',0,'¾ was erased — at y = ¾: 0.75·0.25 − 0.3125 = −0.125 < 0.','konzept']]},
     {q:'Substitute w = y − ½. The equation becomes:', h:['Complete the square.'],
      o:[
      ['w′ = −(w² + 1/16)',1,'Complete the square: y − y² = ¼ − (y−½)².'],
      ['w′ = −w²',0,'The constant survives: ¼ − 5/16 = −1/16.','konstante'],
      ['w′ = −(w² − 1/16)',0,'Sign: y − y² − 5/16 = ¼ − w² − 5/16 = −(w² + 1/16).','vorzeichen']]},
     {q:'The arctangent integral gives w = ¼·tan(C − x/4). Extinction (y = 0) happens at:', h:['tan(arctan 2 − x/4) = −2.'],
      o:[
      ['x = 8·arctan(2) ≈ 8.9',1,'tan(arctan 2 − x/4) = −2 → x = 8 arctan 2.'],
      ['x = 4',0,'Check: at x = 4, tan(arctan2 − 1) = tan(0.107) ≈ 0.11 — still positive.','anfangswert'],
      ['Never — y approaches 0 asymptotically',0,'The field near y = 0 is ≈ −5/16, not ≈ 0 — it plows through.','konzept']]}
    ],
    fact:'Overharvest: with no equilibrium left, the decline is unstoppable — the population hits zero near x ≈ 8.9, and the model (with the species) ends.'}
  ]},

{ id:28, ch:4, name:'Euler’s Workshop', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Growth and decay — but this time you walk the tangents yourself. Euler’s method, by hand. And Heun as the improvement.'},
  exercises:[
  { eqHTML:'dy/dx = y', window:{xmin:-1,xmax:1.4,ymin:-0.5,ymax:4.2}, x0:0, y0:1, xT:1,
    f:(x,y)=>y, sol:x=>Math.exp(x), solHTML:'y = e<sup>x</sup>',
    merk:'Euler walks tangents; on convex curves he always underestimates.',
    steps:[
     {q:'Euler’s method, h = 0.5, from (0, 1). Step 1: y₁ = y₀ + h·f(0, y₀):', h:['The slope at (0,1) is f = y₀ = 1.'],
      o:[
      ['y₁ = 1 + 0.5·1 = 1.5',1,'Follow the tangent half a unit.'],
      ['y₁ = 1 + 0.5·0 = 1',0,'f(0, 1) = y₀ = 1 — the slope is 1, not 0.','konzept'],
      ['y₁ = 1.25',0,'h·f = 0.5 × 1 = 0.5.','potenzregel']]},
     {q:'Step 2: y₂ = y₁ + h·f(0.5, y₁):', h:['The slope at the NEW point is f = y₁.'],
      o:[
      ['y₂ = 1.5 + 0.5·1.5 = 2.25',1,'Every step multiplies by 1.5.'],
      ['y₂ = 1.5 + 0.5·1 = 2',0,'The slope at the NEW point is f = y₁ = 1.5.','konzept'],
      ['y₂ = 2.5',0,'1.5 × 1.5 = 2.25.','potenzregel']]},
     {q:'The true value: e¹ ≈ 2.718. Euler’s 2.25 is:', h:['Convex curve: tangents below.'],
      o:[
      ['Too low — eˣ is convex, so tangents dive beneath it',1,'Every tangent undershoots an upward-curving curve.'],
      ['Too high',0,'2.25 < 2.718 — he underestimates.','konzept'],
      ['Exact',0,'2.25 ≠ 2.718.','konzept']]},
     {q:'Halve the step: h = 0.25 gives y₄ = 1.25⁴ ≈ 2.44. As h shrinks:', h:['Compare 2.44 with 2.25 and 2.718.'],
      o:[
      ['The estimate climbs toward e — the error shrinks with h',1,'Euler is first order: halve h, halve the error.'],
      ['The error stays the same',0,'2.44 is closer to 2.718 than 2.25.','konzept'],
      ['The estimate falls further',0,'Smaller steps hug the curve more closely.','konzept']]},
     {q:'Heun’s method, first step from (0,1), h = 0.5: first probe y* = 1 + 0.5·1 = 1.5, then y₁ = 1 + 0.5·(1 + 1.5)/2 =', h:['Average the slopes at the start and the probe.'],
      o:[
      ['1.625 — closer to e<sup>0.5</sup> ≈ 1.649 than Euler’s 1.5',1,'Heun averages the slopes — second-order error!'],
      ['1.5 — same as Euler',0,'Heun averages TWO slopes, not one.','konzept'],
      ['1.75',0,'(1 + 1.5)/2 = 1.25; 1 + 0.5·1.25 = 1.625.','potenzregel']]}
    ],
    fact:'Euler walks tangents; on a convex curve every one dives beneath. Heun averages two slopes and is a whole error order better. Turn on the 📐 overlay during the trace and compare!'},

  { eqHTML:'dy/dx = −y', window:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:3.5}, x0:0, y0:3, xT:2,
    f:(x,y)=>-y, sol:x=>3*Math.exp(-x), solHTML:'y = 3e<sup>−x</sup>',
    merk:'(1 − h)^(1/h) → e⁻¹: from discrete to continuous.',
    steps:[
     {q:'Euler, h = 0.5, from (0, 3). Step 1:', h:['The tangent falls at −3.'],
      o:[
      ['y₁ = 3 − 0.5·3 = 1.5',1,'The tangent falls at −3.'],
      ['y₁ = 3 − 0.5·1.5 = 2.25',0,'One step at a time: y₁ = 3 + 0.5·(−3) = 1.5.','konzept'],
      ['y₁ = 2.5',0,'h·f = 0.5 × (−3) = −1.5.','potenzregel']]},
     {q:'Step 2:', h:['The slope at the new point is −y₁.'],
      o:[
      ['y₂ = 1.5 − 0.5·1.5 = 0.75',1,'The slope at the new point is −y₁ = −1.5.'],
      ['y₂ = 1.5 − 0.5·3 = 0',0,'The slope is evaluated at the NEW point: −y₁ = −1.5.','konzept'],
      ['y₂ = 1.0',0,'1.5 × 0.5 = 0.75.','potenzregel']]},
     {q:'True value at x = 1: 3e⁻¹ ≈ 1.10. Euler’s 0.75 is:', h:['The decay curve is convex.'],
      o:[
      ['Too low — the decay curve is convex, so tangents cut beneath it',1,'The curve flattens as it falls; straight lines overshoot the fall.'],
      ['Too high',0,'0.75 < 1.10.','konzept'],
      ['Exact',0,'0.75 ≠ 1.10.','konzept']]},
     {q:'With step h, each step multiplies y by (1 − h). After n = x/h steps: y = 3(1−h)^(x/h). As h → 0 this tends to:', h:['(1 − h)^(1/h) → ?'],
      o:[
      ['3e⁻ˣ — the true solution',1,'(1 − h)^(1/h) → e⁻¹: from discrete to continuous.'],
      ['0',0,'The limit of (1−h)^(x/h) is e⁻ˣ, not 0.','konzept'],
      ['3',0,'Only for exactly h = 0 — the limit is the exponential.','konzept']]},
     {q:'So Euler’s decay is:', h:['0.75 vs. 1.10.'],
      o:[
      ['Slightly too fast — it undershoots a convex falling curve',1,'Every tangent dives beneath the flattening curve.'],
      ['Slightly too slow',0,'0.75 vs. 1.10 — he fell too far.','konzept'],
      ['Sometimes fast, sometimes slow',0,'On this convex curve he is always too low.','konzept']]}
    ],
    fact:'(1 − h)^(1/h) → e⁻¹: Euler’s staircase converges to the exponential — from discrete to continuous as h → 0.'}
  ]},

/* ===== CHAPTER 5 · THE SUBSTITUTION FORTRESS ===== */

{ id:14, ch:5, name:'The Bernoulli Monster', tier:'University',
  diag:{correct:['substitution'],
    why:'Bernoulli — a stray power of y is the hallmark. Substitute v = y^(1−n) to linearize.'},
  exercises:[
  { eqHTML:'dy/dx + y = y²', window:{xmin:-1,xmax:0.6,ymin:0.5,ymax:5.5}, x0:0, y0:2, xT:0.4,
    f:(x,y)=>y*y-y, sol:x=>1/(1-Math.exp(x)/2), solHTML:'y = 1/(1 − e<sup>x</sup>/2)',
    diag:{correct:['separable','autonomous','substitution'],
      why:'Bernoulli (n = 2) — and the right side y² − y also separates (separable) and depends only on y (autonomous). We ride the substitution.'},
    merk:'v = y^(1−n) turns powers into linear equations.',
    steps:[
     {q:'Bernoulli check: y′ + Py = Q·yⁿ. Here n = ?', h:['Which power of y is on the right?'],
      o:[
      ['n = 2',1,'The right side carries y².'],
      ['n = 1',0,'Then it would be linear — but the right side is y².','konzept'],
      ['n = 0',0,'y⁰ = 1 — the right side is a square.','konzept']]},
     {q:'Substitute v = y<sup>(1−n)</sup>. With n = 2:', h:['1 − 2 = −1.'],
      o:[
      ['v = 1/y',1,'v = y⁻¹ — reciprocals tame the square.'],
      ['v = y²',0,'That is yⁿ itself — we need y^(1−n).','konzept'],
      ['v = √y',0,'That would be n = ½ thinking — we need y⁻¹.','konzept']]},
     {q:'Divide the equation by y² and rewrite in v (with v′ = −y′/y²):', h:['y′/y² + 1/y = 1 → −v′ + v = 1.'],
      o:[
      ['v′ − v = −1',1,'y′/y² + 1/y = 1 → −v′ + v = 1 → v′ − v = −1. LINEAR in v!'],
      ['v′ + v = −1',0,'Check the signs: −v′ + v = 1 flips to v′ − v = −1.','vorzeichen'],
      ['v′ = v²',0,'The point of the substitution is to LINEARIZE the equation.','konzept']]},
     {q:'Solve the linear equation for v (μ = e⁻ˣ):', h:['(e⁻ˣv)′ = −e⁻ˣ.'],
      o:[
      ['v = 1 + C·eˣ',1,'(e⁻ˣv)′ = −e⁻ˣ → e⁻ˣv = e⁻ˣ + C.'],
      ['v = 1 + C·e⁻ˣ',0,'After dividing by e⁻ˣ, the C rides along as eˣ.','konzept'],
      ['v = −1 + C·eˣ',0,'The particular solution of v′ − v = −1 is v = 1.','konstante']]},
     {q:'Substitute back v = 1/y and apply y(0) = 2:', h:['v(0) = ½.'],
      o:[
      ['y = 1/(1 − eˣ/2)',1,'v(0) = ½ = 1 + C → C = −½.'],
      ['y = 1/(1 + eˣ/2)',0,'C = −½ — the minus survives.','vorzeichen'],
      ['y = 1 − eˣ/2',0,'v is the RECIPROCAL of y — invert it.','konzept']]},
     {q:'This is secretly the logistic y′ = y(y − 1). Start at y = 2 (above the equilibrium y = 1): the solution …', h:['Above y = 1 the arrows point up.'],
      o:[
      ['Explodes at x = ln 2 — escape from an unstable equilibrium',1,'Above y = 1 the arrows point up: breakout.'],
      ['Settles onto y = 1',0,'Arrows above y = 1 point UP — away.','konzept'],
      ['Decays to 0',0,'0 is the distant equilibrium; you are on the wrong side of 1.','konzept']]}
    ],
    fact:'Bernoulli’s substitution v = y^(1−n) turns powers into linear equations — and here it unmasked a runaway logistic.'},

  { eqHTML:'dy/dx + y = x·y²', window:{xmin:-0.5,xmax:2.5,ymin:0,ymax:1.5}, x0:0, y0:1, xT:2,
    f:(x,y)=>x*y*y-y, sol:x=>1/(x+1), solHTML:'y = 1/(x + 1)',
    merk:'With C = 0 the substitution collapses to plain 1/(x+1).',
    steps:[
     {q:'Bernoulli check: the right side is x·y², so n = ?', h:['Power of y on the right.'],
      o:[
      ['n = 2',1,'y′ + y = x·y² — textbook Bernoulli.'],
      ['n = 1',0,'Linear would have no y².','konzept'],
      ['n = x',0,'n is the POWER of y, not the coefficient.','konzept']]},
     {q:'Substitute:', h:['n = 2 → v = y⁻¹.'],
      o:[
      ['v = 1/y',1,'n = 2 → v = y⁻¹.'],
      ['v = 1/y²',0,'That is y⁻² — for n = 3.','konzept'],
      ['v = xy',0,'The substitution depends only on the power of y.','konzept']]},
     {q:'Divide by y² and rewrite in v:', h:['−v′ + v = x → v′ − v = −x.'],
      o:[
      ['v′ − v = −x',1,'y′/y² + 1/y = x → −v′ + v = x → v′ − v = −x.'],
      ['v′ + v = −x',0,'Flip carefully: −v′ + v = x → v′ − v = −x.','vorzeichen'],
      ['v′ − v = x',0,'Move v across: −x lands on the right.','vorzeichen']]},
     {q:'Solve for v (μ = e⁻ˣ, integrate by parts):', h:['∫−xe⁻ˣ dx = (x+1)e⁻ˣ.'],
      o:[
      ['v = x + 1 + C·eˣ',1,'(e⁻ˣv)′ = −xe⁻ˣ → e⁻ˣv = (x+1)e⁻ˣ + C.'],
      ['v = x + C·eˣ',0,'∫−xe⁻ˣ dx = (x+1)e⁻ˣ — the +1 counts.','konstante'],
      ['v = −x + 1 + C·eˣ',0,'By parts gives (x+1)e⁻ˣ.','konzept']]},
     {q:'Apply y(0) = 1 (so v(0) = 1):', h:['1 = 0 + 1 + C.'],
      o:[
      ['C = 0 — so y = 1/(x + 1)',1,'1 = 0 + 1 + C → C = 0.'],
      ['C = 1',0,'1 = 1 + C → C = 0.','anfangswert'],
      ['C = −1',0,'v(0) = 1 = 1 + C → C = 0.','anfangswert']]}
    ],
    fact:'With C = 0 the exotic substitution collapses to plain y = 1/(x+1) — fancy routes can lead to familiar places.'},

  { eqHTML:'dy/dx + y = y³', window:{xmin:-1,xmax:2,ymin:0,ymax:1}, x0:0, y0:0.5, xT:1.5,
    f:(x,y)=>y*y*y-y, sol:x=>1/Math.sqrt(1+3*Math.exp(2*x)), solHTML:'y = 1/√(1 + 3e<sup>2x</sup>)',
    diag:{correct:['separable','autonomous','substitution'],
      why:'Bernoulli with n = 3 — and y³ − y also separates. The substitution is the general tool.'},
    merk:'n = 3 doubles the exponent game.',
    steps:[
     {q:'Bernoulli check: n = ?', h:['A cube!'],
      o:[
      ['n = 3',1,'The right side carries y³.'],
      ['n = 2',0,'A cube, not a square.','konzept'],
      ['n = 1',0,'Linear would have no y³.','konzept']]},
     {q:'Substitute v = y<sup>(1−n)</sup> = y<sup>−2</sup>. Then v′ = −2y<sup>−3</sup>y′. Divide the equation by y³:', h:['y′/y³ + 1/y² = 1 → −v′/2 + v = 1.'],
      o:[
      ['v′ − 2v = −2',1,'y′/y³ + 1/y² = 1 → −v′/2 + v = 1 → v′ − 2v = −2.'],
      ['v′ + 2v = −2',0,'Flip carefully: −v′/2 + v = 1 → v′ − 2v = −2.','vorzeichen'],
      ['v′ − 2v = 2',0,'Move v across: −2 lands on the right.','vorzeichen']]},
     {q:'Solve for v (μ = e⁻²ˣ):', h:['(e⁻²ˣv)′ = −2e⁻²ˣ.'],
      o:[
      ['v = 1 + C·e²ˣ',1,'(e⁻²ˣv)′ = −2e⁻²ˣ → e⁻²ˣv = e⁻²ˣ + C.'],
      ['v = 1 + C·e⁻²ˣ',0,'After dividing by e⁻²ˣ, the C rides along as e²ˣ.','konzept'],
      ['v = −2 + C·e²ˣ',0,'The particular solution of v′ − 2v = −2 is v = 1.','konstante']]},
     {q:'Apply y(0) = ½ (so v(0) = 1/y² = 4):', h:['4 = 1 + C.'],
      o:[
      ['C = 3',1,'4 = 1 + C → C = 3.'],
      ['C = 4',0,'Subtract the 1: C = 3.','anfangswert'],
      ['C = ¼',0,'v(0) = 1/y(0)² = 4, not ¼.','potenzregel']]},
     {q:'Solve for y:', h:['v = y⁻² ⇒ y = v^(−½).'],
      o:[
      ['y = 1/√(1 + 3e²ˣ)',1,'v = y⁻², so y = v^(−½) — the reciprocal root.'],
      ['y = 1/(1 + 3e²ˣ)',0,'v = y⁻² — take a root, don’t just reciprocate.','potenzregel'],
      ['y = √(1 + 3e²ˣ)',0,'y is the reciprocal of the root.','konzept']]}
    ],
    fact:'n = 3 doubles the exponent game: the solution dives like e⁻ˣ toward 0 — every power of y leaves a fingerprint.'}
  ]},

{ id:15, ch:5, name:'The Homogeneous Highlands', tier:'University',
  diag:{correct:['substitution'],
    why:'Degree zero in x and y — only the ratio y/x matters. Substitute v = y/x.'},
  exercises:[
  { eqHTML:'dy/dx = (x + y)/x', window:{xmin:0.3,xmax:2.6,ymin:0,ymax:4.3}, x0:1, y0:1, xT:2.2,
    f:(x,y)=>1+y/x, sol:x=>x*Math.log(x)+x, solHTML:'y = x ln x + x',
    diag:{correct:['linear','substitution'],
      why:'Double route: homogeneous (degree 0) → v = y/x, or linear with P(x) = −1/x. The substitution is the scenic route — take it.'},
    merk:'Homogeneous ODE: only y/x matters — scale both axes, the field stays the same.',
    steps:[
     {q:'Rewrite to expose the ratio y/x:', h:['Divide every term by x.'],
      o:[
      ['y′ = 1 + y/x',1,'Divide every term by x.'],
      ['y′ = x + y',0,'Divide EVERY term by x.','konzept'],
      ['y′ = (1 + y)/x',0,'The x divides the whole right side: 1 + y/x.','konzept']]},
     {q:'Substitute v = y/x (so y = vx and y′ = v + xv′):', h:['Both sides carry a +v.'],
      o:[
      ['v + xv′ = 1 + v',1,'Both sides carry a +v — they cancel.'],
      ['v + xv′ = 1',0,'The right side keeps its +v.','konzept'],
      ['xv′ = 1 + v',0,'The left side is v + xv′ — the v appears twice.','konzept']]},
     {q:'The v’s cancel. Now:', h:['xv′ = 1.'],
      o:[
      ['xv′ = 1, so dv = dx/x',1,'Separable in v! Divide by x.'],
      ['xv′ = v',0,'The v’s canceled — only 1 remains.','konzept'],
      ['v′ = 1',0,'Divide by x: v′ = 1/x.','konzept']]},
     {q:'Integrate:', h:['∫dx/x = ln|x|.'],
      o:[
      ['v = ln|x| + C',1,'∫dx/x = ln|x|.'],
      ['v = x + C',0,'∫dx/x = ln|x|.','log'],
      ['v = 1/x + C',0,'That is the derivative of ln x.','konzept']]},
     {q:'Substitute back v = y/x and apply y(1) = 1:', h:['1 = 1·(0 + C).'],
      o:[
      ['y = x ln x + x',1,'y = x(ln x + C) and 1 = 1·(0 + C) → C = 1.'],
      ['y = ln x + C',0,'Multiply everything by x.','konzept'],
      ['y = x ln x + 1',0,'The C gets multiplied by x: C = 1 gives +x.','konzept']]}
    ],
    fact:'Homogeneous equations care only about the ratio y/x — scale both axes and the field looks identical.'},

  { eqHTML:'dy/dx = (y² + xy)/x²', window:{xmin:0.5,xmax:1.8,ymin:0,ymax:4.6}, x0:1, y0:1, xT:1.5,
    f:(x,y)=>(y*y+x*y)/(x*x), sol:x=>x/(1-Math.log(x)), solHTML:'y = x/(1 − ln x)',
    merk:'After the substitution: dv/v² = dx/x — don’t forget the minus.',
    steps:[
     {q:'Expose the ratio (divide by x²):', h:['y²/x² = (y/x)².'],
      o:[
      ['y′ = (y/x)² + y/x',1,'y²/x² = (y/x)² and xy/x² = y/x.'],
      ['y′ = y² + y',0,'Divide every term by x².','konzept'],
      ['y′ = (y² + y)/x²',0,'The xy term gets divided too — it gives y/x.','konzept']]},
     {q:'Substitute v = y/x (y = vx, y′ = v + xv′):', h:['The right side keeps both terms.'],
      o:[
      ['v + xv′ = v² + v',1,'The right side keeps both terms.'],
      ['v + xv′ = v²',0,'The +v survives the substitution.','konstante'],
      ['xv′ = v² + v',0,'The left side is v + xv′.','konzept']]},
     {q:'Cancel and separate:', h:['xv′ = v².'],
      o:[
      ['dv/v² = dx/x',1,'xv′ = v² — the v’s cancel on the left.'],
      ['dv/v = dx/x',0,'After canceling, v² is below.','potenzregel'],
      ['v² dv = dx/x',0,'Divide by v², don’t multiply.','konzept']]},
     {q:'Integrate:', h:['∫v⁻² dv = −v⁻¹.'],
      o:[
      ['−1/v = ln|x| + C',1,'∫v⁻² dv = −v⁻¹ — mind the minus.'],
      ['ln|v| = ln|x| + C',0,'Only dv/v gives a logarithm — here it is dv/v².','log'],
      ['1/v = ln|x| + C',0,'∫v⁻² dv = −v⁻¹.','vorzeichen']]},
     {q:'Substitute back and apply y(1) = 1 (so v(1) = 1):', h:['−1 = 0 + C.'],
      o:[
      ['y = x/(1 − ln x)',1,'−1 = 0 + C → C = −1; y = −x/(ln x − 1).'],
      ['y = x/(1 + ln x)',0,'C = −1 — the minus flips the denominator.','vorzeichen'],
      ['y = 1 − ln x',0,'Multiply by x, then invert v.','konzept']]}
    ],
    fact:'The solution escapes to infinity at x = e — the substitution tamed the equation, not the blow-up.'},

  { eqHTML:'dy/dx = (x² + y²)/(xy)', window:{xmin:0.6,xmax:2.2,ymin:0.4,ymax:3.4}, x0:1, y0:1, xT:2,
    f:(x,y)=>(x*x+y*y)/(x*y), sol:x=>x*Math.sqrt(1+2*Math.log(x)), solHTML:'y = x√(1 + 2 ln x)',
    merk:'x²/(xy) = x/y — flip it correctly!',
    steps:[
     {q:'Expose the ratio:', h:['Split the fraction.'],
      o:[
      ['y′ = x/y + y/x',1,'x²/(xy) = x/y and y²/(xy) = y/x.'],
      ['y′ = 1 + y²/x²',0,'x²/(xy) = x/y — flip it correctly.','konzept'],
      ['y′ = (x + y)²/x',0,'Split the fraction first.','konzept']]},
     {q:'Substitute v = y/x:', h:['The right side keeps BOTH 1/v AND v.'],
      o:[
      ['v + xv′ = 1/v + v',1,'The right side keeps both 1/v and v.'],
      ['v + xv′ = 1/v',0,'The +v survives.','konstante'],
      ['xv′ = 1/v',0,'The left side is v + xv′.','konzept']]},
     {q:'Cancel and separate:', h:['Multiply by v.'],
      o:[
      ['v dv = dx/x',1,'xv′ = 1/v — multiply by v.'],
      ['dv/v = dx/x',0,'After canceling, v is on top.','potenzregel'],
      ['dv = v dx/x',0,'Multiply by v: v dv = dx/x.','konzept']]},
     {q:'Integrate:', h:['∫v dv = v²/2.'],
      o:[
      ['v²/2 = ln|x| + C',1,'∫v dv = v²/2.'],
      ['ln|v| = ln|x| + C',0,'It is v dv, not dv/v.','log'],
      ['v² = ln|x| + C',0,'∫v dv = v²/2 — keep the ½.','potenzregel']]},
     {q:'Substitute back (v = y/x) and apply y(1) = 1:', h:['½ = 0 + C.'],
      o:[
      ['y² = x²(1 + 2 ln x)',1,'½ = 0 + C → C = ½; multiply by 2x².'],
      ['y = x(1 + 2 ln x)',0,'v² = 1 + 2 ln x, and y = xv — square the bracket.','potenzregel'],
      ['y² = x² + 2 ln x',0,'Multiply the WHOLE equation by 2x².','konzept']]},
     {q:'Take the positive root (y(1) = 1 > 0):', h:['Positive IC → positive branch.'],
      o:[
      ['y = x√(1 + 2 ln x)',1,'The IC is positive — positive branch.'],
      ['y = √(1 + 2 ln x)',0,'Multiply by x, don’t just take the root.','konzept'],
      ['y = −x√(1 + 2 ln x)',0,'The IC is positive — positive branch.','vorzeichen']]}
    ],
    fact:'y = x√(1 + 2 ln x): the substitution turned a tangle of squares into a plain power rule.'}
  ]},

/* ===== CHAPTER 6 · THE EXACT EMPIRE ===== */

{ id:16, ch:6, name:'The Potential Fields', tier:'University',
  diag:{correct:['exact','substitution'],
    why:'M_y = N_x — the form is a perfect derivative dF. (Also homogeneous — v = y/x would be a second route — but the potential is the scenic one.)'},
  exercises:[
  { eqHTML:'2xy dx + x² dy = 0', window:{xmin:0.7,xmax:2.5,ymin:0,ymax:2.2}, x0:1, y0:1, xT:2,
    f:(x,y)=> y===0?NaN:-2*y/x, sol:x=>1/(x*x), solHTML:'x²y = 1 → y = 1/x²',
    diag:{correct:['separable','linear','exact','substitution'],
      why:'Four routes: the variables separate (separable), M_y = 2x = N_x (exact), dy/dx = −2y/x is linear — and it is homogeneous too. We hunt the potential.'},
    merk:'Exact means M_y = N_x — then the solution is a level curve of F.',
    steps:[
     {q:'Exactness test — compute M_y and N_x for M = 2xy, N = x²:', h:['Differentiate with respect to the OTHER variable.'],
      o:[
      ['M_y = 2x = N_x — exact!',1,'The mixed partial derivatives agree.'],
      ['M_y = 2y, N_x = x — not exact',0,'∂(2xy)/∂y = 2x — the y differentiates away.','konzept'],
      ['M_y = 2xy, N_x = x²',0,'Differentiate with respect to the OTHER variable.','konzept']]},
     {q:'Find the potential F with F_x = M. Integrate 2xy with respect to x:', h:['y is a constant while integrating in x.'],
      o:[
      ['F = x²y + g(y)',1,'Treat y as a constant when integrating in x.'],
      ['F = x²y²/2 + g(y)',0,'∫2xy dx = x²y — the y just watches.','potenzregel'],
      ['F = 2xy + g(y)',0,'∫2x dx = x².','potenzregel']]},
     {q:'Match F_y = N = x² to find g(y):', h:['F_y = x² + g′.'],
      o:[
      ['g′(y) = 0 — so g is constant',1,'F_y = x² + g′ = x² ✓.'],
      ['g(y) = y²',0,'Then F_y = x² + 2y ≠ x².','konzept'],
      ['g(y) = xy',0,'g depends only on y.','konzept']]},
     {q:'The equation says dF = 0, so:', h:['F is the PRODUCT x²y.'],
      o:[
      ['x²y = C',1,'F is the product x²y.'],
      ['x² + y = C',0,'F is the product, not the sum.','konzept'],
      ['x²y² = C',0,'The potential is x²y.','potenzregel']]},
     {q:'Apply y(1) = 1:', h:['C = x²y at the point.'],
      o:[
      ['y = 1/x²',1,'C = 1.'],
      ['y = 1/x',0,'C = x²y = 1 — then divide by x².','potenzregel'],
      ['y = x²',0,'1 = C·1² → C = 1, and y = C/x².','anfangswert']]}
    ],
    fact:'Exactness is a free lunch: if M_y = N_x, the solution is a level curve of the potential F.'},

  { eqHTML:'(2x + y) dx + (x + 2y) dy = 0', window:{xmin:-1.2,xmax:1.2,ymin:-1.2,ymax:1.3}, x0:0, y0:1, xT:0.9,
    f:(x,y)=>-(2*x+y)/(x+2*y),
    sol:x=>{const t=4-3*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x² + xy + y² = 1',
    merk:'Exact forms hide conic sections.',
    steps:[
     {q:'Exactness test for M = 2x + y, N = x + 2y:', h:['Both mixed derivatives are 1.'],
      o:[
      ['M_y = 1 = N_x — exact!',1,'Both mixed partial derivatives are 1.'],
      ['M_y = 2, N_x = 2y',0,'∂(2x+y)/∂y = 1.','konzept'],
      ['M_y = 2x, N_x = x',0,'Differentiate with respect to the OTHER variable.','konzept']]},
     {q:'Integrate M = 2x + y with respect to x:', h:['∫(2x + y)dx = x² + xy.'],
      o:[
      ['F = x² + xy + g(y)',1,'∫(2x + y)dx = x² + xy.'],
      ['F = x² + xy + y²',0,'Not yet — g(y) decides N.','konzept'],
      ['F = 2x + xy + g(y)',0,'∫2x dx = x².','potenzregel']]},
     {q:'Match F_y = x + 2y:', h:['F_y = x + g′.'],
      o:[
      ['g(y) = y² — so F = x² + xy + y²',1,'F_y = x + g′ = x + 2y → g′ = 2y.'],
      ['g(y) = 2y',0,'Then F_y = x + 2y + 2y — too much.','konstante'],
      ['g(y) = xy',0,'g depends only on y.','konzept']]},
     {q:'Level curves F = C; apply y(0) = 1:', h:['F(0,1) = 1.'],
      o:[
      ['x² + xy + y² = 1 — an ellipse!',1,'At (0,1): F = 1.'],
      ['x² + xy + y² = 0',0,'At (0,1): F = 1.','anfangswert'],
      ['x² + y² = 1 — a circle',0,'The xy term tilts it into an ellipse.','konzept']]},
     {q:'Solve the quadratic y² + xy + (x² − 1) = 0 for the branch through (0, 1):', h:['Quadratic formula; the +root keeps y(0) = 1.'],
      o:[
      ['y = (−x + √(4 − 3x²))/2',1,'Quadratic formula; the +root keeps y(0) = 1.'],
      ['y = (−x − √(4 − 3x²))/2',0,'That is the lower branch — y(0) = −1.','vorzeichen'],
      ['y = (x + √(4 − 3x²))/2',0,'b = +x in the formula gives −x in front.','vorzeichen']]}
    ],
    fact:'Tilted ellipses x² + xy + y² = C — exact equations hide conic sections in plain sight.'},

  { eqHTML:'(3x² + y) dx + (x + 2y) dy = 0', window:{xmin:0,xmax:1.45,ymin:0,ymax:2.2}, x0:1, y0:1, xT:1.2,
    f:(x,y)=>-(3*x*x+y)/(x+2*y),
    sol:x=>{const t=12+x*x-4*x*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x³ + xy + y² = 3',
    merk:'A cubic meets a square.',
    steps:[
     {q:'Exactness test for M = 3x² + y, N = x + 2y:', h:['Both mixed derivatives are 1.'],
      o:[
      ['M_y = 1 = N_x — exact!',1,'Both mixed partial derivatives are 1.'],
      ['M_y = 3x, N_x = 1',0,'∂(3x²+y)/∂y = 1.','konzept'],
      ['M_y = 1, N_x = 2',0,'∂(x+2y)/∂x = 1.','konzept']]},
     {q:'Integrate M with respect to x:', h:['∫(3x² + y)dx = x³ + xy.'],
      o:[
      ['F = x³ + xy + g(y)',1,'∫(3x² + y)dx = x³ + xy.'],
      ['F = x³ + xy + y²',0,'g(y) decides N — not yet.','konzept'],
      ['F = 3x² + xy + g(y)',0,'∫3x² dx = x³.','potenzregel']]},
     {q:'Match F_y = x + 2y:', h:['F_y = x + g′.'],
      o:[
      ['g(y) = y² — so F = x³ + xy + y²',1,'F_y = x + g′ = x + 2y ✓.'],
      ['g(y) = 2y²',0,'Then F_y = x + 4y.','konstante'],
      ['g(y) = y',0,'Then F_y = x + 1.','konstante']]},
     {q:'Apply y(1) = 1:', h:['F(1,1) = 1 + 1 + 1.'],
      o:[
      ['x³ + xy + y² = 3',1,'1 + 1 + 1 = 3.'],
      ['x³ + xy + y² = 1',0,'F(1,1) = 3.','anfangswert'],
      ['x³ + xy + y² = 0',0,'F(1,1) = 3.','anfangswert']]},
     {q:'Solve the quadratic for the branch through (1, 1):', h:['y² + xy + (x³ − 3) = 0.'],
      o:[
      ['y = (−x + √(12 + x² − 4x³))/2',1,'y² + xy + (x³ − 3) = 0 → quadratic formula.'],
      ['y = (−x − √(12 + x² − 4x³))/2',0,'This branch gives y(1) = −2.','vorzeichen'],
      ['y = (x + √(12 + x² − 4x³))/2',0,'The formula gives −x in front.','vorzeichen']]}
    ],
    fact:'Cubics meet squares: the level curves of x³ + xy + y² arch and dive — the field remembers both.'}
  ]},

{ id:27, ch:6, name:'The Almost-Exact', tier:'University',
  diag:{correct:['substitution'],
    why:'Degree zero in x and y — only the ratio y/x matters. (There is a hidden second route: repair the exactness.)'},
  exercises:[
  { eqHTML:'2y dx + x dy = 0', window:{xmin:0.65,xmax:2.3,ymin:0,ymax:5}, x0:1, y0:2, xT:2,
    f:(x,y)=> x===0?NaN:-2*y/x, sol:x=>2/(x*x), solHTML:'x²y = 2 → y = 2/x²',
    diag:{correct:['separable','linear','substitution'],
      why:'Triple route: it separates, it is linear (P = 2/x), it is homogeneous — and its differential form can be repaired to exactness. We take the repair route.'},
    merk:'(M_y − N_x)/N depending only on x ⇒ integrating factor μ(x).',
    steps:[
     {q:'Exactness test for M = 2y, N = x:', h:['∂x/∂x = 1.'],
      o:[
      ['M_y = 2, but N_x = 1 — NOT exact',1,'The mixed partial derivatives disagree.'],
      ['M_y = 2 = N_x — exact',0,'∂x/∂x = 1, not 2.','konzept'],
      ['M_y = 2y, N_x = x',0,'Differentiate with respect to the OTHER variable.','konzept']]},
     {q:'Compute (M_y − N_x)/N:', h:['Divide by N = x.'],
      o:[
      ['(2 − 1)/x = 1/x — a function of x alone!',1,'When that happens, an integrating factor μ(x) exists.'],
      ['(2 − 1)/y = 1/y',0,'Divide by N = x, the coefficient of dy.','konzept'],
      ['(1 − 2)/x = −1/x',0,'M_y − N_x = 2 − 1 = +1.','vorzeichen']]},
     {q:'The integrating factor:', h:['Exponentiate the INTEGRAL.'],
      o:[
      ['μ = e^∫(1/x)dx = x',1,'Multiplying by x will repair the form.'],
      ['μ = 1/x',0,'Exponentiate the integral: e^(ln x) = x.','konzept'],
      ['μ = eˣ',0,'∫(1/x)dx = ln x — the factor is x.','log']]},
     {q:'Multiply by x: 2xy dx + x² dy = 0. Now:', h:['Check the mixed derivatives.'],
      o:[
      ['M_y = 2x = N_x — exact, with potential F = x²y',1,'The repair worked — a perfect derivative again.'],
      ['Still not exact',0,'∂(2xy)/∂y = 2x = ∂(x²)/∂x ✓.','konzept'],
      ['Exact, with F = xy²',0,'∫2xy dx = x²y — the y just watches.','konzept']]},
     {q:'Apply y(1) = 2 in x²y = C:', h:['1²·2 = C.'],
      o:[
      ['C = 2 — y = 2/x²',1,'The level curve of the repaired form.'],
      ['C = 2 — y = 2x²',0,'y = C/x², not Cx².','potenzregel'],
      ['C = 4',0,'1²·2 = 2 = C.','anfangswert']]}
    ],
    fact:'If (M_y − N_x)/N depends only on x, then μ(x) = e^∫(M_y−N_x)/N dx repairs the form. Here the whole repair was simply: multiply by x.'},

  { eqHTML:'(2x² + xy) dx + (x² + 2xy) dy = 0', window:{xmin:0.4,xmax:2.1,ymin:-0.1,ymax:2.0}, x0:1, y0:1, xT:1.6,
    f:(x,y)=>{const d=x*x+2*x*y; return d===0?NaN:-(2*x*x+x*y)/d;},
    sol:x=>{const t=12-3*x*x; return t>=0?(-x+Math.sqrt(t))/2:NaN;}, solHTML:'x² + xy + y² = 3',
    merk:'Divide by x — and a conic section appears.',
    steps:[
     {q:'Exactness test for M = 2x² + xy, N = x² + 2xy:', h:['∂(2x²+xy)/∂y = x; ∂(x²+2xy)/∂x = 2x + 2y.'],
      o:[
      ['M_y = x, N_x = 2x + 2y — NOT exact',1,'They disagree almost everywhere.'],
      ['M_y = 2x, N_x = 2x — exact',0,'∂(2x²+xy)/∂y = x; ∂(x²+2xy)/∂x = 2x + 2y.','konzept'],
      ['M_y = x, N_x = x — exact',0,'∂(x²+2xy)/∂x = 2x + 2y.','konzept']]},
     {q:'Compute (M_y − N_x)/N:', h:['The numerator factors as −(x + 2y).'],
      o:[
      ['(x − 2x − 2y)/(x² + 2xy) = −1/x — only x!',1,'The numerator factors as −(x + 2y) and cancels.'],
      ['+1/x',0,'M_y − N_x = x − (2x + 2y) = −(x + 2y) — negative.','vorzeichen'],
      ['−1/y',0,'Divide by N = x² + 2xy — the (x + 2y) cancels, leaving −1/x.','konzept']]},
     {q:'The integrating factor:', h:['e^(−ln x) = 1/x.'],
      o:[
      ['μ = e^(−∫dx/x) = 1/x',1,'This time a division — the reciprocal repair.'],
      ['μ = x',0,'That holds for +1/x — here the exponent is negative.','vorzeichen'],
      ['μ = x²',0,'e^(−ln x) = 1/x.','log']]},
     {q:'Multiply by 1/x: (2x + y) dx + (x + 2y) dy = 0. This is:', h:['A familiar potential form!'],
      o:[
      ['Exact — M_y = 1 = N_x, with F = x² + xy + y²',1,'A familiar tilted-elliptical potential.'],
      ['Still not exact',0,'∂(2x+y)/∂y = 1 = ∂(x+2y)/∂x ✓.','konzept'],
      ['Exact, with F = x² + y²',0,'Don’t forget the xy cross term.','konstante']]},
     {q:'Apply y(1) = 1:', h:['1 + 1 + 1 = C.'],
      o:[
      ['x² + xy + y² = 3',1,'1 + 1 + 1 = 3.'],
      ['x² + xy + y² = 1',0,'F(1,1) = 3.','anfangswert'],
      ['x² + xy + y² = 9',0,'Add: 1 + 1 + 1.','anfangswert']]}
    ],
    fact:'Divide by x, and the tangle becomes a tilted ellipse — the integrating factor didn’t just help, it revealed a hidden conic section.'}
  ]},

/* ===== CHAPTER 7 · THE REAL-WORLD REALMS ===== */

{ id:17, ch:7, name:'Newton’s Oven', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Another triple talent — and the equilibrium has a physical meaning: room temperature or terminal velocity. The physics is simply attraction to it.'},
  exercises:[
  { eqHTML:'dy/dx = −½(y − 20)', window:{xmin:-1,xmax:6,ymin:0,ymax:100}, x0:0, y0:90, xT:5,
    f:(x,y)=>-0.5*(y-20), sol:x=>20+70*Math.exp(-x/2), solHTML:'y = 20 + 70e<sup>−x/2</sup>',
    merk:'Cooling: the gap to the surroundings decays exponentially.',
    steps:[
     {q:'Coffee at 90° in a 20° room. Where is the equilibrium — the temperature the field flows toward?', h:['Newton’s law: the gap to the surroundings decays.'],
      o:[
      ['y = 20 — room temperature',1,'Newton’s law: the gap to the surroundings decays.'],
      ['y = 90',0,'That is the starting temperature, not the target.','anfangswert'],
      ['y = 0',0,'At y = 0: y′ = −½(−20) = 10 — flowing upward.','konzept']]},
     {q:'Separate:', h:['First subtract the 20.'],
      o:[
      ['dy/(y − 20) = −½ dx',1,'First subtract the 20: the denominator is (y − 20).'],
      ['dy/y = −½ dx',0,'The surrounding 20 must go first.','konstante'],
      ['dy/(20 − y) = −½ dx',0,'1/(20−y) = −1/(y−20) — flipping the denominator flips the sign too.','vorzeichen']]},
     {q:'Integrate:', h:['∫−½ dx = −x/2.'],
      o:[
      ['ln|y − 20| = −x/2 + C',1,'∫−½ dx = −x/2.'],
      ['ln|y − 20| = −x + C',0,'The ½ survives: ∫−½dx = −x/2.','konstante'],
      ['−1/(y − 20) = −x/2 + C',0,'It integrates to a logarithm.','log']]},
     {q:'Solve for y:', h:['Surroundings plus a decaying gap.'],
      o:[
      ['y = 20 + C·e<sup>−x/2</sup>',1,'Equilibrium plus a decaying gap.'],
      ['y = C·e<sup>−x/2</sup>',0,'Don’t forget the surroundings 20.','konstante'],
      ['y = 20 + C·e<sup>−x</sup>',0,'The ½ lives in the exponent.','konstante']]},
     {q:'Apply y(0) = 90:', h:['90 = 20 + C.'],
      o:[
      ['C = 70',1,'90 = 20 + C.'],
      ['C = 90',0,'First subtract the room temperature.','anfangswert'],
      ['C = 45',0,'90 − 20 = 70 — no halving.','potenzregel']]},
     {q:'After a long time (x → ∞) the coffee becomes:', h:['Exponentials never land.'],
      o:[
      ['Approaches 20° — without ever quite reaching it',1,'e^(−x/2) → 0, but never lands.'],
      ['Reaches exactly 20° in finite time',0,'Exponentials decay forever without landing.','konzept'],
      ['Keeps cooling below 20°',0,'The field pushes BACK toward 20 from below.','konzept']]}
    ],
    fact:'Newton’s law of cooling: the gap to room temperature decays exponentially. Your coffee is always 70·e^(−x/2) above 20°.'},

  { eqHTML:'dy/dx = −(y − 5)', window:{xmin:-0.5,xmax:4,ymin:0,ymax:45}, x0:0, y0:40, xT:3.5,
    f:(x,y)=>-(y-5), sol:x=>5+35*Math.exp(-x), solHTML:'y = 5 + 35e<sup>−x</sup>',
    merk:'Temperature and isotopes both forget exponentially.',
    steps:[
     {q:'Soup at 40° in a 5° refrigerator. The equilibrium is:', h:['Everything flows to the surroundings.'],
      o:[
      ['y = 5 — refrigerator temperature',1,'Everything flows to the ambient temperature.'],
      ['y = 40',0,'That is the start.','anfangswert'],
      ['y = 0',0,'At y = 0: y′ = 5 — flowing upward.','konzept']]},
     {q:'Separate:', h:['First subtract the 5.'],
      o:[
      ['dy/(y − 5) = −dx',1,'First subtract the 5.'],
      ['dy/y = −dx',0,'The surrounding 5 must go first.','konstante'],
      ['dy = −(y − 5) dx',0,'Still mixed — divide by (y − 5).','konzept']]},
     {q:'Integrate and solve:', h:['Logarithm, then exponentiate.'],
      o:[
      ['ln|y − 5| = −x + C → y = 5 + C·e⁻ˣ',1,'Logarithm, then exponentiate.'],
      ['ln|y − 5| = x + C',0,'∫−dx = −x.','vorzeichen'],
      ['y = 5 + C·e⁻⁵ˣ',0,'The rate is 1, not 5.','konstante']]},
     {q:'Apply y(0) = 40:', h:['40 = 5 + C.'],
      o:[
      ['C = 35',1,'40 = 5 + C.'],
      ['C = 40',0,'First subtract the refrigerator temperature.','anfangswert'],
      ['C = 8',0,'40 − 5 = 35.','potenzregel']]},
     {q:'Per unit of time, the gap to 5° is multiplied by:', h:['e⁻¹ ≈ 0.37.'],
      o:[
      ['1/e ≈ 0.37',1,'e⁻ˣ — about 63 % of the gap disappears per unit of time.'],
      ['½',0,'That is half-life thinking — here it is e⁻¹ per unit.','konzept'],
      ['e ≈ 2.72',0,'The gap SHRINKS.','vorzeichen']]}
    ],
    fact:'The same mathematics as radioactive decay — temperature gaps and isotopes both forget exponentially.'},

  { eqHTML:'dy/dx = (60 − y)/2', window:{xmin:-0.5,xmax:5,ymin:0,ymax:70}, x0:0, y0:10, xT:4,
    f:(x,y)=>(60-y)/2, sol:x=>60-50*Math.exp(-x/2), solHTML:'y = 60 − 50e<sup>−x/2</sup>',
    merk:'Warming is cooling with a negative gap.',
    steps:[
     {q:'A cold drink at 10° in a 60° room. Rewrite in “gap” form:', h:['(60 − y)/2 = −(y − 60)/2.'],
      o:[
      ['y′ = −½(y − 60)',1,'(60 − y)/2 = −(y − 60)/2 — warming is cooling in reverse.'],
      ['y′ = ½(y − 60)',0,'(60−y)/2 = −(y−60)/2 — mind the sign.','vorzeichen'],
      ['y′ = ½(y + 60)',0,'The gap is (y − 60), with a minus.','konzept']]},
     {q:'The equilibrium is:', h:['Where does the field flow?'],
      o:[
      ['y = 60 — the room',1,'The field flows to the ambient temperature.'],
      ['y = 10',0,'That is the start.','anfangswert'],
      ['y = 30',0,'At y = 30: y′ = 15 — still flowing upward.','konzept']]},
     {q:'Solve (separate, integrate, exponentiate):', h:['Same recipe as cooling.'],
      o:[
      ['y = 60 + C·e<sup>−x/2</sup>',1,'The same formula as cooling.'],
      ['y = 60 + C·e<sup>x/2</sup>',0,'Warming too means: the gap DECAYS.','vorzeichen'],
      ['y = C·e<sup>−x/2</sup>',0,'Don’t forget the surroundings 60.','konstante']]},
     {q:'Apply y(0) = 10:', h:['10 = 60 + C.'],
      o:[
      ['C = −50 — negative, because we start BELOW the equilibrium',1,'10 = 60 + C → C = −50.'],
      ['C = 50',0,'10 = 60 + C → C = −50.','vorzeichen'],
      ['C = 10',0,'First subtract the 60.','anfangswert']]},
     {q:'The solution rises toward 60. Does it ever overshoot?', h:['First order cannot oscillate.'],
      o:[
      ['Never — exponential approach without overshoot',1,'First-order equations cannot oscillate.'],
      ['Once, then settle',0,'Overshoot would need a second derivative — we only have y′.','konzept'],
      ['Forever, oscillating',0,'Oscillation is a second-order phenomenon.','konzept']]}
    ],
    fact:'Warming is just cooling with a negative gap: y = 60 − 50e^(−x/2) climbs the same exponential curve, mirrored.'},

  { eqHTML:'dv/dx = 10 − v', window:{xmin:-0.5,xmax:5,ymin:0,ymax:12}, x0:0, y0:0, xT:4,
    f:(x,y)=>10-y, sol:x=>10*(1-Math.exp(-x)), solHTML:'v = 10(1 − e<sup>−x</sup>)',
    merk:'Terminal velocity = a stable equilibrium with a dramatic name.',
    steps:[
     {q:'A skydiver: gravity pulls at 10 m/s², air resistance pushes back with v. The equilibrium has a famous name:', h:['Where do gravity and resistance balance?'],
      o:[
      ['Terminal velocity — v = 10',1,'Where gravity and resistance balance.'],
      ['Escape velocity',0,'Nothing escapes here — the field converges.','konzept'],
      ['The equilibrium is 0',0,'At v = 0: v′ = 10 — falling hard.','konzept']]},
     {q:'Separate:', h:['The whole term (10 − v) divides the left side.'],
      o:[
      ['dv/(10 − v) = dx',1,'The whole term (10 − v) divides the left side.'],
      ['dv/v = dx',0,'The denominator is (10 − v).','konzept'],
      ['dv = (10 − v) dx',0,'Still mixed.','konzept']]},
     {q:'Integrate:', h:['u = 10 − v brings the chain rule minus.'],
      o:[
      ['−ln|10 − v| = x + C',1,'u = 10 − v brings the chain rule minus.'],
      ['ln|10 − v| = x + C',0,'The minus from du is missing.','vorzeichen'],
      ['1/(10 − v) = x + C',0,'It is a logarithm.','log']]},
     {q:'Solve for v:', h:['10 − v = Ce⁻ˣ.'],
      o:[
      ['v = 10 − C·e⁻ˣ',1,'Exponentiate: 10 − v = C·e⁻ˣ.'],
      ['v = 10 + C·e⁻ˣ',0,'10 − v = Ce⁻ˣ → v = 10 − Ce⁻ˣ.','vorzeichen'],
      ['v = C·e⁻ˣ',0,'Don’t forget the terminal velocity 10.','konstante']]},
     {q:'Apply v(0) = 0:', h:['0 = 10 − C.'],
      o:[
      ['C = 10 — so v = 10(1 − e⁻ˣ)',1,'0 = 10 − C → C = 10.'],
      ['C = 0',0,'0 = 10 − C → C = 10.','anfangswert'],
      ['C = 10 — so v = 10e⁻ˣ',0,'v = 10 − 10e⁻ˣ — the gap to 10 decays.','vorzeichen']]}
    ],
    fact:'Terminal velocity is just a stable equilibrium with a dramatic name: gravity and air resistance agree on 10 m/s.'}
  ]},

{ id:25, ch:7, name:'The Applied Archipelago', tier:'A-Level',
  diag:{correct:['separable','autonomous','linear'],
    why:'Triple-gifted, every one — tanks, circuits and isotopes all run on the same engine.'},
  exercises:[
  { eqHTML:'dA/dx = 1 − A/10', window:{xmin:-1,xmax:22,ymin:-1,ymax:11.5}, x0:0, y0:0, xT:20,
    f:(x,y)=>1-y/10, sol:x=>10*(1-Math.exp(-x/10)), solHTML:'A = 10(1 − e<sup>−x/10</sup>)',
    merk:'Mixing: dA/dt = inflow − outflow. Model first, then solve.',
    steps:[
     {q:'A 50-L tank: 5 L/min flow IN carrying 0.2 kg/L of salt; 5 L/min drain out, well mixed. Set up the ODE:', h:['Inflow: 5·0.2. Outflow: 5·(A/50).'],
      o:[
      ['dA/dx = 1 − A/10',1,'Inflow 5·0.2 = 1 kg/min; outflow 5·(A/50) = A/10 kg/min.'],
      ['dA/dx = 1 − A/5',0,'The outflow concentration is A/50, times 5 L/min → A/10.','konzept'],
      ['dA/dx = 5 − A/10',0,'Inflow is 5 × 0.2 = 1 kg/min, not 5.','konstante']]},
     {q:'The equilibrium — the steady-state salt amount:', h:['Set 1 − A/10 = 0.'],
      o:[
      ['A = 10 kg',1,'1 − A/10 = 0. The tank saturates at 10.'],
      ['A = 5 kg',0,'Set 1 − A/10 = 0 → A = 10.','anfangswert'],
      ['A = 50 kg',0,'50 is the volume, not the salt load.','konzept']]},
     {q:'Solve (it is linear — or separate):', h:['Equilibrium plus a decaying gap.'],
      o:[
      ['A = 10 + C·e<sup>−x/10</sup>',1,'Equilibrium plus a decaying gap.'],
      ['A = 10 + C·e<sup>−10x</sup>',0,'The rate is 1/10 — the exponent is −x/10.','konstante'],
      ['A = C·e<sup>−x/10</sup>',0,'Don’t forget the equilibrium 10.','konstante']]},
     {q:'Apply A(0) = 0 (pure water at the start):', h:['0 = 10 + C.'],
      o:[
      ['C = −10 — A = 10(1 − e<sup>−x/10</sup>)',1,'Starting empty means a NEGATIVE gap.'],
      ['C = 10',0,'0 = 10 + C → C = −10.','vorzeichen'],
      ['C = 0',0,'Then A ≡ 10 — but the tank starts pure.','anfangswert']]},
     {q:'After a very long time:', h:['The gap decays forever.'],
      o:[
      ['A approaches 10 kg, without ever quite arriving',1,'The gap 10e^(−x/10) decays forever.'],
      ['A reaches exactly 10 kg',0,'Exponentials never land.','konzept'],
      ['A grows beyond 10',0,'Above 10 the field points down.','konzept']]}
    ],
    fact:'The tank trails its equilibrium forever by 10e^(−x/10) kg — the same exponential gap as cooling coffee and falling skydivers. One equation, many costumes.'},

  { eqHTML:'dv/dx = (12 − v)/2', window:{xmin:-0.5,xmax:7,ymin:-1,ymax:13.5}, x0:0, y0:0, xT:6,
    f:(x,y)=>(12-y)/2, sol:x=>12*(1-Math.exp(-x/2)), solHTML:'v = 12(1 − e<sup>−x/2</sup>)',
    merk:'RC circuit: the gap decays like e^(−x/RC).',
    steps:[
     {q:'A capacitor charges through a resistor from a 12-V source (time constant RC = 2). The ODE:', h:['The gap to the source decays at rate 1/RC.'],
      o:[
      ['dv/dx = (12 − v)/2',1,'The gap to the source decays at rate 1/RC.'],
      ['dv/dx = 12 − v/2',0,'The WHOLE gap (12 − v) gets divided by 2.','konzept'],
      ['dv/dx = (v − 12)/2',0,'Charging CLOSES the gap — the sign runs toward 12.','vorzeichen']]},
     {q:'The equilibrium:', h:['Set (12 − v)/2 = 0.'],
      o:[
      ['v = 12 — the source voltage',1,'The capacitor can never exceed what feeds it.'],
      ['v = 6',0,'Set (12 − v)/2 = 0 → v = 12.','anfangswert'],
      ['v = 0',0,'At v = 0 the field points UP — charging.','konzept']]},
     {q:'Solve with v(0) = 0:', h:['C = −12 in v = 12 + Ce^(−x/2).'],
      o:[
      ['v = 12(1 − e<sup>−x/2</sup>)',1,'C = −12 in v = 12 + Ce^(−x/2).'],
      ['v = 12(1 − e<sup>−2x</sup>)',0,'The time constant is 2 → exponent −x/2.','konstante'],
      ['v = 12e<sup>−x/2</sup>',0,'That decays from 12 — we start at 0 and rise.','konzept']]},
     {q:'After one time constant (x = 2) the gap to 12 has shrunk to:', h:['e⁻¹ ≈ 37 %.'],
      o:[
      ['e⁻¹ ≈ 37 % of its original size',1,'About 63 % charged — the classic rule of thumb.'],
      ['50 %',0,'Exponential, not halving: the factor is e⁻¹.','konzept'],
      ['e⁻¹ ≈ 63 %',0,'Almost — 63 % of the gap is GONE, 37 % REMAINS.','konzept']]},
     {q:'Does the voltage ever overshoot 12?', h:['First-order systems approach monotonically.'],
      o:[
      ['Never — first-order systems approach monotonically',1,'No inertia, no overshoot.'],
      ['Once, then settle',0,'Overshoot would need a second derivative — a first-order circuit has none.','konzept'],
      ['Forever, ringing',0,'That would be an LC circuit — add an inductor first!','konzept']]}
    ],
    fact:'Charging a capacitor is cooling coffee in reverse: the gap to the target always decays like e^(−x/RC). One time constant = 63 % of the way.'},

  { eqHTML:'dy/dx = −(ln2/10)·y', window:{xmin:-1,xmax:42,ymin:-0.1,ymax:1.15}, x0:0, y0:1, xT:20,
    f:(x,y)=>-(Math.LN2/10)*y, sol:x=>Math.pow(2,-x/10), solHTML:'y = 2<sup>−x/10</sup>',
    merk:'Half-life T ⇒ k = ln2/T.',
    steps:[
     {q:'An isotope has a half-life of 10 (centuries): y(10) = ½. With y = Ce^(kx) and y(0) = 1, find k:', h:['e^(10k) = ½ → take logarithms.'],
      o:[
      ['k = −ln2/10 ≈ −0.069',1,'e^(10k) = ½ → 10k = −ln 2.'],
      ['k = −ln10/2',0,'Take logarithms of BOTH sides: 10k = −ln 2.','log'],
      ['k = −10 ln2',0,'Divide by 10: k = −ln2/10.','konstante']]},
     {q:'So the ODE reads:', h:['y′ = ky.'],
      o:[
      ['dy/dx = −(ln2/10)·y',1,'A gentle decay rate ≈ 0.069 per century.'],
      ['dy/dx = −(ln10/2)·y',0,'k = −ln2/10 from the half-life.','anfangswert'],
      ['dy/dx = −10·ln2·y',0,'That is 100× too fast.','konstante']]},
     {q:'The solution:', h:['Every 10 units, y halves.'],
      o:[
      ['y = 2<sup>−x/10</sup>',1,'Every 10 units y halves — written as a power of two.'],
      ['y = e<sup>−10x</sup>',0,'The rate is ln2/10 ≈ 0.069, not 10.','anfangswert'],
      ['y = 10<sup>−x/2</sup>',0,'Halving means base 2, exponent −x/10.','konzept']]},
     {q:'A sample with ¼ of the isotope is how old?', h:['¼ = (½)².'],
      o:[
      ['x = 20 — two half-lives',1,'¼ = (½)².'],
      ['x = 10',0,'One half-life leaves ½, not ¼.','konzept'],
      ['x = 40',0,'Four half-lives would leave 1/16.','konzept']]},
     {q:'Compared to y′ = −y (k = −1), this isotope decays:', h:['1/0.069 ≈ 14.5.'],
      o:[
      ['~14× slower',1,'1/0.069 ≈ 14.5.'],
      ['At the same rate',0,'k ≈ 0.069 vs. 1 — far gentler.','konzept'],
      ['Faster',0,'Small |k| means slower decay.','konzept']]}
    ],
    fact:'Half-life 10, k = ln2/10 ≈ 0.069: after 20 centuries a quarter remains, after 40 only 6 %. Archaeology is just logarithms.'}
  ]},

/* ===== CHAPTER 8 · THE PHASE PLANES ===== */

{ id:20, ch:8, name:'The Oscillator Abyss', vec:true, tier:'University',
  diag:{correct:['secondorder'],
    why:'y″ appears — linear second order. Convert to a system and enter the phase plane: horizontal = y, vertical = y′.'},
  exercises:[
  { eqHTML:'y″ = −y', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-1.5,xmax:1.5,ymin:-1.5,ymax:1.5}, x0:1, y0:0, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.28,
    f:(x,y)=>[y,-x], solHTML:'y = cos x',
    merk:'y″ = −y: in the (y, y′) plane every orbit is a circle.',
    steps:[
     {q:'Convert to a first-order system: set v = y′. Then:', h:['y″ = v′.'],
      o:[
      ['y′ = v, v′ = −y',1,'y″ = v′ and the equation says y″ = −y.'],
      ['y′ = −v, v′ = y',0,'y″ = v′ = −y — keep the minus with y.','vorzeichen'],
      ['y′ = y, v′ = −v',0,'v is the DERIVATIVE of y, not a copy.','konzept']]},
     {q:'Find the equilibria of the system:', h:['Set both components to zero.'],
      o:[
      ['Only (0, 0) — the origin',1,'Set both v and −y to zero.'],
      ['(1, 0) and (0, 1)',0,'At (1,0): v′ = −1 — in motion.','konzept'],
      ['Everywhere on the v-axis',0,'v′ = −y = 0 requires y = 0, AND y′ = v = 0.','konzept']]},
     {q:'Characteristic equation of y″ + y = 0:', h:['Move −y across: +y.'],
      o:[
      ['r² + 1 = 0',1,'Move −y across: y″ + y = 0.'],
      ['r² − 1 = 0',0,'That would be y″ = y.','vorzeichen'],
      ['r + 1 = 0',0,'y″ contributes r².','konzept']]},
     {q:'The roots are r = ±i. The general solution is:', h:['Purely imaginary roots → oscillation.'],
      o:[
      ['y = C₁cos x + C₂sin x',1,'Purely imaginary roots → oscillation.'],
      ['y = C₁eˣ + C₂e⁻ˣ',0,'Those are the REAL roots (r = ±1).','konzept'],
      ['y = C₁ + C₂x',0,'That is the double-root case r = 0.','konzept']]},
     {q:'Apply y(0) = 1, y′(0) = 0:', h:['1 = C₁; y′(0) = C₂.'],
      o:[
      ['y = cos x',1,'1 = C₁; y′ = −C₁sin + C₂cos → 0 = C₂.'],
      ['y = sin x',0,'sin 0 = 0 ≠ 1.','anfangswert'],
      ['y = cos x + sin x',0,'y′(0) = 1 ≠ 0.','anfangswert']]},
     {q:'In the phase plane (horizontal y, vertical y′) this solution draws:', h:['First motion: v = −sin x < 0.'],
      o:[
      ['A circle — clockwise',1,'From (1,0) the velocity first dips: v = −sin x < 0.'],
      ['A circle — counterclockwise',0,'Check the first motion: v becomes negative — downward on screen.','konzept'],
      ['An inward spiral',0,'No damping — the energy never dies.','konzept']]}
    ],
    fact:'y″ = −y is the perfect spring: in the (y, y′) plane every orbit is a circle — an eternal trade between position and velocity.'},

  { eqHTML:'y″ + 2y′ + y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.3,xmax:1.2,ymin:-0.55,ymax:1.2}, x0:1, y0:0, tGoal:3, tFull:6, goalR:0.16,
    f:(x,y)=>[y,-2*y-x], solHTML:'y = (1 + x)e<sup>−x</sup>',
    merk:'Double root ⇒ the extra factor x.',
    steps:[
     {q:'Characteristic equation:', h:['y″ → r², 2y′ → 2r, y → 1.'],
      o:[
      ['r² + 2r + 1 = 0',1,'y″ → r², 2y′ → 2r, y → 1.'],
      ['r² + 2r = 0',0,'The y-term contributes +1.','konstante'],
      ['r² + r + 1 = 0',0,'The y′ coefficient is 2.','konstante']]},
     {q:'Factor:', h:['A perfect square.'],
      o:[
      ['(r + 1)² = 0 — a double real root r = −1',1,'A perfect square.'],
      ['(r + 2)(r − 1) = 0',0,'Multiplied out: r² + r − 2 ≠ r² + 2r + 1.','konzept'],
      ['r = ±i',0,'That would be no damping — but we have a 2y′ term.','konzept']]},
     {q:'Double root: the general solution is:', h:['The double root forces the extra x.'],
      o:[
      ['y = (C₁ + C₂x)e⁻ˣ',1,'The double root forces the extra x.'],
      ['y = C₁e⁻ˣ + C₂eˣ',0,'Only for distinct roots.','konzept'],
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',0,'Those are complex roots.','konzept']]},
     {q:'Apply y(0) = 1, y′(0) = 0:', h:['y(0) = C₁; y′(0) = C₂ − C₁.'],
      o:[
      ['C₁ = 1, C₂ = 1 — y = (1 + x)e⁻ˣ',1,'y(0) = C₁ = 1; y′(0) = C₂ − C₁ = 0 → C₂ = 1.'],
      ['C₁ = 1, C₂ = 0',0,'y′(0) = C₂ − C₁ = 0 forces C₂ = 1.','anfangswert'],
      ['C₁ = 0, C₂ = 1',0,'y(0) = C₁ = 1.','anfangswert']]},
     {q:'This is critical damping — the mass:', h:['The Goldilocks zone of damping.'],
      o:[
      ['Returns to rest as fast as possible, without oscillating',1,'The Goldilocks zone of damping.'],
      ['Oscillates around 0',0,'No complex roots — no oscillation.','konzept'],
      ['Overshoots once',0,'(1+x)e⁻ˣ > 0 for x > −1 — it never crosses zero.','konzept']]}
    ],
    fact:'Critical damping: the double root r = −1 shows up as the extra x in (1+x)e⁻ˣ — the fastest dead stop nature allows.'},

  { eqHTML:'y″ = y', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.6,xmax:2.8,ymin:-0.6,ymax:2.8}, x0:1, y0:0, tGoal:1, tFull:1.6, goalR:0.3,
    f:(x,y)=>[y,x], solHTML:'y = cosh x',
    merk:'Flip the sign: circles become hyperbolas — the saddle.',
    steps:[
     {q:'Convert to a system (v = y′):', h:['y″ = v′ = y.'],
      o:[
      ['y′ = v, v′ = y',1,'y″ = v′ = y.'],
      ['y′ = −v, v′ = −y',0,'The equation says y″ = +y.','vorzeichen'],
      ['y′ = y, v′ = v',0,'v is the derivative of y.','konzept']]},
     {q:'Characteristic equation and roots:', h:['r² − 1 = 0.'],
      o:[
      ['r² − 1 = 0 → r = ±1 — real, opposite signs',1,'A saddle is born.'],
      ['r² + 1 = 0 → r = ±i',0,'That is y″ = −y.','vorzeichen'],
      ['r² − 2r + 1 = 0 → r = 1 double',0,'There is no y′ term here.','konzept']]},
     {q:'General solution:', h:['Distinct real roots.'],
      o:[
      ['y = C₁eˣ + C₂e⁻ˣ',1,'Distinct real roots.'],
      ['y = (C₁ + C₂x)eˣ',0,'That would be a double root.','konzept'],
      ['y = C₁cos x + C₂sin x',0,'Those are imaginary roots.','konzept']]},
     {q:'Apply y(0) = 1, y′(0) = 0:', h:['C₁ + C₂ = 1 and C₁ − C₂ = 0.'],
      o:[
      ['C₁ = C₂ = ½ — y = ½(eˣ + e⁻ˣ) = cosh x',1,'C₁ + C₂ = 1 and C₁ − C₂ = 0.'],
      ['y = sinh x',0,'sinh 0 = 0 ≠ 1.','anfangswert'],
      ['y = eˣ',0,'y′(0) = 1 ≠ 0.','anfangswert']]},
     {q:'In the phase plane the orbit is y² − v² = 1:', h:['Saddle signature.'],
      o:[
      ['A hyperbola — the hallmark of a saddle',1,'Flip the sign of y″ = −y and the circles burst into hyperbolas.'],
      ['A circle',0,'Circles belong to y″ = −y.','konzept'],
      ['A spiral',0,'There is no damping term.','konzept']]}
    ],
    fact:'y″ = y is the flipped spring: the phase-plane circles of y″ = −y become hyperbolas — the saddle, origin of all instability.'}
  ]},

{ id:31, ch:8, name:'The Overdamped', vec:true, tier:'University',
  diag:{correct:['secondorder'],
    why:'y″ with strong damping — two distinct negative real roots. The third damping case besides critical and underdamped.'},
  exercises:[
  { eqHTML:'y″ + 3y′ + 2y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.2,xmax:1.1,ymin:-0.5,ymax:1.1}, x0:1, y0:0, tGoal:3, tFull:4, goalR:0.18,
    f:(x,y)=>[y,-2*x-3*y], solHTML:'y = 2e<sup>−x</sup> − e<sup>−2x</sup>',
    merk:'Overdamped: two real negative roots — slower than critical!',
    steps:[
     {q:'Characteristic equation:', h:['r² + 3r + 2 = 0.'],
      o:[
      ['r² + 3r + 2 = 0',1,'y″ → r², 3y′ → 3r, 2y → 2.'],
      ['r² + 3r = 0',0,'The y-term contributes +2.','konstante'],
      ['r² + 2r + 3 = 0',0,'The y′ coefficient is 3.','konstante']]},
     {q:'Factor and find the roots:', h:['(r+1)(r+2).'],
      o:[
      ['(r + 1)(r + 2) = 0 → r = −1 and r = −2',1,'Two distinct real negative roots: OVERdamped.'],
      ['(r + 3)² = 0 → r = −3 double',0,'That would be critical damping.','konzept'],
      ['r = (−3 ± i)/2',0,'The discriminant 9 − 8 = 1 > 0 — real roots.','konzept']]},
     {q:'The general solution is:', h:['Two distinct real roots.'],
      o:[
      ['y = C₁e⁻ˣ + C₂e⁻²ˣ',1,'Two distinct real roots.'],
      ['y = (C₁ + C₂x)e⁻ˣ',0,'That would be the double root.','konzept'],
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',0,'Those would be complex roots.','konzept']]},
     {q:'Apply y(0) = 1, y′(0) = 0:', h:['C₁ + C₂ = 1; −C₁ − 2C₂ = 0.'],
      o:[
      ['C₁ = 2, C₂ = −1 — y = 2e⁻ˣ − e⁻²ˣ',1,'C₁ + C₂ = 1 and −C₁ − 2C₂ = 0 → C₁ = 2, C₂ = −1.'],
      ['C₁ = 1, C₂ = 0',0,'Then y′(0) = −1 ≠ 0.','anfangswert'],
      ['C₁ = ½, C₂ = ½',0,'Check y′(0): −½ − 1 = −1.5 ≠ 0.','anfangswert']]},
     {q:'Compared to the critically damped (1+x)e⁻ˣ, this solution returns …', h:['The e⁻²ˣ term dies fast, the e⁻ˣ term lingers.'],
      o:[
      ['More slowly — the e⁻ˣ term dominates the tail',1,'Overdamping is paradoxically SLOWER than critical damping: the e⁻ˣ remnant lingers.'],
      ['Faster',0,'The slowest term e⁻ˣ sets the final pace.','konzept'],
      ['Oscillating',0,'Real roots — no oscillation.','konzept']]}
    ],
    fact:'Overdamping: two real negative roots, and the solution returns MORE SLOWLY than critical damping — too much damping also slows the return.'}
  ]},

{ id:21, ch:8, name:'The Ecological Expanse', vec:true, tier:'University',
  diag:{correct:['system'],
    why:'Two unknowns evolving together — a system. Welcome to the phase plane of predator and prey.'},
  exercises:[
  { eqHTML:'x′ = x(1 − y), y′ = y(x − 1)', icHTML:'x(0) = 2, y(0) = ½',
    window:{xmin:-0.2,xmax:3.2,ymin:-0.2,ymax:3.2}, x0:2, y0:0.5, tGoal:2, goalR:0.35,
    f:(x,y)=>[x*(1-y), y*(x-1)], solHTML:'closed orbit around (1, 1)',
    merk:'Lotka–Volterra: closed orbits, an eternal cycle.',
    steps:[
     {q:'Find the equilibria (both x′ = 0 AND y′ = 0):', h:['x′ = 0 on x = 0 or y = 1; y′ = 0 on y = 0 or x = 1.'],
      o:[
      ['(0, 0) and (1, 1)',1,'x′ = 0 on x = 0 or y = 1; y′ = 0 on y = 0 or x = 1.'],
      ['Only (1, 1)',0,'(0,0) works too — both populations extinct.','konzept'],
      ['Only (0, 0)',0,'(1,1) works too — the coexistence point.','konzept']]},
     {q:'The x-nullclines (where x′ = 0) are the lines:', h:['Where does the prey stop changing?'],
      o:[
      ['x = 0 and y = 1',1,'The prey stops changing on these lines.'],
      ['x = 1 and y = 0',0,'Those are the PREDATOR nullclines.','konzept'],
      ['x = y',0,'Not a nullcline of this system.','konzept']]},
     {q:'Start at (2, ½): prey x = 2, predators y = ½. Where does the state move?', h:['Compute x′ and y′ at the starting point.'],
      o:[
      ['Right and upward — prey grows (few predators), predators grow (plenty of food)',1,'x′ = 2(½) = 1 > 0 and y′ = ½(1) = ½ > 0.'],
      ['Left and downward',0,'Both derivatives are positive at (2, ½).','vorzeichen'],
      ['Straight up',0,'x′ = 1 — the prey grows too.','konzept']]},
     {q:'The orbits of Lotka–Volterra are:', h:['Is there damping?'],
      o:[
      ['Closed loops around (1, 1) — populations cycle forever',1,'No species wins: the eternal dance.'],
      ['Spirals into (1, 1)',0,'No damping term — the cycle never decays.','konzept'],
      ['Outbreaks to infinity',0,'The invariant x + y − ln x − ln y traps every orbit.','konzept']]}
    ],
    fact:'Lotka–Volterra: lynxes and hares, predators and prey — closed orbits mean: the cycle repeats forever, driven by nothing.'},

  { eqHTML:'x′ = x(1 − y), y′ = y(x − 1)', icHTML:'x(0) = 1.5, y(0) = 1.8',
    window:{xmin:-0.2,xmax:3.2,ymin:-0.2,ymax:3.2}, x0:1.5, y0:1.8, tGoal:2, goalR:0.35,
    f:(x,y)=>[x*(1-y), y*(x-1)], solHTML:'closed orbit around (1, 1)',
    merk:'Conserved quantity V = x + y − ln x − ln y.',
    steps:[
     {q:'This system has a conserved quantity. Check V = x + y − ln x − ln y:', h:['Expand: x′(1−1/x) + y′(1−1/y).'],
      o:[
      ['dV/dt = 0 — V is constant on every orbit',1,'x′(1−1/x) + y′(1−1/y) = (1−y)(x−1) + (x−1)(y−1) = 0. ✓'],
      ['dV/dt = 1',0,'Expand both terms — they cancel exactly.','konzept'],
      ['V exists only near (1,1)',0,'It is conserved on EVERY orbit in the positive quadrant.','konzept']]},
     {q:'Because V is conserved, the orbits are:', h:['Conserved quantity = level curves.'],
      o:[
      ['Level curves of V — closed loops around (1, 1)',1,'A conserved quantity traps the motion on a loop.'],
      ['Outward spirals',0,'Conservation forbids drift.','konzept'],
      ['Straight lines',0,'Level curves of V curve around the minimum at (1,1).','konzept']]},
     {q:'Start at (1.5, 1.8) — more predators than the prey can feed. What happens first?', h:['Check x′ at y = 1.8.'],
      o:[
      ['Prey shrinks (x′ < 0), predators follow downward later',1,'x′ = 1.5(1 − 1.8) < 0 — the feast ends.'],
      ['Prey keeps growing',0,'With y = 1.8 > 1 the prey is eaten faster than it reproduces.','konzept'],
      ['Predators die immediately',0,'y′ = 1.8(0.5) > 0 — plenty of food for now.','konzept']]},
     {q:'The point (0, 0) is what kind of equilibrium?', h:['The axes are the stable/unstable directions.'],
      o:[
      ['A saddle — extinct prey with surviving predators falls onto it; extinct predators let the prey explode',1,'The axes are the stable/unstable directions.'],
      ['A stable spiral',0,'Nothing spirals along the axes.','konzept'],
      ['A center',0,'Centers have closed loops around them — not here.','konzept']]}
    ],
    fact:'One conserved quantity, infinitely many closed orbits: the Lotka–Volterra invariant V = x + y − ln x − ln y is the energy of ecology.'}
  ]},

{ id:22, ch:8, name:'The Spiral Abyss', vec:true, tier:'University',
  diag:{correct:['secondorder'],
    why:'y″ appears — a damped second-order oscillator. Into the phase plane, where damping becomes a spiral.'},
  exercises:[
  { eqHTML:'y″ + 2y′ + 2y = 0', icHTML:'y(0) = 1, y′(0) = 0',
    window:{xmin:-0.35,xmax:1.15,ymin:-0.75,ymax:1.15}, x0:1, y0:0, tGoal:Math.PI, tFull:Math.PI*2, goalR:0.22,
    f:(x,y)=>[y,-2*x-2*y], solHTML:'y = e<sup>−x</sup>(cos x + sin x)',
    merk:'Complex roots α ± βi: e^αx times sine/cosine.',
    steps:[
     {q:'Characteristic equation of y″ + 2y′ + 2y = 0:', h:['r² + 2r + 2.'],
      o:[
      ['r² + 2r + 2 = 0',1,'y″ → r², 2y′ → 2r, 2y → 2.'],
      ['r² + 2r = 0',0,'The y-term contributes +2.','konstante'],
      ['r² + r + 2 = 0',0,'The y′ coefficient is 2.','konstante']]},
     {q:'Solve the quadratic (discriminant 4 − 8 = −4):', h:['(−2 ± 2i)/2.'],
      o:[
      ['r = −1 ± i',1,'(−2 ± 2i)/2 — complex roots with real part −1.'],
      ['r = 1 ± i',0,'−b/2 = −1 — the real part is negative.','vorzeichen'],
      ['r = −1 ± 2i',0,'√(−4) = 2i, and the 2 cancels: −1 ± i.','konstante']]},
     {q:'Complex roots α ± βi give which general solution?', h:['Real part into the exponent, imaginary part is the frequency.'],
      o:[
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',1,'Real part −1 into the exponential, imaginary part 1 is the frequency.'],
      ['y = eˣ(C₁cos x + C₂sin x)',0,'The real part −1 belongs in the exponent.','vorzeichen'],
      ['y = e⁻ˣ(C₁cos 2x + C₂sin 2x)',0,'The frequency is β = 1, not 2.','konstante']]},
     {q:'Apply y(0) = 1 and y′(0) = 0:', h:['y(0) = C₁; y′(0) = −C₁ + C₂.'],
      o:[
      ['C₁ = 1, C₂ = 1 — y = e⁻ˣ(cos x + sin x)',1,'y(0) = C₁ = 1; y′(0) = −C₁ + C₂ = 0 → C₂ = 1.'],
      ['C₁ = 1, C₂ = 0',0,'y′(0) = −C₁ + C₂ = 0 forces C₂ = 1.','anfangswert'],
      ['C₁ = 1, C₂ = −1',0,'y′(0) = −C₁ + C₂ — with C₂ = −1 that is −2 ≠ 0.','anfangswert']]},
     {q:'In the phase plane, complex roots with negative real part make the origin a:', h:['Rotation from ±i, attraction from −1.'],
      o:[
      ['Spiral sink — every orbit spirals inward',1,'Rotation from ±i, attraction from −1.'],
      ['Spiral source',0,'The real part is negative — inward, not outward.','vorzeichen'],
      ['Center',0,'A center would need real part exactly 0 — purely ±i.','konzept']]},
     {q:'After one full period 2π the amplitude of the oscillation is multiplied by …', h:['The envelope e⁻ˣ at 2π.'],
      o:[
      ['e⁻²π ≈ 0.002 — practically dead',1,'The envelope e⁻ˣ, evaluated at 2π.'],
      ['e⁻π ≈ 0.043',0,'That is the decay of half a period.','konzept'],
      ['½',0,'Exponential decay, not halving — the factor is e⁻²π.','konzept']]}
    ],
    fact:'Underdamped: the oscillator rings like a bell underwater — each full swing is e⁻²π ≈ 0.2 % of the last. In the phase plane: a spiral sink.'},

  { eqHTML:'y″ + 2y′ + 2y = 0', icHTML:'y(0) = 0, y′(0) = 1',
    window:{xmin:-0.15,xmax:0.45,ymin:-0.25,ymax:1.15}, x0:0, y0:1, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.16,
    f:(x,y)=>[y,-2*x-2*y], solHTML:'y = e<sup>−x</sup> sin x',
    merk:'Same spiral sink, different entry.',
    steps:[
     {q:'The characteristic roots are r = −1 ± i (same equation). The general solution is:', h:['Same family — the IC picks the member.'],
      o:[
      ['y = e⁻ˣ(C₁cos x + C₂sin x)',1,'Same family — the initial conditions pick the member.'],
      ['y = e⁻ˣ(C₁cos x − C₂sin x)',0,'Both trig terms ride the same e⁻ˣ.','vorzeichen'],
      ['y = C₁e⁻ˣ + C₂eˣ',0,'Those are real roots — ours are complex.','konzept']]},
     {q:'Apply y(0) = 0:', h:['cos 0 = 1.'],
      o:[
      ['C₁ = 0, so y = C₂e⁻ˣ sin x',1,'cos 0 = 1 kills the first term.'],
      ['C₂ = 0, so y = C₁e⁻ˣ cos x',0,'y(0) = C₁ — for 0, C₁ must vanish.','anfangswert'],
      ['C₁ = C₂',0,'Only C₁ is pinned by y(0) = 0.','konzept']]},
     {q:'Apply y′(0) = 1 (differentiate C₂e⁻ˣ sin x):', h:['y′ = C₂e⁻ˣ(cos x − sin x).'],
      o:[
      ['C₂ = 1 — y = e⁻ˣ sin x',1,'y′ = C₂e⁻ˣ(cos x − sin x), so y′(0) = C₂.'],
      ['C₂ = −1',0,'y′(0) = +C₂ — no minus.','vorzeichen'],
      ['C₂ = 0',0,'Then y ≡ 0, but y′(0) = 1.','anfangswert']]},
     {q:'The envelope of the oscillation:', h:['|sin x| ≤ 1.'],
      o:[
      ['y lives between −e⁻ˣ and e⁻ˣ',1,'|sin x| ≤ 1, so e⁻ˣ sin x is trapped by ±e⁻ˣ.'],
      ['y lives between −1 and 1',0,'The e⁻ˣ decay tightens the trap as x grows.','konzept'],
      ['y lives between ±eˣ',0,'Decay, not growth — the envelope shrinks.','vorzeichen']]},
     {q:'The first peak is at x = π/4, where y =', h:['e^(−π/4)·sin(π/4).'],
      o:[
      ['e<sup>−π/4</sup>·sin(π/4) ≈ 0.32',1,'The product of a dying exponential and a rising sine.'],
      ['1',0,'The envelope has already fallen below 1 at π/4.','anfangswert'],
      ['0.5',0,'e^(−π/4) ≈ 0.456, times √2/2 ≈ 0.707 — about 0.32.','potenzregel']]}
    ],
    fact:'Same spiral sink, different spot: every initial condition is a different entry onto the same inward spiral — the envelope e⁻ˣ rules them all.'}
  ]},

{ id:23, ch:8, name:'The Equilibrium Zoo', vec:true, tier:'University',
  diag:{correct:['system'],
    why:'Two unknowns, straight-line rules — a linear system. The eigenvalues decide the personality of the origin.'},
  exercises:[
  { eqHTML:'x′ = x, y′ = −2y', icHTML:'x(0) = 0.4, y(0) = 1.2',
    window:{xmin:-0.3,xmax:1.5,ymin:-0.3,ymax:1.6}, x0:0.4, y0:1.2, tGoal:1, tFull:1.4, goalR:0.15,
    f:(x,y)=>[x,-2*y], solHTML:'Orbit: x²y = 0.192',
    merk:'Saddle: in along the stable axis, out along the unstable one.',
    steps:[
     {q:'The system is diagonal — read off the eigenvalues:', h:['Read the diagonal.'],
      o:[
      ['λ = 1 and −2',1,'x′ = x grows (λ = 1), y′ = −2y decays (λ = −2).'],
      ['λ = 1 and 2',0,'y′ = −2y — the second eigenvalue is negative.','vorzeichen'],
      ['λ = −1 and −2',0,'x′ = +x — the first eigenvalue is positive.','vorzeichen']]},
     {q:'Eigenvalues with opposite signs make the origin a:', h:['One direction attracts, one repels.'],
      o:[
      ['Saddle',1,'One direction attracts, the other repels.'],
      ['Node sink',0,'A sink would need both eigenvalues negative.','konzept'],
      ['Spiral',0,'Spirals need complex eigenvalues — these are real.','konzept']]},
     {q:'Which axis is the STABLE direction (flow toward 0)?', h:['Negative eigenvalue = attraction.'],
      o:[
      ['The y-axis — λ = −2 pulls y to 0',1,'Solutions on the y-axis plunge into the origin.'],
      ['The x-axis',0,'There λ = 1 — the x-axis repels.','vorzeichen'],
      ['Both axes',0,'Only the y-axis has a negative eigenvalue.','konzept']]},
     {q:'Orbits conserve x²y (Check: d/dt(x²y) = 2x²y + x²(−2y) = 0). Through (0.4, 1.2):', h:['0.4² · 1.2.'],
      o:[
      ['x²y = 0.192',1,'0.16 × 1.2 — orbits are curves y = 0.192/x².'],
      ['x²y = 0.48',0,'That is xy — the invariant squares the x.','potenzregel'],
      ['xy² = 0.48',0,'Square the x, not the y: d/dt(x²y) = 0.','potenzregel']]},
     {q:'Predict your trace from (0.4, 1.2):', h:['The unstable direction wins in the long run.'],
      o:[
      ['x grows while y collapses — the orbit hugs the x-axis and escapes to the right',1,'The unstable direction wins in the long run.'],
      ['The orbit spirals into the origin',0,'Real eigenvalues — no rotation.','konzept'],
      ['The orbit approaches the y-axis',0,'The y-direction decays; the orbit leaves it.','konzept']]}
    ],
    fact:'A saddle: glide in along the stable axis, flung out along the unstable one. Orbits remember x²y = C forever.'},

  { eqHTML:'x′ = −x, y′ = −3y', icHTML:'x(0) = 1, y(0) = 1',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:1.3}, x0:1, y0:1, tGoal:2, tFull:3, goalR:0.15,
    f:(x,y)=>[-x,-3*y], solHTML:'Orbit: y = x³',
    merk:'Node: all orbits tangent to the SLOW direction.',
    steps:[
     {q:'Eigenvalues of x′ = −x, y′ = −3y:', h:['Both negative.'],
      o:[
      ['λ = −1 and −3',1,'Both negative — everything flows into the origin.'],
      ['λ = 1 and 3',0,'Both signs here are negative.','vorzeichen'],
      ['λ = −1 and 3',0,'y′ = −3y — both decay.','vorzeichen']]},
     {q:'Both eigenvalues negative → the origin is a:', h:['No rotation, everything inward.'],
      o:[
      ['Node sink',1,'No rotation (real roots), everything inward.'],
      ['Saddle',0,'A saddle needs opposite signs.','konzept'],
      ['Spiral sink',0,'Real eigenvalues cannot spiral.','konzept']]},
     {q:'As t → ∞ the orbits approach the origin tangent to which direction?', h:['The fast component dies first.'],
      o:[
      ['The x-axis — the SLOW direction (λ = −1)',1,'The fast component e⁻³ᵗ dies first; e⁻ᵗ lingers.'],
      ['The y-axis — the fast direction',0,'Fast decay vanishes quickly — orbits don’t hug it.','konzept'],
      ['No preferred direction',0,'The rates differ, so one dominates the approach.','konzept']]},
     {q:'Eliminate t (x = e⁻ᵗ, y = e⁻³ᵗ):', h:['(e⁻ᵗ)³ = e⁻³ᵗ.'],
      o:[
      ['y = x³',1,'(e⁻³ᵗ) = (e⁻ᵗ)³.'],
      ['y = 3x',0,'Cube, don’t multiply: e⁻³ᵗ = (e⁻ᵗ)³.','potenzregel'],
      ['y = x',0,'The rates differ — the orbit bends.','konzept']]},
     {q:'From (1, 1) the trace:', h:['y = x³ falls faster than x.'],
      o:[
      ['Curves into the origin, flattening onto the x-axis',1,'y = x³ dives faster than x.'],
      ['A straight line into the origin',0,'Only the axes themselves go straight in.','konzept'],
      ['Circles the origin',0,'No complex eigenvalues — no rotation.','konzept']]}
    ],
    fact:'Distinct negative eigenvalues make a node: every orbit slams into the origin tangent to the slow direction — the fast decay dies first.'},

  { eqHTML:'x′ = x − y, y′ = x + y', icHTML:'x(0) = 0.5, y(0) = 0',
    window:{xmin:-0.3,xmax:1.6,ymin:-0.3,ymax:1.6}, x0:0.5, y0:0, tGoal:1, tFull:1.3, goalR:0.16,
    f:(x,y)=>[x-y,x+y], solHTML:'Orbit: r = ½eᵗ, counterclockwise',
    merk:'Spiral source: rotation from the imaginary part, explosion from the positive real part.',
    steps:[
     {q:'The matrix [[1, −1], [1, 1]] has trace 2 and determinant 2. The eigenvalues are:', h:['λ² − 2λ + 2 = 0.'],
      o:[
      ['λ = 1 ± i',1,'λ² − 2λ + 2 = 0 → (2 ± √(−4))/2.'],
      ['λ = −1 ± i',0,'−trace/2 = +1 — the real part is positive.','vorzeichen'],
      ['λ = ±i',0,'Purely imaginary would need trace 0 — here it is 2.','konstante']]},
     {q:'Complex eigenvalues with POSITIVE real part make the origin a:', h:['Rotation plus explosion.'],
      o:[
      ['Spiral source',1,'Rotation from ±i, explosion from +1.'],
      ['Spiral sink',0,'Positive real part pushes outward.','vorzeichen'],
      ['Center',0,'A center would need real part 0.','konzept']]},
     {q:'Which way does the rotation turn? Evaluate the field at (1, 0):', h:['x′ = 1, y′ = 1.'],
      o:[
      ['(1, 1) — up and right: counterclockwise',1,'The field points “forward and around” the circle.'],
      ['(1, −1) — down and right: clockwise',0,'x′ = 1 − 0 = 1, y′ = 1 + 0 = 1 — both positive.','konzept'],
      ['(−1, 0) — purely left',0,'Compute: x′ = x − y = 1, y′ = x + y = 1.','konzept']]},
     {q:'The distance to the origin grows like:', h:['The real part drives the growth.'],
      o:[
      ['eᵗ — after one unit of time ×e ≈ 2.72',1,'The real part 1 drives the growth.'],
      ['t — linearly',0,'Complex eigenvalues mean exponential radius.','konzept'],
      ['It stays constant',0,'That would be a center — the real part is +1.','konzept']]},
     {q:'Predict your trace from (0.5, 0):', h:['Follow the arrows — out and around.'],
      o:[
      ['Spirals outward, counterclockwise',1,'Follow the arrows — out and around.'],
      ['Spirals inward',0,'The real part is positive — outward.','vorzeichen'],
      ['Escapes straight along the x-axis',0,'There are no real eigenvectors — nothing goes straight.','konzept']]}
    ],
    fact:'Spiral source: rotation from the imaginary part, explosion from the positive real part. Run time backward and it becomes a spiral sink.'}
  ]},

{ id:24, ch:8, name:'The Competing Colonies', vec:true, tier:'University',
  diag:{correct:['system'],
    why:'Two competing species — a nonlinear system. Nullclines and equilibria tell the story.'},
  exercises:[
  { eqHTML:'x′ = x(2 − x − y/2), y′ = y(2 − x/2 − y)', icHTML:'x(0) = 0.3, y(0) = 0.8',
    window:{xmin:-0.2,xmax:2.3,ymin:-0.2,ymax:2.3}, x0:0.3, y0:0.8, tGoal:4, tFull:6, goalR:0.22,
    f:(x,y)=>[x*(2-x-y/2), y*(2-x/2-y)], solHTML:'orbit into the coexistence node (4/3, 4/3)',
    merk:'Self-limitation stabilizes coexistence.',
    steps:[
     {q:'Find ALL equilibria (x′ = 0 AND y′ = 0):', h:['The axes give three; the nullclines cross at (4/3, 4/3).'],
      o:[
      ['(0,0), (2,0), (0,2) and (4/3, 4/3)',1,'The axes give three; the nullclines 2x+y=4 and x+2y=4 cross at (4/3, 4/3).'],
      ['Only (0, 0) and (4/3, 4/3)',0,'(2,0) and (0,2) work too — one species alone at its capacity.','konzept'],
      ['Only (4/3, 4/3)',0,'Three more live on the axes.','konzept']]},
     {q:'The x-nullclines (where x′ = 0) are:', h:['x(2 − x − y/2) = 0.'],
      o:[
      ['x = 0 and 2x + y = 4',1,'x(2 − x − y/2) = 0.'],
      ['x = 0 and x + 2y = 4',0,'Those are the y-nullclines.','konzept'],
      ['y = 0 and x = 2',0,'y = 0 is a y-nullcline, and the slanted one is 2x + y = 4.','konzept']]},
     {q:'Each species limits ITSELF (coefficient 1) more than the other (½). The coexistence point (4/3, 4/3) is:', h:['Self-limitation damps the swings.'],
      o:[
      ['Stable — a true attractor',1,'Self-limitation damps the swings: orbits settle down.'],
      ['A saddle — one species wins',0,'Mutual limitation is weaker than self-limitation, so neither wins.','konzept'],
      ['A center — neutral cycles',0,'That is Lotka–Volterra; self-limitation here kills the cycles.','konzept']]},
     {q:'Start at (0.3, 0.8) — few of each — predict the future:', h:['The node attracts everything nearby.'],
      o:[
      ['Both grow and settle into coexistence at (4/3, 4/3)',1,'The node attracts everything nearby.'],
      ['x displaces y',0,'Neither can exclude the other here.','konzept'],
      ['Eternal cycles around (4/3, 4/3)',0,'Real eigenvalues — no cycles.','konzept']]},
     {q:'Compared to Lotka–Volterra, self-limitation turns the neutral center into:', h:['The −x² and −y² terms drain the “energy”.'],
      o:[
      ['A stable node — cycles die out',1,'The −x² and −y² terms drain the “energy”.'],
      ['A larger center',0,'Self-limitation is dissipative — it cannot sustain cycles.','konzept'],
      ['A source',0,'It attracts, it doesn’t repel.','konzept']]}
    ],
    fact:'Self-limitation stabilizes coexistence: because each species reins in itself (1) more than its rival (½), the coexistence node truly attracts — no more eternal cycles.'},

  { eqHTML:'x′ = x(2 − x − y/2), y′ = y(2 − x/2 − y)', icHTML:'x(0) = 1.8, y(0) = 0.3',
    window:{xmin:-0.2,xmax:2.3,ymin:-0.2,ymax:2.3}, x0:1.8, y0:0.3, tGoal:4, tFull:6, goalR:0.22,
    f:(x,y)=>[x*(2-x-y/2), y*(2-x/2-y)], solHTML:'orbit into the coexistence node (4/3, 4/3)',
    merk:'Read the nullclines like a map: between them the field points up-right.',
    steps:[
     {q:'At (1.8, 0.3): x′ = 1.8(2 − 1.8 − 0.15) = 0.09 — barely any motion. Why?', h:['2x + y = 3.9 ≈ 4.'],
      o:[
      ['x sits almost on its nullcline 2x + y = 4 (here 3.9)',1,'Self-limitation: x is near its solo capacity.'],
      ['x is near extinction',0,'x = 1.8 is large — it is self-displacement, not rarity.','konzept'],
      ['Predators ate them',0,'y = 0.3 is small — competition, not predation.','konzept']]},
     {q:'Meanwhile y′ = 0.3(2 − 0.9 − 0.3) = 0.24 — y grows freely. Why?', h:['x + 2y = 2.4 ≪ 4.'],
      o:[
      ['y is far from its nullcline x + 2y = 4 (here 2.4)',1,'Plenty of room for the y population.'],
      ['y has no nullcline',0,'Each species has one: x + 2y = 4.','konzept'],
      ['y limits itself less than x',0,'Both self-limit with coefficient 1 — it is the position that matters.','konzept']]},
     {q:'As y grows, the pair crosses the nullcline 2x + y = 4. Then x′ becomes:', h:['Crossing the nullcline flips the sign.'],
      o:[
      ['Negative — x is pushed below 2',1,'Displacement by y adds to x’s self-displacement.'],
      ['Positive — x escapes to infinity',0,'Beyond the nullcline the field pushes x down.','vorzeichen'],
      ['Forever zero — x freezes',0,'Only ON the nullcline is x′ = 0.','konzept']]},
     {q:'The end state of this story:', h:['The stable node wins.'],
      o:[
      ['Coexistence at (4/3, 4/3)',1,'The stable node wins — no species loses.'],
      ['x wins, y dies out',0,'(2, 0) is a saddle — not the destination from here.','konzept'],
      ['Oscillation forever',0,'Real eigenvalues — no cycles.','konzept']]}
    ],
    fact:'Read the nullclines like a map: between them the field points up-right; crossing one flips the sign of a component. The intersection is destiny.'}
  ]},

{ id:30, ch:8, name:'The Boundary Value Problem', vec:true, tier:'University',
  diag:{correct:['secondorder'],
    why:'y″ with conditions at TWO different points — a boundary value problem, not an initial value problem. The phase plane shows whether a solution exists.'},
  exercises:[
  { eqHTML:'y″ + y = 0', icHTML:'y(0) = 0, y(π/2) = 1',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:1.3}, x0:0, y0:1, tGoal:Math.PI/2, tFull:Math.PI*2, goalR:0.2,
    f:(x,y)=>[y,-x], solHTML:'y = sin x',
    merk:'BVP: two conditions at two points — the solution may or may not exist.',
    steps:[
     {q:'General solution of y″ + y = 0:', h:['Purely imaginary roots.'],
      o:[
      ['y = C₁cos x + C₂sin x',1,'Purely imaginary roots ±i → oscillation.'],
      ['y = C₁eˣ + C₂e⁻ˣ',0,'That would be y″ − y = 0.','vorzeichen'],
      ['y = C₁ + C₂x',0,'That would be y″ = 0.','konzept']]},
     {q:'First boundary condition y(0) = 0:', h:['cos 0 = 1, sin 0 = 0.'],
      o:[
      ['C₁ = 0 — so y = C₂ sin x',1,'cos 0 = 1 kills the first term.'],
      ['C₂ = 0',0,'y(0) = C₁ — for 0, C₁ must vanish.','anfangswert'],
      ['C₁ = C₂',0,'Only C₁ is fixed here.','konzept']]},
     {q:'Second boundary condition y(π/2) = 1:', h:['sin(π/2) = 1.'],
      o:[
      ['C₂ = 1 — y = sin x. The boundary value problem has EXACTLY one solution',1,'C₂·sin(π/2) = C₂ = 1.'],
      ['C₂ = 0 — no solution',0,'sin(π/2) = 1, so C₂ = 1 — a solution exists.','anfangswert'],
      ['Infinitely many solutions',0,'Both boundary conditions pin both constants.','konzept']]},
     {q:'In the phase plane the orbit starts at (y, y′) = (0, 1) and must, at x = π/2, …', h:['Where is the orbit after a quarter turn?'],
      o:[
      ['… arrive at (1, 0) — a quarter turn of the circle',1,'The circle covers exactly a quarter turn per π/2.'],
      ['… arrive at (0, −1)',0,'That would be a half turn.','konzept'],
      ['… return to the origin',0,'Circles never return to the origin.','konzept']]}
    ],
    fact:'Boundary value problem solved: y = sin x satisfies both edges. In the phase plane it is a quarter turn of the unit circle — the boundary condition picks the starting angle.'},

  { eqHTML:'y″ + y = 0', icHTML:'y(0) = 1, y(π) = −1',
    window:{xmin:-1.3,xmax:1.3,ymin:-1.3,ymax:1.3}, x0:1, y0:0, tGoal:Math.PI, tFull:Math.PI*2, goalR:0.2,
    f:(x,y)=>[y,-x], solHTML:'y = cos x',
    merk:'Same equation, different edges — different orbit.',
    steps:[
     {q:'First boundary condition y(0) = 1:', h:['cos 0 = 1.'],
      o:[
      ['C₁ = 1 — y = cos x + C₂ sin x',1,'cos 0 = 1: C₁ = 1.'],
      ['C₁ = 0',0,'y(0) = C₁ = 1.','anfangswert'],
      ['C₂ = 1',0,'C₂ is fixed only by the second boundary condition.','konzept']]},
     {q:'Second boundary condition y(π) = −1:', h:['cos π = −1, sin π = 0.'],
      o:[
      ['C₂ arbitrary? No — sin π = 0, so the condition is already satisfied: C₂ = 0 and y = cos x',1,'cos π = −1 ✓ and sin π = 0 — the condition demands nothing new: y = cos x.'],
      ['C₂ = 1',0,'sin π = 0 — the C₂ term vanishes at x = π.','anfangswert'],
      ['No solution',0,'cos π = −1 already satisfies the condition.','konzept']]},
     {q:'If the second boundary condition had instead been y(π) = 1:', h:['cos π = −1 ≠ 1.'],
      o:[
      ['No solution — cos π = −1 can never be +1',1,'Boundary value problems can fail: not every edge combination is satisfiable.'],
      ['Exactly one solution',0,'cos π = −1 ≠ +1 — the condition is unsatisfiable.','konzept'],
      ['Infinitely many',0,'Infinitely many solutions occur when the condition pins nothing — here it is impossible.','konzept']]},
     {q:'In the phase plane: start (1, 0), target after half a turn:', h:['Half a circle.'],
      o:[
      ['(−1, 0) — half a turn around the circle',1,'Half a turn of the unit circle: from (1,0) to (−1,0).'],
      ['(1, 0) — back at the start',0,'That would be a full turn.','konzept'],
      ['(0, −1)',0,'That would be a quarter turn.','konzept']]}
    ],
    fact:'Same equation, different edges: y = cos x instead of sin x. And a third edge combination, y(π) = 1, would have NO solution at all — boundary value problems are pickier than initial value problems.'}
  ]},

{ id:32, ch:8, name:'The Double Tank', vec:true, tier:'University',
  diag:{correct:['system'],
    why:'Two coupled tanks — a linear system. The eigenvalues −1 and −3 make the origin a node.'},
  exercises:[
  { eqHTML:'x′ = −2x + y, y′ = x − 2y', icHTML:'x(0) = 1, y(0) = 2',
    window:{xmin:-0.3,xmax:1.3,ymin:-0.3,ymax:2.3}, x0:1, y0:2, tGoal:2.5, tFull:4, goalR:0.18,
    f:(x,y)=>[-2*x+y, x-2*y], solHTML:'Orbit: 1.5e⁻ᵗ(1,1) − 0.5e⁻³ᵗ(1,−1)',
    merk:'Coupling: each tank feeds the other — a node sink.',
    steps:[
     {q:'Two tanks: salt migrates out of tank x at rate 2 into tank y, and back at rate 1. The model:', h:['Loss −2x, gain +y.'],
      o:[
      ['x′ = −2x + y, y′ = x − 2y',1,'Loss −2x, gain from the neighbor +y — symmetric.'],
      ['x′ = −2x − y, y′ = −x − 2y',0,'The inflow from the neighbor is positive, not negative.','vorzeichen'],
      ['x′ = 2x + y, y′ = x + 2y',0,'Salt LEAVES each tank — negative signs.','vorzeichen']]},
     {q:'The matrix [[−2, 1], [1, −2]] has eigenvalues:', h:['Trace −4, determinant 3 → λ² + 4λ + 3.'],
      o:[
      ['λ = −1 and λ = −3',1,'λ² + 4λ + 3 = (λ+1)(λ+3) — both negative: node sink.'],
      ['λ = 1 and λ = 3',0,'Both signs are negative.','vorzeichen'],
      ['λ = −1 ± i',0,'The discriminant 16 − 12 = 4 > 0 — real eigenvalues.','konzept']]},
     {q:'The eigenvectors are (1, 1) for λ = −1 and (1, −1) for λ = −3. Decompose the start (1, 2):', h:['a(1,1) + b(1,−1) = (1,2).'],
      o:[
      ['a = 1.5 and b = −0.5',1,'a + b = 1 and a − b = 2 → a = 1.5, b = −0.5.'],
      ['a = 1 and b = 1',0,'Check: (1+1, 1−1) = (2, 0) ≠ (1, 2).','anfangswert'],
      ['a = 2 and b = −1',0,'Check: (2−1, 2+1) = (1, 3) ≠ (1, 2).','anfangswert']]},
     {q:'The solution is therefore:', h:['Each eigenvector decays with its eigenvalue.'],
      o:[
      ['x(t) = 1.5e⁻ᵗ − 0.5e⁻³ᵗ, y(t) = 1.5e⁻ᵗ + 0.5e⁻³ᵗ',1,'1.5e⁻ᵗ(1,1) − 0.5e⁻³ᵗ(1,−1) — spelled out.'],
      ['x(t) = 1.5e⁻ᵗ + 0.5e⁻³ᵗ, y(t) = 1.5e⁻ᵗ − 0.5e⁻³ᵗ',0,'b = −0.5 — the signs are swapped.','vorzeichen'],
      ['x(t) = e⁻ᵗ, y(t) = 2e⁻ᵗ',0,'Both eigen-directions are present in the start.','konzept']]},
     {q:'For large t the SLOWER decay e⁻ᵗ dominates. The orbit approaches the origin tangent to:', h:['The e⁻³ᵗ direction dies first.'],
      o:[
      ['The line y = x (direction (1,1))',1,'The e⁻³ᵗ component dies first; the (1,1) direction remains.'],
      ['The line y = −x',0,'That is the FAST direction — it vanishes first.','konzept'],
      ['No direction',0,'The rates differ, so one dominates.','konzept']]}
    ],
    fact:'Two coupled tanks, eigenvalues −1 and −3: both salt concentrations decay, but the difference (direction (1,−1)) dies three times as fast as the average (direction (1,1)).'}
  ]}
];

const CHAPTERS_EN = [
 {name:'The Exponential Wilderness', desc:'Growth & decay — y′ = ky and friends'},
 {name:'The Separable Realms', desc:'Hyperbolas, circles, blow-up & the e^{x−y} trick'},
 {name:'The Linear Legion', desc:'Equilibria & the integrating factor'},
 {name:'Boss Fields', desc:'Mixed techniques, hidden fields, uniqueness, harvesting & Euler/Heun'},
 {name:'The Substitution Fortress', desc:'Bernoulli powers & homogeneous ratios'},
 {name:'The Exact Empire', desc:'Potential functions, tilted conics & almost-exact repairs'},
 {name:'The Real-World Realms', desc:'Cooling, mixing, circuits, isotopes & terminal velocity'},
 {name:'The Phase Planes', desc:'Oscillators, boundary value problems, linear systems & ecology'}
];

const FORMULAS_EN = [
 {ch:1, items:['<span class="math">y′ = ky ⟹ y = Ce<sup>kx</sup></span>',
   'k &gt; 0 growth, k &lt; 0 decay; half-life = ln2/|k|',
   'C = y(0) — the constant copies the start']},
 {ch:2, items:['<span class="math">dy/g(y) = f(x)dx ⟹ G(y) = F(x) + C</span>',
   '<span class="math">∫dy/y = ln|y|</span>, <span class="math">∫dy/y² = −1/y</span>',
   'x/y family → hyperbolas; −x/y → circles',
   'Blow-up: <span class="math">y′ = y² ⟹ y = 1/(C−x)</span>',
   'Exam trick: <span class="math">e<sup>x−y</sup> = eˣ·e⁻ʸ</span> separates']},
 {ch:3, items:['<span class="math">y′ + P(x)y = Q(x)</span>, μ = e^∫P dx, <span class="math">(μy)′ = μQ</span>',
   'Equilibria: stable (arrows toward it), unstable (away)',
   'μ can be x or 1/x — not just exponentials']},
 {ch:4, items:['<span class="math">y′ = f(x)·y ⟹ y = Ce^∫f dx</span>',
   'Logistic: <span class="math">y′ = y(1−y) ⟹ y = 1/(1+Ce⁻ˣ)</span>',
   'Reading fields: equilibria, autonomy (identical columns), stability',
   'Harvest h: equilibria merge at h = ¼, vanish above that',
   'Euler: <span class="math">yₙ₊₁ = yₙ + h·f(xₙ, yₙ)</span> — error ~ O(h)',
   'Heun: <span class="math">yₙ₊₁ = yₙ + ½h(fₙ + f(xₙ₊₁, yₙ + h·fₙ))</span> — O(h²)']},
 {ch:5, items:['Bernoulli <span class="math">y′ + Py = Qyⁿ</span>: substitute <span class="math">v = y<sup>1−n</sup></span> → linear',
   'Homogeneous: substitute <span class="math">v = y/x</span>, so <span class="math">y′ = v + xv′</span>']},
 {ch:6, items:['<span class="math">M dx + N dy = 0</span> exact ⟺ <span class="math">M_y = N_x</span>',
   'Find F with F_x = M, F_y = N; the solution is <span class="math">F = C</span>',
   'Almost-exact: if <span class="math">(M_y − N_x)/N = g(x)</span>, then <span class="math">μ(x) = e^∫g dx</span> repairs it']},
 {ch:7, items:['Newton cooling: <span class="math">y′ = −k(y − A) ⟹ y = A + Ce<sup>−kx</sup></span>',
   'Terminal velocity = the stable equilibrium',
   'Mixing: dA/dt = inflow − outflow · RC: gap decays like e<sup>−x/RC</sup> · Half-life → k = ln2/T']},
 {ch:8, items:['<span class="math">y″ + py′ + qy = 0</span> → characteristic <span class="math">r² + pr + q = 0</span>',
   'Real distinct: Ce^rx · Double: (C₁+C₂x)e^rx · Complex α±βi: e^αx(cos βx, sin βx)',
   'Damping: under (complex) · critical (double root) · over (two real) — over is slowest!',
   'Phase plane (y, y′): center = circles, saddle = hyperbolas, damping = spiral',
   'Boundary value problem: two conditions at two points — can be unsolvable!',
   'Linear systems: λ real opposite → saddle · both &lt; 0 → node sink · complex → spiral (Re λ &lt; 0 = sink)',
   'Lotka–Volterra: <span class="math">x′ = x(1−y), y′ = y(x−1)</span>; invariant x + y − ln x − ln y']}
];

const FEHLER_EN = [
 {tag:'vorzeichen', title:'Sign Errors', items:[
   'The chain rule minus when integrating 1/(a − y) or ∫sin x dx = −cos x',
   'Moving terms across: −y becomes +y (and vice versa)',
   'After exponentiating: “+C” becomes “×C”, never “−C”']},
 {tag:'potenzregel', title:'Power Rule Traps', items:[
   '∫x dx = x²/2 — forgetting the ½ is THE classic',
   '∫y³ dy = y⁴/4 — the prefactor 1/(n+1) is often missing',
   '√(x² + C) ≠ x + C — never split a root over a sum']},
 {tag:'konstante', title:'Constants & the Constant of Integration', items:[
   'After exponentiating, +C becomes ×C',
   'Constant factors travel ALONG (dy/y = 3 dx, not dy/y = dx)',
   'C = y(0) — the constant copies the starting value, no inversion']},
 {tag:'log', title:'Logarithm Traps', items:[
   'Only dy/y integrates to ln|y| — negative y needs the absolute value bars',
   'Exponentiating kills the logarithm, but not sin/cos in the exponent',
   'Log of a sum ≠ sum of logs — the ln covers EVERYTHING']},
 {tag:'anfangswert', title:'Initial Condition Applied Incorrectly', items:[
   'Build the general solution FIRST, THEN apply the IC',
   'Subtract the equilibrium before determining C (y = A + Ce⁻ˣ)',
   'For trig ICs: cos 0 = 1, sin 0 = 0 — don’t swap them']},
 {tag:'konzept', title:'Concept Errors', items:[
   'Separating means: ALL y-terms left, ALL x-terms right',
   'Solutions cannot cross equilibria (uniqueness)',
   'First-order systems cannot oscillate — that takes y″']}
];

/* ---------- Field Quiz ---------- */
const FIELDQUIZ_EN = [
 {eq:'dy/dx = −x/y', why:'The arrows rotate around the origin — solutions are circles.',
  opts:[
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:1, note:''},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'This fan spreading outward from the x-axis is y′ = 2y.'},
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:0, note:'Flat along y = 0, rising on both sides — that is y′ = y².'},
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:0, note:'That is the ramp field of y′ = x − y.'}]},
 {eq:'dy/dx = x/y', why:'The arrows climb away from the origin in the right half — hyperbolas.',
  opts:[
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:1, note:''},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'These arrows rotate around the origin — that is y′ = −x/y (circles).'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'This fan spreading outward from the x-axis is y′ = 2y.'},
   {f:(x,y)=>y*(1-y), w:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, ok:0, note:'Two flip lines at y = 0 and y = 1 — the logistic y′ = y(1−y).'}]},
 {eq:'dy/dx = y²', why:'Flat along y = 0, rising on both sides — unbridled growth.',
  opts:[
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:1, note:''},
   {f:(x,y)=>-y*y, w:{xmin:-0.5,xmax:3,ymin:-0.5,ymax:1.5}, ok:0, note:'That is y′ = −y² — decay toward the axis from above.'},
   {f:(x,y)=>1+y*y, w:{xmin:-1,xmax:1.3,ymin:-1.7,ymax:4.6}, ok:0, note:'Always upward, ever steeper — that is y′ = 1 + y² (the tan field).'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'This fan spreading outward from the x-axis is y′ = 2y.'}]},
 {eq:'dy/dx = 1 − y', why:'A flip line at y = 1: arrows above point down, below point up — a stable equilibrium.',
  opts:[
   {f:(x,y)=>1-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:1, note:''},
   {f:(x,y)=>y-1, w:{xmin:-1,xmax:0.8,ymin:-3.5,ymax:2}, ok:0, note:'That is y′ = y − 1 — the UNSTABLE twin (arrows above y = 1 point up).'},
   {f:(x,y)=>3-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4.2}, ok:0, note:'Same shape, but the flip is at y = 3 — that is y′ = 3 − y.'},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'These arrows rotate around the origin — that is y′ = −x/y (circles).'}]},
 {eq:'dy/dx = y(1 − y)', why:'Two flip lines at y = 0 and y = 1 — the logistic S-field.',
  opts:[
   {f:(x,y)=>y*(1-y), w:{xmin:-3,xmax:4,ymin:-0.6,ymax:1.6}, ok:1, note:''},
   {f:(x,y)=>1-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:0, note:'Only ONE flip line, at y = 1 — that is y′ = 1 − y.'},
   {f:(x,y)=>y*y, w:{xmin:-1,xmax:1,ymin:-1,ymax:3}, ok:0, note:'Flat along y = 0, rising on both sides — that is y′ = y².'},
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:0, note:'Arrows climb away from the origin in the right half — y′ = x/y (hyperbolas).'}]},
 {eq:'dy/dx = x·y', why:'Upward in the first and third quadrants, downward in the others — the sign of xy.',
  opts:[
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:1, note:''},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'This fan spreading outward from the x-axis is y′ = 2y.'},
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:0, note:'That is the ramp field of y′ = x − y.'},
   {f:(x,y)=>y===0?NaN:-x/y, w:{xmin:-2.4,xmax:2.4,ymin:-2.4,ymax:2.4}, ok:0, note:'These arrows rotate around the origin — that is y′ = −x/y (circles).'}]},
 {eq:'dy/dx = x − y', why:'A diagonal flip line y = x, with arrows crossing it downward — the ramp field.',
  opts:[
   {f:(x,y)=>x-y, w:{xmin:-1,xmax:3,ymin:-2,ymax:2.6}, ok:1, note:''},
   {f:(x,y)=>1-x+y, w:{xmin:-1.2,xmax:1.1,ymin:-1,ymax:7}, ok:0, note:'That is y′ = 1 − x + y — the runaway ramp (mirror of x − y).'},
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:0, note:'Upward in the first and third quadrants, downward in the others — y′ = xy.'},
   {f:(x,y)=>-y, w:{xmin:-1,xmax:3,ymin:-1,ymax:4}, ok:0, note:'Pure decay toward the x-axis — y′ = −y.'}]},
 {eq:'dy/dx = sin(x)·y', why:'The arrows breathe from left to right — growth and decay stretches: a tidal field.',
  opts:[
   {f:(x,y)=>Math.sin(x)*y, w:{xmin:-1,xmax:3.5,ymin:-1,ymax:5}, ok:1, note:''},
   {f:(x,y)=>x*y, w:{xmin:-2,xmax:2,ymin:-1,ymax:4}, ok:0, note:'Upward in the first and third quadrants, downward in the others — y′ = xy.'},
   {f:(x,y)=>2*y, w:{xmin:-1.5,xmax:1.5,ymin:-1,ymax:6}, ok:0, note:'This fan spreading outward from the x-axis is y′ = 2y.'},
   {f:(x,y)=>y===0?NaN:x/y, w:{xmin:-2.5,xmax:2.5,ymin:-1,ymax:3.2}, ok:0, note:'Arrows climb away from the origin in the right half — y′ = x/y (hyperbolas).'}]}
];

/* ---------- Primer ---------- */
const PRIMER_EN = [
 {h:'1 · What is a derivative?',
  p:'When a curve runs steeply upward at a point, its <b>derivative</b> y′ there is large and positive. The derivative is the <b>slope</b> — a number that can differ at every point of the curve. Flat? y′ = 0. Steeply up? y′ large.'},
 {h:'2 · What is a differential equation?',
  p:'A <b>differential equation</b> (ODE) doesn’t tell you what the curve looks like. It only tells you which <b>slope</b> the curve must have at every point. For example, dy/dx = 2y means: “wherever you are, climb at twice your height.” Your job: find a curve that obeys this rule everywhere.'},
 {h:'3 · The slope field — try it!',
  p:'Let’s draw at many points a small dash with exactly the prescribed slope — that is the <b>slope field</b>, the map of the ODE. <b>Try it on the right:</b> drag from the pulsing point and follow the dashes to the golden line. You are drawing a real solution! (Field: dy/dx = 1 − y)', canvas:true},
 {h:'4 · How SlopeQuest works',
  p:'Every field in the game is an ODE. You <b>diagnose</b> it (which family?), <b>predict its future</b> (read the field), <b>solve</b> it step by step, <b>trace</b> the solution with your finger — and finally compare with the truth. No prior knowledge needed: terms like <i>separable</i> or <i>equilibrium</i> explain themselves as you play — and the 📖 glossary (at the top in-game) explains every term on click.'}
];

/* ---------- Static HTML texts (data-i18n) ---------- */
const HTML_EN = {
  tagline:'Master differential equations — one slope field at a time',
  mapTitle:'Choose Your Field',
  howtoTitle:'How to Play',
  howtoIntro:'Every level is a <b>slope field</b> — a map of the differential equation. Each little dash shows the direction a solution flows at that point. Your job: diagnose, predict, solve, then trace.',
  howto1t:'DIAGNOSE', howto1p:'Classify the equation. Careful — some equations belong to several families, and every valid answer counts!',
  howto2t:'PREDICT', howto2p:'Before you calculate: read the arrows at the starting point and predict what the curve does there. This phase is free — it trains reading the field.',
  howto3t:'SOLVE', howto3p:'Pick the right next move at each step. Wrong moves cost focus — read the feedback, it is the fastest way to learn. After a correct answer the wrong options are explained too, and at abrupt steps you can unfold the <b>intermediate steps</b>. Stuck? The 💡 hint helps in three stages: conceptual, strategic, and as a nudge it removes one wrong option. Technical terms in the text are <b>clickable</b> — the 📖 glossary at the top explains them instantly.',
  howto4t:'TRACE', howto4p:'Drag from the pulsing point and follow the arrows until you cross the golden goal line (or reach the golden ring, in the phase planes). You are drawing the real solution curve! The arrow keys work too (⌫ undoes), and the 📐 overlay shows the classic numerical approximation — Euler or Heun.',
  howto5t:'REVEAL', howto5p:'See the true curve against your trace — plus the whole solution family, a y-vs-t replay for phase fields, and an explanation of what your result means. Stars come from retained focus + trace accuracy. Stuck? Peek — but it costs a star.',
  howtoFooter:'Never heard of differential equations? Start with <b>🧭 First Steps</b> on the title screen. Later chapters hide the equation (read the field!), break uniqueness and enter the <b>phase plane</b> — two variables dancing together. Mixed Review blends everything you’ve seen, the 🔎 <b>Field Quiz</b> flips the game around, and in the 📖 <b>Formula Cards</b> you’ll find <b>Common Mistakes</b> — collected from your own errors, clickable for targeted practice.',
  howtoClose:'Got it!',
  settingsTitle:'Settings',
  sndLabel:'Sound Effects', sndDesc:'Synthesized signals and sounds',
  practiceLabel:'Practice Mode', practiceDesc:'No focus loss, no stars or XP saved — pure practice',
  freeRespLabel:'Free Response (Typing)', freeRespDesc:'Type your answer before the choices appear — deeper retention',
  resetLabel:'Reset Progress', resetDesc:'Deletes all stars, XP and the error log',
  resetBtn:'Reset',
  langLabel:'Language', langDesc:'Chosen automatically from your browser preference at startup',
  settingsClose:'Done',
  formulasTitle:'📖 Formula Cards &amp; Common Mistakes',
  quizTitle:'🔎 Field Quiz',
  primerTitle:'🧭 First Steps',
  glossaryTitle:'📖 Glossary',
  glossaryIntro:'All the technical terms at a glance — in-game they are clickable in feedback texts.',
  close:'Close'
};

/* ---------- Registration ---------- */
I18N.en = {
  strings: STRINGS_EN,
  glossary: GLOSSARY_EN,
  types: TYPES_EN,
  levels: LEVELS_EN,
  chapters: CHAPTERS_EN,
  formulas: FORMULAS_EN,
  fehler: FEHLER_EN,
  quiz: FIELDQUIZ_EN,
  primer: PRIMER_EN,
  html: HTML_EN
};
