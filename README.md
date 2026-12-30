# Karthik B — 3D Mission Control Portfolio + `/admin` CMS

A **non-conventional, single-viewport 3D Spatial Bento / Mission Control** portfolio designed so recruiters understand your experience, robotics deployments, testing depth, and projects in seconds — backed by a calm, non-irritating Three.js WebGL scene and a password-protected Django-style **`/admin`** CMS.

## Features
- **Single-Viewport Spatial Bento Cockpit** (no boring top navbar, no endless scrolling):
  - Calm Three.js 3D robotics core + orbiting shuttle nodes + LiDAR point cloud with gentle parallax and a `3D ON/OFF` toggle.
  - Interactive 5-layer architecture flow (`Robot Hardware → Robot Supervisor → API & Backend → Database & Infra → Operator Apps`).
  - Instant focused drawers for **Experience**, **Projects** (with category filters + legacy archive toggle), **Testing Matrix**, **Skills / Education / Certifications**, **Contact**, and **Resume PDF Preview & Download**.
  - Keyboard shortcuts: `1–5` to open drawers, `⌘K` / `Ctrl+K` command palette, `ESC` to close.
- **Django-Style `/admin` CMS**:
  - Navigate to `/admin` (or click `Admin` in the bottom dock).
  - Default demo password: **`karthik@admin2026`** (can also be overridden via `VITE_ADMIN_PASSWORD` in `.env`, or changed inside `/admin → Future Plan & Auth`).
  - Manage Profile, Contact links, **Website Numbers / Impact Stats**, Projects CRUD, Experience, Skills, Testing Matrix, Future Plan notes, JSON Export/Import backups, and **Resume PDF uploads** (stored in IndexedDB).

## Run Locally
```bash
npm install
npm run dev
```
- Live Portfolio: `http://localhost:5173/`
- Admin Panel: `http://localhost:5173/admin`

## Build & Deploy (Vercel)
```bash
npm run build
```
`vercel.json` is pre-configured with SPA rewrites so `/admin` works cleanly on direct refresh.

## Future Backend Upgrade Path
Today, `/admin` saves edits to `localStorage` and uploaded Resume PDFs to `IndexedDB` so you can test and customize immediately with zero backend cost. To make `/admin` edits publish globally to all visitors across devices, swap the storage functions in `src/utils/storage.js` to call a FastAPI + PostgreSQL/SQLite or Supabase API endpoint.
