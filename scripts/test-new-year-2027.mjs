// Independently recompute the 2027 calendar, prime and chessboard answers shown in the guides.
// Run after scripts/build-guides.mjs. No dependencies.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides } from '../content/index.mjs';
import { challenge2027 } from '../content/savings.mjs';
import { envelope2027 } from '../content/savings-challenges.mjs';
import { primeChecks2027 } from '../content/math-practice.mjs';
import { chessboard } from '../content/math-patterns.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = slug => readFileSync(resolve(root, 'guides', slug, 'index.html'), 'utf8');
const guide = slug => guides.find(item => item.slug === slug);

// Calendar: walk every day of 2027 instead of reusing the module's arithmetic.
const fridays = [];
for (let date = new Date(Date.UTC(2027, 0, 1)); date.getUTCFullYear() === 2027; date = new Date(date.getTime() + 86400000)) {
  if (date.getUTCDay() === 5) fridays.push(date);
}
assert.equal(fridays.length, 53, '2027 has 53 Fridays');
assert.equal(fridays[0].toISOString().slice(0, 10), '2027-01-01');
assert.equal(fridays[51].toISOString().slice(0, 10), '2027-12-24', 'Week 52 deposit');
assert.equal(fridays[52].toISOString().slice(0, 10), '2027-12-31', 'Spare 53rd Friday');
const byMonth = Array.from({ length: 12 }, () => []);
fridays.slice(0, 52).forEach((date, index) => byMonth[date.getUTCMonth()].push({ week: index + 1, day: date.getUTCDate() }));
assert.deepEqual(challenge2027.map(row => row.weeks), byMonth);
assert.deepEqual(challenge2027.map(row => row.classic), byMonth.map(weeks => weeks.reduce((sum, item) => sum + item.week, 0)));
assert.deepEqual(challenge2027.map(row => row.reverse), byMonth.map(weeks => weeks.reduce((sum, item) => sum + 53 - item.week, 0)));
assert.equal(challenge2027.reduce((sum, row) => sum + row.classic, 0), 1378);
assert.equal(challenge2027.reduce((sum, row) => sum + row.reverse, 0), 1378);
assert.deepEqual([challenge2027[11].classic, challenge2027[0].classic, challenge2027[0].reverse, challenge2027[11].reverse], [202, 15, 250, 10]);

const weekly = read('52-week-savings-challenge');
assert.equal(guide('52-week-savings-challenge').modified, '2026-12-05');
assert.match(weekly, /<title>52-Week Savings Challenge 2027: Free Printable PDF &amp; CSV \| Moocsoft<\/title>/);
assert(weekly.includes('<th scope="row">December</th><td>3, 10, 17, 24</td><td>49–52</td><td>$202</td><td>$10</td>'));
assert(weekly.includes('<th scope="row">Whole year</th><td>52 Fridays</td><td>1–52</td><td>$1,378</td><td>$1,378</td>'));
assert(weekly.includes('December 24, 2027') && weekly.includes('53 Fridays'));
assert(readFileSync(resolve(root, 'tools/52-week-savings-calculator/index.html'), 'utf8').includes('href="/guides/52-week-savings-challenge/#step-3"'));
assert.match(weekly, /<section id="step-3"><h2>52-week savings challenge 2027/);

// 100 envelopes: day 100 and the 50th weekly pair, both counted from January 1.
const day = offset => new Date(Date.UTC(2027, 0, 1) + offset * 86400000).toISOString().slice(0, 10);
assert.equal(day(99), '2027-04-10');
assert.equal(new Date(day(99)).getUTCDay(), 6, 'April 10, 2027 is a Saturday');
assert.equal(day(49 * 7), '2027-12-10');
assert.deepEqual(envelope2027, { daily: { start: 'Fri, Jan 1', finish: 'Sat, Apr 10' }, weeklyPairs: { start: 'Fri, Jan 1', finish: 'Fri, Dec 10' } });
assert.equal(Array.from({ length: 100 }, (_, i) => i + 1).reduce((a, b) => a + b, 0), 5050);
assert.equal(101 * 50, 5050);
const envelopes = read('100-envelope-challenge');
assert.equal(guide('100-envelope-challenge').modified, '2026-12-05');
assert(envelopes.includes('Sat, Apr 10, 2027') && envelopes.includes('Fri, Dec 10, 2027'));

// 2027 is prime: brute-force every divisor, not only the listed primes.
const isPrime = n => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every(d => n % d !== 0);
assert(isPrime(2027) && isPrime(2029) && isPrime(1013));
assert(!isPrime(2026) && !isPrime(2028));
assert.equal(2 * 1013, 2026);
assert.equal(2 ** 2 * 3 * 13 ** 2, 2028);
assert(45 ** 2 < 2027 && 2027 < 46 ** 2);
assert.deepEqual(primeChecks2027.map(check => check.divisor), Array.from({ length: 45 }, (_, i) => i + 1).filter(isPrime));
assert(primeChecks2027.every(check => check.remainder === 2027 % check.divisor && check.remainder !== 0));
const primes = read('prime-number-puzzles-with-answers');
assert.equal(guide('prime-number-puzzles-with-answers').modified, '2026-12-05');
assert(primes.includes('<strong>Yes, 2027 is prime.</strong>') && primes.includes('<th scope="row">43</th><td>6</td>'));

// Chessboard: enumerate every axis-aligned rectangle on an 8 × 8 board.
let rectangles = 0, squares = 0;
for (let top = 0; top < 8; top++) for (let bottom = top + 1; bottom <= 8; bottom++)
  for (let left = 0; left < 8; left++) for (let right = left + 1; right <= 8; right++) {
    rectangles++;
    if (bottom - top === right - left) squares++;
  }
assert.deepEqual([chessboard.rectangles, chessboard.squares], [rectangles, squares]);
assert.deepEqual([rectangles, squares], [1296, 204]);
const grid = read('count-rectangles-in-a-grid');
assert.equal(guide('count-rectangles-in-a-grid').modified, '2026-12-05');
assert(grid.includes('36 × 36 = 1,296 rectangles') && grid.includes('<strong>204 squares</strong>') && grid.includes('1,092 rectangles that are not squares'));
assert(grid.includes('class="guide-table is-compact"'));

console.log('PASS: 2027 Friday schedule and monthly totals, 100-envelope finish dates, 2027/2029 twin primes and 1,296 chessboard rectangles, all recomputed independently and present in the guides.');
