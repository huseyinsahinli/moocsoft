import { apps, site, escape as e } from './apps.mjs';
import { appPreviews } from './app-previews.mjs';
import { guideTopics, guideHref } from './topics.mjs';
import { languageAlternates, languageSwitcher } from './localization.mjs';
import { formatFor, selectProductPicks, selectToolPicks } from './discovery.mjs';

export const faviconLinks = '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">\n  <link rel="icon" type="image/png" href="/assets/brand/favicon-96.png" sizes="96x96">\n  <link rel="icon" type="image/svg+xml" href="/assets/brand/favicon.svg" sizes="any">\n  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">';

export function storeLinks(app, placement = 'header') {
  const links = [];
  if (app.apple) links.push(`<a class="install-link" data-app="${app.slug}" data-placement="${placement}" href="${e(app.apple)}" target="_blank" rel="noopener" aria-label="Download ${e(app.name)} on the App Store">App Store <span aria-hidden="true">↗</span></a>`);
  if (app.google) links.push(`<a class="install-link${app.apple ? ' secondary' : ''}" data-app="${app.slug}" data-placement="${placement}" href="${e(app.google)}" target="_blank" rel="noopener" aria-label="Download ${e(app.name)} on Google Play">Google Play <span aria-hidden="true">↗</span></a>`);
  return `<div class="install-actions">${links.join('')}</div>`;
}

export function header(app) {
  return `<a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header">
    <div class="site-header-top"><a class="site-wordmark" href="/">moocsoft</a><div class="site-menu" role="navigation" aria-label="Main navigation"><a href="/#work">Apps</a><a href="/tools/">Free tools</a><a href="/guides/">Guides</a><a href="/hire-flutter-developer/">Hire me</a></div></div>
    ${app ? `<div class="app-install" data-nosnippet aria-label="Download ${e(app.name)}"><img src="${app.icon}" width="42" height="42" alt=""><div class="app-install-copy"><a href="/${app.slug}/">${e(app.name)}</a><span>${e(app.promise)}</span></div>${storeLinks(app)}</div>` : ''}
  </header>`;
}

export function download(app, placement = 'article-end') {
  return `<section class="guide-download" data-nosnippet style="--guide-accent:${app.color}" aria-label="Get ${e(app.name)}"><div><span class="guide-kicker">Take the next step</span><h2>Get ${e(app.name)}.</h2><p>${e(app.promise)}</p><small>Free to download · ${e(app.platform)}</small></div>${storeLinks(app, placement)}</section>`;
}

// A relevant next step immediately after a calculator result.
export function resultDownload(topic) {
  const app = apps[topic];
  const copy = {
    math: ['Try your next puzzle in Math Riddles', 'Work through a number puzzle on your phone and check the solution when you are ready.', 'Free download with optional in-app purchases.'],
    nutrition: ['Estimate your next meal with NutriLens', 'Take a meal photo and review estimated calories, protein, carbs and fat.', 'Free download. Subscriptions and scan credit packs are available.'],
    savings: ['Track your real deposits', 'Create a goal in Frugal and record the money you actually set aside.', 'Free download with ads and limits. Unlimited goals and exports require Premium.'],
    training: ['Log your next workout with Did You Lift', 'Plan each set, log your actual reps and weight, and use the automatic rest timer.', 'Free download. Optional lifetime Premium.'],
    habits: ['Track your routine with Habit Tracker Daily', 'Create daily or weekly habits and review calendar check-ins on your phone. Web calendar entries are not automatically imported into the app.', 'Free download. Optional in-app purchases.'],
  }[topic];
  if (!app || !copy) throw new Error(`Missing result download copy for ${topic}`);
  return `<div class="result-download" data-nosnippet aria-label="Continue with ${e(app.name)}"><h3>${e(copy[0])}</h3><p>${e(copy[1])}</p>${storeLinks(app, 'calculator-result')}<small>${e(copy[2])}</small><a class="result-download-details" href="/${app.slug}/">See ${e(app.name)} features →</a></div>`;
}

