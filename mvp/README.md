# Original shared MVP

## What the MVP was (Rev. 1 · Nov 15)

The whole team built one shared MVP before splitting into pairs: **answer one recruiter question about one sample role brief with one real AI model call**, and say "I don't know" when the brief doesn't cover it. All three prototypes grew from it.

> **Note:** the Nov 15 MVP code wasn't saved on its own. The code in this folder is the **earliest saved version** of that idea: **Role Brief Copilot v1**, committed Nov 22, 2026 ([original commit](https://github.com/sadaffsobhanii/TAC459---Prototype-1/commit/59e6f7d)). It is the MVP's single-brief Q&A flow, extended with retrieval and Slack. It's kept here exactly as committed so the evolution to the final product is visible.

## Source code: [`role-brief-copilot-v1/`](role-brief-copilot-v1/)

| Step | What it does | File |
|---|---|---|
| 1 | Load one sample role brief (job description + intake notes) | `sample_data/`, `role_brief_copilot/brief.py` |
| 2 | Split the brief into chunks and store them for search | `role_brief_copilot/store.py` |
| 3 | Find the chunks that match the recruiter's question | `store.search()` |
| 4 | **One AI call (Grok API):** answer only from those chunks, or return `known: false` | `role_brief_copilot/answer.py`, `llm.py` |
| 5 | If unknown, flag the founder instead of guessing | `role_brief_copilot/bot.py` |
| 6 | Measure accuracy, safety and speed on test questions | `evaluate.py`, `sample_data/test_questions.csv` |

**Run it:** see [`role-brief-copilot-v1/README.md`](role-brief-copilot-v1/README.md). It needs a Grok API key and a Slack app; keys go in a local `.env` file, which is never committed.

## Screenshots of the original design

**The core rule: answer only from the brief, or say it doesn't know**

![answer.py](screenshots/01-answer-only-from-the-brief.png)

**The sample role brief it answers from**

![Sample role brief](screenshots/02-sample-role-brief.png)

**The recruiter questions used to test it**

![Test questions](screenshots/03-test-questions.png)

## How the MVP led to each prototype

| Prototype | What it reused from the MVP |
|---|---|
| 1 · Role Brief Copilot | The brief, the "answer only from the brief" prompt and the API call, moved into Slack with retrieval |
| 2 · Recruiter Vetting Interviewer → **Scorecard** | The "ask a question, judge the answer" pattern, turned into a 5-question interview with rubric scoring |
| 3 · Founder Intake | The role-brief format, now generated from a founder conversation |
