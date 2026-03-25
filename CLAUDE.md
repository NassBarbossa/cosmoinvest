# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build

## Architecture

CosmoInvest is an educational gamified web app teaching kids (7-12) investment basics through 5 space-themed planets. Built with **React 19 + Vite 7**, plain JavaScript (no TypeScript).

### Navigation

No router library. `App.jsx` manages screen state (`home`, `map`, `planet`) and renders the appropriate page component. Flow: **Home → SolarMap → QuizPlanet/SimulationPlanet → SolarMap**. BadgeWall is an overlay toggled from SolarMap.

### State & Persistence

All state lives in `App.jsx` via `useState`. User progress (completion + star ratings per planet) persists to `localStorage` under key `cosmoinvest-progress`. No external state management library.

### Planet System

`src/data/planets.js` defines 5 planets, each either `type: 'quiz'` (multiple-choice questions) or `type: 'simulation'` (multi-round investment game). Planets unlock sequentially — a planet requires the previous one to be completed.

- **Quiz planets** (Pluton, Mars): 5 questions each, star rating based on correct answers (3★=100%, 2★≥60%, 1★≥1)
- **Simulation planets** (Jupiter, Saturne, Neptune): 3-round budget games with risk/reward mechanics, stars based on profit percentage

### Key Directories

- `src/pages/` — Screen components (Home, SolarMap, QuizPlanet, SimulationPlanet, BadgeWall)
- `src/components/` — Reusable components (Planet renders 3D CSS planets, Stars renders animated background)
- `src/data/` — Planet definitions, quiz questions, simulation scenarios
- `src/utils/sounds.js` — Web Audio API sound effects (success/error melodies)

### Styling

All custom CSS — no UI library. Uses CSS variables defined in `src/index.css` for the space theme color palette. Planet-specific visuals use inline styles with CSS gradients. Font: Fredoka (body) and Space Mono (titles/numbers).
