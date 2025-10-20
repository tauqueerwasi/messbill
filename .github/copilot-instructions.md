## Quick summary

This is a small static frontend project (multiple HTML pages) for a hostel/mess administration UI. There is no server-side code in this repository — pages are plain HTML/CSS/JS and rely on browser storage and CDN assets. The guidance below highlights the project's structure, data flows, conventions, and concrete examples so an AI coding agent can make safe, helpful edits quickly.

## Big picture (what to know first)
- Project type: static multi-page frontend. All sources live under `frontend/` (e.g. `index.html`, `dashboard.html`, `add_items.html`, `payment.html`).
- No build step or package manager present (no `package.json`, no bundlers). Edit the files and open them in a browser or serve the folder with a static server for testing.
- State and integration: client-side only — persistent state uses `localStorage` (keys like `inventory`, `draft`, `theme`). External dependencies are CDN links (Bootstrap, FontAwesome, Google Fonts).

## Key files & examples (where to look first)
- `frontend/index.html` — login UI (function `login(event)`) that navigates to `dashboard.html` on success and demonstrates theme persistence.
- `frontend/dashboard.html` — the central navigation page; buttons call `goTo('page.html')` to change location.
- `frontend/add_items.html` — form logic that reads/writes `localStorage` keys `inventory` (JSON array) and `draft` (JSON object). Example usage: `let inventory = JSON.parse(localStorage.getItem("inventory")) || [];`
- `frontend/inventory.html`, `frontend/view_inventory.html`, `frontend/view-staff.html` — view pages that expect data written to `localStorage` by other pages.
- `frontend/payment.html` — modal pattern and toast UI. Modal element ids follow the `<name>Modal` convention (e.g. `qrModal`, `bankModal`) and are toggled by `openModal(type)` / `closeModal(type)` helpers.
- Images/assets: `frontend/pic.png`, `pic2.jpg`, `pic3.jpg` live next to HTML files and are referenced directly (relative paths).

## Common patterns and conventions to preserve
- Inline scripts: most pages include their JS directly inside `<script>` tags. When editing, keep scope/local variables isolated to avoid cross-page collisions.
- Navigation: pages navigate with `window.location.href` (e.g. `window.location.href = 'dashboard.html'`). There is no router or SPA framework.
- Storage shape: inventory entries are objects { name, quantity, price } stored in the `inventory` array. Keep these keys intact when reading/writing to avoid breaking other pages.
- Theme: theme persistence uses `localStorage` key `theme` with values `"dark"` or `"light"`. Many pages apply classes based on `localStorage.getItem('theme')`.

## How to run / test locally (developer workflows)
- Quick (open file): open `frontend/index.html` in any browser. This works for most visual checks.
- Recommended (static server): from repository root serve the folder and open the path to `frontend/index.html`:

  - Using Python (works on Windows PowerShell):
    python -m http.server 8000
    Then open: http://localhost:8000/frontend/index.html

  - Alternatively, use VS Code Live Server extension to serve `frontend/`.

- Debugging: use Browser DevTools. Check the Application (Storage) tab to inspect `localStorage` keys: `inventory`, `draft`, `theme`. Use Console to run small snippets such as `JSON.parse(localStorage.getItem('inventory') || '[]')`.

## Integration & external dependencies
- CDN assets: Bootstrap (`cdn.jsdelivr.net`) and FontAwesome are loaded via CDN in multiple pages. If offline testing is required, replace CDN links with local copies.
- No backend APIs are present. Any introduced API integration will require adding fetch/XHR calls and designing a migration from `localStorage` to server storage.

## Editing guidance for AI agents (safe, concrete rules)
- Preserve localStorage key names (`inventory`, `draft`, `theme`) unless you update ALL pages that read/write them.
- When adding new pages, mirror existing patterns: include the same FontAwesome/Bootstrap includes, use `goTo('newpage.html')` on dashboard and follow modal/id naming conventions if you add modals.
- Avoid global variables that conflict with existing inline scripts. Prefer wrapping new logic in an IIFE or named function.
- If you relocate inline JS into external files, update every HTML file that expects the script to execute (no implicit bundling happens).

## Debugging hints (concrete checks)
- If a page appears blank or styles missing: verify CDN requests in Network tab — blocked CDN will break Bootstrap/FontAwesome styling.
- If inventory data is missing: in Console run `localStorage.getItem('inventory')` to confirm content; `JSON.parse(...)` will show structure.
- Modal toggles rely on element ids like `qrModal`. Search for `Modal` in the `frontend/` folder to discover similar patterns.

## Pull request tips
- Screenshots of the UI state (before/after) are very helpful since there are no automated UI tests.
- If changing storage shape, include a small migration snippet (run on page load) and document the migration in the PR description.

---
If any section is unclear or you'd like more specific examples (e.g., extracting inline scripts to a common `app.js`, adding automated tests, or integrating a small backend), tell me which direction and I'll update this file accordingly.
