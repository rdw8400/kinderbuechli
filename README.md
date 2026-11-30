# Kinderbüechli RDW

**App:** https://rdw8400.github.io/kinderbuechli/

Entscheidungshilfe für die präklinische Behandlung von Kindern beim Rettungsdienst Winterthur (RDW).
Bei der Anfahrt Alter oder Gewicht eingeben, und die App zeigt die wichtigsten Parameter und Medikamentendosierungen der passenden Gewichtsklasse.

- **Inhaltliche Grundlage:** Nachschlagewerk RDW Kindermedikamente, Version 3.2 (Stand 01/2027)
- **App-Version:** 1.3
- **Wichtig:** Die Farben der Gewichtsklassen entsprechen den Farben der Einsatztaschen und dürfen nicht verändert werden.

## Aufbau

| Datei | Zweck |
|---|---|
| `index.html` | Die ganze App (Inhalt, Logik, Design) in einer Datei |
| `sw.js` | Service Worker: App funktioniert offline, Hinweis bei neuer Version |
| `manifest.webmanifest` | Name und Icon, wenn die App auf dem Handy-Homescreen abgelegt wird |
| `icons/` | App-Icon in verschiedenen Grössen |
| `.nojekyll` | Sorgt dafür, dass GitHub Pages die Dateien unverändert ausliefert |
| `CHANGELOG.md` | Was sich in welcher Version geändert hat |

## Neue Version veröffentlichen

1. Änderungen in `index.html` machen und dort `APP_VERSION` erhöhen (z. B. `App 1.4`).
2. In `sw.js` `CACHE_VERSION` gleich mitziehen (z. B. `app-1.4`). Ohne diesen Schritt bekommen installierte Handys die neue Version nicht angezeigt.
3. Eintrag in `CHANGELOG.md` ergänzen.
4. Commit und Push auf `main`. GitHub Pages veröffentlicht automatisch (dauert ca. 1 Minute).

## Wichtig für Änderungen

Alle Pfade sind relativ (z. B. `icons/icon-192.png`, nicht `/icons/...`), weil die App unter `/kinderbuechli/` läuft. Bitte so beibehalten.

## Lokal testen

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Hinweis

Die App ist eine Entscheidungshilfe und ersetzt nicht die klinische Beurteilung. Verantwortlich für den Inhalt ist die ärztliche Leitung des RDW.
