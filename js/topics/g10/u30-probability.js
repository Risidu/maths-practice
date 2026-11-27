// Grade 10 · Unit 30 · Probability
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const C = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
export default {
  id: 'g10-u30', grade: 10, unit: 30, title: 'Probability',
  blurb: 'Sample spaces, simple and composite events, events that are not mutually exclusive, grids and tree diagrams.',
  generators: [
    { id: 'die-greater', level: 1, make(r, U) {
        const N = r.pick([6, 8, 10, 12, 15, 20]), k = r.int(1, N - 2), n = N - k, ans = U.fr(n, N);
        return { q: `An unbiased spinner is numbered 1 to ${N} and each number is equally likely. Find the probability of getting a number greater than ${k}.`, answer: ans,
          distractors: D(ans, [U.fr(k, N), U.fr(n + 1, N), U.fr(n - 1, N), U.fr(1, N), U.fr(k + 1, N)]),
          steps: [`Sample space S = {1, 2, 3, ..., ${N}}: ${N} outcomes.`, `Numbers greater than ${k}: ${k + 1}, ${k + 2}, ..., ${N}: ${n} outcomes.`, `P = ${U.F(n, N)} = ${ans}`] };
    } },
    { id: 'bag-not', level: 1, make(r, U) {
        const red = r.int(2, 9), blue = r.int(2, 9), green = r.int(1, 7), N = red + blue + green;
        const ans = U.fr(N - red, N);
        return { q: `A bag contains ${red} red, ${blue} blue and ${green} green identical balls. A ball is taken out at random. Find the probability that it is not red.`, answer: ans,
          distractors: D(ans, [U.fr(red, N), U.fr(blue, N), U.fr(green + blue + 1, N), U.fr(N - red, N - 1), U.fr(N - red - 1, N)]),
          steps: [`Total balls = ${N}`, `Not red = ${blue} + ${green} = ${N - red}`, `P(not red) = ${U.F(N - red, N)} = ${ans}`] };
    } },
    { id: 'outcomes-count', level: 1, make(r, U) {
        const n = r.int(2, 5), k = r.pick([6, 4, 3]);
        const what = k === 6 ? 'an unbiased die is rolled once' : k === 4 ? 'a spinner with 4 equal sectors is spun once' : 'a card is drawn from 3 different cards';
        return { q: `A coin is tossed ${n} times and then ${what}. How many outcomes are there in the sample space?`, answer: 2 ** n * k,
          steps: [`Coin tosses: 2^${n} = ${2 ** n} outcomes.`, `Other experiment: ${k} outcomes.`, `Total = ${2 ** n} × ${k} = ${2 ** n * k}`] };
    } },
    { id: 'complement', level: 1, make(r, U) {
        const d = r.pick([8, 10, 12, 15, 20, 25]), n = r.int(1, d - 1), ans = U.fr(d - n, d);
        return { q: `The probability that it rains tomorrow is ${U.fr(n, d)}. Find the probability that it does not rain.`, answer: ans,
          distractors: D(ans, [U.fr(n, d), U.fr(d - n + 1, d), U.fr(1, n + 1), U.fr(d, n), U.fr(d - n - 1 || 3, d)]),
          steps: ['P(not A) = 1 − P(A)', `= 1 − ${U.fr(n, d)} = ${ans}`] };
    } },
    { id: 'union-formula', level: 2, make(r, U) {
        const d = r.pick([20, 24, 30, 40]), c = r.int(1, 5), a = c + r.int(2, 8), b = c + r.int(2, 8), ans = U.fr(a + b - c, d);
        return { q: `For two events A and B: P(A) = ${U.fr(a, d)}, P(B) = ${U.fr(b, d)} and P(A ∩ B) = ${U.fr(c, d)}. Find P(A ∪ B).`, answer: ans,
          distractors: D(ans, [U.fr(a + b, d), U.fr(a + b + c, d), U.fr(a + b - 2 * c, d), U.fr(a - c, d)]),
          steps: ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', `= ${U.F(a, d)} + ${U.F(b, d)} − ${U.F(c, d)} = ${U.F(a + b - c, d)}`, `= ${ans}`] };
    } },
    { id: 'die-or', level: 2, make(r, U) {
        const N = r.pick([6, 8, 10, 12]), k = r.int(2, N - 2), all = Array.from({ length: N }, (_, i) => i + 1);
        const A = all.filter((x) => x % 2 === 0), B = all.filter((x) => x > k);
        const un = new Set([...A, ...B]), ans = U.fr(un.size, N);
        return { q: `A fair die has faces numbered 1 to ${N}. It is rolled once. Find the probability of getting an even number or a number greater than ${k}.`, answer: ans,
          distractors: D(ans, [U.fr(A.length + B.length, N), U.fr(A.length, N), U.fr(B.length, N), U.fr(un.size + 1, N), U.fr(un.size - 1, N)]),
          steps: [`Even = {${A.join(', ')}}, greater than ${k} = {${B.join(', ')}}`, `Together (no repeats): ${un.size} outcomes out of ${N}`, `P = ${U.F(un.size, N)} = ${ans}`] };
    } },
    { id: 'two-dice-sum', level: 2, make(r, U) {
        const s = r.int(4, 10), mode = r.int(0, 2); let w = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (mode === 0 ? a + b === s : mode === 1 ? a + b >= s : a + b < s) w++;
        const ans = U.fr(w, 36), what = ['is', 'is at least', 'is less than'][mode];
        return { q: `Two unbiased dice are rolled. Find the probability that the sum of the two numbers ${what} ${s}.`, answer: ans,
          distractors: D(ans, [U.fr(w + 1, 36), U.fr(w, 12), U.fr(1, 36), U.fr(w * 2, 36), U.fr(w + 2, 36)]),
          steps: ['The grid of outcomes has 6 × 6 = 36 equally likely cells.', `Pairs with sum ${['equal to', 'at least', 'less than'][mode]} ${s}: ${w}`, `P = ${U.F(w, 36)} = ${ans}`] };
    } },
    { id: 'tree-with-replacement', level: 3, make(r, U) {
        const red = r.int(2, 6), N = red + r.int(2, 6), ans = U.fr(red * red, N * N);
        return { q: `A bag contains ${red} red balls and ${N - red} blue balls. A ball is taken out, its colour noted and it is put back. A second ball is then taken. Find the probability that both are red.`, answer: ans,
          distractors: D(ans, [U.fr(red * (red - 1), N * (N - 1)), U.fr(2 * red, N), U.fr(red, N), U.fr(red * red, N)]),
          steps: [`P(red) = ${U.F(red, N)} each time (ball replaced).`, `P(both red) = ${U.F(red, N)} × ${U.F(red, N)} = ${U.F(red * red, N * N)}`, `= ${ans}`] };
    } },
    { id: 'tree-without-replacement', level: 3, make(r, U) {
        const red = r.int(2, 6), N = red + r.int(2, 6), ans = U.fr(red * (red - 1), N * (N - 1));
        return { q: `A bag contains ${red} red balls and ${N - red} blue balls. Two balls are taken out one after the other without replacing the first. Find the probability that both are red.`, answer: ans,
          distractors: D(ans, [U.fr(red * red, N * N), U.fr(red * (N - red), N * (N - 1)), U.fr(2 * red, N), U.fr(red - 1, N - 1)]),
          steps: [`P(first red) = ${U.F(red, N)}`, `P(second red) = ${U.F(red - 1, N - 1)} (one red and one ball fewer)`, `P(both) = ${U.F(red, N)} × ${U.F(red - 1, N - 1)} = ${ans}`] };
    } },
    { id: 'coin-heads', level: 3, make(r, U) {
        const n = r.int(3, 8), k = r.int(1, n - 1), ans = U.fr(C(n, k), 2 ** n);
        return { q: `An unbiased coin is tossed ${n} times. Find the probability of getting exactly ${k} head${k > 1 ? 's' : ''}.`, answer: ans,
          distractors: D(ans, [U.fr(1, 2 ** n), U.fr(k, n), U.fr(C(n, k) + 1, 2 ** n), U.fr(C(n, k), 2 ** (n - 1)), U.fr(C(n, k) - 1 || 2, 2 ** n)]),
          steps: [`Total outcomes = 2^${n} = ${2 ** n}`, `Outcomes with exactly ${k} head${k > 1 ? 's' : ''} = ${C(n, k)}`, `P = ${U.F(C(n, k), 2 ** n)} = ${ans}`] };
    } },
  ],
};
