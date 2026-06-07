---
name: Robos do Lucca visual redesign architecture
description: Etapa 3 design system — where images live, how new screens are wired.
---

**Image imports:** Use `@assets/IMG_4XXX_1780875254934.png` — the @assets alias points to `/attached_assets/` at the workspace root. Import in `src/data/characters.ts` and re-export via `CharacterData.thumbnail`.

**Character data source of truth:** `src/data/characters.ts` — exports `CHARACTER_DATA` (keyed by ClassId), `MENU_CHAR_ORDER`, `RARE_CHARS`, `COMMON_CHARS`. CLASSES in App.tsx still owns 3D robot colors + Three.js data; CHARACTER_DATA owns artwork + UI descriptions.

**New screens wired:** App screen state is `'menu'|'picker'|'game'|'bosses'|'citymap'|'powers'`. Routing order in App: bosses → citymap → powers → menu → picker → game (fallback).

**New component files:** `src/components/BossScreen.tsx`, `src/components/CityMapScreen.tsx`, `src/components/PowersScreen.tsx`. Boss data in `src/data/bosses.ts`, zone data in `src/data/zones.ts`.

**Why:** Keeping CLASSES in App.tsx avoids breaking the entire 3D robot-building system (1200+ lines of Three.js code reference it); CHARACTER_DATA is additive overlay for UI only.
