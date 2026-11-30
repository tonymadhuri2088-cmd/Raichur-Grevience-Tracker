# Raichur Grievance Tracker — Follow-up and Reminder System for Grievance Tracking

Team: Tony Madhuri (leader) and Abhinav Reddy, IIIT Raichur.
Built for Raichur as a separate copy of the Kalaburagi Grievance Tracker. Same code and workflow; only the data pack changed (Raichur district: 7 taluks, 35 city wards). Kannada and English are the same as in Kalaburagi.

This is a student prototype that runs on sample data. It is not an official government system, and the timelines in it are placeholders that each department must replace.

It grew out of our earlier Chennai complaint portal. The workflow (register, route, assign, escalate, confirm) was reused. The district data, the reminders, the communication log, Kannada, documents, the police pilot and the DC Office dashboard are new for this version.

## What the problem statement asks, and where it is

| Asked for | Where it is in the portal |
|---|---|
| Register a grievance with documents | Register Complaint: 3 photos for everyday complaints, up to 3 photos or PDFs for police complaints (JPEG, PNG, WebP, PDF, checked by file content, 4 MB each). Officers open them from the complaint. |
| Kannada and English | Switch on every citizen page. A complaint written in Kannada gets Kannada follow-up messages, detected from the text. |
| Department and officer assignment | The type of complaint sets the department. The taluk and level set the officer. 6 departments, 16 complaint types, 7 taluks, 41 wards (sample data: the 35 wards of Raichur city, then one catch-all area for each of the other 6 taluks). |
| Status and action history | Track Complaint shows the steps and a history. Officers add notes. Every action is stored with its time and actor. |
| Automatic reminders | At 50% and at 80% of each time limit the officer is reminded. Each reminder is sent once per level. It goes to the officer's Notices screen, to the complaint history and to a communication log, and the citizen is told. |
| Overdue monitoring | A background check every 30 seconds marks complaints past their limit. The DC Office overview counts them. |
| Escalation | When the limit passes, the complaint moves up one level (station, sub-division, division, department head, DC Office). A citizen who says "not fixed" also moves it up. |
| Communication history | The log of every message, per complaint, for officers. Citizens see their own messages on Track Complaint. |
| Interactive dashboard | District overview for the DC Office: pending, overdue, escalated, resolved, by department and by taluk, how high up pending complaints are, the oldest pending complaints, and the average days to resolve. It refreshes every 5 seconds. |
| Police Department pilot | 5 categories: cybercrime, financial fraud, lost property, public safety and traffic, complaint involving individuals. The portal only registers and tracks. The text says that whether an FIR is filed is decided only by authorised police officials. |

## Run it

You need Python 3.12 or 3.13. No internet and no model are needed.

```
python -m pip install -r requirements.txt
python -m pytest -q
python portal/manage.py seed-demo --password "a-long-password"
python portal/manage.py seed-sample   # optional: invented citizens and complaints
python portal/server.py --demo-minutes 2
```

Open http://127.0.0.1:8000. Raichur is the default district. To run the old Chennai data, set `PORTAL_DISTRICT=chennai`.

`--demo-minutes 2` makes every time limit 2 minutes, so reminders and escalation happen while you watch. A citizen's login code is shown on screen when no SMS service is set up.

Demo accounts (password is the one you gave to seed-demo): `district.head` is the DC Office. Each department has `water.depot`, `water.deputy_ae`, `water.area_engineer`, `water.superintendent_engineer`, and the same for `roads`, `health`, `sanitation`, `police` and `general`. Officers log in on the first screen under Officer Login.

## Put it online (GitHub and Render)

The portal needs only Python, so any host that runs a Dockerfile works. These steps use Render's free plan.

1. Make a new GitHub repository (for example `raichur-grievance-tracker`). In the project folder run:
   ```
   git init
   git add .
   git commit -m "Raichur Grievance Tracker"
   git branch -M main
   git remote add origin https://github.com/<your-user>/raichur-grievance-tracker.git
   git push -u origin main
   ```
