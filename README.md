# Kinderbüechli RDW

**App:** https://rdw8400.github.io/kinderbuechli/

**Nur für den internen Gebrauch im Rettungsdienst Winterthur.**

Das Kinderbüechli ist ein Hilfsmittel für die Mitarbeitenden des Rettungsdienstes Winterthur. Die Inhalte sind auf die Abläufe, Kompetenzen und das Material des RDW abgestimmt und ohne diese Voraussetzungen nicht übertragbar. Eine Verwendung durch Dritte ist nicht vorgesehen; der RDW übernimmt dafür keine Verantwortung. Die Anwendung ersetzt nicht die fachliche Beurteilung im Einzelfall.

Verantwortlich für den Inhalt: ärztliche Leitung Rettungsdienst Winterthur.
Inhaltliche Grundlage: Nachschlagewerk RDW Kindermedikamente, Version 3.2 (Stand 01/2027). App-Version 1.4.
Die Farben der Gewichtsklassen entsprechen den Farben der Einsatztaschen und dürfen nicht verändert werden.

## Aufbau
Alle Dateien liegen bewusst auf einer Ebene (keine Unterordner), damit der Upload über den Browser funktioniert.
Der frühere Ordner `icons/` wird nicht mehr verwendet und kann gelöscht werden.

| Datei | Zweck |
|---|---|
| `index.html` | Die ganze App (Inhalt, Logik, Design); `APP_VERSION` bei jeder Änderung erhöhen |
| `sw.js` | Offline-Speicher; `CACHE_VERSION` bei jeder Änderung ändern und mit hochladen |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `favicon-32.png` | Name und Icon auf dem Home-Bildschirm |
| `*.woff2` | Schrift (Atkinson Hyperlegible Next), lokal für den Offline-Betrieb |
| `CHANGELOG.md` | Was sich in welcher Version geändert hat |

## Neue Version veröffentlichen
«Add file → Upload files» → alle Dateien hineinziehen → «Commit changes». Nach ca. 1–2 Minuten online.
