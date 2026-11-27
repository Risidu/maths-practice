// Grade 10 · Unit 20 · Logarithms II  (base-10 logarithms and the logarithm table)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const T = (x) => Math.round(Math.log10(x) * 1e4) / 1e4;         // 4-figure table value for 1 <= x < 10
const f4 = (v) => v.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
const tab = (v) => v.toFixed(4);                                  // keep 4 decimals as in the table
const bar = (k) => `${Math.abs(k)}̄`;                        // 2̄
const mant = (v) => v.toFixed(4).slice(2);                        // '6609'
const sig3 = (r) => { for (;;) { const x = r.int(101, 999) / 100; if (Math.abs(T(x) - Math.round(Math.log10(x) * 1e4) / 1e4) === 0) return x; } };
const shift = (x, k) => Number((x * 10 ** k).toPrecision(6));    // x × 10^k
const showNum = (x) => String(x);
export default {
  id: 'g10-u20', grade: 10, unit: 20, title: 'Logarithms II',
  blurb: 'Base-10 logarithms, characteristic and mantissa, the logarithm table, and adding and subtracting logarithms.',
  generators: [
    { id: 'table-lookup', level: 1, make(r, U) {
        const x = sig3(r), v = T(x), alt = (d) => tab(T(Math.min(9.99, Math.max(1, Math.round((x + d) * 100) / 100))));
        const ans = tab(v);
        return { q: `Using the logarithm table, lg ${showNum(x)} = 0.${mant(v)}. Write ${showNum(x)} in index form.`, answer: `${showNum(x)} = 10${U.sup('0.' + mant(v))}`,
          distractors: D('', [`${showNum(x)} = 10${U.sup(showNum(x))}`, `${showNum(x)} = ${mant(v)}${U.sup(10)}`, `10 = ${showNum(x)}${U.sup('0.' + mant(v))}`]),
          steps: ['lg x = y means x = 10ʸ.', `Since lg ${showNum(x)} = 0.${mant(v)}, ${showNum(x)} = 10${U.sup('0.' + mant(v))}.`] };
    } },
    { id: 'lg-of-power-of-ten', level: 1, make(r, U) {
        const k = r.int(-4, 6);
        const v = k < 0 ? `0.${'0'.repeat(-k - 1)}1` : `1${'0'.repeat(k)}`;
        return { q: `Find the value of lg ${v}.`, answer: U.num(k),
          distractors: D(U.num(k), [U.num(-k), U.num(k + 1), U.num(k - 1), U.num(Number(k) * 10), U.num(k + 2)]),
          steps: [`${v} = 10${U.sup(k)}`, `So lg ${v} = ${U.num(k)}.`] };
    } },
    { id: 'characteristic', level: 1, make(r, U) {
        const k = r.int(-3, 4), d = sig3(r), x = shift(d, k);
        const ans = U.num(k);
        return { q: `Write the characteristic of lg ${showNum(x)}.`, answer: k < 0 ? `${bar(k)}` : ans,
          distractors: D(k < 0 ? bar(k) : ans, [k < 0 ? String(Math.abs(k)) : bar(k + 1), String(Math.abs(k) + 1), k < 0 ? bar(k - 1) : String(k + 1), String(Math.abs(k) + 2)]),
          steps: [`Write ${showNum(x)} as ${showNum(d)} × 10${U.sup(k)}.`, `The characteristic is the power of 10, which is ${k}${k < 0 ? ` (written ${bar(k)})` : ''}.`] };
    } },
    { id: 'lg-big-number', level: 2, make(r, U) {
        const k = r.int(1, 4), d = sig3(r), x = shift(d, k), v = T(d);
        const ans = (k + v).toFixed(4);
        return { q: `Using lg ${showNum(d)} = ${tab(v)}, find lg ${showNum(x)}.`, answer: ans,
          distractors: D(ans, [(k - 1 + v).toFixed(4), (k + 1 + v).toFixed(4), tab(v), (k * 10 + v).toFixed(4), (v * k).toFixed(4)]),
          steps: [`${showNum(x)} = ${showNum(d)} × 10${U.sup(k)}`, `lg ${showNum(x)} = lg ${showNum(d)} + ${k}`, `= ${tab(v)} + ${k} = ${ans}`] };
    } },
    { id: 'lg-small-number', level: 2, make(r, U) {
        const k = r.int(1, 4), d = sig3(r), x = shift(d, -k), v = T(d);
        const ans = `${bar(-k)}.${mant(v)}`;
        return { q: `Using lg ${showNum(d)} = ${tab(v)}, write lg ${showNum(x)} in the form (characteristic bar, mantissa).`, answer: ans,
          distractors: D(ans, [`${k}.${mant(v)}`, `${bar(-(k + 2))}.${mant(v)}`, `${bar(-(k + 1))}.${mant(v)}`, `${bar(-k)}.${mant(T(d + 0.01 > 9.99 ? d - 0.01 : d + 0.01))}`]),
          steps: [`${showNum(x)} = ${showNum(d)} × 10${U.sup(-k)}`, `lg ${showNum(x)} = lg ${showNum(d)} + (${-k}) = ${bar(-k)}.${mant(v)}`, `The mantissa stays positive (${tab(v)}); the characteristic is ${bar(-k)}.`] };
    } },
    { id: 'antilog-from-table', level: 2, make(r, U) {
        const d = sig3(r), k = r.int(0, 4), v = T(d);
        const x = shift(d, k);
        const ans = showNum(x);
        return { q: `Using the table, lg ${showNum(d)} = ${tab(v)}. If lg x = ${k}.${mant(v)}, find x.`, answer: ans,
          distractors: D(ans, [showNum(shift(d, k + 1)), showNum(shift(d, k - 1)), showNum(shift(d, k + 2)), showNum(shift(d, k - 2))]),
          steps: [`The mantissa .${mant(v)} corresponds to ${showNum(d)}, and the characteristic is ${k}.`, `x = ${showNum(d)} × 10${U.sup(k)} = ${ans}`] };
    } },
    { id: 'add-logs', level: 3, make(r, U) {
        const a = sig3(r), b = sig3(r), va = T(a), vb = T(b);
        const s = Math.round((va + vb) * 1e4) / 1e4;
        const ans = s.toFixed(4);
        return { q: `lg ${showNum(a)} = ${tab(va)} and lg ${showNum(b)} = ${tab(vb)}. Find the value of lg ${showNum(a)} + lg ${showNum(b)}, which equals lg (${showNum(a)} × ${showNum(b)}).`, answer: ans,
          distractors: D(ans, [(va - vb).toFixed(4).replace('-', '\u2212'), (va * vb).toFixed(4), (s + 1).toFixed(4), (s - 0.1).toFixed(4), (Math.abs(va - vb) + 1).toFixed(4)]),
          steps: ['lg a + lg b = lg (a × b)', `${tab(va)} + ${tab(vb)} = ${ans}`] };
    } },
    { id: 'subtract-logs', level: 3, make(r, U) {
        let a = sig3(r), b = sig3(r);
        if (a < b) [a, b] = [b, a];
        if (a === b) return this.make(r, U);
        const va = T(a), vb = T(b), d = Math.round((va - vb) * 1e4) / 1e4, ans = d.toFixed(4);
        return { q: `lg ${showNum(a)} = ${tab(va)} and lg ${showNum(b)} = ${tab(vb)}. Find lg (${showNum(a)} ÷ ${showNum(b)}).`, answer: ans,
          distractors: D(ans, [(va + vb).toFixed(4), (vb - va).toFixed(4).replace('-', '−'), (va * vb).toFixed(4), (d + 0.1).toFixed(4), (d + 1).toFixed(4)]),
          steps: ['lg (a ÷ b) = lg a − lg b', `${tab(va)} − ${tab(vb)} = ${ans}`] };
    } },
  ],
};
