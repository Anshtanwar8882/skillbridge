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

Use Node.js 20 or later. In `backend`, install dependencies with `npm ci`. Create a private `.env` containing a random `JWT_SECRET` of at least 32 characters. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Never commit this file.

On Windows, run **Start SkillBridge Preview.cmd** and open http://localhost:5501. This serves the frontend and API together on loopback. The launcher creates a separate demo database on first use. Use fictional documents only. Uploads are stored on disk and may sync if the project folder is in OneDrive.

For password recovery, configure `RESEND_API_KEY` and `RESET_FROM` with a verified sender in the backend environment, then restart. Without these settings, password recovery is disabled. The development server keeps pending codes and request limits in memory.

Run `npm test` from the backend directory for isolated integration checks. These mock email delivery.

---

## Local AI resume builder

On Windows, from the project root, run `npm ci --prefix resume` and then `node resume/setup.cjs` before launching the preview. Setup downloads the quantized Xenova/all-MiniLM-L6-v2 model (~23 MB). Inference runs locally with remote model loading disabled.

Sign in as a candidate and open Dashboard → AI Resume. Choose a target job, enter your duties, generate the draft and edit each section. The model ranks skills and duties by similarity to the target. Curated phrases suggest civilian wording. Confirm every statement before exporting. Service IDs, dates of birth and uploaded files are excluded from automatic inputs. Drafts are temporary. The PDF uses an embedded Latin font for English resumes.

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