2. On render.com sign in with GitHub. Choose New, then Blueprint, pick the repository, and press Apply. `render.yaml` sets everything up. Render asks for `DEMO_PASSWORD`: type a password of at least 8 characters. That is the password of every demo officer account, including `district.head`.
3. When the build finishes (about 3 minutes), Render shows the link, for example `https://raichur-grievance-tracker.onrender.com`.

Things to know about the free plan:
- Render allows one free database per account. `render.yaml` therefore does not create one: it shares the existing free database `kalaburagi-data` and keeps its copy in its own table (`SNAPSHOT_TABLE=raichur_snapshot`), so the Kalaburagi data is left alone. To give this portal its own database, add a `databases:` block as in the Kalaburagi repo and point `DATABASE_URL` at it. The free database lasts 30 days.
- Pushing to GitHub does not redeploy by itself here: use Manual Deploy on the service.
- The service sleeps after about 15 minutes without visitors. The first visit after that takes about a minute to wake it. Open the link a few minutes before you present.
- It has no disk. Every restart clears the data and loads the invented sample data again (`SEED_SAMPLE=1`), so the dashboards are never empty.
- `COMPLAINT_PORTAL_DEMO_MINUTES=3` makes every new time limit 3 minutes, so judges can see reminders and escalation. Delete that setting in Render to use the sample days instead.
- Without an SMS service, login codes are shown on screen, so anyone with the link can sign in as any citizen. That is fine for a demo with invented data. Do not put real complaints or real mobile numbers in it, and give the officer password only to the judges.
- The AI sorting option (a local model or Gemini) is off online. The keyword sorting does not need any API key. Never put an API key in the repository.

## WhatsApp chat bot (optional, and it works with the demo data)

Citizens can do everything by chatting with one WhatsApp number, in English or Kannada, without a password. WhatsApp
itself proves the phone number.

| They send | What happens |
|---|---|
| a number from the menu, or "hi" | the menu: 1 register, 2 track, 3 my complaints, 4 confirm a fix, 5 website login code, 6 language |
| a description of the problem in their own words | with Claude on, it works out the kind and category and asks only for what is missing; without it, it asks with menus |
| the questions for a new complaint | kind, category, description, place (text or a location pin, or "same" for home), 3 photos for everyday complaints (police: optional), a check, then submit |
| a complaint ID | its status, office, deadline and latest update |
| "4" after an officer marks a complaint resolved | confirm it is fixed (a code closes it) or say it is not (it moves up a level) |

The other direction: once someone has written to the bot, the portal's follow-ups (registered, officer reminded,
escalated, marked resolved) are also pushed to their WhatsApp. The communication log shows the channel.

Safety points built in: a new Emergency complaint first says to call 112; police complaints show the notice that FIR
decisions stay with police officials; the Claude model only picks from fixed lists and never writes what the bot says
or the complaint that is filed; webhooks are accepted only with a valid signature; a number can send at most 20
messages a minute; Claude calls are capped per day.

### Set it up with the Twilio WhatsApp sandbox (about 10 minutes, free)

1. Create a Twilio account. In the console open Messaging, Try it out, Send a WhatsApp message. It shows the sandbox
   number (+1 415 523 8886) and a join message such as `join silver-tiger`.
2. From each phone that will test it, send that join message to the sandbox number. The join lasts 72 hours, so repeat
   it before the demo.
