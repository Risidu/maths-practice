# Writing question generators

Each textbook lesson is one file: `js/topics/g10/uNN-slug.js` or `js/topics/g11/uNN-slug.js`
(`NN` = the unit number in the textbook contents page, two digits). See `js/topics/g10/u02-square-root.js`
for a complete working example. `js/topics/index.js` is generated — never edit it (`npm run build:index`).

## Topic module

```js
export default {
  id: 'g10-u05',            // g{grade}-u{unit, 2 digits}
  grade: 10, unit: 5,
  title: 'Congruence of Triangles',   // exactly as in the book contents
  blurb: 'One-sentence description shown on the card.',
  generators: [ { id, level, make(r, U) { ... } }, ... ],
};
```

* **At least 8 generators per topic** (harness minimum is 6), spread over `level` 1 (easy, recall / one step),
  2 (medium, typical exercise question), 3 (hard, multi-step / exam style). Aim roughly 3/3/2.
* Cover the *whole lesson*: every sub-topic and question type that appears in the lesson's worked examples
  and exercises in the textbook text (find it with grep on the unit title in the .txt file). Follow the
  book's methods/terminology in the worked steps (it's the Sri Lankan O/L syllabus, English medium).
* Use Sri Lankan context where natural (Rs., km, kg, school/farm/shop scenarios, names like Nimal, Kamala, Saman, Fathima, Ravi).

## `make(r, U)` → question object

```js
{
  q: 'Question text',                    // may contain \n; fractions as U.F(n,d) -> stacked fraction
  answer: 42 | '2x + 3' | U.fr(3,4),     // number or string (displayed as-is; numbers formatted by U.num)
  distractors: ['..','..','..'],         // >=3 plausible WRONG answers, distinct, != answer.
                                         // OMIT only when answer is a plain number (auto numeric distractors).
  steps: ['line 1 of worked solution', 'line 2', ...],   // required, 2-6 short lines, show the method
  figure: '<svg ...>',                   // OPTIONAL inline SVG string (see below)
}
```

* `r` is a seeded RNG: `r.int(lo,hi)` inclusive, `r.pick(arr)`, `r.bool()`, `r.sample(arr,n)`, `r.shuffle(arr)`,
  `r.nz(lo,hi,[excluded])` non-zero int. **Use only `r` for randomness — never `Math.random()`** (the harness
  checks determinism: same seed ⇒ identical output).
* `U` = `js/lib/util.js` helpers: `gcd, lcm, F, fr, mixed, fracAdd, fracMul, num, fix, fixed, round, signed,
  rs, withCommas, term, poly, lin, quad, pw, sup, surd, simplifySqrt, numDistractors, squares, primes, triples`.
  Read that file first. Always build algebra strings with `poly/lin/quad/term` so signs print correctly
  (true minus "−", superscripts "x²"). Write fractions with `U.F(n,d)` / `U.fr(n,d)`, never "3/4".
* The **correct answer must be computed in code from the parameters**, not hard-coded. Ask yourself for every
  generator: could it ever print a wrong answer, a negative length, a 0 denominator, an ugly 6-decimal
  number, two identical choices? Reject/re-roll such parameters (`if (bad) return this.make(r, U);` is fine).
* Prefer **nice numbers**: pick the answer first and work backwards (e.g. choose roots then build the quadratic).
* Distractors should be *typical student mistakes* (sign error, forgot to square, added instead of multiplied,
  used wrong formula), not random noise. Distractors must be formatted exactly like the answer.
* Keep question text concise; no HTML except `figure`. Use `\n` for line breaks.
* Round money/measurements sensibly (`U.fix(x,2)`); state "correct to 2 decimal places" when rounding.
* Questions needing a diagram that is too complex to draw may be asked purely numerically
  ("In triangle ABC, ∠A = 50° and ∠B = 60°…"). Simple diagrams (triangle, circle, parallelogram, number line,
  bar chart, coordinate grid) are welcome as `figure` SVG: use `viewBox`, no fixed width/height, `stroke="currentColor"`,
  `fill="none"`, font-size ~12, `<text fill="currentColor">`, so it works in dark mode. Keep it small.

## Check your work

```
npm run build:index          # registers new files
node tests/run.mjs g10-u05   # runs 400 seeds per generator; checks determinism, distinct choices, NaN, etc.
```

The harness only checks structure — **you must also verify maths**: for a few generators print sample
questions (`node -e` with `generate()` from `js/lib/engine.js`) and read them, solving by hand/independently
in code where cheap. Wrong answers are worse than no questions.
