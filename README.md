# 🌿 Plant Hunters Strasbourg

Eine mobile Missions-App für eine Schulexkursion in den **Botanischen Garten Straßburg**.
8 Entdecker-Missionen im Mobile-Game-Stil — gebaut mit reinem HTML, CSS und Vanilla JavaScript.

- ✅ Kein Backend, keine Anmeldung, keine externen Dienste
- ✅ Funktioniert offline (PWA mit Service Worker)
- ✅ Fortschritt wird lokal im Browser gespeichert (LocalStorage)
- ✅ Optimiert für iPhone & Android, Dark Mode, große Touch-Buttons
- ✅ Installierbar auf dem Homescreen

## Projektstruktur

```
plant-hunters-strasbourg/
├── index.html              # Einstiegspunkt (Startseite + Missionsansicht)
├── manifest.webmanifest    # PWA-Manifest (Name, Icons, Farben)
├── sw.js                   # Service Worker (Offline-Cache)
├── css/
│   └── style.css           # Komplettes Design (CSS-Variablen, Dark Mode)
├── js/
│   ├── missions.js         # Missionsdaten + Erfolgsmeldungen
│   └── app.js              # App-Logik (Rendering, Speichern, Animationen)
├── icons/                  # App-Icons (SVG + PNG, inkl. maskable & Apple)
└── tools/
    └── generate_icons.py   # Erzeugt die PNG-Icons neu (nur Python-Stdlib)
```

## Lokal testen

Wegen des Service Workers braucht es einen lokalen Webserver (nicht `file://`):

```bash
cd plant-hunters-strasbourg
python3 -m http.server 8000
```

Dann im Browser öffnen: `http://localhost:8000`

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub anlegen, z. B. `plant-hunters-strasbourg`.
2. Projekt hochladen:

   ```bash
   cd plant-hunters-strasbourg
   git init
   git add .
   git commit -m "Plant Hunters Strasbourg"
   git branch -M main
   git remote add origin https://github.com/<DEIN-NAME>/plant-hunters-strasbourg.git
   git push -u origin main
   ```

3. Auf GitHub: **Settings → Pages → Source: „Deploy from a branch"**,
   Branch `main`, Ordner `/ (root)`, dann **Save**.
4. Nach ca. 1 Minute ist die App erreichbar unter:
   `https://<DEIN-NAME>.github.io/plant-hunters-strasbourg/`

Alle Pfade in der App sind relativ — sie läuft daher ohne Anpassung in einem
Unterverzeichnis von GitHub Pages.

## Einsatz auf der Exkursion

1. Schülerinnen und Schüler öffnen die URL **einmal mit Internet** (z. B. im WLAN der Schule).
2. Optional „Zum Home-Bildschirm hinzufügen" → App-Icon wie eine echte App.
3. Danach funktioniert alles **ohne Internetverbindung** — der Service Worker
   liefert die App aus dem Cache.
4. Der Fortschritt bleibt auf dem jeweiligen Gerät gespeichert, auch nach
   Browser-Neustart.
5. Über „🔄 Neue Expedition starten" (unten auf der Startseite) lässt sich
   alles für die nächste Gruppe zurücksetzen.

## App aktualisieren

Wenn du Inhalte änderst (z. B. Missionen in `js/missions.js`), erhöhe in
`sw.js` die Versionsnummer (`plant-hunters-v1` → `plant-hunters-v2`), damit
alle Geräte die neue Version laden.

## Icons neu erzeugen

```bash
python3 tools/generate_icons.py
```

Benötigt nur Python 3, keine zusätzlichen Pakete.