export function appPreview(topic, copy = {}) {
  if (!appPreviews[topic]) throw new Error(`Missing app preview for ${topic}`);
  if (Object.keys(copy).some(key => !['heading', 'description'].includes(key)) || Object.values(copy).some(value => typeof value !== 'string' || !value.trim())) {
    throw new Error(`Invalid app preview copy for ${topic}`);
  }
  // Only contextual copy may vary; screenshots, purchase boundaries and destinations stay shared.
  const preview = { ...appPreviews[topic], ...copy };
  const app = apps[topic];
  return `<section class="guide-app-preview${preview.image ? ' has-image' : ''}" data-nosnippet aria-labelledby="app-preview-title">
    <div class="guide-preview-intro"><span class="guide-kicker">From this guide to your phone</span><h2 id="app-preview-title">${e(preview.heading)}</h2><p>${e(preview.description)}</p></div>
    <ol class="guide-preview-steps">${preview.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
    <div class="guide-preview-actions">${storeLinks(app, 'guide-preview')}<p class="guide-preview-note">${e(preview.note)}</p><a class="guide-preview-details" href="/${app.slug}/">Explore ${e(app.name)} features →</a></div>
    ${preview.image ? `<figure><a href="/${app.slug}/" aria-label="See more ${e(app.name)} screenshots"><img src="${preview.image}" width="${preview.width}" height="${preview.height}" loading="lazy" decoding="async" alt="${e(preview.alt)}"></a><figcaption>${e(preview.caption)}</figcaption></figure>` : ''}
  </section>`;
}

// Math Riddles and Frugal lead every app list; the other apps keep their catalogue order.
const appList = () => [apps.math, apps.savings, ...Object.values(apps).filter(app => app !== apps.math && app !== apps.savings)];

export function choices() {
  return `<div class="guide-app-choices" aria-label="Choose a Moocsoft app">${appList().map(app => `<a class="guide-app-choice" href="/${app.slug}/"><img src="${app.icon}" width="27" height="27" alt="">${e(app.name)} <span aria-hidden="true">→</span></a>`).join('')}</div>`;
}

export function storeDirectory() {
  return `<details class="guide-store-directory"><summary>Download an app · App Store &amp; Google Play</summary>${appList().map(app => download(app, 'directory')).join('')}</details>`;
}

export function card(guide, options = {}) {
  const topic = guideTopics[guide.topic];
  if (!topic) throw new Error(`Unknown card topic: ${guide.topic}`);
  const format = formatFor(guide);
  const filter = options?.filterable === true ? ` data-guide-topic="${e(guide.topic)}" data-guide-format="${format.key}"` : '';
  return `<a class="guide-card"${filter} style="--guide-accent:${topic.color}" href="${e(guideHref(guide))}"><span class="guide-kicker">${e(topic.category)}${guide.editorialFormat ? ' · ' + e(format.label) : ''}</span><h3>${e(guide.title)}</h3><p>${e(guide.description)}</p><span>${e(guide.actionLabel || format.action)} <span aria-hidden="true">→</span></span></a>`;
}

export function serviceNextStep(topic) {
  if (!topic.actionPath || !topic.actionLabel) throw new Error('Missing service next step');
  return `<section class="guide-download" data-nosnippet style="--guide-accent:${topic.color}" aria-label="Discuss a Flutter project"><div><span class="guide-kicker">From a brief to a project conversation</span><h2>Have a mobile app idea?</h2><p>${e(topic.use)}</p></div><div class="guide-hero-actions"><a href="${e(topic.actionPath)}">${e(topic.actionLabel)}</a></div></section>`;
}

