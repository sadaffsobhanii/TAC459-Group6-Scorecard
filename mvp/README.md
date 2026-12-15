# Original shared MVP (Rev. 1 · Nov 15)

**What it was:** a simple web page that answers one recruiter question about one sample role brief with one real AI model call. The team wrote it mostly by hand, with limited AI coding help, before splitting into pairs for the three prototypes.

**How it worked:**

1. A sample role brief (location, comp range, must-haves, dealbreakers, interview process) is loaded into the page.
2. A recruiter types a question, for example "Is this role remote?"
3. The page sends the brief and the question to the frontier-model API with the instruction "answer only from this brief."
4. The answer appears on the page. If the brief doesn't cover the question, the model says it doesn't know.

**What each prototype reused:**

| Prototype | Reused from the MVP |
|---|---|
| 1 · Role Brief Copilot | The sample brief, the "answer only from the brief" prompt and the API call, moved into Slack with retrieval |
| 2 · Recruiter Vetting Interviewer → Scorecard | The single-page web app pattern, extended into a multi-question interview with scoring |
| 3 · Founder Intake | The role-brief format, now generated from a founder conversation |

## Source code and screenshots

`[Team: add the Nov 15 MVP code (index.html and any script) and 1–2 screenshots of the original design to this folder.]`
