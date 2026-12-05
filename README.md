# Moocsoft website

Static HTML deployed from this repository to GitHub Pages. Existing legal-policy URLs and app import pages are consumed by published apps; preserve their contents and routes when editing marketing pages.

The site focuses on the two flagship apps, Math Riddles and Frugal: guides, free tools and the blog cover math puzzles and saving money only. NutriLens, QuitBit, Did You Lift and Habit Tracker Daily keep their product, privacy, terms and account-deletion pages, which their store listings link to, but have no guides or browser tools. The Flutter service page and app brief builder remain for freelance work.

## Editorial content

- Edit articles in `content/*.mjs`, then run `node scripts/build-guides.mjs`.
- Commit both source modules and generated HTML/sitemap changes.
- Each new article should specify its actual `published` date (`YYYY-MM-DD`). Set `modified` only for a substantive article revision; older articles retain their original publication date.
- The build refreshes guide totals, Math Riddles and Frugal reading lists and marketing-page favicon links. It does not edit legal pages.
- Update non-guide sitemap dates only when those pages change meaningfully.
- Store links must reflect verified platform availability.
- High-intent guides may set `appPreview: true` to show the matching conversion block from `content/app-previews.mjs`. Use real public app screenshots, accurate captions and current purchase boundaries; do not imply unsupported features.
- `content/guide-media.mjs` registers original diagrams displayed in selected articles. The build uses each diagram consistently for Article, Open Graph, Twitter and image-sitemap metadata. Only images actually shown in an article belong in its sitemap entry.
- Link to trustworthy primary references in the paragraph they support, with descriptive anchor text and original explanations rather than copied passages. Editorial references are not paid links; do not mark all of them `nofollow`. References and images help readers, but do not guarantee search rankings, clicks or app installs.
- Add three deliberately chosen same-topic next reads in `content/related-guides.mjs` whenever publishing a guide. The build rejects missing, stale, self-linked or duplicate recommendations; the full topic hub remains accessible. Publication order must not decide the recommended reading path.
- `content/topics.mjs` limits guide topics to `math` and `savings`, while `content/apps.mjs` keeps all six apps for product pages, the app chooser and the store directory. Only Math Riddles and Frugal define a browser `tool`.
- A guide with an app preview may set `previewCopy: { heading, description }` to connect its task to the app. Screenshot assets, store destinations and purchase notes remain shared. Do not imply automatic imports from free web tools into the app.
- Article section navigation is a compact native menu before the answer on mobile and a sidebar on desktop. The small navigation script only sets its default when crossing the layout breakpoint; links and native expansion work without JavaScript. Layout changes alone do not reset article publication or revision dates.

## Editorial transparency

`content/editorial-policy.mjs` generates `/editorial-policy/` with publisher identity, AI assistance, example/source boundaries and a correction route. English and German articles link to it. Preserve the original publication dates; update only substantially revised guides. Keep app download links in the header, and keep section navigation free of duplicate store buttons. An editorial policy is reader information, not a ranking or penalty-removal claim.

## Homepage and blog

The homepage (`index.html`) leads with the two flagship apps, Math Riddles and Frugal. Its styles live in `assets/home.css` and its enhancements in `assets/home.js`: scroll reveals, a five-riddle timed round and a Frugal goal planner. The script uses no storage, cookies or network requests, and the static riddle list (with answers) and the planner's example sentence remain the no-JavaScript version. Keep the build markers for the guides section, blog stories, app directory and stats intact, because `scripts/build-guides.mjs` rewrites them. Homepage Google Play links use the `spotlight`, `puzzle-cta` and `puzzle-result` placements. Real app screens live in `assets/apps/math-riddles/` and `assets/apps/frugal/`, with sources in each folder's README. The social preview image is `assets/social/moocsoft-home-og.png` (1200×630).

`content/frugal-blog.mjs` builds `/blog/` as a newest-first archive of Frugal savings stories, the homepage blog section and each story's next reads. The stories themselves live in `content/holiday-frugal-posts.mjs` and `content/new-year-goals.mjs`; `assets/etsy-blog.css` styles them.

