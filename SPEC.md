# DRW Skincare Member Portal

## Purpose
Static DRW Skincare catalog (pink/gold design kept) + member portal. Each member sees the prices of their own position and every position below it; visitors only see Umum.

## Structure
- Static site in `/app` (HTML + `assets/js`, `assets/css`), served on port 3000 by `frontend/serve.py` (`yarn dev`). Hidden paths: dotfiles, `memory/`, `backend/`, `frontend/`, `test_reports/`.
- Backend `backend/server.py` (FastAPI, port 8001, MongoDB `drw_skincare`), Clerk helper `backend/clerk_auth.py`.
- Pages: `masuk.html` (Clerk SignIn), `daftar.html` (Clerk SignUp), `portal.html` (dashboard; `#admin` = admin console).

## Auth (Emergent-managed Clerk)
- Sign-in methods: Google + email/password. Clerk browser build is loaded by `assets/js/clerk-client.js` (ui.browser.js + clerk.browser.js v6) from `/api/clerk/config`.
- `assets/js/auth-member.js` (`window.DRW_AUTH`) loads `/api/me` + `/api/prices` with the session token.
- First admin: `ADMIN_EMAIL=drw.skincare.indonesia1@gmail.com` (backend/.env). That person signs up with that email (verified) and becomes admin on first sign-in. Everyone else starts as `Umum`.

## Roles and price visibility (enforced on the server)
ROLES (code): admin > Manager > Supervisor > Consultant > Umum (default).
| Role | Price columns returned by `/api/prices` | Own (buying) price |
|---|---|---|
| admin | Manager, Supervisor, Consultant, Umum | Umum |
| Manager | Manager, Supervisor, Consultant, Umum | Manager |
| Supervisor | Supervisor, Consultant, Umum | Supervisor |
| Consultant | Consultant, Umum | Consultant |
| Umum / visitor | Umum only (visitors: public `assets/js/price-umum-data.js`) | Umum |
- Tier prices live only in `backend/data/price-tiers.json` (not served). The public site has Umum prices only.
- Catalog, product detail, cart and checkout use the member's own price (`assets/js/price-level.js`, `window.DRW_PRICE`).

## Flows
- Member: sign up → portal → "Ajukan posisi" (Consultant/Supervisor/Manager) → pending (keeps current prices) → admin approves → new columns appear.
- Admin (`portal.html#admin`): pending requests (Setujui / Tolak) and all members with a role picker (roles from the API). At least one admin must remain (409).

## API
- `GET /api/health` · `GET /api/clerk/config`
- `GET /api/me` (auth) · `POST /api/me/position-request {position}` (auth)
- `GET /api/prices` (auth; 401 without a token)
- `GET /api/users` (admin) · `PATCH /api/users/{user_id}/role {role}` (admin) · `POST /api/users/{user_id}/reject-request` (admin)

## Pricing source
Owner's sheet "harga baru Manager, Supervisor, Consultant dan umum.xlsx" (column Reseller = Consultant). "New" variants preferred. 62/63 products mapped; Bloome Micellar Water 100 ml is not in the sheet and keeps Rp 90.000 for every position.