3. In Render, Environment, add these variables (never put them in GitHub):
   `WHATSAPP_PROVIDER` = `twilio`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` = `+14155238886`,
   `PUBLIC_URL` = `https://raichur-grievance-tracker.onrender.com`, and optionally `WHATSAPP_JOIN_TEXT` = your join
   message (it fills the website's chat link). Add `ANTHROPIC_API_KEY` to let Claude read free-text messages.
4. In the Twilio console, on the sandbox settings page, set "When a message comes in" to
   `https://raichur-grievance-tracker.onrender.com/api/whatsapp` with method POST. Save.
5. Send "hi" from your phone. The menu should come back.

The WhatsApp Cloud API (Meta) works too: set `WHATSAPP_PROVIDER=meta`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`,
`WHATSAPP_VERIFY_TOKEN` (any text you invent) and `WHATSAPP_APP_SECRET`, and point the webhook at the same `/api/whatsapp`
address. Meta lets us send free-form messages only within 24 hours of the person's last message. For later updates set
`WHATSAPP_UPDATE_TEMPLATE` to an approved utility template whose body is `{{1}}`.

Login codes for the website also go to the person's WhatsApp when the chat is on (and no separate SMS provider is set).
If the message cannot be sent, the code is shown on screen as before.

Things to know:
- Render's free plan sleeps after 15 minutes. Twilio waits about 15 seconds for the webhook, so a message sent to a
  sleeping service is lost. Open the website a few minutes before the demo, or ping it every 10 minutes (for example
  with a free uptime monitor).
- Twilio's free-form messages work only within 24 hours of the person's last message. Reminders in the demo come within
  minutes, so this does not matter there.
- The phone number is the identity. Do not use it for real complaints until a real provider, a privacy notice and the
  department's approval are in place.
- With a Claude key set, the text of free-form messages goes to Anthropic's API. Use invented data in the demo.
- Cost: the bot uses the small, cheap model by default and stops after `WHATSAPP_AI_DAILY_LIMIT` calls a day (300).
- The bot's Kannada is a first draft, like the rest. Have a Kannada speaker read `complaint_tools/complaint_portal/wa_bot.py`.

## AI telecalling: a citizen talks to the AI, on the web or on a phone call (optional)

A citizen speaks the way they would to a customer-care executive. The assistant (a Claude model) greets them, listens,
asks only for what is missing, reads the complaint back in simple words, and registers it after the citizen says yes. It
then says the complaint ID, the office that has it and how many days it should take. It can also check the status of a
complaint by ID, list the caller's complaints, and say goodbye. It is not a menu: the caller says the problem in their own
words, in English or Kannada, and answers follow-up questions.

```
caller speaks -> speech to text (the browser, or Twilio) -> VoiceAgent.turn()   (complaint_portal/voice_agent.py)
    -> Claude with tools -> the same Portal code the website uses (sign_up_citizen, register, track)
    -> reply text -> text to speech (the browser, or Twilio)
```

Three ways in (all use the same agent):

1. **The call page, `/call` (nothing to set up except the key).** A logged-in citizen presses Start Voice Call. The page
   shows a microphone indicator and a live waveform, the caller's words as they speak, the assistant's words, a call
   timer, Mute and End Call, and a typing box for a browser that cannot listen. The side panel shows the complaint to be
   confirmed, and then the complaint ID, the type, the office and the days. Chrome or Edge work best.
2. **A real phone call through Twilio ConversationRelay (needs a Twilio number, see below).** Twilio answers, listens and
   speaks; the agent thinks. Code: `complaint_portal/relay.py` (the messages) and `complaint_portal/ws.py` (a small
   WebSocket, because the server has none). The caller is known from the phone network, so there is no login. Only Indian
   mobile numbers are served. Press 2 for Kannada or say "Kannada".
3. **The older Twilio Gather webhook** (`/api/voice/twilio` answering with spoken menus). It is used when there is no
   Claude key, or when `VOICE_RELAY=0`, or when `PUBLIC_URL` is not an https address. It is also what a call falls back
   to if Claude fails in the middle of a call.

### What is decided by the model, and what by the code

- The model decides what to say and what to ask next. It cannot write to the database. It can only call six tools
  (`sign_up`, `propose_complaint`, `submit_complaint`, `track_complaint`, `list_my_complaints`, `end_call`), and each tool
  checks its input against the portal's own rules: the fixed lists of kinds and categories, length limits, ward numbers
  that exist.
- **The caller is the number the call came from.** No tool takes a phone number. The model cannot look at another
  person's complaints or file one for someone else, whatever the caller says.
- **Confirm before filing, enforced by code.** A complaint is filed only after `propose_complaint`, then a later turn in
  which the caller answered, then `submit_complaint`. The model cannot do both in one turn, a caller's "no" stops it, a
  change of details needs a new proposal, and one call files at most 3 complaints. What the code cannot judge is whether
  a reply really means yes; that is the model's reading of the caller's words.
- **The facts spoken after filing come from the portal**: the complaint ID, the office and the days. If the model writes
  a complaint ID that no tool returned and the caller did not say, that sentence is dropped. After a complaint is filed
  the correct ID is always spoken, even if the model forgot it or Claude failed straight afterwards.
- The department and the time limit are chosen by the portal's classifier and the charter, exactly as on the website. The
  complaint text that is stored is the caller's own words as passed on by the model, within the length limits.
- What the caller says is treated as untrusted data (the system prompt says so, and the tools do nothing beyond the six
  above, so an injected instruction has nothing dangerous to call).
- Without `ANTHROPIC_API_KEY`, when the daily limit is used up, or when the API fails, the call carries on with the
  fixed-menu helpline (`complaint_portal/voice.py`), so the line never goes dead.

### Settings (Render: Environment)

| Variable | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Turns the AI agent on. Without it the helpline uses fixed menus. (The WhatsApp bot uses the same key.) |
| `VOICE_AI` | `0` turns the AI agent off even with a key. |
| `VOICE_AI_MODEL` | Default `claude-haiku-5-5` (fast and cheap, which matters on a call). |
| `VOICE_AI_DAILY_LIMIT` | Model calls per day, default 600. One turn of conversation uses one to three. |
| `TWILIO_AUTH_TOKEN`, `PUBLIC_URL` | For phone calls. `PUBLIC_URL` must be the https address Twilio calls. |
| `VOICE_RELAY` | `0` keeps phone calls on the old spoken-menu webhook. |
| `VOICE_LANGUAGE`, `VOICE_DISPLAY_NUMBER` | Default listening language (`en-IN`); the number shown on the call page. |

### Getting a phone number (this is yours to do; the code cannot buy one)

1. Create a Twilio account and get a voice-capable number. **Twilio's own India voice page says that inbound calls to
   Indian numbers are supported only for toll-free numbers, and an Indian number needs business verification.** Check the
   current rules in the Twilio console before you promise a local number to anyone. For a demo, call a US/other Twilio
   number from a phone you have verified, or use the call page.
2. In the Twilio console set the number's voice webhook to `POST https://<your-site>/api/voice/twilio`.
3. ConversationRelay must be available to your Twilio account (it may ask you to accept Twilio's AI terms) and is billed
   per minute by Twilio on top of the call. Check the current price. The Claude calls are billed separately by Anthropic.
4. In Render set `ANTHROPIC_API_KEY`, `TWILIO_AUTH_TOKEN` and `PUBLIC_URL`. The Render free service sleeps when idle: with
   `PUBLIC_URL` set, it pings itself every 10 minutes to stay awake, and a first call after a cold start can still fail.
   For a real service use a paid instance.
5. Another route is an Indian voice-AI provider that gives Indian numbers and Kannada speech (for example Exotel with
   Sarvam). Our tools would be reused, but the connection code for it is not written.

### What was tested, and what was not

Tested here, without internet: the whole conversation logic against a scripted fake Claude (`tests/test_voice_agent.py`);
the ConversationRelay WebSocket, the signed handshake, the messages and a whole simulated Twilio call over a real
connection (`tests/test_voice_relay.py`); and the call page in a real Chromium browser with a fake microphone and a fake
speech recogniser (waveform, live words, mute, typing fallback, Kannada labels).

**Not tested, because it cannot be done from here:** a real phone call; a real Anthropic API key (the request format is
the documented Messages API with tools, but no live reply was seen); real Twilio ConversationRelay (the message formats
follow Twilio's documentation as read in November 2026); real Kannada speech recognition; how long an answer takes on a
live line. Do a test call before showing this to anyone.

### Limits, to say if asked

- Each answer arrives after Claude has finished it, about one to three seconds after the caller stops talking.
- On the call page the microphone pauses while the assistant speaks (so it does not hear itself), so the caller cannot
  interrupt it there. On a phone call Twilio lets the caller speak over the assistant.
- Kannada: recognition is less reliable than English, the voice is Twilio's or the browser's default Kannada voice, and the
  Kannada lines are a first draft for a native speaker to review (they are in `tools/kannada_review.py`'s sheet).
- A caller who does not know their ward number is recorded in the first ward of their taluk (the tool tells the model,
  and officers can correct it). The ward names are still missing from the data.
- A call carries no photos, so a complaint registered by voice has none.
- Caller ID can be faked by a determined person. The WhatsApp bot and the older call webhook trust the number in the same
  way. Do not treat a voice complaint as proof of who made it.
- **Privacy:** with a key set, what the caller says, and the caller's first name and ward, are sent to Anthropic's API.
  Do not use real complaints with a demo key, and tell real callers.
- The assistant says it is an AI assistant and not a government officer. Keep that.

## Demo script (5 minutes)

Start the server with `--demo-minutes 2` and have two browser windows ready: one logged in as a citizen, one as `district.head`. Sign the citizen up beforehand (name, mobile 9876543210, any address in Raichur).

1. (30 s) Citizen window, English. Open Register Complaint. Choose Not emergency, Roads and Footpaths, add 3 photos, describe a pothole, submit. Show the complaint ID, the department, the "Follow-up due" time and the message the citizen receives.
2. (30 s) Switch the language to Kannada. Register a second complaint in Kannada (for example about no water supply). Show that the confirmation message is in Kannada.
3. (30 s) Register a police complaint (cybercrime). Show the notice that the portal only registers and tracks, and that an FIR is decided by police officials.
4. (60 s) DC Office window. Open Notices. About a minute after registering, the 50% reminders appear by themselves. Open one complaint: show the documents, the history and the communication log.
5. (60 s) District overview. Show pending, by department, by taluk and the oldest pending list.
6. (60 s) Wait for the 2-minute limit. The complaint moves up to the sub-division officer. Show the escalation in the history and the new notice. Then, as the citizen, open Track Complaint and show the messages to the citizen.
7. (30 s) As an officer, mark one complaint resolved. As the citizen, confirm it. Show it counted as Resolved in the overview.

If something goes wrong, `python portal/manage.py check-overdue` runs the reminder and escalation check once, from the command line.

## Slide outline (10 minutes: about 3 for the pitch, 5 for the demo, 2 for questions)

1. The problem: citizens file a grievance and then do not know where it is. Officers forget. Nobody sees what is overdue.
2. What we built: register once, route to the right department, remind the officer before the limit, escalate when it passes, tell the citizen at every step.
3. How a complaint moves: station, sub-division, division, department head, DC Office. A reminder at 50% and 80%.
4. Kannada and English, documents, and the police pilot with its rule that officials decide FIR matters.
5. The DC Office dashboard: pending, overdue, escalated, by department and taluk.
6. Live demo.
7. Feasibility and what is next: real timelines from each department, a real SMS provider, and a review of the Kannada by a native speaker. It runs on a laptop with only Python, and the same code runs Chennai or Raichur from a data pack.

## Honest limits (say these if asked)

- **Time limits.** Only one Raichur time limit has a named reference: water pipe leakage, 2 days, from Karnataka's 2011 draft
  Citizens' Charter (Deccan Herald, 6 Nov 2011), and that was a draft. Every other number is a demo default set by us. The
  Time limits page shows which is which, and the DC Office must confirm or replace all of them. The only figures found in
  the law are for **service applications** (certificates, trade licence, khata, water and drainage connection) in the
  Karnataka Sakaala Services Act schedule; they are saved under `time_limit_references` in `data/charter_raichur.json`
  and are not used as complaint types yet.
- **Places.** The 7 taluk names are from public pages. Raichur was notified a Municipal Corporation on 6 Dec 2024 (no new
  areas added, about 3 lakh people). The 35 city wards come from Census 2011 and are NOT confirmed for the Corporation; no
  public page found lists ward names, so they are blank. Wards 36 to 41 are placeholders (one per other taluk). Ask the
  Raichur City Corporation (08532-226768) for the current ward list and fill `ward_name` in `data/raichur_wards.csv`.
- **Kannada.** All Kannada, including the officer, worker, sign-up and Time limits screens, is a first draft written
  without a native speaker. Use `tools/kannada_review.py` (below). History entries and the router's draft message stay in
  English.
- Kannada speech (kn-IN) is used for listening and speaking when the caller's chat is in Kannada, but Kannada
  recognition is less reliable than English. Typing always works on the call page.
- A call carries **no photos**. A browser demo proves the idea, not the phone network.
- Anyone on the call page must be logged in as a citizen, so the caller is known.

## Kannada review by a native speaker

```
python tools/kannada_review.py export Kannada_review_sheet.xlsx   # every screen line, name and spoken line
# the reviewer sets Status to OK or FIX and writes the better line in "Corrected Kannada"
python tools/kannada_review.py apply Kannada_review_sheet.xlsx    # writes the corrections into the code
python -m pytest -q
```

The sheet has about 590 lines. Sentences with numbers or names (type "template") are shown with
{1}, {2} placeholders; the tool lists those corrections for a developer to apply by hand.

## Where things are

- `data/charter_raichur.json`: departments, complaint types, time limits, escalation levels, Kannada names.
- `data/raichur_zones.csv`, `data/raichur_wards.csv`: taluks and wards.
- `complaint_tools/complaint_portal/workflow.py`: the portal logic, reminders (`send_reminders`) and the DC Office summary (`district_summary`).
- `complaint_tools/complaint_portal/messages.py`: the follow-up message texts in English and Kannada.
- `portal/assets/i18n.js`: the Kannada switch for the screens.
- `tests/test_solvathon.py`, `tests/test_voice.py`: tests for everything above (the first file keeps its old name from the Kalaburagi copy).


## Extra pages and hosting notes

- `/share` shows a QR code and link for the live site, and how to use three devices (citizen phone, worker phone, officer laptop). `/qr.svg` and `/qr.png` make the code (add `?u=<address>` for another link).
- `/about` ("How it works") lists the agents and models and where each is used, where the number of days come from, and the datasets. It reads the charter and data files, so it always matches what the portal does.
- Data is kept when the host restarts: with `DATABASE_URL` set (Render Postgres), `durable.py` saves a copy of the database and photos a few seconds after any change and restores it at start (`manage.py restore`). Logins are saved too.
- With `ANTHROPIC_API_KEY` set, Claude (claude-haiku-5-5) picks the complaint type from the charter list when a complaint is registered. It can only choose a listed type; days, owners and replies still come from the charter. Limit 300 calls a day (`COMPLAINTROUTER_CLAUDE_DAILY_LIMIT`).
- With a public `PUBLIC_URL`, the service visits itself every 10 minutes so the free plan does not sleep (`KEEP_AWAKE=0` turns this off).
- Offline fallback: `HOST=0.0.0.0 PORT=8000 python portal/server.py` on a laptop; phones on the same Wi-Fi open `http://<laptop address>:8000/share`.
