import { apps, site, escape as e } from './apps.mjs';
import { appPreview, footer, head } from './components.mjs';

export function renderFrugalPost(post, path, publishedLabel, nextReads = '') {
  const { title, description, published, visual } = post;
  const article = {
    '@type': 'Article', headline: title, description, datePublished: published, dateModified: published,
    inLanguage: 'en', url: site + path, mainEntityOfPage: site + path, image: [site + visual.src],
    author: { '@type': 'Organization', name: 'Moocsoft', url: site + '/#about' },
  };
  return head(title, description, path, [article], apps.savings, [], visual, { stylesheets: ['etsy-blog'] }) + `
<main id="main-content" class="guide-shell paper-blog">
  <nav class="guide-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span aria-current="page">${e(post.breadcrumb)}</span></nav>
  <article>
    <header class="new-year-intro">
      <div class="guide-hero"><div class="guide-byline"><span class="paper-story-kind is-frugal">Savings story · Frugal</span><span>By Moocsoft · <time datetime="${published}">${publishedLabel}</time></span></div>
        <h1>${e(title)}</h1>
        <p>${e(post.intro)}</p>
      </div>
      <img src="${visual.src}" srcset="${visual.thumbnail} 600w, ${visual.src} 1200w" sizes="(max-width: 760px) 95vw, 42vw" width="1200" height="800" alt="${e(visual.alt)}" fetchpriority="high">
    </header>
    <div class="guide-article paper-post-body new-year-body">
      ${post.body}
    </div>
    ${appPreview('savings', post.promo)}
    <section class="guide-article paper-post-body new-year-body">${post.closing}
      <p class="guide-editor-note">Published by Moocsoft, the studio behind Frugal, with AI assistance. <a href="/editorial-policy/">Read our editorial policy</a>.</p>
    </section>
  </article>
  ${nextReads}
</main>
${footer()}
</body>
</html>`;
}
