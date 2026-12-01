# Just Career · Demo

Klickbare Demo des Paarvergleichs für den Prototyp „Just Career“ (Angebot an die Just-Go-For-It GmbH).
Beispielwerte; es werden keine Daten gespeichert oder übertragen.

## Was die Demo zeigt

| Lastenheft | In der Demo |
| --- | --- |
| F01, F03 | Paarvergleich mit je 10 Beispielwerten, getrennte Abläufe und Texte für Arbeitssuchende (du) und Arbeitgebende (Sie) |
| F02 | Rangfolge nach Punkten; Gleichstand per direktem Vergleich, bei Kreisen geteilter Platz |
| F04 | Ergebnis mit Rangfolge und kurzer Erläuterung, ohne Bewertung |
| F05 | Ergebnis als PDF speichern (Druckansicht) |
| F06 | Beispiel-Datensatz als CSV |
| F07 | Fortschrittsanzeige |
| F08 | Einwilligung vor dem Start |
| F09 | Deutsch und Englisch, umschaltbar |
| F15, F16 | Kontaktbereich mit freiwilliger Ergebnisübermittlung (in der Demo ausgeschaltet) |
| Hinweis zu 45 Paaren | Beide Verfahren: vollständig (45 Paare) und verkürzt (höchstens 25 Fragen), unter „Demo-Einstellungen“ |
| N01, N02 | Mobil zuerst, große Tippflächen, Tastaturbedienung (← →), sichtbarer Fokus, Screenreader-Hinweise |

## Aufbau

- `index.html` – Seitengerüst
- `style.css` – Gestaltung, inkl. Druckansicht für das PDF
- `ranking.js` – Logik der Rangfolge (vollständiges und verkürztes Verfahren), unabhängig testbar
- `app.js` – Abläufe, Texte (DE/EN) und Beispielwerte

Keine Abhängigkeiten, kein Build-Schritt. Lokal einfach `index.html` im Browser öffnen.
