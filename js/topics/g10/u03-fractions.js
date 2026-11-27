// Grade 10 · Unit 3 · Fractions
const NAMES = ['Nimal', 'Kamala', 'Saman', 'Fathima', 'Ravi', 'Nadeeka', 'Kumar', 'Sithara', 'Ruwan', 'Dilini'];
const near = (U, n, d) => [[n + 1, d], [n, d + 1], [n + 2, d], [n + d, d + 1], [Math.max(n - 1, 1), d], [n, d + 2]].map(([a, b]) => U.mixed(a, b));
const pair = (r, U, bmax = 12) => { const b = r.int(2, bmax), d = r.int(2, bmax); return [r.int(1, b - 1), b, r.int(1, d - 1), d]; };

export default {
  id: 'g10-u03', grade: 10, unit: 3, title: 'Fractions',
  blurb: 'Add, subtract, multiply and divide fractions and mixed numbers, and solve fraction word problems.',
  generators: [
    {
      id: 'add-fractions', level: 1,
      make(r, U) {
        const [a, b, c, d] = pair(r, U); const l = U.lcm(b, d); const s = a * (l / b) + c * (l / d);
        return {
          q: `Simplify: ${U.F(a, b)} + ${U.F(c, d)}`, answer: U.mixed(s, l),
          distractors: [U.mixed(a + c, b + d), U.mixed(a + c, l), U.mixed(a * c, b * d), ...near(U, s, l)],
          steps: [`LCM of ${b} and ${d} is ${l}.`, `${U.F(a, b)} + ${U.F(c, d)} = ${U.F(a * l / b, l)} + ${U.F(c * l / d, l)}`, `= ${U.F(s, l)} = ${U.mixed(s, l)}`],
        };
      },
    },
    {
      id: 'subtract-fractions', level: 1,
      make(r, U) {
        let [a, b, c, d] = pair(r, U);
        if (a * d < c * b) [a, b, c, d] = [c, d, a, b];
        if (a * d === c * b) return this.make(r, U);
        const l = U.lcm(b, d); const s = a * (l / b) - c * (l / d);
        return {
          q: `Simplify: ${U.F(a, b)} − ${U.F(c, d)}`, answer: U.mixed(s, l),
          distractors: [U.mixed(Math.abs(a - c), Math.abs(b - d) || 1), U.mixed(s + 2 * c * (l / d), l), ...near(U, s, l)],
          steps: [`LCM of ${b} and ${d} is ${l}.`, `${U.F(a, b)} − ${U.F(c, d)} = ${U.F(a * l / b, l)} − ${U.F(c * l / d, l)}`, `= ${U.F(s, l)} = ${U.mixed(s, l)}`],
        };
      },
    },
    {
      id: 'fraction-of-amount', level: 1,
      make(r, U) {
        const b = r.int(3, 9), a = r.int(1, b - 1), total = b * r.int(10, 90) * 10; const nm = r.pick(NAMES);
        const part = total / b * a, left = total - part; const askLeft = r.bool();
        return {
          q: askLeft ? `${nm} had Rs. ${total}. He spent ${U.F(a, b)} of it on books. How many rupees did he have left?` : `${nm} had Rs. ${total}. He gave ${U.F(a, b)} of it to his sister. How many rupees did he give?`,
          answer: askLeft ? left : part,
          distractors: [askLeft ? part : left, total / b, total * a],
          steps: [`${U.F(a, b)} of ${total} = ${total} ÷ ${b} × ${a} = ${part}`, askLeft ? `Left = ${total} − ${part} = ${left}` : `He gave Rs. ${part}.`],
        };
      },
    },
    {
      id: 'multiply-fractions', level: 2,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(2, 9), c = r.int(1, 9), d = r.int(2, 9);
        if (a * c === b * d) return this.make(r, U);
        return {
          q: `Simplify: ${U.F(a, b)} × ${U.F(c, d)}`, answer: U.mixed(a * c, b * d),
          distractors: [U.mixed(a * d, b * c), U.mixed(a + c, b + d), U.mixed(a * c, b + d), ...near(U, a * c, b * d)],
          steps: [`Multiply the numerators and the denominators (cancel common factors).`, `${U.F(a, b)} × ${U.F(c, d)} = ${U.F(a * c, b * d)}`, `= ${U.mixed(a * c, b * d)}`],
        };
      },
    },
    {
      id: 'divide-fractions', level: 2,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(2, 9), c = r.int(1, 9), d = r.int(2, 9);
        if (a * d === b * c) return this.make(r, U);
        return {
          q: `Simplify: ${U.F(a, b)} ÷ ${U.F(c, d)}`, answer: U.mixed(a * d, b * c),
          distractors: [U.mixed(a * c, b * d), U.mixed(b * c, a * d), U.mixed(a * d, b * d), ...near(U, a * d, b * c)],
          steps: [`To divide, multiply by the reciprocal of the second fraction.`, `${U.F(a, b)} ÷ ${U.F(c, d)} = ${U.F(a, b)} × ${U.F(d, c)}`, `= ${U.F(a * d, b * c)} = ${U.mixed(a * d, b * c)}`],
        };
      },
    },
    {
      id: 'mixed-add-sub', level: 2,
      make(r, U) {
        let A = [r.int(1, 6), 0, r.int(2, 8)]; A[1] = r.int(1, A[2] - 1);
        let B = [r.int(1, 5), 0, r.int(2, 8)]; B[1] = r.int(1, B[2] - 1);
        const add = r.bool();
        const val = (X, Y) => (X[0] * X[2] + X[1]) * Y[2];
        if (!add && val(A, B) < val(B, A)) [A, B] = [B, A];
        if (!add && val(A, B) === val(B, A)) return this.make(r, U);
        const den = A[2] * B[2]; const top = add ? val(A, B) + val(B, A) : val(A, B) - val(B, A);
        const m = (X) => `${X[0]} ${U.F(X[1], X[2])}`;
        const wrong = add ? `${A[0] + B[0]} ${U.F(A[1] + B[1], A[2] + B[2])}` : U.mixed(top + 1, den);
        return {
          q: `Simplify: ${m(A)} ${add ? '+' : '−'} ${m(B)}`, answer: U.mixed(top, den),
          distractors: [wrong, ...near(U, top / U.gcd(top, den), den / U.gcd(top, den))],
          steps: [`Write as improper fractions: ${U.F(A[0] * A[2] + A[1], A[2])} ${add ? '+' : '−'} ${U.F(B[0] * B[2] + B[1], B[2])}`, `Common denominator ${den}: ${U.F(val(A, B), den)} ${add ? '+' : '−'} ${U.F(val(B, A), den)} = ${U.F(top, den)}`, `= ${U.mixed(top, den)}`],
        };
      },
    },
    {
      id: 'mixed-mul-div', level: 3,
      make(r, U) {
        const A = [r.int(1, 5), 0, r.int(2, 6)]; A[1] = r.int(1, A[2] - 1);
        const B = [r.int(1, 4), 0, r.int(2, 6)]; B[1] = r.int(1, B[2] - 1);
        const mul = r.bool();
        const [n1, d1] = [A[0] * A[2] + A[1], A[2]], [n2, d2] = [B[0] * B[2] + B[1], B[2]];
        const top = mul ? n1 * n2 : n1 * d2, bot = mul ? d1 * d2 : d1 * n2;
        const m = (X) => `${X[0]} ${U.F(X[1], X[2])}`;
        const g = U.gcd(top, bot);
        return {
          q: `Simplify: ${m(A)} ${mul ? '×' : '÷'} ${m(B)}`, answer: U.mixed(top, bot),
          distractors: [mul ? U.mixed(n1 * d2, d1 * n2) : U.mixed(n1 * n2, d1 * d2), `${A[0] * B[0]} ${U.F(A[1] * B[1], A[2] * B[2])}`, ...near(U, top / g, bot / g)],
          steps: [`Write as improper fractions: ${U.F(n1, d1)} ${mul ? '×' : '÷'} ${U.F(n2, d2)}`, mul ? `= ${U.F(n1, d1)} × ${U.F(n2, d2)} = ${U.F(top, bot)}` : `= ${U.F(n1, d1)} × ${U.F(d2, n2)} = ${U.F(top, bot)}`, `= ${U.mixed(top, bot)}`],
        };
      },
    },
    {
      id: 'bodmas-fractions', level: 3,
      make(r, U) {
        const a = r.int(1, 5), b = r.int(2, 6), c = r.int(1, 5), d = r.int(2, 6), e = r.int(1, 5), f = r.int(2, 6);
        const prod = U.fracMul([c, d], [e, f]); const sum = U.fracAdd([a, b], prod);
        const wrong = U.fracMul(U.fracAdd([a, b], [c, d]), [e, f]);
        return {
          q: `Simplify: ${U.F(a, b)} + ${U.F(c, d)} × ${U.F(e, f)}`, answer: U.mixed(sum[0], sum[1]),
          distractors: [U.mixed(wrong[0], wrong[1]), ...near(U, sum[0], sum[1])],
          steps: [`Multiplication first: ${U.F(c, d)} × ${U.F(e, f)} = ${U.mixed(prod[0], prod[1])}`, `Then add: ${U.F(a, b)} + ${U.mixed(prod[0], prod[1])}`, `= ${U.mixed(sum[0], sum[1])}`],
        };
      },
    },
    {
      id: 'two-step-spending', level: 3,
      make(r, U) {
        const b = r.int(3, 6), a = r.int(1, b - 1), d = r.int(3, 6), c = r.int(1, d - 1);
        const total = b * d * r.int(5, 40) * 10; const nm = r.pick(NAMES);
        const s1 = total / b * a, rem = total - s1, s2 = rem / d * c, left = rem - s2;
        return {
          q: `${nm} had Rs. ${total}. She spent ${U.F(a, b)} of it on clothes and ${U.F(c, d)} of the remainder on food. How many rupees did she have left?`, answer: left,
          distractors: [total - s1 - total / d * c, total - s2, s1 + s2],
          steps: [`On clothes: ${total} ÷ ${b} × ${a} = ${s1}`, `Remainder = ${total} − ${s1} = ${rem}`, `On food: ${rem} ÷ ${d} × ${c} = ${s2}`, `Left = ${rem} − ${s2} = ${left}`],
        };
      },
    },
    {
      id: 'fraction-remaining', level: 3,
      make(r, U) {
        const p = r.int(2, 9), q = r.int(2, 9);
        const top = (p - 1) * (q - 1), bot = p * q;
        return {
          q: `${U.F(1, p)} of a land is planted with coconut and ${U.F(1, q)} of the remainder is planted with vegetables. What fraction of the whole land is left?`, answer: U.fr(top, bot),
          distractors: [U.fr(bot - p - q, bot), U.fr(1, bot), U.fr(q - 1, q), U.fr(p - 1, p), U.fr(top + 1, bot), U.fr(top, bot + 1), U.fr(top + 2, bot)],
          steps: [`After coconut: 1 − ${U.F(1, p)} = ${U.fr(p - 1, p)} remains.`, `Vegetables: ${U.F(1, q)} of ${U.fr(p - 1, p)} = ${U.fr(p - 1, p * q)}`, `Left = ${U.fr(p - 1, p)} − ${U.fr(p - 1, p * q)} = ${U.fr(top, bot)}`],
        };
      },
    },
  ],
};
