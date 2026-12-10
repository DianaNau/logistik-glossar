# Logistik-Glossar

Web-App zum Anlegen, Anzeigen, Durchsuchen, Bearbeiten und Löschen von Logistikbegriffen.

## Technik

- **Frontend:** React mit TypeScript, Vite, React Router
- **Backend:** Express mit TypeScript
- **Daten:** JSON-Datei (`backend/data/entries.json`)

## Voraussetzungen

- Node.js 22.22 oder neuer

## Installation

Einmalig in beiden Ordnern die Abhängigkeiten installieren:

```
cd backend
npm install
cd ../frontend
npm install
```

## Starten

Backend und Frontend laufen in zwei getrennten Terminals.

**Terminal 1 – Backend** (läuft auf http://localhost:3000):

```
cd backend
npm run dev
```

**Terminal 2 – Frontend** (läuft auf http://localhost:5173):

```
cd frontend
npm run dev
```

Danach im Browser http://localhost:5173 öffnen.

## Funktionen

- Übersicht aller Begriffe mit Suche (Begriff, Definition, Kategorie, Abkürzung, Synonyme, Tags)
- Filter nach Kategorie
- Detailseite mit Bild und YouTube-Video
- Neue Einträge anlegen, bestehende bearbeiten und löschen

## API

| Methode | Pfad               | Beschreibung               |
|---------|--------------------|----------------------------|
| GET     | /api/entries       | Alle Einträge              |
| GET     | /api/entries/:id   | Einen Eintrag              |
| POST    | /api/entries       | Neuen Eintrag anlegen      |
| PUT     | /api/entries/:id   | Eintrag ändern             |
| DELETE  | /api/entries/:id   | Eintrag löschen            |