## Reader discovery and editorial formats

`content/discovery.mjs` keeps explicit homepage picks, three same-topic product/tool starting reads and three task-based reading journeys. These are editorial choices, not popularity or conversion claims. `editorialFormat` may be `story`, `decision` or `puzzle`; the default remains `guide`. Labels describe the actual content. Fictional people and situations must be disclosed as fictional, never presented as customer testimonials or personal experience.

The English library at `/guides/` renders all guide links in static HTML. Its optional `guide-discovery` assets add local text/topic/format filtering without URL parameters, storage, cookies or network requests. With JavaScript disabled, the full library and topic links remain available. Keep curated selections validated, retain full topic-hub links and test filtering, reset, no-match behavior and mobile/no-JavaScript access.

Use `showToolAction: false` when the matching topic's free tool cannot help the article's task; this does not remove app download links. A preview with no real screenshot is labeled as app features/access, not a visual demonstration. Choose a genuinely different reader question and format when useful; do not rename an old checklist a story or multiply near-duplicate pages for traffic.

## German pilot

The German reading hub at `/de/guides/` contains one full, editorially adapted translation (the 7-day no-spend challenge), not a duplicate of the full English catalogue. `content/de-index.mjs` registers these translations; `content/de-products.mjs` contains corresponding localized app destinations and honest language/purchase notes. `scripts/build-localized-guides.mjs` runs inside the normal guide build. Translations do not increase English article counts or change their publication dates.

Only genuine equivalent pages belong in `content/localization.mjs`. Each English/German pair has reciprocal `en`, `de` and English `x-default` links, self-canonicals and a visible language selector. The smaller German hub deliberately has no `hreflang` pairing with the full English catalogue. Never redirect readers automatically or canonicalize German text to English. German URLs are static HTML and included in the existing sitemap.

German example amounts are illustrative euros, not exchange-rate conversions. Reuse numeric fixtures to preserve arithmetic, but translate table labels and captions. Existing official screenshots remain unedited and carry German captions identifying their English interface. App-language support is separate from website language: Frugal's iOS 9.9.10 release notes mention German, while Habit Tracker's current iOS language field lists English. Do not infer Android support or German-speaking customer service.

Run `node scripts/test-localization.mjs` alongside the existing marketing and attribution tests. Check German pages and both directions of the language selector on mobile/desktop and without JavaScript. Do not include private market analysis or Search Console exports in the repository.

## Free printable worksheets

The classic and reverse 52-week charts, 100-envelope checklist and missing-number question sheet are free static website outputs in `assets/worksheets/`, separate from paid app features. Printable HTML is intentionally `noindex, follow`; the corresponding guide is the search destination. Browser printing needs no account, library or network request. Checkboxes are temporary and are not saved or imported into an app.

Edit `scripts/build-search-assets.mjs` (puzzle values live in `content/puzzle-worksheet.mjs`), make the development-only `sharp` package available, and run `node scripts/build-search-assets.mjs` before `node scripts/build-guides.mjs`. It emits deterministic CSV/HTML/native SVG files, 1200×675 PNG diagrams and 480/800/1200px WebP variants. No image library is loaded on the deployed site. Commit sources and generated outputs together.

The seven original diagrams remain in `content/guide-media.mjs`. Twelve article-specific worked charts live in `content/guide-charts.mjs`; other English guides use a relevant shared topic photograph from `content/editorial-media.mjs`. The three German guides use translated photo descriptions and captions. Every article has a visible representative image; new charts follow the section they explain, and topic photos follow the first section so the useful answer comes first. Photographs are explicitly labeled AI-generated editorial illustrations, not app screenshots or customer records. Real product screenshots remain separate. Adding visual presentation alone does not reset editorial dates or imply search/click results.

