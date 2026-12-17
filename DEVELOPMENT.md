# SkillBridge development update

## What changed and why

| Area | Change | Reason |
| --- | --- | --- |
| Account access | Added revocable sessions, hashed refresh-token storage, request limits and email-based recovery. | Logout and password changes should end active sessions. Reset codes previously appeared in API responses and logs. |
| Candidate privacy | Restricted recruiter responses, removed public upload serving and added owner-only document downloads. | Recruiters can assess experience without seeing private documents, service IDs or contact details. |
| Registration | Connected file submission, size and signature checks, replacement and review status. Candidates explicitly select their skills. | The old form reported success after file selection and assumed every suggested skill. |
| Career matching | Replaced fixed percentages with profile-based ranking, an editable skills and education profile, gap explanations and next steps. | Candidates can see why a role ranks highly and how their profile affects the result. |
| Resume builder | Added local MiniLM ranking, civilian wording templates, editable drafts, a review step and PDF export. | Candidates can tailor experience to a job and correct suggested wording before sharing it. |
| Interface and recruiting | Added responsive layouts, career search and saved roles, repaired sign-in and filters, and removed misleading verification claims and demo fallback results. | Users need consistent navigation and clear distinctions between actual records, suggested matches and verification. |
| Local setup and tests | Added a Windows preview launcher, separate demo database, model installer and automated workflow, ranking and resume tests. | Developers can reproduce the preview and check changes without modifying their candidate records during tests. |

## Scope and limitations

- Follow the [setup instructions](README.md) to install the resume dependencies and model. Existing users must sign in again after the session changes.
- Recovery requires a configured email sender. Tests simulate delivery. Codes and request limits are held in memory.
- Each of four matched skills contributes 20 points. Education contributes another 20. These benchmarks do not establish official eligibility.
- Resume wording is suggested from the profile and entered duties. Review every claim. Drafts clear on reload.
- Automated document verification and recruiter vetting remain unfinished. Use fictional records in the demo. The original repository already tracks a database and backend dependencies. The new ignore rules cover new local files and do not remove existing tracked files.
