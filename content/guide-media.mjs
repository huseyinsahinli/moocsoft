// Original diagrams shown in the article, not app screenshots or promotional art.
const originals = {
  'reverse-52-week-savings-challenge': {
    src: '/assets/guide-visuals/reverse-52-week-savings.png',
    width: 1200,
    height: 675,
    alt: 'Four descending savings blocks: $598, $429, $260 and $91 across the 52-week reverse challenge.',
    caption: 'The four 13-week blocks total $1,378. The first weeks require the largest deposits; check the full chart against your budget before starting.',
  },
  '100-envelope-challenge': {
    src: '/assets/guide-visuals/100-envelope-challenge.png',
    width: 1200,
    height: 675,
    alt: 'Numbered envelopes and a 1–100 checklist representing the 100-envelope savings challenge.',
    caption: 'Use the numbered checklist at your own pace. The classic $1–$100 plan totals $5,050; smaller multipliers reduce every deposit.',
  },
  'missing-number-puzzles-with-answers': {
    src: '/assets/guide-visuals/missing-number-puzzles.png',
    width: 1200,
    height: 675,
    alt: 'A missing-number grid with rows 3, 4, 10 and 5, 3, 13, then a blank after 6 and 4; multiply the inputs and subtract two.',
    caption: 'One of the five original practice questions: multiply the two inputs, then subtract 2 in every row. The printable question sheet keeps the answer key separate.',
  },
};

// Small screens download a matching WebP; metadata retains the 1200px PNG.
export const guideMedia = Object.fromEntries(Object.entries(originals).map(([slug, visual]) => [slug, {
  ...visual,
  webp: [480, 800, 1200].map(width => ({
    src: visual.src.replace(/\.png$/, `-${width}.webp`),
    width, height: width * 9 / 16,
  })),
}]));
