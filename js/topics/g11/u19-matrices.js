// Grade 11 · Unit 19 · Matrices   (matrices are written as [ row ; row ], so [ p ; q ] is a column matrix)
const M = (rows, U) => '[ ' + rows.map((row) => row.map((v) => U.num(v)).join(' ')).join(' ; ') + ' ]';
const rnd = (r, rows, cols, lo = -6, hi = 9) => Array.from({ length: rows }, () => Array.from({ length: cols }, () => r.int(lo, hi)));
const add = (a, b, s = 1) => a.map((row, i) => row.map((v, j) => v + s * b[i][j]));
const mul = (a, b) => a.map((row) => b[0].map((_, j) => row.reduce((s, v, k) => s + v * b[k][j], 0)));
const tweak = (m, i, j, d) => m.map((row, a) => row.map((v, b) => (a === i && b === j ? v + d : v)));

export default {
  id: 'g11-u19',
  grade: 11,
  unit: 19,
  title: 'Matrices',
  blurb: 'Order, elements, addition, subtraction, scalar multiples and multiplication of matrices.',
  generators: [
    {
      id: 'order-of-matrix', level: 1,
      make(r, U) {
        const m = r.int(1, 4), n = r.int(1, 4);
        if (m === n) return this.make(r, U);
        const A = rnd(r, m, n);
        return {
          q: `What is the order of the matrix ${M(A, U)} ?`,
          answer: `${m} × ${n}`,
          distractors: [`${n} × ${m}`, `${m} × ${m}`, `${n} × ${n}`],
          steps: [`The matrix has ${m} row${m > 1 ? 's' : ''} and ${n} column${n > 1 ? 's' : ''}.`, `Order = rows × columns = ${m} × ${n}.`],
        };
      },
    },
    {
      id: 'element-position', level: 1,
      make(r, U) {
        const m = r.int(2, 3), n = r.int(2, 3);
        const vals = r.sample([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], m * n);
        const A = Array.from({ length: m }, (_, i) => vals.slice(i * n, i * n + n));
        const i = r.int(0, m - 1), j = r.int(0, n - 1);
        const others = vals.filter((_, k) => k !== i * n + j);
        return {
          q: `In the matrix A = ${M(A, U)}, what is the element in row ${i + 1} and column ${j + 1}?`,
          answer: A[i][j],
          distractors: r.sample(others, 3),
          steps: [`Go to row ${i + 1}, then column ${j + 1}.`, `The element is ${U.num(A[i][j])}.`],
        };
      },
    },
    {
      id: 'add-matrices', level: 1,
      make(r, U) {
        const n = r.int(2, 3);
        const A = rnd(r, 2, n), B = rnd(r, 2, n);
        if (B.flat().some((v) => v === 0)) return this.make(r, U);
        const S = add(A, B);
        return {
          q: `Find ${M(A, U)} + ${M(B, U)}.`,
          answer: M(S, U),
          distractors: [M(add(A, B, -1), U), M(tweak(S, 0, 0, 1), U), M(tweak(S, 1, 0, -1), U), M(tweak(S, 0, 1, 2), U)],
          steps: ['Add the elements in the same positions.', `= ${M(S, U)}`],
        };
      },
    },
    {
      id: 'subtract-matrices', level: 2,
      make(r, U) {
        const n = r.int(2, 3);
        const A = rnd(r, 2, n), B = rnd(r, 2, n);
        if (B.flat().some((v) => v === 0)) return this.make(r, U);
        const D = add(A, B, -1);
        return {
          q: `Find ${M(A, U)} − ${M(B, U)}.`,
          answer: M(D, U),
          distractors: [M(add(A, B), U), M(add(B, A, -1), U), M(tweak(D, 0, 0, 1), U), M(tweak(D, 1, 1, -2), U)],
          steps: ['Subtract the elements in the same positions: (first matrix) − (second matrix).', `= ${M(D, U)}`],
        };
      },
    },
    {
      id: 'scalar-multiple', level: 2,
      make(r, U) {
        const k = r.pick([2, 3, 4, 5, -1, -2, -3]);
        const A = rnd(r, 2, r.int(2, 3), -5, 7);
        if (A.flat().some((v) => v === 0)) return this.make(r, U);
        const P = A.map((row) => row.map((v) => k * v));
        return {
          q: `Find ${U.num(k)}${M(A, U)}.`,
          answer: M(P, U),
          distractors: [M(A.map((row, i) => row.map((v, j) => (i === 0 && j === 0 ? k * v : v))), U), M(A.map((row) => row.map((v) => v + k)), U), M(tweak(P, 1, 0, 1), U), M(P.map((row) => row.map((v) => -v)), U)],
          steps: [`Multiply every element by ${U.num(k)}.`, `= ${M(P, U)}`],
        };
      },
    },
    {
      id: 'row-by-column', level: 2,
      make(r, U) {
        const a = r.int(-4, 7), b = r.int(-4, 7), c = r.int(-4, 7), d = r.int(-4, 7);
        const v = a * c + b * d;
        return {
          q: `Find the product ${M([[a, b]], U)} ${M([[c], [d]], U)}.`,
          answer: M([[v]], U),
          distractors: [M([[a * c - b * d]], U), M([[a * d + b * c]], U), M([[a + b + c + d]], U), M([[v + 1]], U)],
          steps: ['A 1 × 2 matrix times a 2 × 1 matrix gives a 1 × 1 matrix.', `(${U.num(a)} × ${U.num(c)}) + (${U.num(b)} × ${U.num(d)}) = ${U.num(a * c)} + ${U.num(b * d)} = ${U.num(v)}`],
        };
      },
    },
    {
      id: 'matrix-times-column', level: 2,
      make(r, U) {
        const A = rnd(r, 2, 2, -4, 6), x = rnd(r, 2, 1, -4, 6);
        const P = mul(A, x);
        return {
          q: `Find ${M(A, U)} ${M(x, U)}.`,
          answer: M(P, U),
          distractors: [M([[P[1][0]], [P[0][0]]], U), M(A.map((row, i) => [row[0] * x[i][0] + row[1] * x[i][0]]), U), M(tweak(P, 0, 0, 1), U), M(tweak(P, 1, 0, -2), U)],
          steps: ['A 2 × 2 matrix times a 2 × 1 matrix gives a 2 × 1 matrix.', `Row 1: ${U.num(A[0][0])} × ${U.num(x[0][0])} + ${U.num(A[0][1])} × ${U.num(x[1][0])} = ${U.num(P[0][0])}`, `Row 2: ${U.num(A[1][0])} × ${U.num(x[0][0])} + ${U.num(A[1][1])} × ${U.num(x[1][0])} = ${U.num(P[1][0])}`],
        };
      },
    },
    {
      id: 'multiply-2x2', level: 3,
      make(r, U) {
        const A = rnd(r, 2, 2, -3, 5), B = rnd(r, 2, 2, -3, 5);
        const P = mul(A, B), Q = mul(B, A);
        if (JSON.stringify(P) === JSON.stringify(Q)) return this.make(r, U);
        const el = A.map((row, i) => row.map((v, j) => v * B[i][j]));
        return {
          q: `Find the product ${M(A, U)} ${M(B, U)}.`,
          answer: M(P, U),
          distractors: [M(Q, U), M(el, U), M(tweak(P, 0, 1, 1), U), M(tweak(P, 1, 0, -1), U)],
          steps: ['Multiply each row of the first matrix by each column of the second matrix.',
            `Row 1 × Col 1: ${U.num(A[0][0])}×${U.num(B[0][0])} + ${U.num(A[0][1])}×${U.num(B[1][0])} = ${U.num(P[0][0])};  Row 1 × Col 2: ${U.num(P[0][1])}`,
            `Row 2 × Col 1: ${U.num(P[1][0])};  Row 2 × Col 2: ${U.num(P[1][1])}`,
            `Answer: ${M(P, U)}`],
        };
      },
    },
    {
      id: 'find-unknowns-sum', level: 3,
      make(r, U) {
        const x = r.int(-5, 9), y = r.int(-5, 9);
        const B = rnd(r, 2, 2, 1, 8);
        const A = [[x, 3], [2, y]];
        const C = add(A, B);
        const Aq = [['x', 3], [2, 'y']];
        const show = `[ x 3 ; 2 y ] + ${M(B, U)} = ${M(C, U)}`;
        return {
          q: `Find the values of x and y if ${show}.`,
          answer: `x = ${U.num(x)}, y = ${U.num(y)}`,
          distractors: [`x = ${U.num(C[0][0] + B[0][0])}, y = ${U.num(C[1][1] + B[1][1])}`, `x = ${U.num(y)}, y = ${U.num(x)}`, `x = ${U.num(C[0][0])}, y = ${U.num(C[1][1])}`, `x = ${U.num(x + 1)}, y = ${U.num(y - 1)}`],
          steps: ['Equal matrices have equal elements in the same positions.', `x + ${U.num(B[0][0])} = ${U.num(C[0][0])}  →  x = ${U.num(x)}`, `y + ${U.num(B[1][1])} = ${U.num(C[1][1])}  →  y = ${U.num(y)}`],
        };
      },
    },
  ],
};
