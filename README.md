# NEXTGEN Football Academy

React 19 + TypeScript + Tailwind CSS 4 + Framer Motion + GSAP ScrollTrigger + Three.js (+ Lenis smooth scroll).

    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Admin portal
`/admin` — demo login **admin / nextgen2026** (client-side demo auth only; replace with a real backend before production).
Manage players, teams, coaches, matches, training schedules, registrations (approve → creates the player) and news.
All data lives in `localStorage` (key `nextgen-db-v1`); "Reset demo data" on the dashboard restores the seed.

## Structure
- `src/data/seed.ts` demo content · `src/store/AcademyContext.tsx` state + CRUD + persistence
- `src/components` Football3D (shader-based 3D ball + particles), Loader, Layout/page transitions, cards, UI primitives
- `src/pages` public pages · `src/admin` dashboard + generic `Resource` CRUD component

## Imagery
No photography ships with the project: players/coaches/facilities use illustrated SVG art generated in code
(`components/PlayerArt.tsx`). Uploaded player photos (registration form / admin) replace the illustrations automatically.
