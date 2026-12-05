// Original explanatory diagrams of examples already present in these articles.
// Data is illustrative where the article says so; none is an app screenshot.
const charts = {
  'percentage-change-vs-percentage-points': {
    kind: 'percentage-points', afterSection: 1,
    title: 'One rise. Two different units.', kicker: 'PERCENTAGE CHANGE',
    alt: 'A rate rises from 40% to 50%: a 10-percentage-point difference, or a 25% relative increase from the starting rate of 40%.',
    caption: 'The same fictional 40% → 50% change is +10 percentage points and +25% relative change. The relative denominator is the original 40, not the new 50.',
    data: { from: 40, to: 50 },
  },
  'compare-fractions-without-decimals': {
    kind: 'fraction-strips', afterSection: 3,
    title: 'Make the pieces the same size.', kicker: 'FRACTION COMPARISON',
    alt: 'Two equal-length strips divided into 24 parts show 5/8 as 15/24 and 7/12 as 14/24. Fifteen shaded parts exceed fourteen.',
    caption: 'Rewrite 5/8 as 15/24 and 7/12 as 14/24. With the same whole and same-sized pieces, the extra shaded twenty-fourth makes 5/8 larger.',
    data: { first: [5, 8], second: [7, 12], denominator: 24 },
  },
  'elapsed-time-across-midnight': {
    kind: 'midnight-timeline', afterSection: 1,
    title: 'Cross midnight without losing the date.', kicker: 'ELAPSED TIME',
    alt: 'A proportional timeline from Monday 23:40 to Tuesday 01:15 has a 20-minute segment to midnight and a 75-minute segment after it, totaling 95 minutes.',
    caption: 'Monday 23:40 → Tuesday 01:15 is 20 + 75 = 95 minutes. This arithmetic example assumes an unchanged UTC offset and no daylight-saving or leap-second change.',
    data: { startHour: 23, startMinute: 40, endHour: 1, endMinute: 15, nextDay: true },
  },
  'count-rectangles-in-a-grid': {
    kind: 'rectangle-boundaries', afterSection: 2,
    title: 'Six cells. Eighteen rectangles.', kicker: 'COUNT EVERY SIZE',
    alt: 'A complete grid with 2 rows and 3 columns has 3 horizontal boundaries and 4 vertical boundaries. Choose a horizontal pair in 3 ways and a vertical pair in 6 ways: 18 rectangles.',
    caption: 'Choose 2 of 3 horizontal boundaries and 2 of 4 vertical boundaries: 3 × 6 = 18. Squares count; only complete, axis-aligned rectangles on the grid lines are included.',
    data: { rows: 2, columns: 3 },
  },
  'weekly-to-monthly-savings': {
    kind: 'weekly-dates', afterSection: 2,
    title: 'Same weekly amount. Different months.', kicker: 'ILLUSTRATIVE SAVINGS PLAN',
    alt: 'Five planned Friday deposits of $25 in January 2027 total $125; four planned Friday deposits of $25 in February total $100. These are planned amounts, not actual deposits.',
    caption: 'The invented $25-every-Friday plan has five dates in January 2027 and four in February. This diagram shows planned contributions, not payroll dates, bank transfers or completed savings.',
    data: { deposit: 25, months: [{ label: 'January 2027', days: [1, 8, 15, 22, 29] }, { label: 'February 2027', days: [5, 12, 19, 26] }] },
  },
  'track-multiple-savings-goals': {
    kind: 'goal-budget', afterSection: 2,
    title: 'Check all the goals against one budget.', kicker: 'FICTIONAL MONTHLY PLAN',
    alt: 'Monthly requirements of $100 for an annual bill, $150 for a trip and $200 for a laptop total $450. A $300 monthly contribution budget leaves a $150 shortfall.',
    caption: 'The original three-goal example requires $450 per month, not $300. The $150 gap must be addressed by a revised plan; a tracker does not make that commitment affordable.',
    data: { budget: 300, goals: [{ name: 'Annual bill', amount: 100 }, { name: 'Trip', amount: 150 }, { name: 'Laptop', amount: 200 }] },
  },
};

export const guideCharts = Object.freeze(Object.fromEntries(Object.entries(charts).map(([slug, chart]) => {
  const src = `/assets/guide-charts/${slug}.png`;
  return [slug, Object.freeze({ ...chart, chartType: chart.kind, kind: 'chart', src, width: 1200, height: 675, webp: [480, 800, 1200].map(width => ({ src: src.replace(/\.png$/, `-${width}.webp`), width, height: width * 9 / 16 })) })];
})));
