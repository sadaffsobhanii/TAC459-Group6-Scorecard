# Scorecard × Contrario: Final Product Roadmap (Rev. 3)

**USC TAC 459 AI Capstone · Group 6 · Fall 2026**
Team: Darsh Chohan, Yajan Goel, Arsh Mittal, Nicolo Naoni, Arman Sahi, Sadaf Sobhani

## 1. Where we ended up

**Final product: Scorecard**, a recruiter-vetting website for Contrario (YC W25). Recruiters take a 5-question video interview on their phone, and Contrario's team reviews ranked, evidence-backed scores and makes the final call.

- Website: https://contrario-scorecard.pages.dev
- App: https://contrario-scorecard-app.pages.dev (recruiter invite code `1234`, team code `2244`)

**Path:** one shared MVP → three prototypes built in pairs → one final product (Scorecard, which grew out of Prototype 2).

## 2. How the roadmap changed

| Rev. | Date | What we planned | What changed and why |
|---|---|---|---|
| Rev. 1 | Nov 15 | Shared MVP: one sample role brief, one real AI call, a simple web page. Two Slack prototypes (Role Brief Copilot, Recruiter Vetting Interviewer). | The course required **three** prototypes, one per pair, so we added a third. |
| Rev. 2 | Dec 2 | Three prototypes: Role Brief Copilot (Slack RAG bot), Recruiter Vetting Interviewer (video interview + review dashboard), Founder Intake (brief + scorecard builder). | After the Nov 17 demo, Prof. Allen called Prototype 2 "already an advanced prototype" and said it fit the required final website best. |
| Rev. 3 | Dec 11 | **Scorecard, live** on desktop and mobile with real accounts, a database and a QR code. | We moved the product out of Slack-only and onto the web, so recruiters can apply from any phone. |

## 3. Timeline

| Phase | Dates | Deliverables | Status |
|---|---|---|---|
| 1. Shared MVP | Nov 11–15 | Sample role brief, one AI call, Roadmap Rev. 1 | Done |
| 2. Feedback | Nov 16–22 | Demo to TA and Prof. Allen (Nov 17); questions to Contrario founders Arya and Aditya | Done |
| 3. Prototypes | Nov 16–Dec 2 | Three prototypes in pairs; code + design uploaded Dec 2 | Done |
| 4. Select and build | Dec 3–10 | Picked Prototype 2; built Scorecard website + app with Firebase accounts, deployed on Cloudflare Pages | Done |
| 5. Launch pitch | Dec 11 | 15-minute final presentation + live demo + QR code | Done |
| 6. Final submission | Dec 14 | Public GitHub repo, README PDF, roadmap PDF, final video, showcase slides | Done |

## 4. Key product decisions (from professor and founder feedback)

1. **Defined both users:** recruiters (apply fast, on their own time) and Contrario's team (best applicants first, with proof).
2. **Video answers with playback:** the team watches the recruiter's own answers, not just a score.
3. **Specialty filters:** Tech, GTM and Operations.
4. **Private scores:** recruiters never see their score.
5. **Recruiter and team accounts:** invite code `1234` for recruiters, team code `2244` for Contrario, one interview per account (no retakes).
6. **The AI suggests; a person decides:** no recruiter is accepted or rejected without a human.

## 5. Metrics we track

| Metric | How we measure it |
|---|---|
| Accuracy | % of AI suggestions that match the reviewer's decision |
| Speed | Time to vet one recruiter (~5-minute async interview vs. a ~30-minute live call) |
| Safety | False positives (weak recruiters passed) vs. false negatives (strong ones rejected) |
| Usefulness | Team hours saved per 100 applicants |

## 6. What's next

1. **Grok API scoring:** send each transcript and the 15-check rubric to Grok, with structured output and evidence quotes, so it replaces today's rule-based scoring.
2. **Slack alerts:** post each new interview to `#recruiter-vetting` with approve and override buttons.
3. **Learn from overrides:** use the team's decisions to tune scoring.
4. **Verify placements:** check the companies recruiters name against LinkedIn.
5. **Connect to Role Brief Copilot:** approved recruiters get matching roles and briefs automatically.
6. **ATS sync:** connect to Contrario's applicant tracking system.
