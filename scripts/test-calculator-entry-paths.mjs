// Public reader-path regression checks; private search data is not a fixture.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides } from '../content/index.mjs';
import { guideMedia } from '../content/guide-media.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(resolve(root, file), 'utf8');
assert.equal(guides.filter(item => item.mediaAfterSection !== undefined).length, 0, 'Guides keep their media before the first section');
for (const slug of Object.keys(guideMedia)) {
  const page = read('guides/' + slug + '/index.html');
  assert(page.indexOf('<figure class="guide-visual">') < page.indexOf('<section id="step-1">'), slug + ': no unrelated reorder');
}
const calculator = read('tools/52-week-savings-calculator/index.html');
assert.match(calculator, /<h1>52-Week Savings Calculator<\/h1>/);
assert.match(calculator, /<title>52-Week Savings Calculator: Standard &amp; Reverse Chart<\/title>/);
assert(calculator.includes('href="#savings-form"'));
assert(calculator.includes('href="/tools/savings-goal-calculator/"'));
assert.match(calculator, /not automatically imported into Frugal/);
console.log('PASS: guide media order and the 52-week calculator entry path, heading and fixed-target route.');
