# Maths Practice · Sri Lankan Grade 10 & 11

Free, unlimited maths practice for students, built from the national Grade 10 and Grade 11 textbooks
(Educational Publications Department). 57 lessons, ~500 question generators; every question is created
from a random seed with a computed answer and a step-by-step worked solution, so a student never runs out of new questions.

- Pick a grade and lesson, choose Easy / Medium / Hard, answer 10 questions, see the working, review mistakes.
- Mixed test per grade. Progress and streaks are saved in the browser only (no accounts, no database).
- Static site: no build step, hosted free on Vercel.

## Run locally
```
npm run start          # or: python3 -m http.server
npm test               # rebuilds the topic index and checks every generator (400 seeds each)
```

## Add or improve questions
Each lesson is one file in `js/topics/g10` or `js/topics/g11`. See `docs/GENERATOR_SPEC.md`.
After adding a file run `npm run build:index`.

## Deploy
Import the GitHub repo in Vercel (Framework preset: Other, no build command, output directory `.`).
