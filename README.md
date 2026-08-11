# Candidate Management System — Abdullah's Part

Owner: **Muhammad Abdullah**
Branch: `feature/abdullah-dashboard`

## Responsibilities covered in this build
- Dashboard statistics (Total, New, Interview, Selected, Rejected, Recent Candidates)
- Candidate Details page (personal info, skills, education, experience)
- Status management (change application status from the details page)
- Recruiter notes section (view/edit/save)
- Shared API request utilities (`src/api/api.js`, `src/api/candidateService.js`)
- Loading and API error handling (shared `Loader` and `Alert` components, used on every data-fetching page)

## Included as placeholders (not final — owned by teammates)
- `src/pages/CandidateList.jsx` → Aoun (`feature/aoun-candidate-list`)
- `src/pages/AddCandidate.jsx`, `src/pages/EditCandidate.jsx` → Abu Sufyan (`feature/abu-candidate-form`)
- `src/layout/Sidebar.jsx`, `src/layout/Header.jsx` → minimal versions so the app runs standalone; final layout owned by Aoun

These placeholders exist only so the app runs end-to-end right now. When teammates merge their branches, their real files replace these — same file paths, same shared components/design tokens, so there should be minimal conflict.

## How to run

1. Install dependencies:
   ```
   npm install
   ```

2. Start the mock API (json-server) — keep this running in one terminal:
   ```
   npm run server
   ```
   This serves `db.json` at `http://localhost:3001/candidates`.

3. In a second terminal, start the app:
   ```
   npm run dev
   ```
   Open the printed local URL (usually `http://localhost:5173`).

## Notes
- All design tokens (colors, spacing, radius) are in `src/index.css` — do not hardcode new colors in pages, use the CSS variables.
- All candidate API calls go through `src/api/candidateService.js` — don't call `fetch` directly in pages.
- Candidate status is always one of: `New`, `Interview`, `Selected`, `Rejected`.