All article `<picture>` elements use width-based WebP `srcset` and layout-matched `sizes`, crawlable PNG/JPEG fallbacks, explicit dimensions, descriptive alt text and visible captions. Article/Open Graph/Twitter/image-sitemap references agree with the image actually shown. New masters are 1200×675, with 480/800/1200px WebP exports. Rebuild the original SVG-based charts with `node scripts/build-guide-charts.mjs` and photo variants with `node scripts/build-editorial-photos.cjs` (development-only `sharp`; no library ships to readers), then run the normal guide build. The selected JPEG photo masters and final built-in generation prompt set are in `assets/editorial/README.md`. Keep below-the-fold images lazy-loaded; do not apply that rule blindly to above-the-fold or largest-content images.

A guide may set `mediaAfterSection` to a one-based section number when readers need its calculator or answer before the illustration. It requires an existing registered diagram and a valid section; the default order for other articles is unchanged. This layout-only choice does not reset editorial dates.

## Free browser challenges and savings plans

The tools directory contains ten free website tools, registered in `content/tools.mjs` independently of the six-app catalogue. The math challenge's 15 original questions in three fixed five-question rounds, hints and explanations live in `content/math-challenge.mjs`; `scripts/build-math-challenge.mjs` is included in the normal guide build. Questions, round links and native answer disclosures work without JavaScript. The optional checker keeps each round separate, saves no score and sends no answers to Moocsoft. Copying a round link is user-initiated and includes no inputs or score; clipboard failure leaves a selected, manually copyable public URL. Preserve the original `mathChallenge` questions and `#puzzle-*` anchors. These exercises are not screenshots or levels from Math Riddles. Keep current store destinations and optional purchase boundaries explicit.

`scripts/build-savings-goal-tool.mjs` and `scripts/build-app-brief-tool.mjs` run in the normal guide build. The savings goal calculator makes an exact-cent schedule from the remaining target and reader-chosen future deposit count; cadence is a label, not a computed calendar or bank transfer. The brief builder produces a local text file for a development conversation, not an estimate, sent inquiry or app download. Both tools retain static instructions/worked examples without JavaScript, hide stale results after edits, and do not send or save entered data. Downloads and clipboard writes require explicit reader actions. Preserve these boundaries when extending the tools.

The 52-week calculator supports standard and reverse 13/26/52-week plans. In reverse mode the starting input means the final, smallest deposit; the displayed first deposit, cumulative chart, print view and CSV all use the same selected order. `?order=reverse` selects the public mode without putting private amounts in a URL. Changing any input invalidates the old export. Calculator outputs are planning examples, not bank transfers or automatic imports into Frugal.

## Brand assets

Frugal is the current name of the savings app (`com.moocsoft.goal_tracker`, App Store ID `6450431254`). Marketing copy, previews and store links use Frugal; the established `/savings-goal-tracker/` page, article slugs and public attribution labels remain stable. Current official artwork and its provenance are in `assets/apps/frugal/`. Do not use the previous icon/screenshots for new marketing copy or change historical legal routes as part of a rebrand.

Run `node scripts/test-frugal-brand.mjs` after rebuilding to check the current name, artwork, store identity, purchase boundaries and retained SEO routes across marketing pages and worksheets.

The website favicon is an original small-size Moocsoft monogram in `assets/brand/favicon.svg`. The full wordmark is intentionally not compressed into a tiny browser-tab icon.

To regenerate its PNG and ICO exports, make the development-only `sharp` package available, then run `node scripts/build-brand.cjs`. The outputs are the 16/32/48px root ICO, 96px PNG and 180px Apple touch icon. No image library is loaded by the deployed website.

## Local checks

Serve the repository with a static HTTP server. Check mobile and desktop layouts, top download buttons, local links, canonical URLs and structured data before pushing.

Run `node scripts/build-guides.mjs` followed by `node scripts/test-marketing.mjs` to check generated guide metadata, download links, preview assets and sitemap coverage without installing dependencies.

Run `node scripts/test-related-guides.mjs` for curated-reading coverage and invalid-configuration checks. With development-only Playwright, Chrome and a static server on port 4197, run `node scripts/test-guide-navigation.cjs` for mobile/desktop, no-JavaScript navigation, next reads, verified app previews and calculator quick answers. `MOOCSOFT_TEST_URL` overrides the port; `MOOCSOFT_QA_DIR` saves screenshots outside the public repository.

