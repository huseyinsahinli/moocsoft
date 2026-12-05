// Independently verify the examples displayed by the new editorial diagrams.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guideCharts } from '../content/guide-charts.mjs';
import { guides } from '../content/index.mjs';
import { renderGuideChart } from './build-guide-charts.mjs';
import { weeklySavingsExample } from '../content/savings-weekly-monthly.mjs';
import { goalPlan } from '../content/savings-multiple.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, '.' + path));
const diagram = slug => renderGuideChart(guideCharts[slug]);
const data = slug => guideCharts[slug].data;
assert.equal(Object.keys(guideCharts).length, 6);

let d = data('percentage-change-vs-percentage-points');
assert.deepEqual([d.from, d.to], [40, 50]);
assert.equal(d.to - d.from, 10);
assert.equal((d.to / d.from - 1) * 100, 25);
assert.match(diagram('percentage-change-vs-percentage-points'), /\+10 percentage points/);
assert.match(diagram('percentage-change-vs-percentage-points'), /\+25%/);

d = data('compare-fractions-without-decimals');
assert.deepEqual([d.first, d.second, d.denominator], [[5, 8], [7, 12], 24]);
assert.equal(d.first[0] * 3, 15);
assert.equal(d.second[0] * 2, 14);
assert(5 * 12 > 7 * 8);
assert.match(diagram('compare-fractions-without-decimals'), /15\/24 &gt; 14\/24/);

d = data('elapsed-time-across-midnight');
assert.equal((24 - d.startHour) * 60 - d.startMinute, 20);
assert.equal(d.endHour * 60 + d.endMinute, 75);
assert.equal(24 * 60 + d.endHour * 60 + d.endMinute - d.startHour * 60 - d.startMinute, 95);
assert.equal(d.nextDay, true);
assert.match(diagram('elapsed-time-across-midnight'), /20 \+ 75 = 95 minutes/);
assert.match(guideCharts['elapsed-time-across-midnight'].caption, /unchanged UTC offset/);

d = data('count-rectangles-in-a-grid');
let rectangles = 0;
for (let top = 0; top < d.rows; top += 1) for (let bottom = top + 1; bottom <= d.rows; bottom += 1)
  for (let left = 0; left < d.columns; left += 1) for (let right = left + 1; right <= d.columns; right += 1) rectangles += 1;
assert.equal(rectangles, 18);
assert.match(diagram('count-rectangles-in-a-grid'), /18 rectangles/);
assert.match(guideCharts['count-rectangles-in-a-grid'].caption, /Squares count/);

d = data('weekly-to-monthly-savings');
assert.equal(d.deposit * 100, weeklySavingsExample.depositCents);
assert.deepEqual(d.months.map(month => month.days), weeklySavingsExample.months.map(month => month.dates.map(date => Number(date.slice(-2)))));
d.months.forEach((month, index) => {
  for (const day of month.days) assert.equal(new Date(Date.UTC(2027, index, day)).getUTCDay(), 5);
});
assert.deepEqual(d.months.map(month => month.days.length * d.deposit), [125, 100]);
assert.match(guideCharts['weekly-to-monthly-savings'].caption, /planned contributions/);

d = data('track-multiple-savings-goals');
const requirements = goalPlan.map(goal => (goal.target - goal.saved) / goal.dates);
assert.deepEqual(d.goals.map(goal => goal.amount), requirements);
assert.equal(requirements.reduce((sum, amount) => sum + amount, 0), 450);
assert.equal(d.budget, 300);
assert.match(diagram('track-multiple-savings-goals'), /Shortfall \$150/);

for (const [slug, chart] of Object.entries(guideCharts)) {
  const guide = guides.find(guide => guide.slug === slug);
  assert(guide, `Existing article: ${slug}`);
  assert.equal(chart.kind, 'chart');
  assert.equal(typeof chart.chartType, 'string');
  assert(Number.isInteger(chart.afterSection) && chart.afterSection > 0 && chart.afterSection <= guide.sections.length);
  assert(chart.alt.length > 40 && chart.caption.length > 40);
  assert.equal(chart.src, `/assets/guide-charts/${slug}.png`);
  const svg = read(chart.src.replace(/\.png$/, '.svg')).toString('utf8');
  assert.equal(svg, renderGuideChart(chart), `Generated SVG is current: ${slug}`);
  assert.match(svg, /width="1200" height="675" viewBox="0 0 1200 675"/);
  assert.match(svg, /<title id="title">/);
  assert.match(svg, /<desc id="description">/);
  assert.doesNotMatch(svg, /<script|<foreignObject|<image|(?:xlink:)?href=|@import|<iframe|onload=/i);
  const png = read(chart.src);
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 675]);
  assert(png.length < 180000, `PNG size budget: ${slug}`);
  assert.deepEqual(chart.webp.map(image => image.width), [480, 800, 1200]);
  for (const image of chart.webp) {
    assert.equal(image.height, image.width * 9 / 16);
    const bytes = read(image.src);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert(bytes.length < png.length, `WebP is smaller than PNG: ${image.src}`);
    assert(bytes.length < (image.width === 480 ? 35000 : 120000), `WebP size budget: ${image.src}`);
  }
}
console.log('Guide charts passed: 6 independently checked examples, explicit assumptions, safe native SVG, full-size PNG and 18 smaller responsive WebP exports.');
