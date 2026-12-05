# English guides

German translations live separately in `de-index.mjs` and `de-*.mjs`; they do not become new English articles. Preserve `originalSlug`, topic and all original sections/FAQs. The normal build also renders `/de/` routes through `../scripts/build-localized-guides.mjs`. Keep reciprocal language pairs in `localization.mjs`, a self-referencing canonical on every version, German navigation/metadata and clear labels for destinations still in English. See the root README's German pilot section and run `test-localization.mjs` before publishing.

The site is static and remains compatible with GitHub Pages. Generated HTML is committed so visitors and crawlers receive all article text, internal links and store links without JavaScript.

- `apps.mjs`: verified app/store destinations, topic copy and reference URLs.
- Topic modules such as `math.mjs`, `math-more.mjs`, `savings.mjs` and `savings-more.mjs`: original English articles, examples, tables and visible FAQs. Guides cover math puzzles and saving money only.
- `topics.mjs`: editorial topic registry, limited to `math` and `savings`. The other apps keep product pages through `apps.mjs` but have no guide topic.
- `components.mjs`: shared navigation, install links, article cards and metadata.
- `guide-media.mjs`: original visible article diagrams with matching metadata, responsive WebP variants and image-sitemap entries.
- `guide-charts.mjs`: six original worked charts, structured example data and one-based section placement. These take priority over a shared photo but never replace a legacy diagram. Rebuild SVG/PNG/WebP exports with `../scripts/build-guide-charts.mjs`; keep numbers and assumptions consistent with the adjacent article.
- `editorial-media.mjs`: two shared topic photographs (math and savings) with explicit AI-illustration disclosure, descriptive alt text and English/German captions. These are fallbacks, not documentary product/customer evidence. Committed JPEG masters and generation prompts are in `../assets/editorial/`; `../scripts/build-editorial-photos.cjs` rebuilds responsive WebP variants. Photographs follow section one; preserve original article dates and useful answers before images.
- `page-visuals.mjs`: reuses those scenes on the two topic hubs and in compact English/German visual navigation. German cards link only to genuinely translated guides. `../assets/page-visuals.css` is a CSS-only enhancement; keep library filter/card selectors separate and actions before hub images.
- `puzzle-worksheet.mjs`: one source for the five original missing-number questions and the separate answer key.
- `math-challenge.mjs`: three fixed five-question website rounds with explicit rules, hints, independent local answer checks and explanations; not app levels. The original `mathChallenge` export and deep links remain compatible. Round sharing copies only the public fragment URL, never answers or scores.
- `math-unit-prices.mjs`: fictional package prices, six solved comparisons and a native HTML bar chart with a labeled common scale. Keep checkout totals distinct from unit costs, include every inner pack, respect stated offer conditions and compare exact ratios before rounding. It is arithmetic practice, not a shopping tool or a Math Riddles feature.
- `four-fours.mjs`: one original 24 puzzle plus eleven exact-four-4 target answers, evaluated in the dedicated regression test. Keep the operation rules fixed and distinguish this website worksheet from Math Riddles app levels.
- `savings-reconciliation.mjs`: original verified-versus-faulty record fixtures, a native correction sequence and goal-allocation example. Require evidence before identifying duplicates; distinguish actual movements, earlier opening activity, future plans and transfers within the covered money. This is a website walkthrough, not a Frugal incident, automatic bank match or money transfer.
- `math-split-bill.mjs`: one disclosed fictional dinner story comparing equal and itemized allocations of the same total, with a native total-building diagram and cent remainders. Keep percentage bases, shared-item membership and rounding explicit. Rates are assumptions, not tipping advice or local tax law; allocated shares are not payments or an app bill feature.
- `../assets/content.css`: marketing-only styles; legal and workout import pages do not include this stylesheet.
- `../scripts/build-guides.mjs`: produces `/guides/`, the topic pages, all articles and their sitemap entries.
- `tools.mjs`: counts all six real browser tools without treating the service brief builder as a mobile app. The normal build also runs the savings-goal and app-brief tool builders; interactive outputs stay local and worked examples remain static.

Regenerate from the repository root with `node scripts/build-guides.mjs`. No third-party packages are required. Re-running the command without changes produces the same files. The original app and tool landing pages remain ordinary HTML; their related-guide sections should be updated if the reading lists change.

The normal guide build also runs `../scripts/build-math-challenge.mjs` for the free browser challenge. Keep questions, hints and answers in static HTML so readers and crawlers do not need JavaScript. The optional local checker must not save or transmit answers. New practice guides should use specific, independently verified examples and distinguish finite-prefix guesses from a stated repeat rule.

Use unique article slugs and a specific reader task for each article. Keep calculations labeled as examples, distinguish app features from free-tool behavior, and verify store availability before changing platform claims. Publication dates should change only when the relevant content actually changes; when adding future editions, extend the generator to carry per-article publication and modification dates.

Privacy policies, terms, account deletion pages, `.well-known` files and workout import behavior are outside this content generator. No tracking scripts, cookies or redirects are added by these components.

Selected guides link to free print/CSV/SVG outputs in `../assets/worksheets/`, including both classic and reverse 52-week checklists. Regenerate these with `node scripts/build-search-assets.mjs` (development-only `sharp` required) before rebuilding guides. The printable HTML is `noindex, follow`; do not add it as another article or sitemap URL. Diagrams use native SVG source and PNG exports, not invented app screenshots. The free web files do not change paid app features or import records into an app.

Use an optional one-based `mediaAfterSection` only when an existing illustration should follow a particular article section. The builder validates its range and media registration; the default remains before the first section. Keep representative image metadata and image-sitemap references unchanged when moving an illustration. A layout-only move does not justify a new modified date.

Every registered diagram also has 480/800/1200px WebP exports for its responsive `<picture>`. Preserve the 1200px PNG fallback and its Article/Open Graph/Twitter/image-sitemap metadata. Only register a representative diagram actually shown in the corresponding article; use descriptive alt text and a caption that explains invented numbers or other limitations.

Primary-source links may appear inside a relevant paragraph as well as in the reference list. Use specific anchor text, verify the source supports the associated statement, and keep the article's examples and explanation original. Do not add reference links as a ranking trick or copy source articles. Adding links alone does not justify changing a publication date; substantively revised guides may set their actual `modified` date.
