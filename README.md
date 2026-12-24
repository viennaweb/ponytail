# Ponytail – Progressive Web App

Ponytail ist eine Trainings-App für Körperhaltung und Skoliose, mit den Modi Zuhause, Gym und Entspannen (ruhiger Dehn- und Mobilisationsfluss mit Atemkreis und Sprachansage). Die Übungen werden als 3D-Animationen vorgeführt. Die App kommt ohne Build-Schritt und ohne Abhängigkeiten aus und läuft auch offline.

## Aufbau

```
index.html              Seitengerüst (alle Ansichten), bindet CSS/JS ein, registriert den Service Worker
css/style.css           Gestaltung (Hell/Dunkel über light-dark())
css/fonts.css           Schriften Archivo + Inter, lokal eingebunden (keine Google-Anfragen)
js/app.js               gesamte Logik:
                          Zeile ~6    EX        Übungskatalog (Name, Kategorie, Dosierung b..m, Hinweise cu)
                          Zeile ~134  MUSC/MUS  Muskeln, Körperregionen, Haupt-/Nebenmuskeln je Übung
                          Zeile ~167  bodyMap   Körperkarte (vorne/hinten) zum Antippen und Anzeigen
                          Zeile ~192  backupSave/backupLoad  Daten sichern/wiederherstellen (JSON-Datei)
                          Zeile ~212  planRelax/plan()  Zusammenstellung einer Einheit (Fokus-Regionen bevorzugt; Entspannen sortiert Stand → Liegen)
                          Zeile ~445  fkR()     3D-Skelett (Vorwärtskinematik)
                          Zeile ~517  ANIM      Keyframes je Übung
                          Zeile ~621  SIDE      Seite je einseitiger Übung; die andere Seite wird gespiegelt
                          Zeile ~629  figSetup  / frameAt: Zeitachse, IK, Sonderoptionen (tether, kneel, rail, shPivot …)
                          Zeile ~768  propItems Geräte und Requisiten (Ringe, Bank, Wand, Langhantel …)
                          Zeile ~827  render3d  SVG-Renderer
                          Zeile ~928  say/startBreath  Stimme (speechSynthesis, de-DE) und Atemkreis 4 s ein / 6 s aus
                          Zeile ~934  count()   Countdown der letzten 5 Sekunden (Sprachausgabe, sonst eingebettete Aufnahmen)
                          Zeile ~1009  adapt()   Level-Anpassung nach Anstrengung und Schmerz (Antworten in Worten, intern Stufen 1–10)
                          Zeile ~232  cycle()   4-Wochen-Block (Ankommen, Aufbauen, Fordern, Erholen), wkDose, Wochenziel pro Körperregion
fonts/                  woff2-Dateien
icons/                  App-Icons (192, 512, maskable, Apple)
manifest.webmanifest    Name, Farben, Icons, Startseite
sw.js                   Service Worker (Offline-Cache)
```

## Lokal starten

Ein Service Worker funktioniert nur über `http://localhost` oder `https://`, nicht über `file://`.

```bash
cd pwa
python3 -m http.server 8080
# im Browser: http://localhost:8080
```

## Online stellen (nötig für die Installation auf dem Handy)

**GitHub Pages:**
1. Neues Repository anlegen und den Inhalt dieses Ordners hochladen (`index.html` muss im Hauptverzeichnis liegen).
2. Unter Settings → Pages bei „Source“ „Deploy from a branch“ wählen, dann `main` / `(root)`.
3. Nach etwa einer Minute ist die App unter `https://<name>.github.io/<repo>/` erreichbar.

**Alternativ Netlify Drop:** Den Ordner auf https://app.netlify.com/drop ziehen. Du bekommst sofort eine https-Adresse.

Alle Pfade sind relativ angegeben, deshalb funktioniert die App auch in einem Unterordner.

## Auf Android installieren

1. Die https-Adresse in **Chrome** öffnen.
2. Im Menü (⋮) **„App installieren“** bzw. „Zum Startbildschirm hinzufügen“ wählen.
3. Die App startet danach vom Startbildschirm im Vollbild und läuft auch offline.

## Nach einer Änderung

In `sw.js` die Konstante `VERSION` hochzählen (z. B. `ponytail-v2`). Sonst liefert der Cache auf installierten Geräten weiter die alten Dateien. Die Seite selbst holt sich die App immer zuerst aus dem Netz. Ein Neustart der App lädt also die neue Version.

## Daten

- Profil, Level, Gewichte und Einheiten werden im **localStorage** des Geräts gespeichert, unter dem Schlüssel `ponytail.v1`.
- Die Synchronisierung zwischen Geräten gibt es nur in der Claude-Artifact-Version (über `window.claude`). In der PWA wird dieser Teil übersprungen.
- Wer die Browserdaten löscht oder die App deinstalliert, verliert die gespeicherten Daten.

## Später: Play Store

Diese PWA lässt sich mit **Capacitor** (`npx cap add android`) oder als **TWA** (Bubblewrap) für den Play Store verpacken. Am Code muss dafür nichts geändert werden.