export function resources(topic, guides, wrapped = true, context = 'product') {
  const app = apps[topic];
  if (!['product', 'tool'].includes(context)) throw new Error('Unknown resource context');
  const tool = context === 'tool';
  const picks = tool ? selectToolPicks(guides, topic) : selectProductPicks(guides, topic);
  const primary = app.tool && !tool
    ? `<a href="/tools/${app.tool}/">Try the free ${e(app.toolName.toLowerCase())} →</a>`
    : `<a href="/${app.slug}/">Explore ${e(app.name)} →</a>`;
  return `<section class="${wrapped ? 'wrap ' : ''}guide-inline-resources" style="--guide-accent:${app.color}"><span class="guide-kicker">Learn with ${e(app.name)}</span><h2>${e(tool ? `Guides for the ${app.toolName.toLowerCase()}` : app.heading)}</h2><p>${e(tool ? "Understand the method, check the assumptions and work through an example before using your result." : app.use)}</p><p class="guide-topic-intro">${tool ? "Three next reads for this tool." : "Three useful starting points, chosen for this app."} The full reading list is one click away.</p><div class="guide-hero-actions">${primary}<a href="/guides/${topic}/">All ${e(app.category.toLowerCase())} guides →</a></div><div class="guide-card-grid">${picks.map(card).join('')}</div></section>`;
}

export function footer() {
  return `<footer class="guide-foot"><div class="guide-shell"><a class="site-wordmark" href="/">moocsoft</a><div class="guide-foot-links"><a href="/#about">About the studio</a><a href="/editorial-policy/">How our guides are made</a><a href="/hire-flutter-developer/">Hire a Flutter developer</a><a href="/guides/">All guides</a><a href="/tools/">Free tools</a><a href="/privacy-policy/">Privacy</a><a href="/contact/">Contact</a></div><span>© 2026 Huseyin Sahinli</span></div></footer>`;
}

export function head(title, description, path, graph, app, assets = [], visual, options = {}) {
  const url = site + path;
  const locale = options.locale || 'en';
  if (!['en', 'de'].includes(locale)) throw new Error('Unsupported page language');
  const alternates = languageAlternates(path);
  const switcher = languageSwitcher(path);
  if (assets.some(name => !/^[a-z0-9-]+$/.test(name))) throw new Error('Invalid guide asset name');
  const stylesheets = options.stylesheets || [];
  if (!Array.isArray(stylesheets) || stylesheets.some(name => !/^[a-z0-9-]+$/.test(name))) throw new Error('Invalid guide stylesheet name');
  const image = visual || { src: '/assets/social/moocsoft-og.png', width: 1200, height: 630 };
  const articlePage = graph.some(node => node['@type'] === 'Article');
  const enhancements = assets.map(name => `\n  <link rel="stylesheet" href="/assets/${name}.css">\n  <script src="/assets/${name}.js" defer></script>`).join('') + stylesheets.map(name => `\n  <link rel="stylesheet" href="/assets/${name}.css">`).join('');
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)} | Moocsoft</title>
  <meta name="description" content="${e(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#090a0c">
  <link rel="canonical" href="${url}">${alternates ? '\n  ' + alternates : ''}
  ${faviconLinks}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&amp;family=Outfit:wght@300;400;500;600&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/tools.css">
  <link rel="stylesheet" href="/assets/content.css">${enhancements}${articlePage ? '\n  <script src="/assets/guide-navigation.js" defer></script>' : ''}
  <meta property="og:type" content="${articlePage ? 'article' : 'website'}">
  <meta property="og:site_name" content="Moocsoft">
  <meta property="og:locale" content="${locale === 'de' ? 'de_DE' : 'en_US'}">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${site}${e(image.src)}">
  <meta property="og:image:width" content="${image.width}"><meta property="og:image:height" content="${image.height}">${visual ? `\n  <meta property="og:image:alt" content="${e(image.alt)}">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${e(title)}">
  <meta name="twitter:description" content="${e(description)}">
  <meta name="twitter:image" content="${site}${e(image.src)}">${visual ? `\n  <meta name="twitter:image:alt" content="${e(image.alt)}">` : ''}
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>
</head>
<body class="marketing-page"${app ? ` style="--guide-accent:${app.color}"` : ''}>
${options.header ?? header(app)}${switcher ? '\n' + switcher : ''}`;
}
