# 🦁 Beast Hunters Strasbourg

Eine mobile Missions-App für eine Schulexkursion ins **Zoologische Museum Straßburg**.
8 Expeditions-Missionen im Mobile-Game-Stil — gebaut mit reinem HTML, CSS und Vanilla JavaScript.
Basiert auf der bewährten App „Plant Hunters Strasbourg" (gleiche Architektur, neues Thema).

- ✅ Kein Backend, keine Anmeldung, keine externen Dienste
- ✅ Funktioniert offline (PWA mit Service Worker)
- ✅ Fortschritt + Teamname werden lokal gespeichert (LocalStorage)
- ✅ Optimiert für iPhone & Android, Dark Mode in Safari-/Gold-Tönen, große Touch-Buttons
- ✅ Installierbar auf dem Homescreen

## Features

- **8 Missionen** (⚔️ Arena-Champion bis 🏆 Museumsstar) mit Teaser, Auftrag,
  📸 Foto-Beweis und 📝 Team-Talk
- **Teamname**: wird beim ersten Start abgefragt und auf der Startseite angezeigt
- **Missionsstatistik**: „X von 8 Tierakten vervollständigt"
- **Zufälliger Forschungstipp** bei jedem Start
- **Abschlussbildschirm** mit Forscherstatus **MASTER ZOOLOGIST** und großem Konfetti
- **Reset** („Neue Expedition starten") mit Sicherheitsabfrage — löscht Tierakten
  und Teamname für die nächste Gruppe

## Projektstruktur

```
beast-hunters-strasbourg/
├── index.html              # Einstiegspunkt (Startseite + Missionsansicht)
├── manifest.webmanifest    # PWA-Manifest (Name, Icons, Farben)
├── sw.js                   # Service Worker (Offline-Cache)
├── css/
│   └── style.css           # Komplettes Design (CSS-Variablen, Dark Mode)
├── js/
│   ├── missions.js         # Missionsdaten, Erfolgsmeldungen, Forschungstipps
│   └── app.js              # App-Logik (Rendering, Speichern, Animationen)
├── icons/                  # App-Icons (SVG + PNG, inkl. maskable & Apple)
└── tools/
    └── generate_icons.py   # Erzeugt die PNG-Icons neu (nur Python-Stdlib)
```

## Lokal testen

Wegen des Service Workers braucht es einen lokalen Webserver (nicht `file://`):

```bash
cd beast-hunters-strasbourg
python3 -m http.server 8000
```

Dann im Browser öffnen: `http://localhost:8000`

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub anlegen, z. B. `beast-hunters-strasbourg`.
2. Projekt hochladen:

   ```bash
   cd beast-hunters-strasbourg
   git init
   git add .
   git commit -m "Beast Hunters Strasbourg"
   git branch -M main
   git remote add origin https://github.com/<DEIN-NAME>/beast-hunters-strasbourg.git
   git push -u origin main
   ```

3. Auf GitHub: **Settings → Pages → Source: „Deploy from a branch"**,
   Branch `main`, Ordner `/ (root)`, dann **Save**.
4. Nach ca. 1 Minute ist die App erreichbar unter:
   `https://<DEIN-NAME>.github.io/beast-hunters-strasbourg/`

Alle Pfade in der App sind relativ — sie läuft daher ohne Anpassung in einem
Unterverzeichnis von GitHub Pages.

## Einsatz auf der Exkursion

1. Schülerinnen und Schüler öffnen die URL **einmal mit Internet**.
2. Optional „Zum Home-Bildschirm hinzufügen" → App-Icon wie eine echte App.
3. Danach funktioniert alles **ohne Internetverbindung** — der Service Worker
   liefert die App aus dem Cache.
4. Fortschritt und Teamname bleiben auf dem Gerät gespeichert, auch nach
   Browser-Neustart.
5. Über „🔄 Neue Expedition starten" lässt sich alles für die nächste Gruppe
   zurücksetzen (inklusive neuer Teamname-Abfrage).

## App aktualisieren

Wenn du Inhalte änderst (z. B. Missionen in `js/missions.js`), erhöhe in
`sw.js` die Versionsnummer (`beast-hunters-v1` → `beast-hunters-v2`), damit
alle Geräte die neue Version laden.

## Icons neu erzeugen

```bash
python3 tools/generate_icons.py
```

Benötigt nur Python 3, keine zusätzlichen Pakete.
