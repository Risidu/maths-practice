// Shared helpers for question generators. Works in browser and Node (ES module).
// All display strings use the true minus sign "−" and unicode superscripts.

export const MINUS = '−';

// ---------- seeded random ----------
export function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  const next = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),            // inclusive
    bool: (p = 0.5) => next() < p,
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    sample: (arr, n) => r.shuffle(arr).slice(0, n),
    // random integer in [lo,hi] that is not 0 (and not in `not`)
    nz: (lo, hi, not = []) => { let v; let g = 0; do { v = r.int(lo, hi); } while ((v === 0 || not.includes(v)) && ++g < 1000); return v; },
    sign: () => (next() < 0.5 ? -1 : 1),
  };
  return r;
}

// ---------- number theory ----------
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
export const isPerfectSquare = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));
export const squares = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400];
export const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
export const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25]];

// ---------- number formatting ----------
export function num(x, dp = 6) {
  if (typeof x === 'string') return x;
  if (!Number.isFinite(x)) return String(x);
  let s = Number(x.toFixed(dp)).toString();
  if (s.includes('e')) s = x.toFixed(dp);
  if (s === '-0') s = '0';
  return s.replace('-', MINUS);
}
export const round = (x, dp = 0) => { const m = Math.pow(10, dp); return Math.round((x + Number.EPSILON) * m) / m; };
export const fix = (x, dp = 2) => num(round(x, dp), dp);                // rounded, trailing zeros trimmed
export const fixed = (x, dp = 2) => round(x, dp).toFixed(dp).replace('-', MINUS); // keeps trailing zeros
export const signed = (n) => (n < 0 ? `${MINUS} ${num(-n)}` : `+ ${num(n)}`);      // "+ 3" / "− 3"
export const withCommas = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const rs = (n) => `Rs. ${withCommas(num(n))}`;

// ---------- fractions: rendered by the UI as stacked fractions ----------
// F(n,d) -> "⟦n|d⟧" (not simplified). fr(n,d) -> simplified (integer if d==1). Negative sign goes in front.
export const F = (n, d) => `⟦${n}|${d}⟧`;
export function fr(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  if (d === 1) return num(n);
  return (n < 0 ? MINUS : '') + F(Math.abs(n), d);
}
export function mixed(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  const w = Math.trunc(Math.abs(n) / d), rem = Math.abs(n) % d, neg = n < 0 ? MINUS : '';
  if (rem === 0) return neg + w;
  if (w === 0) return neg + F(rem, d);
  return `${neg}${w} ${F(rem, d)}`;
}
export const fracAdd = (a, b) => { const d = lcm(a[1], b[1]); const n = a[0] * (d / a[1]) + b[0] * (d / b[1]); const g = gcd(n, d); return [n / g, d / g]; };
export const fracMul = (a, b) => { const n = a[0] * b[0], d = a[1] * b[1]; const g = gcd(n, d); return [n / g, d / g]; };

// ---------- superscripts & algebra strings ----------
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '−': '⁻' };
export const sup = (p) => String(p).split('').map((c) => SUP[c] ?? c).join('');
export const pw = (base, p) => (p === 1 ? `${base}` : `${base}${sup(p)}`);   // pw('x',2) = x²
// term with sign handling. c: coefficient, v: variable ('' for constant), p: power
export function term(c, v = 'x', p = 1, first = false) {
  if (c === 0) return '';
  const a = Math.abs(c);
  let body;
  if (!v || p === 0) body = num(a);
  else body = (a === 1 ? '' : num(a)) + pw(v, p);
  if (first) return (c < 0 ? MINUS : '') + body;
  return ` ${c < 0 ? MINUS : '+'} ${body}`;
}
// poly([2,-3,1],'x') -> "2x² − 3x + 1"   (highest power first)
export function poly(coefs, v = 'x') {
  const n = coefs.length - 1; let s = ''; let first = true;
  coefs.forEach((c, i) => { if (c === 0) return; s += term(c, v, n - i, first); first = false; });
  return s || '0';
}
export const lin = (a, b, v = 'x') => poly([a, b], v);                     // ax + b
export const quad = (a, b, c, v = 'x') => poly([a, b, c], v);              // ax² + bx + c
export const paren = (s) => `(${s})`;
export const sqrtStr = (n) => `√${n}`;
// simplify sqrt(n) -> {k, m} meaning k√m
export function simplifySqrt(n) {
  let k = 1, m = n;
  for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; }
  return { k, m };
}
export function surd(n) { const { k, m } = simplifySqrt(n); if (m === 1) return String(k); return (k === 1 ? '' : k) + '√' + m; }

// ---------- distractor helpers ----------
// numeric distractors near `ans` (numbers). Returns array of `count` distinct formatted strings != ans.
export function numDistractors(ans, r, { count = 3, int = false, dp = 2, positive = false, extra = [] } = {}) {
  const out = new Set(); const a = Number(ans); const key = (v) => num(round(v, dp), dp);
  const target = key(a);
  const cand = [...extra];
  const scale = Math.max(1, Math.abs(a));
  const deltas = int ? [1, -1, 2, -2, 10, -10, Math.round(scale * 0.1) || 3, Math.round(scale * 0.2) || 4] : [scale * 0.1, -scale * 0.1, scale * 0.25, -scale * 0.25, scale * 0.5, -scale * 0.5, 1, -1];
  deltas.forEach((d) => cand.push(a + d));
  cand.push(-a, a * 2, a / 2, a * 10 / 9);
  for (const c of r.shuffle(cand)) {
    if (!Number.isFinite(c)) continue;
    if (int && !Number.isInteger(round(c, dp)) ) continue;
    if (positive && c <= 0) continue;
    const k = key(c);
    if (k !== target) out.add(k);
    if (out.size >= count) break;
  }
  let g = 0;
  while (out.size < count && g++ < 200) { const c = int ? a + r.nz(-15, 15) : a + r.nz(-9, 9) / 2; if (positive && c <= 0) continue; const k = key(c); if (k !== target) out.add(k); }
  return [...out];
}
