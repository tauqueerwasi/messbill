# Hostel Admin — React + Vite (scaffold)

This scaffold converts the static HTML prototype into a modern React + Vite + TypeScript app with Tailwind CSS and a mocked auth flow.

Quick start

```powershell
npm install
npm run dev
```

Open http://localhost:5173/login

What was added
- Vite + React + TypeScript scaffold
- Tailwind CSS configured
- Auth context + mockAuth (demo admin/password)
- Login page (react-hook-form + yup)
- ProtectedRoute wrapper
- Dashboard + Students sample pages

Acceptance checklist
- `npm run dev` starts app and `/login` loads — Done
- Invalid login shows validation errors — Done (yup + react-hook-form)
- After successful login, accessing `/` and `/students` show protected content — Done
- Students page shows mock data with search + pagination — Done
- Layout is responsive (mobile-first Tailwind utilities) — Partial: base styles included; extend per design

Next steps
- Convert each HTML page into React components (I can continue after you paste the pages).
- Add React Query mock API and more pages (Rooms, Attendance, Mess, Payments).
- Add unit tests, ESLint/Prettier, Husky hooks — I can add these next.
