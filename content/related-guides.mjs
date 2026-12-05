// The order is editorial: the closest next step comes first. Each new guide must
// receive its own three choices here before it can be added to the catalogue.
// There is no automatic first-three fallback, so publication order cannot quietly
// change recommendations or send readers to a different topic.
const choices = {
  'new-year-financial-goals-2027': ['track-savings-pace-after-a-missed-deposit', 'reconcile-savings-tracker-balance', 'calculate-savings-goal-contributions'],
  'track-savings-pace-after-a-missed-deposit': ['reconcile-savings-tracker-balance', 'weekly-to-monthly-savings', 'calculate-savings-goal-contributions'],
  'find-nth-term-repeating-pattern': ['repeating-pattern-puzzles-with-answers', 'how-to-solve-number-pattern-puzzles', 'missing-number-puzzles-with-answers'],
  'split-restaurant-bill': ['mental-multiplication-tricks', 'compare-fractions-without-decimals', 'compare-unit-prices'],
  'reconcile-savings-tracker-balance': ['savings-goal-tracker-app-vs-spreadsheet', 'track-multiple-savings-goals', 'sinking-funds-vs-emergency-fund'],
  'compare-unit-prices': ['compare-fractions-without-decimals', 'mental-multiplication-tricks', 'mental-math-games-for-adults'],
  'four-fours-make-24-puzzle': ['order-of-operations-puzzles', 'target-sum-number-puzzles', 'math-puzzle-strategies'],
  'percentage-change-vs-percentage-points': ['mental-math-games-for-adults', 'compare-fractions-without-decimals', 'mental-multiplication-tricks'],
  'weekly-to-monthly-savings': ['calculate-savings-goal-contributions', 'biweekly-savings-plan', 'track-multiple-savings-goals'],
  'elapsed-time-across-midnight': ['mental-multiplication-tricks', 'order-of-operations-puzzles', 'mental-math-games-for-adults'],
  'annual-bills-sinking-fund': ['sinking-funds-vs-emergency-fund', 'calculate-savings-goal-contributions', 'track-multiple-savings-goals'],
  '52-week-savings-challenge': ['reverse-52-week-savings-challenge', '100-envelope-challenge', 'calculate-savings-goal-contributions'],
  'reverse-52-week-savings-challenge': ['52-week-savings-challenge', 'biweekly-savings-plan', 'calculate-savings-goal-contributions'],
  'sinking-funds-vs-emergency-fund': ['calculate-savings-goal-contributions', 'vacation-savings-goal-plan', 'savings-goal-tracker-app-vs-spreadsheet'],
  'calculate-savings-goal-contributions': ['biweekly-savings-plan', 'sinking-funds-vs-emergency-fund', 'savings-goal-tracker-app-vs-spreadsheet'],
  'how-to-save-1000-in-a-year': ['biweekly-savings-plan', 'calculate-savings-goal-contributions', '52-week-savings-challenge'],
  'biweekly-savings-plan': ['calculate-savings-goal-contributions', 'how-to-save-1000-in-a-year', 'savings-tracker-irregular-income'],
  'vacation-savings-goal-plan': ['calculate-savings-goal-contributions', 'sinking-funds-vs-emergency-fund', 'biweekly-savings-plan'],
  'savings-goal-tracker-app-vs-spreadsheet': ['track-multiple-savings-goals', 'sinking-funds-vs-emergency-fund', 'vacation-savings-goal-plan'],
  '100-envelope-challenge': ['52-week-savings-challenge', 'reverse-52-week-savings-challenge', 'calculate-savings-goal-contributions'],
  'savings-tracker-irregular-income': ['calculate-savings-goal-contributions', 'sinking-funds-vs-emergency-fund', 'biweekly-savings-plan'],
  'track-multiple-savings-goals': ['calculate-savings-goal-contributions', 'sinking-funds-vs-emergency-fund', 'savings-goal-tracker-app-vs-spreadsheet'],
  '7-day-no-spend-challenge': ['savings-goal-tracker-app-vs-spreadsheet', 'savings-tracker-irregular-income', 'calculate-savings-goal-contributions'],
  'cafe-logic-grid-puzzle-with-answers': ['math-puzzle-strategies', 'missing-number-puzzles-with-answers', 'play-math-games-with-friends'],
  'how-to-solve-number-pattern-puzzles': ['repeating-pattern-puzzles-with-answers', 'math-puzzle-strategies', 'prime-number-puzzles-with-answers'],
  'mental-math-games-for-adults': ['mental-multiplication-tricks', 'target-sum-number-puzzles', 'play-math-games-with-friends'],
  'math-puzzle-strategies': ['how-to-solve-number-pattern-puzzles', 'order-of-operations-puzzles', 'count-rectangles-in-a-grid'],
  'play-math-games-with-friends': ['mental-math-games-for-adults', 'round-robin-match-count', 'mental-multiplication-tricks'],
  'missing-number-puzzles-with-answers': ['how-to-solve-number-pattern-puzzles', 'math-puzzle-strategies', 'order-of-operations-puzzles'],
  'order-of-operations-puzzles': ['math-puzzle-strategies', 'missing-number-puzzles-with-answers', 'target-sum-number-puzzles'],
  'mental-multiplication-tricks': ['mental-math-games-for-adults', 'order-of-operations-puzzles', 'target-sum-number-puzzles'],
  'compare-fractions-without-decimals': ['mental-multiplication-tricks', 'prime-number-puzzles-with-answers', 'math-puzzle-strategies'],
  'prime-number-puzzles-with-answers': ['how-to-solve-number-pattern-puzzles', 'compare-fractions-without-decimals', 'math-puzzle-strategies'],
  'target-sum-number-puzzles': ['order-of-operations-puzzles', 'mental-math-games-for-adults', 'mental-multiplication-tricks'],
  'repeating-pattern-puzzles-with-answers': ['how-to-solve-number-pattern-puzzles', 'math-puzzle-strategies', 'missing-number-puzzles-with-answers'],
  'count-rectangles-in-a-grid': ['math-puzzle-strategies', 'missing-number-puzzles-with-answers', 'mental-multiplication-tricks'],
  'round-robin-match-count': ['count-rectangles-in-a-grid', 'math-puzzle-strategies', 'play-math-games-with-friends'],
};