Run `node scripts/test-percentage-points.mjs` to independently check the six original rate-change, wording, zero-base and changing-total exercises, plus dated metadata and current Math Riddles links. With development-only Playwright/Chrome and a server on port 4210, run `node scripts/test-percentage-points-browser.cjs` for mobile/desktop, JavaScript-disabled native answers, keyboard tables/navigation and store attribution. `MOOCSOFT_TEST_URL` overrides the port; evidence in `MOOCSOFT_QA_DIR` stays outside the site. These are website exercises, not app levels, real survey results or score collection.

Run `node scripts/test-weekly-monthly-savings.mjs` to independently enumerate the 2027 calendar dates and check average-versus-month totals, missed-contribution records, dated metadata and real Frugal destinations. With development-only Playwright, Chrome and a server on port 4208, run `node scripts/test-weekly-monthly-savings-browser.cjs` for mobile/desktop, no-JavaScript tables, keyboard navigation, real store buttons/attribution and the original app preview. `MOOCSOFT_TEST_URL` overrides the port; optional `MOOCSOFT_QA_DIR` must stay outside the site. These are illustrative website records, not payroll, transfer or scheduling tests.

Run `node scripts/test-unit-prices.mjs` for independently checked pack quantities, exact unit-price ratios, conditional offers and rounding ties, plus the native comparison chart, current store destinations, publication date and reciprocal links. With development-only Playwright/Chrome and a local server on port 4214, run `node scripts/test-unit-prices-browser.cjs` for mobile/desktop, no-JavaScript worked answers, keyboard navigation, the shared photo/fallback and existing Math Riddles store attribution. `MOOCSOFT_TEST_URL` overrides the server; optional `MOOCSOFT_QA_DIR` remains outside the public site. Prices are fictional teaching inputs, not live retailer offers or an app shopping feature.

Run `node scripts/test-savings-reconciliation.mjs` for independently checked running balances, the duplicate/missing-entry explanation, opening-period overlap and unchanged combined allocations. With development-only Playwright/Chrome and a local server on port 4215, run `node scripts/test-savings-reconciliation-browser.cjs` for mobile/desktop, no-JavaScript tables/FAQs, the native correction flow, shared photo fallback, genuine Frugal preview/store links and contextual incoming reading path. `MOOCSOFT_TEST_URL` overrides the server; optional `MOOCSOFT_QA_DIR` stays outside the site. This checks fictional website records, not financial accounts, an app defect or automatic bank reconciliation.

Run `node scripts/test-split-bill.mjs` for independent cent-based total, percentage-base, shared-item and equal/itemized allocation checks. With development-only Playwright/Chrome and a local server on port 4218, run `node scripts/test-split-bill-browser.cjs` for mobile/desktop, no-JavaScript native diagram/tables/disclosures, photo fallback and matching Math Riddles store links. `MOOCSOFT_TEST_URL` overrides the server; optional `MOOCSOFT_QA_DIR` stays outside the public site. The story is original arithmetic education, not tax/tipping advice, payment evidence, a real receipt or an app bill calculator.

Run `node scripts/test-search-assets.mjs` to verify exact worksheet arithmetic, CSV rows, privacy boundaries and diagram dimensions. With development-only Playwright plus Chrome and a local server on port 4195, run `node scripts/test-search-worksheets.cjs` for mobile/desktop, no-JavaScript and print-mode checks. `MOOCSOFT_TEST_URL` overrides the port; optional `MOOCSOFT_QA_DIR` saves screenshots outside the repository.

Run `node scripts/test-classic-savings-worksheet.mjs` for the standard chart’s independent 52-deposit/running-total checks, native print trigger and noindex/free-web boundaries. `node scripts/test-calculator-entry-paths.mjs` checks guide media order and the savings tool’s clear fixed-target alternative. With development-only Playwright and a local server on port 4206, run `node scripts/test-gsc-reader-paths.cjs` for mobile/desktop, native direct links, no-JavaScript worksheets, print/CSV access and retained real store destinations. Keep screenshots outside the site. These tests verify reader paths, not search rankings or conversion improvement.

