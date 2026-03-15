# SkillBridge Backend API

> REST API for the SkillBridge Agniveer Career Transition Platform  
> Built with **Node.js · Express · SQLite (better-sqlite3) · JWT Auth**

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create your .env (already included, just edit JWT_SECRET)

# 3. Seed demo data
npm run seed

# 4. Start the server
npm run dev       # development (nodemon auto-restart)
npm start         # production
```

Server runs at: `http://localhost:5000`

---

## API Endpoints

### Auth — `/api/auth`

| Method | Path | Body | Description |
|--------|------|------|-------------|
| POST | `/register` | `{ name, email, password, role }` | Register candidate or recruiter |
| POST | `/login` | `{ email, password }` | Login, returns JWT |
| POST | `/refresh` | `{ refreshToken }` | Get new access token |
| POST | `/logout` | `{ refreshToken }` | Invalidate refresh token |

### Candidates — `/api/candidates` *(requires Bearer token, candidate role)*

| Method | Path | Body/Params | Description |
|--------|------|-------------|-------------|
| GET | `/me` | — | Get own full profile + skills |
| PUT | `/me` | `{ name, phone, branch, ... }` | Update profile |
| POST | `/me/skills` | `{ skills: [{skill_name, skill_type}] }` | Replace skill list |
| POST | `/me/document` | form-data: `document` (file) | Upload qualification doc |
| GET | `/me/career` | — | Get career key for role lookup |

### Recruiters — `/api/recruiters` *(requires Bearer token, recruiter role)*

| Method | Path | Query/Body | Description |
|--------|------|------------|-------------|
| GET | `/me` | — | Get own recruiter profile |
| PUT | `/me` | `{ company_name, designation }` | Update profile |
| GET | `/candidates` | `?branch=Army&search=Ravi&page=1` | List/search all candidates |
| GET | `/candidates/:id` | — | View one candidate's full profile |
| POST | `/save/:candidateId` | — | Toggle bookmark on a candidate |
| GET | `/saved` | — | Get all bookmarked candidates |
| POST | `/offer/:candidateId` | `{ message }` | Send hire interest |
| GET | `/offers` | — | List all hire offers sent |

---

## Authentication Flow

```
1. POST /api/auth/login  →  { accessToken, refreshToken }
2. All protected requests: Header → Authorization: Bearer <accessToken>
3. When accessToken expires (7 days): POST /api/auth/refresh → new tokens
4. On logout: POST /api/auth/logout  → refresh token deleted from DB
```

---

## Database Schema (SQLite)

```
users                   — id, email, password_hash, role, name
candidate_profiles      — user_id (FK), branch, trade_role, skills, doc
recruiter_profiles      — user_id (FK), company_name, designation
skills                  — candidate_id (FK), skill_name, skill_type
saved_candidates        — recruiter_id (FK), candidate_id (FK)
hire_offers             — recruiter_id, candidate_id, status, message
refresh_tokens          — user_id, token, expires_at
```

---

## Connecting the Frontend

In `skillbridge.html`, replace the hardcoded login with a real fetch call:

```javascript
const API = 'http://localhost:5000/api';

async function doLogin() {
  const email = document.getElementById('login-email').value;
  const pass  = document.getElementById('login-pass').value;

  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: pass })
  });

  const data = await res.json();
  if (!res.ok) return showError(data.error);

  // Store token
  localStorage.setItem('token', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);

  afterLogin(data.user.role, data.user.name);
}

// Authenticated request helper
async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token');
  return fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...(options.headers || {})
    }
  });
}
```
