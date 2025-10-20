Hostel Admin — Conversion notes

What I converted
- All files from `frontend/` converted into React + TypeScript pages under `src/pages/` (placeholders replicating functionality).
- Auth flow: `src/auth/AuthContext.tsx`, `src/auth/mockAuth.ts`, `src/auth/ProtectedRoute.tsx`.
- Mock API: `src/api/mockApi.ts` (localStorage backed).
- UI components: `src/components/*` (Layout, Button, Input, Card, Modal).

How to run
1. Install deps: `npm install`
2. Run dev server: `npm run dev` (opens at http://localhost:5173)

Quick checklist (Acceptance criteria)
- Login page (`/login`) with validation: implemented using react-hook-form + yup.
- ProtectedRoute redirects unauthenticated users to `/login` and wraps pages in `Layout`.
- Students page shows mock data + search + pagination (uses `mockApi.getStudents`).
- Inventory pages use `localStorage` and `mockApi` for CRUD.

Next steps to make this production-ready
- Replace `mockAuth` and `mockApi` with real backend endpoints. See comments in `src/api/mockApi.ts` and `src/auth/mockAuth.ts`.
- Add ESLint/Prettier/Husky for code quality.
- Flesh out UI components into a design system and add responsive accessibility polish.
- Add end-to-end tests if desired.