export const relatedGuideMap = Object.freeze(Object.fromEntries(
  Object.entries(choices).map(([slug, targets]) => [slug, Object.freeze(targets)]),
));

// Registered non-guide resources a curated list may point to. None are needed
// while the catalogue covers math and savings only.
export const relatedResources = Object.freeze({});

export function validateRelatedGuides(catalogue, mapping = relatedGuideMap) {
  if (!Array.isArray(catalogue)) throw new TypeError('Related guides: catalogue must be an array.');
  if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) {
    throw new TypeError('Related guides: mapping must be an object.');
  }

  const bySlug = new Map();
  for (const guide of catalogue) {
    if (!guide || typeof guide.slug !== 'string' || !guide.slug ||
        typeof guide.topic !== 'string' || !guide.topic) {
      throw new TypeError('Related guides: every catalogue guide needs a slug and topic.');
    }
    if (bySlug.has(guide.slug)) throw new Error(`Related guides: duplicate catalogue slug "${guide.slug}".`);
    if (Object.hasOwn(relatedResources, guide.slug)) throw new Error(`Related guides: reserved resource slug "${guide.slug}".`);
    bySlug.set(guide.slug, guide);
  }

  for (const slug of Object.keys(mapping)) {
    if (!bySlug.has(slug)) throw new Error(`Related guides: stale mapping for "${slug}".`);
  }
  for (const guide of catalogue) {
    if (!Object.hasOwn(mapping, guide.slug)) {
      throw new Error(`Related guides: missing curated mapping for "${guide.slug}". Add three deliberate same-topic choices.`);
    }
    const targets = mapping[guide.slug];
    if (!Array.isArray(targets) || targets.length !== 3) {
      throw new Error(`Related guides: "${guide.slug}" must have exactly three choices.`);
    }
    const seen = new Set();
    for (const slug of targets) {
      if (slug === guide.slug) throw new Error(`Related guides: self-link for "${guide.slug}".`);
      if (seen.has(slug)) throw new Error(`Related guides: duplicate choice "${slug}" for "${guide.slug}".`);
      const target = bySlug.get(slug) || relatedResources[slug];
      if (!target) throw new Error(`Related guides: stale target "${slug}" for "${guide.slug}".`);
      if (target.topic !== guide.topic) {
        throw new Error(`Related guides: wrong-topic choice "${slug}" for "${guide.slug}".`);
      }
      seen.add(slug);
    }
  }
  return true;
}

// Use this factory in the page builder to validate the complete catalogue once.
// The selector returns original guides or explicitly registered resources.
export function createRelatedGuideSelector(catalogue, mapping = relatedGuideMap) {
  validateRelatedGuides(catalogue, mapping);
  const bySlug = new Map(catalogue.map(guide => [guide.slug, guide]));
  const selections = new Map(catalogue.map(guide => [
    guide.slug, Object.freeze(mapping[guide.slug].map(slug => bySlug.get(slug) || relatedResources[slug])),
  ]));
  return guide => {
    const slug = typeof guide === 'string' ? guide : guide?.slug;
    const current = bySlug.get(slug);
    if (!current) throw new Error(`Related guides: unknown guide "${slug}".`);
    if (typeof guide === 'object' && guide.topic !== current.topic) {
      throw new Error(`Related guides: topic mismatch for "${slug}".`);
    }
    return selections.get(slug);
  };
}

export function relatedGuides(guide, catalogue) {
  return createRelatedGuideSelector(catalogue)(guide);
}
