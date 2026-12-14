<div align="center">

# SlopeQuest

### A Differential Equation Adventure

Meistere Differentialgleichungen — ein Richtungsfeld nach dem anderen.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Available-0ea5e9?style=flat-square)](https://harisnae.github.io/slopequest/)
[![License](https://img.shields.io/badge/License-MIT-eab308?style=flat-square)](./LICENSE)
[![Dependencies](https://img.shields.io/badge/Dependencies-None-22c55e?style=flat-square)](#technology)
[![Languages](https://img.shields.io/badge/Languages-English_%7C_Deutsch-8b5cf6?style=flat-square)](#internationalization)
[![Fields](https://img.shields.io/badge/Fields-31-f97316?style=flat-square)](#chapters-and-fields)

[**Live Demo spielen**](https://harisnae.github.io/slopequest/)

</div>

---

## Live Demo

SlopeQuest ist auf GitHub Pages deployed und läuft komplett direkt im Browser. Keine Installation,
kein Account, kein Build Step nötig.

> ### https://harisnae.github.io/slopequest/

Die App unterstützt Mouse-, Touch- und Keyboard-Input und ist voll responsiv auf Desktop,
Tablet und Mobile.

---

## Table of Contents

- [Overview](#overview)
- [Internationalization](#internationalization)
- [Gameplay](#gameplay)
- [Features](#features)
- [Chapters and Fields](#chapters-and-fields)
- [Mathematische Themen](#mathematische-themen)
- [Technology](#technology)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Responsive Design](#responsive-design)
- [Project Structure](#project-structure)
- [Content Verification](#content-verification)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgments](#acknowledgments)

---

## Overview

SlopeQuest ist ein browser-basiertes Educational Game zum Lernen von gewöhnlichen
Differentialgleichungen (ODEs) anhand von interaktiven Richtungsfeldern. Jedes Level zeigt
das Richtungsfeld einer DGL — ein Grid aus kurzen Strichen, die anzeigen, in welche Richtung
eine Lösungskurve an jedem Punkt fließt. Spieler klassifizieren die Gleichung, lösen sie
Schritt für Schritt und zeichnen dann die echte Lösungskurve mit der Hand durch das Feld.

Das Spiel enthält **31 handgeschriebene Fields über 8 thematische Chapters**, vom
exponentiellen Wachstum und Zerfall bis zur Phasenebenen-Analyse von Systemen zweiter
Ordnung und ökologischen Modellen. Jedes Field ist **auf Deutsch und Englisch verfügbar** —
die Sprache wird beim Start automatisch anhand der Browser-Präferenz gewählt.

Jede Übung ist reverse-authored: Die geschlossene Lösung wird zuerst ausgewählt,
differenziert, um die Gleichung zu erzeugen, und per Substitution verifiziert. Beim Start
läuft zusätzlich ein Verification-Pass mit Runge–Kutta 4. Ordnung über alle Übungen, der
bestätigt, dass jede gespeicherte Lösung zu ihrem Feld und ihrer Anfangsbedingung passt.

---

## Internationalization

Version 6 bringt vollständige bilingual support mit einem zero-dependency i18n Layer:

| Verhalten | Implementation |
|:---|:---|
| Default-Sprache | Wird beim Start aus `navigator.languages` detected; jede deutsche Präferenz wählt Deutsch, alles andere Englisch |
| Manueller Override | Ein Language-Toggle in den Settings; die Choice wird in `localStorage` persistiert und gewinnt ab dann über die Browser-Erkennung |
| Live Switching | Beim Umstellen der Sprache wird der sichtbare Screen sofort neu gerendert, ohne den Game State zurückzusetzen |
| Geteilter Fortschritt | Sterne, XP, Error Logs und Play-History sind über die Field-ID in einem gemeinsamen Save Slot gespeichert — der Fortschritt ist in beiden Sprachen identisch |
| Locale Formatting | Dezimaltrennzeichen (Komma auf Deutsch, Punkt auf Englisch) passt sich automatisch an |
| Glossary Linking | Anklickbare Fachbegriffe in Feedback-Texten nutzen das Glossary der aktiven Sprache |

Die beiden Content-Bundles sind strukturell identisch: gleiche Field-IDs, gleiche
Übungsreihenfolge, gleiche Anzahl an Steps und Options pro Übung, gleiche Error-Tags und
die gleichen mathematischen Funktionen. Nur die Texte unterscheiden sich — dadurch können
die beiden Sprachen strukturell nicht auseinanderdriften.

---

## Gameplay

Jedes Level folgt einem Loop aus vier Phasen:

| Phase | Beschreibung |
|:---|:---|
| **1. Diagnose** | Klassifiziere die Gleichung anhand ihres Richtungsfelds. Manche Gleichungen gehören zu mehreren Familien — jede valide Klassifikation zählt. |
| **2. Predict** | Lies die Pfeile am Startpunkt ab und sage das Verhalten der Lösung voraus, bevor du rechnest. Diese Phase ist kostenlos und trainiert das Field-Reading. |
| **3. Solve** | Wähle in jedem Schritt den richtigen nächsten Move. Falsche Antworten ziehen den Focus-Meter ab; detailliertes Feedback erklärt den Fehler, und nach einer richtigen Antwort werden auch die falschen Optionen erklärt. |
| **4. Trace** | Ziehe vom Startpunkt und folge dem Feld bis zur Goal Line (bzw. zum Goal Ring, in den Phasenebenen). Du zeichnest dabei die echte Lösungskurve. |
| **5. Reveal** | Vergleiche deinen Trace mit der exakten Lösung und der kompletten Lösungsfamilie. Der Score kommt aus behaltenem Focus und Trace-Genauigkeit. |

**Zusätzliche Modi:**

- **Mixed Review** — gewichtete Zufallsauswahl, die die meistverfehlten Fields betont und länger nicht gespielte Fields wieder hochholt; unterstützt gezieltes Üben nach Field oder Error-Typ.
- **Field Quiz** — ein Reverse-Challenge, bei dem Gleichungen ihren Richtungsfeldern zugeordnet werden.
- **Formula Cards** — Kapitel-Referenzkarten plus Common-Mistakes-Karten, freigeschaltet durch Sterne.
- **First Steps Primer** — eine interaktive Einführung für Spieler ohne Vorkenntnisse.
- **Glossary** — jeder Fachbegriff im Feedback-Text ist anklickbar und wird sofort erklärt.
- **Practice Mode** — deaktiviert Focus-Verlust und Progress-Saving für pures Drilling.
- **Free Response** — ein optionales Setting, um die Antwort zu tippen, bevor die Auswahl erscheint.

---

## Features

- 31 handgeschriebene Fields über 8 Chapters, alle von Anfang an unlocked
- Vollständige Deutsch/Englisch-Lokalisierung mit automatischer Browser-Spracherkennung und persistiertem manuellen Toggle
- Animierte Richtungsfelder mit Flow-Partikeln; undefinierte Feldstellen werden als Gaps gerendert
- Solution Tracing per Mouse-Drag, Touch oder Pfeiltasten, mit Undo-Support
- Euler- und Heun-Overlay mit wählbaren Step Sizes (h = 0.5, 0.25, 0.1)
- Phase-Plane-Mode mit Vektorfeldern, Nullcline-Overlays und einem y-gegen-t-Replay
- Equilibrium-Overlay für autonome skalare Felder, inklusive Stabilitäts-Klassifikation
- Aufklappbare Zwischenschritte bei sprunghaften Algebra-Übergängen
- Progression System: Sterne, XP, Weak-Spot-Tracking und Error-Logging nach Fehler-Typ
- Dreistufiges Hint-System, das gegen Focus-Kosten eine falsche Option eliminiert
- Synthetisierte Soundeffekte über die Web Audio API (keine Audio-Assets nötig)
- Lokale Progress-Persistence über `localStorage`, in beiden Sprachen geteilt
- Voll responsives Layout für Phone, Tablet und Desktop, im Portrait- und Landscape-Modus
- Zero Runtime Dependencies und kein Build Step

---

## Chapters and Fields

| Chapter | Name | Fields | Topics |
|:---:|:---|:---:|:---|
| 1 | The Exponential Wilds | 2 | Exponentielles Wachstum und Zerfall (y′ = ky) |
| 2 | The Separable Realms | 4 | Hyperbeln, Kreise, Blow-up in endlicher Zeit, Tangens-Felder, der e^(x−y)-Trick |
| 3 | The Linear Legion | 4 | Gleichgewichte und der integrierende Faktor, inklusive μ = x und μ = 1/x |
| 4 | Boss Fields | 8 | Versteckte Gleichungen, Eindeutigkeit, Harvesting-Bifurkationen, Euler- und Heun-Verfahren |
| 5 | The Substitution Stronghold | 2 | Bernoulli-Gleichungen und homogene Substitutionen |
| 6 | The Exact Empire | 2 | Exakte Formen, Potentialfunktionen, Integrating-Factor-Repair |
| 7 | The Real-World Realms | 2 | Newtonsche Abkühlung, Mischungs-Tanks, RC-Glieder, Radiometrie, Endgeschwindigkeit |
| 8 | The Phase Plains | 9 | Oszillatoren zweiter Ordnung, Randwertaufgaben, lineare Systeme, Ökologie |

---

## Mathematische Themen

| Thema | Chapters |
|:---|:---:|
| Variablentrennung und Partialbrüche | 1–2, 4, 7 |
| Lineare ODEs erster Ordnung und integrierende Faktoren (inkl. μ = x, 1/x) | 3, 4 |
| Exakte Gleichungen, Potentialfunktionen und Fast-Exakt-Reparatur | 6 |
| Bernoulli-Gleichungen (v = y^(1−n)) | 5 |
| Homogene Gleichungen (v = y/x) | 2, 5, 6 |
| Autonome Gleichungen: Gleichgewichte, Stabilität, Semistabilität | 1, 3, 4, 7 |
| Logistisches Wachstum und Ernte-Bifurkationen | 4 |
| Existenz und Eindeutigkeit (Picard–Lindelöf-Fails) | 4 |
| Blow-up in endlicher Zeit | 2, 4, 5 |
| Euler- und Heun-Verfahren und Konvergenz | 4 |
| Lineare ODEs zweiter Ordnung: charakteristische Gleichung, Dämpfungsregime | 8 |
| Randwertaufgaben | 8 |
| Phasenebenen-Klassifikation: Zentren, Sättel, Knoten, Spiralen | 8 |
| Lineare Systeme und Eigenwerte | 8 |
| Lotka–Volterra und konkurrierende Spezies | 8 |
| Angewandte Modellierung: Abkühlung, Mischung, Schaltkreise, Isotope, Endgeschwindigkeit | 7 |

---

## Technology

| Layer | Implementation |
|:---|:---|
| Structure | HTML5, semantisches Markup mit ARIA-Labels und `data-i18n` Hooks |
| Styling | CSS3 — Custom Properties, Flexbox, Grid, `clamp()`, Safe-Area Insets |
| Logic | Vanilla JavaScript (ES6+); keine Frameworks, kein Build Step |
| Internationalization | Eigener Zero-Dependency-i18n-Layer mit Locale-Bundles und Runtime-Switching |
| Graphics | Canvas 2D — pre-rendered Richtungsfelder, Device-Pixel-Ratio aware, `ResizeObserver` |
| Audio | Web Audio API — komplett synthetisierte Soundeffekte |
| Storage | `localStorage` — Sterne, XP, Settings, Error Log, Sprach-Präferenz |

---

## Getting Started

Das Repository clonen und die App in einem beliebigen modernen Browser öffnen:

```bash
git clone https://github.com/harisnae/slopequest.git
cd slopequest
```

`index.html` direkt öffnen, oder das Verzeichnis lokal serven:

```bash
npx serve .
```

Es gibt keine Dependencies zu installieren und keinen Build Step.

---

## Deployment

Das Projekt ist eine Static Site und läuft auf jedem statischen File-Server. Deployment auf
GitHub Pages:

1. Push das Repository auf `https://github.com/harisnae/slopequest`.
2. Öffne **Settings → Pages**.
3. Wähle unter **Source** *Deploy from a branch*; setze die Branch auf `main` und den
   Folder auf `/ (root)`.
4. Klicke auf **Save**.

Die Site ist dann erreichbar unter `https://harisnae.github.io/slopequest/`.

---

## Responsive Design

| Viewport | Verhalten |
|:---|:---|
| Desktop (≥ 1024px) | Volles Layout; Tracing mit Mouse und Keyboard |
| Tablet (521–1023px) | Fluid Layout; Tracing per Touch-Drag |
| Phone (≤ 520px) | Zweispaltiges Score-Grid; kompakter Banner und Level-Nodes |
| Kleines Phone (≤ 400px) | Quiz-Grid kollabiert auf eine Spalte |
| Kurzes Landscape (≤ 560px Höhe) | Höheres Phase-Panel; kompakte Choice-Buttons |
| Notched Devices | `viewport-fit=cover` mit Safe-Area-Inset-Padding |

---

## Project Structure

```
slopequest/
├── index.html      # Screens (Title, Map, Game), Modals und data-i18n Hooks
├── style.css       # Theme, Layout, Responsive Rules, Language-Toggle-Styles
├── i18n.js         # Sprach-Erkennung, Locale-Switching, locale-aware Formatting
├── content-de.js   # Deutsches Content-Bundle (Fields, Glossary, Quiz, Primer, UI-Strings)
├── content-en.js   # Englisches Content-Bundle (strukturell identisch zum deutschen)
├── game.js         # Engine, Phasen, Rendering und Persistence
├── LICENSE         # MIT License
└── README.md
```

Die Script-Reihenfolge ist wichtig: zuerst `i18n.js` (deklariert die Locale-Registry), dann
die beiden Content-Bundles (registrieren sich selbst), dann `game.js` (initialisiert das
Locale, bevor irgendein Text gelesen wird).

---

## Content Verification

Bei jedem Start läuft ein automatisierter Verification-Pass über alle Übungen:

- Jede geschlossene Lösung wird per Runge–Kutta-Integration 4. Ordnung gegen ihre
  Differentialgleichung und Anfangsbedingung gecheckt.
- Jeder Multiple-Choice-Step wird darauf geprüft, exakt eine korrekte Option zu enthalten.
- Phasenebenen-Orbits werden auf numerische Stabilität bei zwei Step Sizes geprüft.

Die Verification läuft auf dem Bundle des aktiven Locales — beide Sprachversionen auditieren
sich damit selbst. Jede Inkonsistenz wird in die Browser-Console reported.

---

## Contributing

Bug Reports, Feature Requests und Pull Requests sind willkommen über den
[Issue Tracker](https://github.com/harisnae/slopequest/issues). Mögliche Contributions:
zusätzliche Übungen, neue Chapters und weitere Übersetzungen — eine neue Sprache braucht nur
ein zusätzliches Content-Bundle, das die Struktur von `content-de.js` und `content-en.js`
spiegelt.

---

## License

Dieses Projekt steht unter der [MIT License](./LICENSE).

---

## Acknowledgments

Der Code für dieses Repository wurde generated mit
[GLM-5.3](https://huggingface.co/zai-org/GLM-5.3).
