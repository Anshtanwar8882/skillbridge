# SkillBridge Frontend

## Files
- `index.html` — main HTML structure (~130 lines, links to CSS + JS)
- `styles.css`  — all styling, design system, animations (~620 lines)
- `app.js`      — all JavaScript: data, state, API calls, UI logic (~1820 lines)

## How to run
1. Make sure the **backend** is running: `cd ../backend && npm run dev`
2. Open `index.html` in your browser (or use VS Code Live Server on port 5500)
3. The frontend auto-connects to `http://localhost:5000`

## Demo Credentials
| Role      | Email                        | Password     |
|-----------|------------------------------|--------------|
| Candidate | candidate@demo.in            | agniveer123  |
| Recruiter | recruiter@skillbridge.in     | recruit123   |

## Features
- Candidate login + registration (with full Agniveer profile form)
- Recruiter login + registration (with company details)
- Forgot Password (3-step: email → OTP → new password)
- Dashboard with skill mapping, career paths, exam eligibility, roadmap
- Recruiter portal: browse/filter/search candidates, view profiles, send offers
