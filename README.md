# Scorecard: Recruiters vetted in minutes

**USC TAC 459 AI Capstone · Group 6 · Fall 2026**
Built for [Contrario](https://contrario.ai) (YC W25), a startup hiring marketplace.

**Team:** Darsh Chohan, Yajan Goel, Arsh Mittal, Nicolo Naoni, Arman Sahi, Sadaf Sobhani

> Student project. Demo data only. Not affiliated with or endorsed by Contrario.

## Contents

1. [Final product: Scorecard](#1-final-product-scorecard)
2. [Screenshots](#2-screenshots)
3. [Technical documentation](#3-technical-documentation)
4. [AI integration](#4-ai-integration)
5. [Run it yourself](#5-run-it-yourself)
6. [Original shared MVP](#6-original-shared-mvp)
7. [The three prototypes](#7-the-three-prototypes)
8. [Revised roadmap](#8-revised-roadmap)
9. [Links and supporting files](#9-links-and-supporting-files)

---

## 1. Final product: Scorecard

**Scorecard helps Contrario vet recruiters in minutes instead of 30-minute calls. Recruiters answer five video questions on their phone, with AI follow-ups on vague answers. AI scores each answer against Contrario's rubric and shows the evidence, and a person on Contrario's team makes the final call.**

### The problem

Contrario has screened **10,000+ recruiters**, mostly by hand, at about 30 minutes per call. That's roughly 5,000 hours of screening (our estimate). Live calls need scheduling, vary by interviewer, and placements are hard to verify.

### The solution: one site, two products

| | For | What it does |
|---|---|---|
| **01 · Recruiter Interview** | Recruiters applying to Contrario's network | Invite code → account → 5 video questions, about 5 minutes, on any phone. The interviewer asks one follow-up when an answer is vague. |
| **02 · Team Review** | Contrario's internal team | Team code → team account → interviews ranked by score, recorded answers, rubric with evidence, and one-click acceptance or rejection emails. |

**The AI suggests; a person decides.** Recruiters never see their score.

### Try it

| | Link |
|---|---|
| **Website (desktop + mobile)** | https://contrario-scorecard.pages.dev |
| **Recruiter interview** (invite code `1234`) | https://contrario-scorecard-app.pages.dev |
| **Contrario team review** (team code `2244`) | https://contrario-scorecard-app.pages.dev/team-login/ |
| **Demo video** | [Watch on Google Drive](https://drive.google.com/file/d/1-f2uxdN7ZpcjEWc9QhGLQqkPKHf67UmS/view?usp=sharing) |
| **Final video (8–12 min)** | `[add link]` |

**Scan to open on your phone:**

<img src="docs/qr-code.png" alt="QR code for contrario-scorecard.pages.dev" width="200">

---

## 2. Screenshots

### Desktop

| | |
|---|---|
| ![Home](docs/screenshots/desktop/01-home.jpg) **Home:** "Meet Scorecard." | ![How it works](docs/screenshots/desktop/02-how-it-works.jpg) **How it works:** two sides, one scorecard |
| ![Recruiter walkthrough](docs/screenshots/desktop/03-recruiter-walkthrough.jpg) **Recruiter walkthrough:** video + "What's happening" timeline | ![Ranked queue](docs/screenshots/desktop/04-ranked-queue.jpg) **Ranked queue and scoring** with specialty filters |
| ![Team review dashboard](docs/screenshots/desktop/05-team-review-dashboard.png) **Team review dashboard:** ranked interviews, Slack-style alert, scores out of 100 | |

### Mobile

| | | | | |
|---|---|---|---|---|
| ![Home](docs/screenshots/mobile/01-home.png) | ![Recruiter walkthrough](docs/screenshots/mobile/02-recruiter-walkthrough.png) | ![Live AI interview](docs/screenshots/mobile/03-live-ai-interview.png) | ![Submitted](docs/screenshots/mobile/04-interview-submitted.png) | ![Ranked queue](docs/screenshots/mobile/05-ranked-queue.png) |
| Home | Recruiter walkthrough | Live AI interview | Interview submitted | Ranked queue |

---

## 3. Technical documentation

### Architecture

```
                   contrario-scorecard.pages.dev            (landing site)
                                 │
            ┌────────────────────┴────────────────────┐
            ▼                                         ▼
   Recruiter: invite code 1234              Contrario team: code 2244
   → create account (Firebase Auth)         → team account (separate Firebase session)
   → 5-question video interview             → ranked dashboard
       camera (getUserMedia)                    recorded answers + transcript
       live captions (Web Speech API)           rubric score + evidence
       follow-up on vague answers               Approve / Decline / Contact
   → rubric scoring (rubric.js)             → decisions saved for the whole team
   → saved once to Firestore ───────────────►  reads interviews, users, logins
                                 │
                     Firestore security rules
          (one interview per account · team-only reads · code 2244)
```

### Technologies

| Layer | Technology | Where |
|---|---|---|
| Frontend | HTML, CSS and vanilla JavaScript (no build step), responsive for mobile, installable web-app manifest | `final-product/landing/`, `final-product/app/` |
| Backend | None to maintain: logic runs in the browser, and Firebase enforces access on Google's servers | `final-product/app/fb.js` |
| Auth | Firebase Authentication (email + password), with a separate session for team accounts | `final-product/app/fb.js` |
| Database | Cloud Firestore: `users`, `interviews`, `logins`, `team` | `final-product/firebase/firestore.rules` |
| Browser APIs | `MediaDevices.getUserMedia` (camera + mic), `MediaRecorder`, `SpeechRecognition` (live captions) | `final-product/app/interview/index.html` |
| Scoring | Contrario Recruiter Fit Rubric: 15 checks, 100 points | `final-product/app/rubric.js`, [docs/scoring-rubric.md](docs/scoring-rubric.md) |
| Hosting | Cloudflare Pages (two projects, free HTTPS) | `contrario-scorecard` and `contrario-scorecard-app` |
| Build tools | Claude Code (code), Grok (user-story videos), VS Code, GitHub | |

### Code map

```
final-product/
├── landing/                  → contrario-scorecard.pages.dev
│   ├── index.html            the landing page: nav, demo video, story videos, FAQ
│   └── media/                demo + recruiter/team story videos
├── app/                      → contrario-scorecard-app.pages.dev
│   ├── index.html            invite-code screen (1234)
│   ├── account/              recruiter sign-up and log-in
│   ├── interview/            the video interview, follow-ups and scoring
│   ├── team-login/           team code 2244 + team account
│   ├── team/                 the review dashboard
│   ├── fb.js                 every Firebase call in one file
│   ├── fb-config.example.js  copy to fb-config.js with your Firebase project
│   └── rubric.js             the 100-point rubric (shared by interview + team pages)
└── firebase/
    └── firestore.rules       who can read and write what
```

### Scoring rubric (summary)

| Area | Points |
|---|---|
| A. Specialty fit | 15 |
| B. Recruiting experience | 25 |
| C. Placement track record | 35 |
| D. Communication | 10 |
| E. Contrario fit | 15 |
| **Total** | **100** |

**Strong match 75+ · Needs review 60–74 · Weak match under 60.** Every check links back to the answer that earned it. Full rubric: [docs/scoring-rubric.md](docs/scoring-rubric.md).

### Security and privacy

- **One interview per account:** recruiters can create their interview once and can't edit it afterwards (`firestore.rules`).
- **Team-only reads:** only the recruiter or a signed-in team account can read an interview.
- **No team account without code `2244`**, checked by the rules on Google's servers, not in the page.
- **Scores stay internal:** recruiters only see a confirmation.
- **Protected traits are never scored.** Only what the recruiter said counts.
- **No secrets in this repo:** the Firebase config is a placeholder (`fb-config.example.js`).

---

## 4. AI integration

| Capability | How it works today | Where |
|---|---|---|
| **Speech to text** | The browser's built-in speech recognition model turns each video answer into a live transcript. | `interview/index.html` |
| **Follow-up questions** | When an answer is vague (no number, company, date or specialty), the interviewer asks one targeted follow-up, such as "Which company was that placement at?" | `followUp()` in `interview/index.html` |
| **Information extraction** | NLP rules pull years of experience, number of placements, specialty (Tech / GTM / Operations), company names and placement dates out of the transcript. | `rubric.js` |
| **Rubric scoring with evidence** | 15 checks, 100 points; each point links to the words that earned it, then the AI suggests Strong match, Needs review or Weak match. | `rubric.js`, `team/index.html` |
| **Frontier-model API (Grok, xAI)** | Used in **Prototype 1** (role-brief answers) and **Prototype 3** (founder intake with structured function calling). The team also used Grok to make the user-story demo videos. | See [section 7](#7-the-three-prototypes) |

**Next step, Grok scoring in Scorecard:** send the transcript and the 15-check rubric to the Grok API with a structured (JSON) response of score, evidence quotes and flags, replacing today's rule-based scoring. The rest of the pipeline (Firestore, dashboard, human decision) stays the same.

**Responsible AI:** the AI only suggests; a person on Contrario's team approves or declines every recruiter. Scores are based only on what the recruiter said, never on protected characteristics, and every score shows its evidence.

---

## 5. Run it yourself

The site is static HTML and JavaScript, so there's nothing to install.

```bash
git clone https://github.com/sadaffsobhanii/TAC459-Group6-Scorecard.git
cd TAC459-Group6-Scorecard/final-product

# 1. Landing site
cd landing && python3 -m http.server 8000      # open http://localhost:8000
# 2. App (new terminal)
cd app && cp fb-config.example.js fb-config.js  # add your Firebase web config
python3 -m http.server 8001                     # open http://localhost:8001
```

**Firebase setup (once):**

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Turn on **Authentication → Email/Password** and create a **Cloud Firestore** database.
3. Paste `final-product/firebase/firestore.rules` into **Firestore → Rules** and publish.
4. Add a Web app and copy its config into `final-product/app/fb-config.js`.
5. Add `localhost` (and your deploy domain) under **Authentication → Settings → Authorized domains**.

**Deploy:** create two Cloudflare Pages projects and upload `final-product/landing/` and `final-product/app/` as folders. Each goes live in about 30 seconds.

**Test it:** open the app, enter invite code `1234`, create an account and do the interview. Then open `/team-login/`, enter `2244`, create a team account and review it. Chrome works best: it needs camera and microphone access for the interview and speech recognition for the captions.

---

## 6. Original shared MVP

**Rev. 1 · Nov 15.** The whole team built one shared MVP before splitting into pairs. It was written mostly by hand, with limited AI coding help: **a simple web page that answers one recruiter question about one sample role brief with one real AI model call.** All three prototypes reused its parts: the sample role brief, the "answer only from the brief" prompt and the API call.

- **Source code:** [`mvp/role-brief-copilot-v1/`](mvp/role-brief-copilot-v1/), the earliest saved version of the MVP idea (Role Brief Copilot v1, committed Nov 22). The Nov 15 code itself wasn't saved separately.
- **Screenshots of the original design and how each prototype grew from it:** [`mvp/`](mvp/)

![MVP: answer only from the brief](mvp/screenshots/01-answer-only-from-the-brief.png)

---

## 7. The three prototypes

Each pair built one prototype on top of the MVP. We compared all three, and Prototype 2 became Scorecard. All three are in [`prototypes/`](prototypes/), each with its own README and setup steps.

### Prototype 1: Role Brief Copilot

A Slack bot that answers recruiters' questions about a role right away, using the founder's role brief. It retrieves only the relevant parts of the brief, so its answers stay accurate. If the brief doesn't cover a question, it says it doesn't know and asks the founder, and the founder's answer is added to the brief.

- **AI:** Grok API + retrieval over the role brief (RAG); never guesses; internal sections are stripped before anything reaches the model.
- **Stack:** Python, Slack Bolt (Socket Mode), Grok API, 26 unit tests.
- **Code:** [`prototypes/prototype-1-role-brief-copilot/`](prototypes/prototype-1-role-brief-copilot/) (original repo: https://github.com/sadaffsobhanii/TAC459---Prototype-1)
- **Video:** [Watch on Google Drive](https://drive.google.com/file/d/14c7JacEN9s_hDbDKV5cEjG8tW2C8TsC_/view?usp=sharing)
- **Feedback we got:** put the agent on the website for recruiters (browse roles, ask questions, submit candidates) and keep Slack for founders.

### Prototype 2: Recruiter Vetting Interviewer (selected → Scorecard)

An AI interviewer that screens recruiters who apply to Contrario's network. It follows up on vague answers, scores each applicant on specialty, experience, verified placements and communication, and sorts them into Passed, Review or Reject. A human can approve or overrule any decision.

| ![Prototype 2 interview](docs/prototypes/p2-recruiter-video-interview.png) | ![Prototype 2 review](docs/prototypes/p2-review-dashboard.png) |
|---|---|
| Recruiter video interview | Contrario team review |

- **Code:** [`prototypes/prototype-2-recruiter-vetting/`](prototypes/prototype-2-recruiter-vetting/)
- **Live prototype:** [Recruiter interview](https://claude.ai/artifact/U24NR1r5xSi2xqqT3KoknC) · [Team review](https://claude.ai/artifact/B6EiWpgcTEKsN4U4gKq9rg)
- **Video:** [Watch on Google Drive](https://drive.google.com/file/d/1fOomVzQO0lSJMLhZawkHAg8gvkhPRQhN/view?usp=sharing)
- **Why we chose it:** it fixes the biggest measurable pain (10,000+ manual screens), serves both users and works on any phone. Prof. Allen also picked it for the final.

### Prototype 3: Founder Intake

A chat that turns a founder's messy hiring notes into a clear role brief and a 100-point scorecard for recruiters. Its interviewer pushes back on vague answers, keeps confidential details out of the shareable export, and flags anything the founder never said instead of inventing it.

| ![Prototype 3 chat](docs/prototypes/p3-chat-and-live-brief.jpg) | ![Prototype 3 scorecard](docs/prototypes/p3-scorecard.jpg) |
|---|---|
| Chat with the live brief | Scorecard and internal-only notes |

- **AI:** Grok API with structured function calling; responses validated with zod; scorecard weights always total 100.
- **Stack:** Next.js, TypeScript, Grok API.
- **Code:** [`prototypes/prototype-3-founder-intake/`](prototypes/prototype-3-founder-intake/) (original repo: https://github.com/armansahi/TAC459-Prototype-3)

### How they compare

| | P1 Role Brief Copilot | P2 Recruiter Vetting (Scorecard) | P3 Founder Intake |
|---|---|---|---|
| User | Recruiters + founders | Recruiters + Contrario's team | Founders |
| Where | Slack | Web + mobile | Web |
| AI | Grok + retrieval | Speech-to-text, follow-ups, rubric scoring | Grok + function calling |
| Strength | Instant, grounded answers | Biggest measurable pain; both users | Precise briefs for recruiters |
| Tradeoff | Needs Contrario's Slack and briefs | Needs camera and consent; scores need a human check | Needs real founder testing |

---

## 8. Revised roadmap

**One MVP → three prototypes → one product.**

| Rev. | Date | Milestone |
|---|---|---|
| Rev. 1 | Nov 15 | Shared MVP + two planned prototypes |
| Rev. 2 | Dec 2 | Three prototypes: Copilot, Scorecard, Founder Intake |
| Rev. 3 | Dec 11 | Final product: Scorecard, live on desktop and mobile |

**Key decisions:** defined both users · video playback · specialty filters · private scores · recruiter and team accounts · vibe coding + GitHub PRs.

**Next:** Grok API scoring · Slack alerts with approve/override · learn from overrides · LinkedIn placement checks · pair with Role Brief Copilot · ATS sync.

Full two-page roadmap: [docs/ROADMAP.md](docs/ROADMAP.md) · [PDF](docs/Scorecard-Final-Roadmap.pdf)

---

## 9. Links and supporting files

| Item | Link |
|---|---|
| Website | https://contrario-scorecard.pages.dev |
| App | https://contrario-scorecard-app.pages.dev |
| Demo video | [Google Drive](https://drive.google.com/file/d/1-f2uxdN7ZpcjEWc9QhGLQqkPKHf67UmS/view?usp=sharing) |
| Final presentation | [Google Drive](https://docs.google.com/presentation/d/1Y1NyhcYucWqfzNsgiha5g_MZQsPd-78q/edit?usp=sharing) |
| Scoring rubric | [docs/scoring-rubric.md](docs/scoring-rubric.md) |
| Roadmap | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Prototype 1 | [prototypes/prototype-1-role-brief-copilot](prototypes/prototype-1-role-brief-copilot/) |
| Prototype 2 | [prototypes/prototype-2-recruiter-vetting](prototypes/prototype-2-recruiter-vetting/) |
| Prototype 3 | [prototypes/prototype-3-founder-intake](prototypes/prototype-3-founder-intake/) |

Thank you to Arya, Aditya and the Contrario team, and to Prof. Allen and our TA.
