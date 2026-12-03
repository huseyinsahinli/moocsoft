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
  nutrition: Object.freeze([
    'calories-per-serving-vs-per-container',
    'ai-calorie-scanner-accuracy',
    'track-calories-homemade-meals',
  ]),
  savings: Object.freeze([
    '7-day-no-spend-challenge',
    'calculate-savings-goal-contributions',
    'track-multiple-savings-goals',
  ]),
  quitting: Object.freeze([
    'smoking-trigger-journal-template',
    'quit-smoking-cravings-plan',
    'smoking-slip-reset-and-restart',
  ]),
  training: Object.freeze([
    'log-warm-up-and-working-sets',
    'how-to-log-gym-workouts',
    'workout-planner-vs-workout-log',
  ]),
  habits: Object.freeze([
    'backup-habit-tracker-before-changing-phones',
    'how-to-start-habit-tracking',
    'habit-tracker-for-shift-work',
  ]),
  math: Object.freeze([
    'cafe-logic-grid-puzzle-with-answers',
    'missing-number-puzzles-with-answers',
    'play-math-games-with-friends',
  ]),
});

// Tool readers need help with the calculation or task they just performed.
export const toolPicks = Object.freeze({
  nutrition: Object.freeze(['calories-vs-macros', 'calories-per-serving-vs-per-container', 'dry-to-cooked-rice-weight']),
  savings: Object.freeze(['52-week-savings-challenge', 'reverse-52-week-savings-challenge', 'weekly-to-monthly-savings']),
  quitting: Object.freeze(['quit-smoking-calculator-guide', 'calculate-cigarette-cost-and-savings', 'quit-smoking-milestones-to-track']),
  training: Object.freeze(['workout-volume-explained', 'dumbbell-workout-volume', 'log-warm-up-and-working-sets']),
  habits: Object.freeze(['habit-streak-vs-completion-rate', 'monthly-habit-tracker', 'restart-habit-after-missing-days']),
  math: Object.freeze(['order-of-operations-puzzles', 'how-to-solve-number-pattern-puzzles', 'mental-multiplication-tricks']),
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
  journey('keep-your-routine', 'Keep your routine when life changes',
    'Before changing phones, check how your habit records are backed up. Then make your next habit easy to track.', [
      { href: '/guides/backup-habit-tracker-before-changing-phones/', label: 'Check your habit-tracker backup' },
      { href: '/guides/how-to-start-habit-tracking/', label: 'Define one habit and a clear done rule' },
      { href: '/habit-tracker/', label: 'Explore Habit Tracker Daily' },
    ]),
  journey('plan-your-product', 'Decide what your business needs',
    'Compare a website with a mobile app before choosing features or starting a development conversation.', [
      { href: '/guides/website-vs-mobile-app-small-business/', label: 'Compare a website and a mobile app' },
      { href: '/tools/app-brief-builder/', label: 'Prepare a focused app project brief' },
      { href: '/hire-flutter-developer/', label: 'Explore Flutter development services' },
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
    '/habit-tracker/', '/hire-flutter-developer/',
    '/tools/app-brief-builder/',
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