Run `node scripts/test-guide-images.cjs` with the same development-only browser setup and a server on port 4196 to check all three diagrams at mobile/desktop widths and 1×/2× pixel densities, PNG fallback, no-JavaScript rendering and top store buttons. `MOOCSOFT_TEST_URL` overrides the server; `MOOCSOFT_QA_DIR` keeps screenshots outside the public repository. Static image tests check every WebP's file header, dimensions and size against the PNG fallback.

Run `node scripts/test-editorial-visuals.mjs` and `node scripts/test-guide-charts.mjs` for all English/German visual coverage, decoded asset dimensions/budgets, representative metadata/sitemap, preserved dates, placement and independently checked chart examples. With development-only Playwright/Chrome and a static server on port 4211, run `node scripts/test-editorial-visuals-browser.cjs` for actual image loading, responsive selection/fallback, mobile/desktop/no-JavaScript reading and retained app/service destinations. `MOOCSOFT_TEST_URL` overrides the server; optional `MOOCSOFT_QA_DIR` must stay outside the public repository.

Run `node scripts/test-store-attribution.mjs` for static Google Play campaign labels. The builder tags only known app-store anchors with the public source (`moocsoft`), page and placement; canonical/schema store URLs remain unchanged. No cookies, visitor IDs, calculator inputs or new analytics requests are added. In Play Console, use the Ads and referrals traffic source and UTM source/campaign filters. Store-page visits and Install/Open button clicks are not completed installs; review acquisition reports separately.

Run `node scripts/test-click-calculations.cjs` for exact-cent savings plans and CSV values. With a local static server on port 4193 and development-only `playwright` plus Chrome available, run `node scripts/test-click-tools.cjs` for mobile/desktop 52-week calculator, download and print checks. Set `MOOCSOFT_TEST_URL` to use another local port. These tests add no browser library to the deployed website.

Run `node scripts/test-math-challenge.mjs` to independently verify all 15 answers, input parsing and static page boundaries. With the same local browser setup, run `node scripts/test-math-challenge-browser.cjs` for isolated round scores/reset, public-only link copying and manual fallback, no-JavaScript answers and narrow-screen layouts. `MOOCSOFT_QA_DIR` stores optional screenshots outside the public repository.

Run `node scripts/test-savings-goal-tool.mjs`, `node scripts/test-app-brief-tool.mjs` and `node scripts/test-growth-tools.mjs` after building. Their `*-browser.cjs` counterparts check the interactive tools in isolated Chrome at mobile/desktop widths, including no-JavaScript examples, invalid inputs, stale outputs, downloads, privacy and correct app/service destinations. No test browser code ships in the public pages.

Run `node scripts/test-round-robin.mjs` after the guide build to independently enumerate the match-count examples and check the six-player schedule, original question answers, product boundaries and incoming reading link.

Run `node scripts/test-discovery.cjs` with the same development-only browser setup and a server on port 4194 to check all six app choices/store directories, product headers, real Did You Lift screens and static attribution. Set `MOOCSOFT_TEST_URL` for another port; optional `MOOCSOFT_QA_DIR` saves visual checks outside the published repository.

## Search and task-specific discovery

Tool pages use the separate `toolPicks` in `content/discovery.mjs`: three relevant next reads for the calculation or exercise. Product pages retain their product-oriented selections. `resources` defaults to product context; tool builders explicitly opt into tool context. Avoid linking a tool to itself as the next action. The normal build adds matching BreadcrumbList metadata only to legacy tool pages without an existing breadcrumb schema. No extra script or tracking is loaded.

Run `node scripts/test-seo-discovery.mjs` for tool selection validation, crawlable relevant links, breadcrumb coverage, unchanged article dates and descriptive landing-page headings. Inspect the rendered headings at mobile and desktop widths after changing landing-page copy.
