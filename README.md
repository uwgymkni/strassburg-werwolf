# Straßburg-Werwolf 🦢

Mobile PWA zur **digitalen Rollenverteilung** für das Werwolf-Spiel „Straßburg".
Keine Spielleitung, keine Nachtphase – nur Rollen mischen und reihum am Smartphone aufdecken.

## Funktionsweise

1. Spieleranzahl wählen (4–22)
2. Sonderrollen per Checkbox aktivieren (jede genau einmal)
3. App erzeugt automatisch ein gültiges Rollenset:
   - Störche nach Spielerzahl (8–10 → 2, 11–14 → 3, 15–18 → 4, 19–22 → 5)
   - gewählte Sonderrollen je einmal
   - Rest mit **Parlamentariern** aufgefüllt → Summe = Spielerzahl
4. „Rollen verteilen" → Rollen werden gemischt (Fisher–Yates)
5. Smartphone reihum geben: *„Spieler X bereit?"* → *Rolle anzeigen* → *Verdecken* → *Weitergeben* → *Weiter*
6. Nach dem letzten Spieler: *„Alle Rollen wurden verteilt."* → *Neues Spiel*

Es werden **keine Daten gespeichert** – alles läuft rein im Speicher und vollständig offline.

## Starten

```bash
npm install
npm run dev      # Entwicklungsserver (http://localhost:5173)
npm run build    # Produktions-Build inkl. PWA-Service-Worker → dist/
npm run preview  # Produktions-Build lokal testen
```

Für den Offline-/Installierbar-Modus (PWA) den **Build** verwenden (`npm run build` + `npm run preview`),
da der Service-Worker nur im Production-Build aktiv ist. Im Browser dann „Zum Startbildschirm hinzufügen".

## Technik

- React 18 + TypeScript + Vite
- `vite-plugin-pwa` (Service-Worker, Offline-Cache, Manifest)
- Reine Client-App: keine Datenbank, kein Login, kein Backend

## Bilder

Die Rollenbilder stammen **direkt aus `Werwolf_Straßburg.pdf`** und wurden mit `pdfimages`
extrahiert (9 eindeutige Motive). Sie liegen unter `src/assets/roles/`:

| Datei | Rolle | Team |
|-------|-------|------|
| `parlamentarier.png` | Parlamentarier | Dorf |
| `seher.png` | Seher | Dorf |
| `flammkuchenhexe.png` | Flammkuchenhexe | Dorf |
| `buergermeister.png` | Bürgermeister | Dorf |
| `amor.png` | Amor | Dorf |
| `bilderjaeger.png` | Bilderjäger | Dorf |
| `storch.png` | Storch | Störche |
| `alpha-storch.png` | Alpha-Storch | Störche |
| `storchenei.png` | Storchenei | Neutral |

Neuextraktion (falls die PDF aktualisiert wird):

```bash
pdfimages -png Werwolf_Straßburg.pdf /tmp/img
# eindeutige Motive per Hash ermitteln und passend nach src/assets/roles/ kopieren
```

## Projektstruktur

```
src/
  roles.ts            Rollendefinitionen (Name, Team, Bild, Beschreibung)
  gameLogic.ts        Storchzahl, Rollenset-Erzeugung, Shuffle
  App.tsx             Zustandsmaschine: setup → reveal → end
  components/
    SetupScreen.tsx   Spielerzahl, Sonderrollen, Übersicht
    RoleReveal.tsx    Reihum-Aufdecken (bereit → anzeigen → verdecken → weiter)
    EndScreen.tsx     Abschluss + Neues Spiel
  styles.css          Mobile-First-Design, große Buttons
```


> **Abgeschaltet seit 25.12.2026.** Die Seite zeigt nur noch einen Hinweis. Die gebaute Fassung liegt im Zweig `gh-pages` (Commit `cbd023f`), der Quelltext hier.
