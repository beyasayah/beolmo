# Copilot / AI Agent Instructions for this repository ✅

Purpose
- Help AI coding agents become productive quickly by documenting project-specific patterns, commands, and constraints.

Quick start (developer workflows)
- Dev server: `npm run dev` (Vite, HMR) — open the dev URL printed by Vite (usually http://localhost:5173).
- Build: `npm run build` (runs `tsc -b` then `vite build`) — the `tsc -b` step enforces TypeScript project reference builds.
- Lint: `npm run lint` (runs `eslint .`).
- Preview a production build: `npm run preview` (Vite preview).

High-level architecture & data flow
- Frontend-only React + TypeScript app using Vite as the bundler.
- Routes are defined in `src/main.tsx` (BrowserRouter + `Routes`). Current app routes: `/`, `/ai-stylist`, `/account`.
- UI is static and asset-driven; images are imported from `src/assets/*` and used directly in components (Vite asset imports).
- There is no backend server in this repo. However `express`, `multer`, and `cors` appear in `package.json` (likely for a server that would handle uploads), but no server source files exist here. Do not assume an upload API exists unless a backend is added.

Project conventions and notable patterns
- File layout:
  - `src/pages/` — Page components (e.g., `AIStylist.tsx`, `Account.tsx`).
  - `src/components/` — Reusable components (e.g., `navbar.tsx`).
  - `src/assets/` — Images and static media grouped in folders (e.g., `models/`, `items/`, `Home/`).
- Styling:
  - Each page typically has a sibling CSS file (`AIStylist.css`, `Account.css`) imported at the top of the component.
  - Some components import `../App.css` for shared styles (see `src/components/navbar.tsx`).
- Routing & navigation:
  - `src/main.tsx` mounts `Navbar` at the app root and defines all routes centrally. Use `useNavigate()` and `useLocation()` for navigation and conditional rendering (see `src/components/navbar.tsx`).
- DOM side-effects:
  - Page-level side effects are used in `Account.tsx` to lock page scroll: a `useEffect` sets `document.body.style.overflow = 'hidden'` on mount and restores on cleanup. Mirror this pattern when implementing modals or scroll-locking.
- Upload/drag-and-drop UI:
  - `AIStylist.tsx` contains UI for a wardrobe upload zone but no network/upload implementation — treat it as a pure client-side placeholder unless a backend is added.

TypeScript & build notes
- The repo uses project references: `tsconfig.json` references `tsconfig.app.json` and `tsconfig.node.json`. Building with `tsc -b` is required before `vite build`.
- React 19 and `react-router-dom` v7 are used — prefer hooks-based routing patterns found in the codebase.

Linting and static analysis
- ESLint configuration is at `eslint.config.js`. The project README suggests enabling type-checked ESLint rules for stricter checks; no CI workflow for lint/build is present in the repo.

Things to watch for (pitfalls & gotchas)
- There is no backend implementation; do not attempt to add fetch calls to non-existent endpoints without adding server code or API specs.
- Some asset filenames contain spaces (e.g., `Account cover.png`) — reference them as imports (the project already imports such assets successfully).
- Tailwind is listed in `devDependencies` but not currently wired/configured in the app — do not introduce Tailwind classes unless you add and configure Tailwind.

Examples (how to make common changes)
- Add a new page:
  1) Create `src/pages/MyPage.tsx` and `src/pages/MyPage.css`.
  2) Import and add a route in `src/main.tsx`: `<Route path="/my-page" element={<MyPage />} />`.
- Implementing an upload handler (front-end safe approach): add local file state and preview in `AIStylist.tsx`; keep server calls behind a feature flag until a server exists.

Do's and Don'ts for AI agents
- ✅ Do: follow existing code style (functional components, hooks, CSS modules-style per-file CSS imports).
- ✅ Do: reference `src/main.tsx`, `src/pages/*`, and `src/components/*` for examples of routing and style patterns.
- ❌ Don't: assume presence of a server or add network calls to endpoints that don't exist in the repo.
- ❌ Don't: modify `tsconfig` without ensuring `tsc -b` still succeeds.

What’s missing / places that need human review
- No tests or CI workflows are present — add them via PR after discussion.
- If you add a server, add a top-level `server/` folder, a minimal README for API contracts, and an integration test that proves uploads work end-to-end.

If anything above is unclear or you want additional coverage (CI, tests, API patterns), say which area to expand and I will iterate. 🙏
