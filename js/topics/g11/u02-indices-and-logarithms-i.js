// Grade 11 · Unit 2 · Indices and Logarithms I
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const sub = (n) => String(n).split('').map((c) => SUB[c]).join('');
const f1 = (x) => (typeof x === 'number' ? (x < 0 ? '\u2212' + -x : String(x)) : String(x));
const uniq = (arr, ans) => [...new Set(arr.map(f1))].filter((x) => x !== f1(ans));
const rt = (d) => (d === 2 ? 'square' : d === 3 ? 'cube' : `${d}th`);

export default {
  id: 'g11-u02', grade: 11, unit: 2, title: 'Indices and Logarithms I',
  blurb: 'Laws of indices, negative and fractional indices, index equations, standard form and the logarithm form.',
  generators: [
    { id: 'index-multiply', level: 1, make(r, U) {
      const v = r.pick(['x', 'a', 'p', 'y', 'm']); const m = r.int(2, 9), n = r.int(2, 9); const s = m + n;
      const ans = U.pw(v, s);
      return { q: `Simplify: ${U.pw(v, m)} × ${U.pw(v, n)}`, answer: ans,
        distractors: uniq([U.pw(v, m * n), U.pw(v, s + 1), U.pw(v, s - 1), U.pw(v, s + 2), U.pw(v, Math.abs(m - n))], ans),
        steps: [`When multiplying powers of the same base, add the indices.`, `${m} + ${n} = ${s}`, `Answer: ${ans}`] };
    } },
    { id: 'index-divide', level: 1, make(r, U) {
      const v = r.pick(['x', 'a', 'b', 'k']); const n = r.int(2, 6), res = r.int(2, 8); const top = n + res;
      const ans = U.pw(v, res);
      return { q: `Simplify: ${U.pw(v, top)} ÷ ${U.pw(v, n)}`, answer: ans,
        distractors: uniq([U.pw(v, top + n), U.pw(v, top * n), U.pw(v, res + 1), U.pw(v, res + 2), U.pw(v, res - 1)], ans).filter((x) => x !== v + '⁰'),
        steps: [`When dividing powers of the same base, subtract the indices.`, `${top} ${U.MINUS} ${n} = ${res}`, `Answer: ${ans}`] };
    } },
    { id: 'power-of-power', level: 2, make(r, U) {
      const v = r.pick(['x', 'a', 'y']); const m = r.int(2, 5), n = r.int(2, 5), c = r.int(2, 4);
      const ans = `${c ** n}${U.pw(v, m * n)}`;
      return { q: `Simplify: (${c}${U.pw(v, m)})${U.sup(n)}`, answer: ans,
        distractors: uniq([`${c ** n}${U.pw(v, m + n)}`, `${c * n}${U.pw(v, m * n)}`, `${c}${U.pw(v, m * n)}`, `${c ** n}${U.pw(v, m * n + 1)}`, `${c ** n + 1}${U.pw(v, m * n)}`, `${c * n}${U.pw(v, m + n)}`], ans),
        steps: [`Raise each factor to the power: (ab)ⁿ = aⁿbⁿ, and (aᵐ)ⁿ = aᵐⁿ.`, `${c}${U.sup(n)} = ${c ** n}, and ${m} × ${n} = ${m * n}`, `Answer: ${ans}`] };
    } },
    { id: 'negative-index', level: 2, make(r, U) {
      const a = r.pick([2, 3, 4, 5, 10]); const n = r.int(2, a === 10 ? 4 : 3); const val = a ** n;
      const ans = U.F(1, val);
      return { q: `Find the value of ${a}${U.sup('−' + n)}.`, answer: ans,
        distractors: uniq([`${U.MINUS}${val}`, `${U.MINUS}${U.F(1, val)}`, U.F(1, a * n), U.F(n, a), String(val)], ans),
        steps: [`a⁻ⁿ = ${U.F(1, `aⁿ`)}`, `${a}${U.sup('−' + n)} = ${U.F(1, `${a}${U.sup(n)}`)} = ${ans}`] };
    } },
    { id: 'fractional-index', level: 2, make(r, U) {
      const [b, d, root] = r.pick([[8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [243, 5, 3], [32, 5, 2], [49, 2, 7], [100, 2, 10], [1000, 3, 10], [36, 2, 6]]);
      const k = r.int(1, Math.min(3, d - 1)); const ans = root ** k;
      return { q: `Find the value of ${b}^${U.F(k, d)}.`, answer: ans,
        distractors: uniq([b / d, (b * k) / d, root * k, root + k, ans + root, root ** k + 1, b - k], ans).map((x) => String(Math.round(Number(x) * 100) / 100)),
        steps: [`a^${U.F('p', 'q')} means (the q-th root of a) raised to the power p.`, `The ${rt(d)} root of ${b} is ${root}.`, `${root}${k === 1 ? '' : U.sup(k)} = ${ans}`] };
    } },
    { id: 'solve-index-equation', level: 3, make(r, U) {
      const b = r.pick([2, 3, 5]); const e = r.int(2, b === 2 ? 7 : 4); const val = b ** e;
      if (r.bool()) return { q: `Solve for x: ${b}ˣ = ${val}`, answer: e,
        distractors: uniq([val / b, e + 1, e - 1, e + 2, e * b, val / 2], e),
        steps: [`Write ${val} as a power of ${b}: ${val} = ${b}${U.sup(e)}`, `${b}ˣ = ${b}${U.sup(e)}, so x = ${e}`] };
      const c = r.int(1, 4); const x = e - c; if (x < 1) return this.make(r, U);
      return { q: `Solve for x: ${b}ˣ⁺${U.sup(c)} = ${val}`, answer: x,
        distractors: uniq([e, e + c, x + 1, x + 2, val / b, x + 3], x),
        steps: [`${val} = ${b}${U.sup(e)}`, `Equate the indices: x + ${c} = ${e}`, `x = ${e} ${U.MINUS} ${c} = ${x}`] };
    } },
    { id: 'log-form', level: 2, make(r, U) {
      const b = r.int(2, 9), e = r.int(2, 4); if (b === e) return this.make(r, U);
      const v = b ** e;
      if (r.bool()) {
        const ans = `log${sub(b)} ${v} = ${e}`;
        return { q: `Write ${b}${U.sup(e)} = ${v} in logarithm form.`, answer: ans,
          distractors: [`log${sub(v)} ${b} = ${e}`, `log${sub(e)} ${v} = ${b}`, `log${sub(b)} ${e} = ${v}`],
          steps: [`aⁿ = N  ⟺  log${sub('a')} N = n`, `Here the base is ${b}, the index is ${e} and the number is ${v}.`, ans] };
      }
      const ans = `${b}${U.sup(e)} = ${v}`;
      return { q: `Write log${sub(b)} ${v} = ${e} in index form.`, answer: ans,
        distractors: [`${v}${U.sup(e)} = ${b}`, `${e}${U.sup(b)} = ${v}`, `${b}${U.sup(v)} = ${e}`],
        steps: [`log${sub('a')} N = n  ⟺  aⁿ = N`, `Here the base is ${b}, the logarithm is ${e} and the number is ${v}.`, ans] };
    } },
    { id: 'standard-form', level: 1, make(r, U) {
      const d = r.int(11, 99) / 10; if (Number.isInteger(d)) return this.make(r, U);
      const p = r.int(2, 6); const big = r.bool();
      const shown = big ? String(Math.round(d * 10 ** p)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : (d / 10 ** p).toFixed(p + 1);
      const ans = `${U.num(d)} × 10${U.sup(big ? p : '−' + p)}`;
      return { q: `Write ${shown} in standard form (scientific notation).`, answer: ans,
        distractors: [`${U.num(d)} × 10${U.sup(big ? '−' + p : p)}`, `${U.num(d * 10)} × 10${U.sup(big ? p - 1 : '−' + (p + 1))}`, `${U.num(d / 10)} × 10${U.sup(big ? p + 1 : '−' + (p - 1))}`],
        steps: [`Write the number as a × 10ⁿ with 1 ≤ a < 10.`, big ? `Move the decimal point ${p} places to the left, so n = ${p}.` : `Move the decimal point ${p} places to the right, so n = ${U.MINUS}${p}.`, `Answer: ${ans}`] };
    } },
  ],
};
