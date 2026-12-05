import { apps } from './apps.mjs';

// Guides cover the two flagship apps only, math puzzles first. Every app keeps
// its product page through apps.mjs; only these topics have guides and hubs.
export const guideTopics = Object.freeze({
  math: apps.math,
  savings: apps.savings,
});

export const guideHref = guide => guide.path || `/guides/${guide.slug}/`;
