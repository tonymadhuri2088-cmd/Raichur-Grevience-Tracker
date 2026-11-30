# Round 2 submission pack: Raichur Voice Grievance Line

Team: Neuro Route (Tony Madhuri, Abhinav Reddy), IIIT Raichur.
Theme: One idea. A voice-first India. Track: Civic services.

## The four things Round 2 asks for
| Item | What to submit | Status |
|---|---|---|
| Codebase on the Docker template | GitHub repo `tonymadhuri2088-cmd/Raichur_hackthon` (has a `Dockerfile`, `render.yaml`, `start.sh`) | Push the latest code first |
| Live link, working until 2 Dec | https://raichur-grievance-tracker.onrender.com (voice line at `/call`) | Deploy, then keep it awake |
| Public video walkthrough | Record with `VIDEO_SCRIPT.md`, upload, paste the public link | You record |
| Idea deck on the theme | The Slides artifact "Raichur Voice Grievance Line" (export to PDF or PPTX from its menu if the form wants a file) | Done |

## Deploy checklist (about 15 minutes)
1. Copy this folder over your repo, then `git add -A`, `git commit -m "AI voice agent"`, `git push`.
2. Render: open service `raichur-grievance-tracker`, **Manual Deploy**.
3. Render, Environment: set `ANTHROPIC_API_KEY` (your key, typed by you), `PUBLIC_URL=https://raichur-grievance-tracker.onrender.com`, and `DEMO_PASSWORD` (8+ characters).
4. Open `/api/voice/info`: it must show `"mode":"ai"`.
5. Run the test: file one complaint by voice. Say "no" once, then "yes". Check the ID in Track.
6. Keep it awake until 2 Dec: open the site every few hours, or use a free uptime pinger on `/api/config`.

## Text for the submission form
**One line:** Speak your complaint in Kannada or English; an AI voice agent confirms it and files it with the Raichur grievance system.

**Short description (about 100 words):** Raichur Voice Grievance Line lets a citizen talk to the district grievance system in their own words. The agent asks only for what is missing, reads the complaint back, waits for a yes, files it, and speaks the complaint ID. Citizens can also check status by ID. It plugs into the working Raichur Grievance Tracker: ward-wise routing, officer time limits and escalation, worker completion and tracking, with English and Kannada screens. Safety is enforced in code: no filing without a confirmation, IDs always come from the portal, and a spoken menu takes over if the AI is down.

**Built with:** Python standard library server, SQLite with a Postgres snapshot, Claude (Messages API with tool use), Web Speech API, Twilio ConversationRelay, Docker, Render.

## Say this honestly (judges can tell)
Tested: 554 automated tests (including a simulated phone call), the call page in Chromium (English desktop, Kannada mobile typed mode), the fallback to the menu.
Not yet tested: a real phone number, live model speed on a real call, real Kannada speech recognition, native Kannada review of the wording.

## Dates to check on your dashboard
The public hackathon page lists: 27 Nov problem statement live, **29 Nov submit your build**, 2 Dec shortlist announced.
Your dashboard shows Round 2 "27 to 30 Nov" and a live link "until 2 Dec". These do not match, so read the exact cutoff and the Round 2 problem statement on your logged-in dashboard now.
