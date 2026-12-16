# SkillBridge — Agniveer Career Transition Platform

Full-stack web application helping Indian Armed Forces veterans (Agniveers) transition to civilian careers.

---

## Project Structure

```
SkillBridge/
├── frontend/
│   ├── index.html     ← main HTML (clean, ~130 lines)
│   ├── styles.css     ← all CSS & design system
│   ├── app.js         ← all JavaScript & API calls
│   └── README.md
└── backend/
    ├── server.js      ← Express entry point
    ├── package.json
    ├── .env           ← config (port, JWT secret, DB path)
    ├── db/
    │   ├── database.js  ← sql.js wrapper (pure JS SQLite)
    │   ├── init.js
    │   └── seed.js      ← seeds demo accounts
    ├── routes/
    │   ├── auth.js      ← register, login, refresh, logout
    │   ├── forgot.js    ← forgot password, verify OTP, reset
    │   ├── candidates.js
    │   └── recruiters.js
    └── middleware/
        ├── auth.js      ← JWT verify + role guard
        └── upload.js    ← file upload (multer)
```

---

## Quick Start

### 1. Start the Backend
```bash
cd backend
npm install
npm run seed      # loads demo data
npm run dev       # starts at http://localhost:5000
```

### 2. Open the Frontend
Visit http://localhost:5000 after starting Express. It serves both the UI and API.
For a separate frontend host, set `window.SKILLBRIDGE_API` before loading app.js and allow that origin in the backend.

### Recruiter walkthrough
Sign in as a recruiter. Search by name or role, skill and state together. Save profiles, toggle **Shortlist only**, and open a profile to write an offer. Sending records the offer in the database. No email is sent.
Clear resets the filters and shortlist view without deleting bookmarks.

Run `node --test backend/test/directory.test.js` from the repository root with Node 24. Tests use an isolated in-memory SQLite database.

---

## Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| HTML5 | Structure |
| CSS3 | Styling, animations, glassmorphism |
| Vanilla JavaScript (ES6+) | All interactivity & API calls |
| Google Fonts | Syne, Outfit, DM Mono |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| sql.js | Pure JS SQLite (no build tools needed) |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT auth (access + refresh tokens) |
| multer | File uploads |
| cors, dotenv, express-validator | Utilities |

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login, get JWT |
| POST | `/api/auth/logout` | Invalidate token |
| POST | `/api/auth/forgot-password` | Request OTP |
| POST | `/api/auth/verify-otp` | Verify OTP code |
| POST | `/api/auth/reset-password` | Set new password |

### Candidates (requires Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/candidates/me` | Get own profile |
| PUT | `/api/candidates/me` | Update profile |
| POST | `/api/candidates/me/skills` | Save skills |
| POST | `/api/candidates/me/document` | Upload document |

### Recruiters (requires Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recruiters/candidates` | List all candidates |
| GET | `/api/recruiters/candidates/:id` | View one candidate |
| POST | `/api/recruiters/offer/:id` | Send hire offer |
| POST | `/api/recruiters/save/:id` | Bookmark candidate |
| GET | `/api/recruiters/saved` | Get bookmarks |

---

## Demo Accounts
| Role | Email | Password |
|------|-------|----------|
| Candidate | candidate@demo.in | agniveer123 |
| Recruiter | recruiter@skillbridge.in | recruit123 |
