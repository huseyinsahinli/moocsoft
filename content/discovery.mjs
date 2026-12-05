// These are editorial reading choices, not popularity or performance claims.
// Keep identifiers explicit so publishing a new guide does not reorder a journey.
export const editorialFormats = Object.freeze({
  guide: Object.freeze({ key: 'guide', label: 'Practical guide', action: 'Read the guide' }),
  story: Object.freeze({ key: 'story', label: 'Fictional story', action: 'Read the story' }),
  decision: Object.freeze({ key: 'decision', label: 'Decision guide', action: 'Compare the options' }),
  puzzle: Object.freeze({ key: 'puzzle', label: 'Puzzle practice', action: 'Solve the puzzle' }),
});

export function formatFor(guide) {
  const key = guide?.editorialFormat ?? 'guide';
  if (!Object.hasOwn(editorialFormats, key)) {
    throw new Error(`Unknown editorial format for ${guide?.slug || 'guide'}: ${key}`);
  }
  return editorialFormats[key];
}

// Homepage picks lead with the two flagship topics: Math Riddles and Frugal.
export const homePicks = Object.freeze([
  'cafe-logic-grid-puzzle-with-answers',
  '52-week-savings-challenge',
  'four-fours-make-24-puzzle',
]);

export const productPicks = Object.freeze({
  math: Object.freeze([
    'cafe-logic-grid-puzzle-with-answers',
    'missing-number-puzzles-with-answers',
    'play-math-games-with-friends',
  ]),
  savings: Object.freeze([
    '7-day-no-spend-challenge',
    'calculate-savings-goal-contributions',
    'track-multiple-savings-goals',
  ]),
});

// Tool readers need help with the calculation or task they just performed.
export const toolPicks = Object.freeze({
  math: Object.freeze(['order-of-operations-puzzles', 'how-to-solve-number-pattern-puzzles', 'mental-multiplication-tricks']),
  savings: Object.freeze(['52-week-savings-challenge', 'reverse-52-week-savings-challenge', 'weekly-to-monthly-savings']),
});

export function selectToolPicks(guides, topic) {
  if (!Object.hasOwn(toolPicks, topic)) throw new Error(`Unknown tool reading topic: ${topic}`);
  return select(toolPicks[topic], guideMap(guides), `${topic} tool`, topic);
}

const journey = (id, title, description, steps) => Object.freeze({
  id, title, description,
  steps: Object.freeze(steps.map(step => Object.freeze(step))),
});

export const readerJourneys = Object.freeze([
  journey('puzzle-break', 'Take a puzzle break',
    'Start with a cafe mystery, choose a five-question browser round, then explore the app.', [
      { href: '/guides/cafe-logic-grid-puzzle-with-answers/', label: 'Solve the cafe logic puzzle' },
      { href: '/tools/math-puzzle-challenge/', label: 'Choose one of three free puzzle rounds' },
      { href: '/math-riddles/', label: 'Explore Math Riddles' },
    ]),
  journey('start-saving', 'Start saving toward one goal',
    'Pick a weekly challenge, work out the deposit your goal needs, then track the real money in Frugal.', [
      { href: '/guides/52-week-savings-challenge/', label: 'Choose a 52-week savings challenge' },
      { href: '/tools/savings-goal-calculator/', label: 'Work out your weekly or monthly deposit' },
      { href: '/savings-goal-tracker/', label: 'Explore Frugal' },
    ]),
  journey('challenge-a-friend', 'Turn a puzzle into a friendly match',
    'Try a make-24 puzzle on your own, plan a fair game with a friend, then play a live 1v1 round.', [
      { href: '/guides/four-fours-make-24-puzzle/', label: 'Make 24 from four 4s' },
      { href: '/guides/play-math-games-with-friends/', label: 'Set up a fair math game with friends' },
      { href: '/math-riddles/', label: 'Play live 1v1 in Math Riddles' },
    ]),
]);

function guideMap(guides) {
  if (!Array.isArray(guides)) throw new Error('Discovery requires a guide catalogue');
  const map = new Map();
  for (const guide of guides) {
    if (!guide?.slug || !guide.topic || map.has(guide.slug)) {
      throw new Error(`Invalid or duplicate discovery guide: ${guide?.slug}`);
    }
    formatFor(guide);
    map.set(guide.slug, guide);
  }
  return map;
}

function select(ids, map, context, topic) {
  if (new Set(ids).size !== ids.length) throw new Error(`Duplicate ${context} selection`);
  return ids.map(id => {
    const guide = map.get(id);
    if (!guide) throw new Error(`Missing ${context} guide: ${id}`);
    if (topic && guide.topic !== topic) throw new Error(`Wrong topic in ${context}: ${id}`);
    return guide;
  });
}

export function selectHomePicks(guides) {
  return select(homePicks, guideMap(guides), 'home');
}

export function selectProductPicks(guides, topic) {
  if (!Object.hasOwn(productPicks, topic)) throw new Error(`Unknown product reading topic: ${topic}`);
  return select(productPicks[topic], guideMap(guides), `${topic} product`, topic);
}

export function selectReaderJourneys(guides) {
  const map = guideMap(guides);
  const knownResources = new Set([
    '/tools/math-puzzle-challenge/', '/math-riddles/',
    '/tools/savings-goal-calculator/', '/savings-goal-tracker/',
  ]);
  const journeyIds = new Set();
  for (const item of readerJourneys) {
    if (journeyIds.has(item.id) || item.steps.length < 2 || item.steps.length > 3) {
      throw new Error(`Invalid reader journey: ${item.id}`);
    }
    journeyIds.add(item.id);
    const paths = new Set();
    for (const step of item.steps) {
      const slug = step.href.match(/^\/guides\/([a-z0-9-]+)\/$/)?.[1];
      if (!step.label || paths.has(step.href) || (slug ? !map.has(slug) : !knownResources.has(step.href))) {
        throw new Error(`Invalid step in reader journey ${item.id}: ${step.href}`);
      }
      paths.add(step.href);
    }
  }
  return readerJourneys;
}
