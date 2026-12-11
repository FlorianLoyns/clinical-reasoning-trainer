# Clinical-Reasoning-Trainer

**Pflegeplanung Schritt für Schritt durchdenken – Clinical Reasoning interaktiv üben**

[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE) [![Inhalte: CC BY-SA 4.0](https://img.shields.io/badge/Inhalte-CC%20BY--SA%204.0-blue.svg)](LICENSE-CONTENT.md)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue)](https://florianloyns.github.io/clinical-reasoning-trainer/)
![Keine Abhängigkeiten](https://img.shields.io/badge/Abh%C3%A4ngigkeiten-keine-brightgreen)
![Mobile](https://img.shields.io/badge/Mobile-optimiert-brightgreen)
![Dark Mode](https://img.shields.io/badge/Dark%20Mode-unterst%C3%BCtzt-darkblue)
![PWA](https://img.shields.io/badge/PWA-installierbar-blueviolet)

Klicken Sie hier zum Ausprobieren: [index.html](https://florianloyns.github.io/clinical-reasoning-trainer/)

---

| Schritt 1: Situation | Schritt 2: Cues wischen | Schritt 3: Clustern | Schritt 4: PESR | Ergebnis |
|:---:|:---:|:---:|:---:|:---:|
| ![Situation](docs/screenshot-situation.png) | ![Cues](docs/screenshot-cues.png) | ![Clustern](docs/screenshot-cluster.png) | ![PESR](docs/screenshot-pesr.png) | ![Ergebnis](docs/screenshot-ergebnis.png) |

---

> Ein interaktives Lernwerkzeug für die generalistische Pflegeausbildung. Der Trainer führt Lernende Schritt für Schritt durch klinisches Pflegedenken – von der Situationserfassung über Pflegediagnose und Maßnahmenplanung bis zur Evaluation. Ohne Installation und ohne Server, offline nutzbar, als App installierbar.

---

## Inhalt

- [Wofür ist es gedacht](#wofür-ist-es-gedacht)
- [Didaktischer Rahmen](#didaktischer-rahmen)
- [Fallbeispiele](#fallbeispiele)
- [Features](#features)
- [Eigene Fälle ergänzen](#eigene-fälle-ergänzen)
- [Technisches](#technisches)
- [Datenschutz](#datenschutz)
- [Impressum & Kontakt](#impressum)
- [Lizenz](#lizenz)

---

## Wofür ist es gedacht

Viele Lernende können Beobachtungen benennen – der nächste Schritt fällt schwer:

- Was ist jetzt pflegerisch wichtig?
- Was gehört zusammen?
- Was folgt daraus für Ziel und Maßnahme?
- Wie begründe ich das fachlich?

Der Trainer zerlegt Clinical Reasoning in kleine, übbare Schritte und macht den Denkweg sichtbar: **Beobachten → ordnen → begründen → planen → evaluieren**

Er ist keine reine Quiz-Seite, sondern eine **Übung zur Pflegeplanung** – mit realistischen Fällen, fachlicher Rückmeldung und einem Ablauf, der direkt an die Pflegeplanung anschließt. Geeignet für Einzelarbeit, Partnerarbeit oder Besprechung im Plenum – besonders in Lernphasen, in denen pflegerische Entscheidungen nicht nur benannt, sondern **begründet** werden sollen.


## Didaktischer Rahmen

Der Trainer orientiert sich am Pflegeprozess nach Fiechter und Meier (1981) sowie in Anlehnung an den Clinical-Reasoning-Zyklus nach Levett-Jones et al. (2010). Die Lernenden arbeiten in sieben inhaltlichen Schritten (plus Ergebnisseite):

1. **Situation erfassen** – Fall lesen und Überblick gewinnen
2. **Cues erkennen** – pflegerisch relevante Hinweise auswählen
3. **Informationen clustern** – Hinweise nach ABEDL/AEDL (Krohwinkel) oder ATL (Juchli) thematisch ordnen
4. **Pflegediagnose (PESR)** – Problem, Etiologie, Symptome/Zeichen und Ressourcen zuordnen; Priorisierungsregel: akute vor potenziellen vor chronischen Problemen
5. **Ziele prüfen (SMART)** – Ziele fachlich bewerten
6. **Maßnahmen planen (6 W)** – Wer, Was, Wann, Wie oft, Womit, Wie?
7. **Evaluation** – Zielerreichung einschätzen und Maßnahme begründen

Die Fälle mischen bewusst relevante und irrelevante Informationen, wie es im Pflegealltag üblich ist. So wird nicht nur Wissen abgefragt, sondern auch Priorisieren und fachliches Begründen trainiert. Zentrale Fachbegriffe (Clinical Reasoning, ATL nach Juchli, PESR, SMART, 6 W, Cues) sind pro Schritt mit einem Tooltip versehen.


## Fallbeispiele

> Alle Personen und Situationen sind frei erfunden. Ähnlichkeiten mit lebenden Personen wären zufällig.

Der Trainer umfasst **12 Fälle** aus allen Vertiefungsbereichen der generalistischen Ausbildung. Die Fallrotation sorgt dafür, dass alle Fälle gespielt werden, bevor sich einer wiederholt.

Über die **Fall-Auswahl** lässt sich optional nach Schwierigkeitsgrad filtern (leicht / mittel / schwer / alle). Bedienung per Touch oder Tastatur (L / M / S / A).

| Name | Vertiefungsbereich | Schwerpunkt | Schwierigkeit |
|---|---|---|---|
| Yıldız Kara, 78 | Akutpflege | Dekubitus, Mangelernährung | leicht |
| Thomas Weber, 48 | Akutpflege | Postop. Schmerz, Mobilisation | mittel |
| Erna Schmidt, 84 | Akutpflege | Sturz, kognitive Einschränkung | mittel |
| Mai Nguyen, 68 | Akutpflege | Schlaganfall, Dysphagie, Aphasie | schwer |
| Nadja Petrow, 67 | Ambulante Pflege | Herzinsuffizienz, Selbstmanagement | schwer |
| Giovanni Esposito, 82 | Langzeitpflege | Demenz, Validation | mittel |
| Luka Metzger, 9 | Pädiatrie | Neurodermitis, Juckreiz | leicht |
| Amira Haddad, 11 | Pädiatrie | Diabetes Typ 1, Edukation | schwer |
| Ben Richter, 22 | Psychiatrie | Anpassungsstörung, Tagesstruktur | leicht |
| Anna Berger, 34 | Psychiatrie | Schwere Depression, Antrieb | mittel |
| Ingrid Hoffmann, 71 | Palliativstation | Dyspnoe, Mundpflege am Lebensende, Angst, Angehörige | schwer |
| Dariusz Kowalski, 54 | Psychiatrie | Depression, Suizidalität | mittel |


## Features

**Lernmodi**
- **Lernmodus** – mit Orientierungshinweisen, die erklären, was im jeweiligen Schritt trainiert wird und warum
- **Prüfungsmodus** – ohne Hinweise, direkt wie eine Lernerfolgskontrolle

**Feedback**
- Falsche Antworten werden nach Fehlerart eingeordnet (komplett daneben, teilweise richtig, überambitioniert) – jede Rückmeldung endet mit einem konkreten Tipp
- Richtige Antworten erklären, *warum* sie richtig sind, nicht nur, dass sie es sind
- Teilerfolge und nachvollziehbare Fehler werden ausdrücklich anerkannt
- **Individueller Reflexionsimpuls** am Ende: die Ergebnisseite analysiert die Einzelschritte und zeigt gezielte Tipps für die Bereiche, in denen Punkte verloren wurden – kein generischer Text, sondern schrittspezifisches Feedback

**Gamification**
- **XP-System** – 700 XP pro Durchlauf, gewichtet nach Schrittkomplexität (PESR und 6-W-Planung zählen stärker als Cue-Erkennung)
- **6 Level** – von Beobachter/in bis Clinical-Reasoning-Coach
- **Streak-Anzeige** – zählt aufeinanderfolgende Schritte mit ≥ 70 % Ergebnis
- **Highscore pro Fall** – speichert den besten Durchlauf lokal im Browser
- **Fortsetzen** – ein unterbrochener Fall wird nach jedem Schritt lokal gesichert; die Startseite bietet „Weiter, wo du aufgehört hast“ an (verwerfen jederzeit möglich)
- **Fall des Tages + Tages-Streak** – erscheint, sobald ein Fall einmal komplett durchlaufen wurde: ein einzelner Schritt (ca. 2–4 Minuten) aus einem Fall, täglich neu. Welcher Schritt dran ist, richtet sich am Kompetenzprofil (Spinnennetz) aus – schwächere Schritte kommen häufiger vor, aber jeder Schritt kommt dran. Aufeinanderfolgende Tage bilden einen Streak (Flamme im Kopf); ein **Streak-Freeze** pro Woche fängt einen verpassten Tag ab. Tagesgrenze ist 4 Uhr morgens (Nachtdienst). Die Tagesfälle haben einen eigenen XP-Topf (`cr-daily`) und verändern die Highscores der Fälle nicht


## Eigene Fälle ergänzen

Die Falldaten liegen in `js/data/faelle.js` (ein Objekt pro Fall, `const fall1 =` …). Struktur pro Fall:

- `id` (für Direktlinks), `titel`, `setting`, `schwierigkeit`, `text` – Fallbeschreibung und Metadaten
- `cues` – Hinweise mit `relevant: true/false` und Feedback
- `clusters` – Bereiche in ATL-Benennung (werden bei Bedarf automatisch in ABEDL übersetzt, siehe `js/data/modelle.js`)
- `pes` – PESR-Bausteine (P, E, S, R, X als Distraktor) und `prioritaet`-Feld (akut / potenziell / chronisch)
- `smartZiele` – je 3 Optionen pro Cluster, eine SMART-konform
- `sechsW` – Satzbauer mit Lücken (Wer / Was / Wann / Wie oft / Womit / Wie)
- `evaluation` – Zielerreichung, Maßnahmenanpassung, Begründung

Neue Fälle werden ins `window.FAELLE`-Array am Dateiende aufgenommen und sind sofort spielbar. Tooltips, Level-System und Oberfläche passen sich automatisch an.


## Technisches

Kein Build, kein Framework, kein Server, keine externen Abhängigkeiten. Läuft vollständig im Browser, auch offline.

```
index.html              Hülle (Header, Fortschritt, Inhalt, Bottom-Bar, Sheet, Dialog)
css/app.css             Gestaltung, Design-Tokens (hell/dunkel), mobile-first
js/app.js               Zustand, Navigation, Auswertung, alle Bildschirme
js/data/faelle.js       die 12 Fälle (Inhalte, CC BY-SA 4.0)
js/data/modelle.js      ATL / AEDL / ABEDL: Bereichsnamen, Icons, Übersetzung, Ablenker-Cluster
js/data/fachbegriffe.js Tooltips
fonts/inter-var.woff2   Schrift (lokal)
sw.js · manifest.json   PWA
```

- Keine externen Ressourcen (keine CDN-Bibliotheken, keine Google Fonts, keine Tracker)
- Rekorde, Tages-Streak, Reflexionsnotizen und Einstellungen liegen im localStorage – keine Daten verlassen das Gerät
- Mobile-first: Wisch-Karten für die Cues, Bottom-Sheets statt Drag & Drop, Daumen-Zone unten, Safe-Areas für iPhone
- **Lern- und Prüfungsmodus**, **Pflegemodell wählbar** (ABEDL oder AEDL nach Krohwinkel, ATL nach Juchli – die Fälle sind identisch, nur die Bereichsnamen wechseln)
- **Fallbibliothek** mit Direktlinks: `index.html#fall-kara-pneumonie` öffnet einen bestimmten Fall (praktisch für Arbeitsaufträge)
- **Dark Mode** – folgt der Systemeinstellung, in den Einstellungen umschaltbar
- **PWA** – installierbar, danach offline nutzbar; Assets werden im Hintergrund aktualisiert

### Als native App (iOS / Android)

Die Trennung in Hülle, Daten und Logik ist so gewählt, dass der Ordner unverändert in eine [Capacitor](https://capacitorjs.com)-Hülle passt (`npx cap add ios`, `webDir` auf dieses Verzeichnis). Was dann noch zu tun wäre: Web-Share-API gegen das Capacitor-Share-Plugin tauschen, localStorage optional durch Preferences ersetzen, Statusleisten-Farbe setzen. Keine Änderung an Fällen oder Logik nötig.

### Als App auf dem iPhone installieren

1. Seite in **Safari** öffnen: [clinical-reasoning-trainer](https://florianloyns.github.io/clinical-reasoning-trainer/index.html)
2. Unten auf **Teilen** (Kasten mit Pfeil nach oben) tippen
3. **„Zum Home-Bildschirm"** wählen
4. CR-Trainer erscheint als App-Icon – startet fortan ohne Browser-Leiste, auch ohne Internetverbindung

> Auf Android: Chrome → Drei-Punkte-Menü → „App installieren"


## Datenschutz

Der Trainer ist als **datenschutzfreundliches Lernwerkzeug** konzipiert. Alle Verarbeitungsschritte geschehen lokal im Browser auf dem Endgerät der Lernenden. Konkret:

### Was der Trainer **nicht** tut

- **Keine Benutzerkonten, keine Anmeldung** – jede:r kann direkt loslegen
- **Keine Tracker** (kein Google Analytics, Matomo, Plausible, Sentry, Hotjar o. ä.)
- **Keine externen Scripte oder Bibliotheken** – alles, was geladen wird, stammt aus der eigenen HTML-Datei bzw. dem Icon-Ordner
- **Keine Google Fonts / Web-Fonts** – es wird ausschließlich der System-Font-Stack (`-apple-system`, `Segoe UI`, `Roboto` usw.) verwendet, d. h. keine externen Schriftrequests
- **Keine Cookies**
- **Keine Netzwerkaufrufe** zur Laufzeit (keine `fetch`-, `XMLHttpRequest`- oder `sendBeacon`-Aufrufe an Drittanbieter)

### Hosting auf GitHub Pages

Wird das Projekt über GitHub Pages ausgeliefert, sieht GitHub bei jedem Seitenabruf die IP-Adresse des Besuchers; das ist eine Eigenschaft des Hostings und nicht des Trainers selbst. Wer das vermeiden möchte, kann die HTML-Datei direkt vom eigenen Gerät oder einem Schul-Server ausliefern – der Trainer funktioniert ohne jede Änderung auch offline vom lokalen Dateisystem.

## Impressum

Verantwortlich: Florian Loyns. Pflichtangaben nach § 5 DDG und Kontakt: [Impressum](https://florianloyns.com/Impressum/)

## Lizenz

[MIT](LICENSE) für den Quelltext · [CC BY-SA 4.0](LICENSE-CONTENT.md) für die didaktischen Inhalte (Fälle, Fragen, Texte, Grafiken).

Nutzen, anpassen und weitergeben ist ausdrücklich erwünscht — auch im kommerziellen Kontext. Bei den Inhalten gilt: Namensnennung und Weitergabe bearbeiteter Fassungen unter denselben Bedingungen.


---

**Weg vom Auswendiglernen, hin zu begründetem pflegerischem Handeln.**
