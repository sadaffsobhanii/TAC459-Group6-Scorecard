# Recruiter Vetting Interviewer: TAC 459 Capstone, Prototype 2

**An AI video interviewer that screens recruiters who apply to Contrario's network, scores every applicant, and sends the best ones to the team in Slack.**

Built for [Contrario](https://contrario.ai) (YC W25) as part of USC's TAC 459 Generative AI & NLP capstone, Team 6.

> Demo data only. All recruiters are fictional. This is a student prototype and isn't affiliated with or endorsed by Contrario.

---

## Live demos

| Page | Who it's for | Link |
|---|---|---|
| **Recruiter Video Interview** | Recruiters applying to join Contrario (external) | [Open demo](https://claude.ai/artifact/U24NR1r5xSi2xqqT3KoknC) |
| **Recruiter Review** | Contrario's team reviewing applicants (internal) | [Open demo](https://claude.ai/artifact/B6EiWpgcTEKsN4U4gKq9rg) |

🎥 **Demo video:** [Watch on Google Drive](https://drive.google.com/file/d/1fOomVzQO0lSJMLhZawkHAg8gvkhPRQhN/view?usp=sharing)

📋 **Scoring rubric:** [docs/scoring-rubric.md](../../docs/scoring-rubric.md)

---

## The problem

Contrario has screened **10,000+ recruiters**, mostly by hand. That's slow and inconsistent, and track records are hard to verify. A recruiter can say "I've placed lots of people" without naming a single company or date.

## The solution

An AI interview that every recruiter takes before joining. The AI:

1. **Interviews** each applicant with 5 questions on video
2. **Follows up** when an answer is vague (*"Which company was that placement at?"*)
3. **Scores** the interview out of 100 and writes a scorecard
4. **Sorts** applicants into **Approved / Review / Reject** and flags risks
5. **Alerts** the team in Slack, where a human approves or overrides the AI
6. **Schedules** an onboarding call by finding a time open on both calendars

**The AI sorts; humans decide.** No recruiter is rejected without a person on the team signing off.

---

## How it works

```
Recruiter applies
      │
      ▼
AI video interview (5 questions + follow-ups on vague answers)
      │
      ▼
LLM scores the transcript ──► Scorecard + flags
      │
      ▼
Slack alert in #recruiter-vetting
      │
      ├── Team approves ──► Bot finds a shared open slot ──► Onboarding call booked
      └── Team overrides ──► Recruiter isn't contacted
```

### The 7 interview questions
1. Full name and recruiting specialty (tech, GTM, operations…)
2. LinkedIn profile URL
3. Years of recruiting experience
4. A recent placement: role, company, and when
5. Another placement they're proud of
6. How they find candidates
7. Why they want to join Contrario

### Scoring rubric (100 points)

| Criterion | Points | What earns full marks |
|---|---|---|
| Specialty fit | 25 | A clear specialty Contrario hires for |
| Experience | 25 | 5+ years of recruiting |
| Verified placements | 30 | Both placements name a company **and** a date |
| Communication | 20 | Clear, specific, detailed answers |

**Verdict:** 75+ = Approved · 55–74 = Review · under 55 = Reject

**Flags** the AI raises: unclear specialty, under 2 years of experience, a placement with no company or no date, no LinkedIn, very short or generic answers.

---

## Features

### External page: Recruiter Video Interview
- Video-call layout with an AI interviewer and the applicant, plus live captions
- Spoken interviewer voice (browser text-to-speech; you can turn it off)
- Smart follow-up questions when an answer is too vague
- **Demo shortcuts:** "Run strong recruiter" and "Run weak recruiter" play out a full interview automatically

### Internal page: Recruiter Review
- **Submissions dashboard:** every applicant sorted by AI score, with filters (All / Approved / Review / Reject) and KPIs
- **Live LLM scoring view:** watch the transcript get scored, criterion by criterion
- **Submission detail:** recording, score breakdown, flags and the full recruiter profile
- **Slack mock (`#recruiter-vetting`):** bot alert with **Approve** and **Override** buttons
- **Auto-scheduling:** the bot scans the recruiter's and the team's calendars, finds a shared open slot, and books the onboarding call

---

## Tech stack

| Layer | In this prototype | In production |
|---|---|---|
| Front end | HTML, CSS, vanilla JavaScript (single page, no build step) | Same, or a React web app |
| Interview | Typed answers shown as live captions | Webcam recording + speech-to-text |
| Scoring | Rule-based rubric in JavaScript that mimics the LLM | **Grok API (xAI)** scores each transcript against the rubric |
| Alerts | Slack mock built into the page | **Slack bot** posting to `#recruiter-vetting` |
| Scheduling | Mock calendars | Google Calendar / Outlook APIs |

**AI concepts used:** text classification (Approved / Review / Reject), precision vs. recall (false approvals vs. false rejections), prompt engineering, LLM evaluation, human-in-the-loop review.

---

## Run it locally

No install needed.

```bash
git clone https://github.com/sadaffsobhanii/TAC459-Group6-Scorecard.git
cd TAC459-Group6-Scorecard
open interview.html     # external page (Mac). On Windows: start interview.html
open review.html        # internal page
```

### Repo structure
```
TAC459-Group6-Scorecard/
├── README.md
├── interview.html      # External: recruiter video interview
├── review.html         # Internal: Contrario team review dashboard
└── media/
    ├── interviewer.mp4 / interviewer.jpg   # AI interviewer footage
    └── applicant.mp4  / applicant.jpg      # Demo recruiter footage
```

---

## Success metrics

| Metric | How we measure it |
|---|---|
| **Accuracy** | % of AI verdicts that match a human reviewer's decision |
| **Speed** | Time to vet one recruiter with AI vs. by hand |
| **Safety** | False positives (bad recruiters approved) vs. false negatives (good ones rejected) |
| **Usefulness** | Hours of manual vetting saved per week |

---

## Professor feedback and next steps

Our professor said this is already an advanced prototype and the best fit for our **final website**. Next steps:

- [ ] Decide who it serves first (recruiters, Contrario reviewers, or both) and write user stories for each
- [ ] Add **recording playback** in the review dashboard
- [ ] Support **multiple video uploads** per applicant
- [ ] Add **filters by field and location**
- [ ] Use a static bot image for the interviewer (no generated avatar video needed)
- [ ] Connect the real Grok API and Slack bot

---

## Team 6

Sadaf · Yajan · Arsh · Nicolo · Arman · Darsh

*USC TAC 459: Generative AI & NLP, Fall 2026*
