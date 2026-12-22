# INTERNHUB Frontend (JavaScript + React + Vite)

INTERNHUB is a student-focused internship discovery, career readiness, skill gap analysis, learning roadmap, and application tracking frontend built with **pure JavaScript (ES6+), React, React Router, Tailwind CSS, and Vite**.

It is cleanly structured to connect later to a **Python + Django + Django REST Framework + PostgreSQL** backend. No TypeScript, Express, Firebase, or MongoDB is used.

---

## Tech Stack
- HTML5, CSS3, JavaScript (ES6+ / JSX)
- React 19 & React Router DOM
- Tailwind CSS v4 (`@import "tailwindcss";`)
- Lucide React icons
- Vite build tool

---

## Folder Structure
```
src/
├── assets/images/            # Preserved UI images
├── components/               # Reusable layout, cards, badges, charts, states
├── context/AppContext.jsx    # Global student & tracker state
├── data/mockData.js          # Sample jobs, roles, profile, 8-category roadmap
├── hooks/useDebounce.js      # Custom debounce hook
├── pages/                    # 13 routed pages (Entry, Auth, Dashboard, etc.)
├── services/                 # API client & DRF-ready service files
│   ├── api.js
│   ├── authService.js
│   ├── jobService.js
│   ├── applicationService.js
│   └── profileService.js
├── utils/                    # Pure calculation & validation logic
│   ├── readinessCalculator.js
│   ├── matchCalculator.js
│   ├── analyticsCalculator.js
│   └── validators.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## Run Locally in VS Code
1. Install Node.js (v18+ recommended).
2. Open this folder in VS Code and run:
   ```bash
   npm install
   npm run dev
   ```
3. Copy `.env.example` to `.env.local` when preparing to connect your Django backend:
   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000/api
   VITE_USE_MOCK_DATA=true
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---

## Demo Mode vs Real Backend Mode
- **Demo Mode (`VITE_USE_MOCK_DATA=true`)**: Uses `src/data/mockData.js` and stores non-sensitive UI state (saved job IDs, application notes, readiness checkboxes) in `localStorage`. **Passwords are never stored in `localStorage`.**
- **Real Backend Mode (`VITE_USE_MOCK_DATA=false`)**: Routes all calls in `src/services/` via `fetch()` to `VITE_API_BASE_URL`.

---

## Expected Django REST Framework Endpoints
| Feature | Method & Endpoint |
| --- | --- |
| Login | `POST /api/auth/login/` |
| Register | `POST /api/auth/register/` |
| Logout | `POST /api/auth/logout/` |
| Password Reset | `POST /api/auth/password-reset/` |
| List Opportunities | `GET /api/jobs/` |
| Opportunity Detail | `GET /api/jobs/:id/` |
| Saved Jobs | `GET / POST / DELETE /api/saved-jobs/` |
| Applications | `GET / POST / PATCH /api/applications/` |
| Student Profile | `GET / PATCH /api/profile/` |
