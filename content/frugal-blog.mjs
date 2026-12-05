import { apps, site, escape as e } from './apps.mjs';
import { download, footer, head } from './components.mjs';
import { newYearPost } from './new-year-goals.mjs';
import { holidayFrugalPosts } from './holiday-frugal-posts.mjs';
import { renderFrugalPost } from './frugal-blog-template.mjs';

// The blog publishes Frugal savings stories only, newest first.
const blogPath = '/blog/';
const postPath = post => blogPath + post.slug + '/';
const dateLabel = value => new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value + 'T00:00:00Z'));
const archive = [...holidayFrugalPosts, newYearPost].sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
export const latestBlogPostDate = archive[0].published;
const kind = 'Savings story · Frugal';

function postThumb(post, sizes = '(max-width: 680px) calc(100vw - 32px), 360px', eager = false) {
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="${e(post.visual.thumbnail)}" srcset="${e(post.visual.thumbnail)} 600w, ${e(post.visual.src)} 1200w" sizes="${sizes}" width="600" height="400" alt="${e(post.visual.alt)}" decoding="async" ${loading}>`;
}

function postCard(post, heading = 'h3') {
  return `<a class="paper-story" href="${postPath(post)}">
      <span class="paper-story-media">${postThumb(post)}</span>
      <span class="paper-story-copy"><span class="paper-story-kind is-frugal">${kind}</span>
      <${heading}>${e(post.title)}</${heading}>
      <span class="paper-story-desc">${e(post.description)}</span>
      <span class="paper-story-more">Read the story <span aria-hidden="true">→</span></span></span>
    </a>`;
}

// Three next reads, newest first, never the current story.
export function keepReading(current) {
  const picks = archive.filter(post => post.slug !== current.slug).slice(0, 3);
  return `<section class="paper-keep-reading" aria-labelledby="keep-reading-title">
    <div class="paper-keep-head"><h2 id="keep-reading-title">Keep reading</h2><a href="${blogPath}">All savings stories <span aria-hidden="true">→</span></a></div>
    <div class="paper-story-grid">${picks.map(post => postCard(post)).join('')}</div>
  </section>`;
}

// Homepage section between the build markers <!-- Blog stories --> and <!-- End blog stories -->.
export function blogHomeSection() {
  return `<section class="home-section" id="blog" aria-labelledby="blog-title">
    <div class="home-head is-split" data-reveal>
      <div><span class="home-kicker">From the blog</span>
      <h2 class="home-title" id="blog-title">Stories worth saving for.</h2></div>
      <p class="home-lede">Real budgets for real plans: a train ticket home, gifts for six families, a $48 supper. Each story ends with a goal you can track in Frugal. <a href="${blogPath}">Read all stories →</a></p>
    </div>
    <div class="paper-story-grid" data-reveal>${archive.slice(0, 3).map(post => postCard(post)).join('')}</div>
  </section>`;
}

export function writeBlog(write) {
  const blogTitle = 'Frugal Blog: Savings Stories With Real Budgets';
  const blogDescription = 'Christmas and New Year savings stories with worked budgets: a train ticket home, photo gifts for six families, a $48 supper and 2027 goals you can track in Frugal.';
  const collection = {
    '@type': 'CollectionPage', name: blogTitle, description: blogDescription, url: site + blogPath,
    mainEntity: { '@type': 'ItemList', itemListElement: archive.map((post, index) => ({
      '@type': 'ListItem', position: index + 1, name: post.title, url: site + postPath(post),
    })) },
  };
  const [lead, ...rest] = archive;
  write(blogPath, `${head(blogTitle, blogDescription, blogPath, [collection], undefined, [], undefined, { stylesheets: ['etsy-blog'] })}
<main id="main-content" class="guide-shell paper-blog">
  <nav class="guide-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
  <div class="guide-hero paper-blog-hero"><span class="guide-kicker">The Frugal blog</span><h1>Savings stories with real numbers.</h1><p>${blogDescription}</p><div class="guide-hero-actions"><a href="/savings-goal-tracker/">Track a savings goal with Frugal →</a><a href="/guides/savings/">Read the savings guides →</a></div></div>
  <a class="paper-featured" href="${postPath(lead)}">
    <span class="paper-featured-media">${postThumb(lead, '(max-width: 760px) calc(100vw - 32px), 640px', true)}</span>
    <span class="paper-featured-copy"><span class="paper-story-kind is-frugal">Latest · ${kind}</span><time datetime="${lead.published}">${dateLabel(lead.published)}</time>
      <h2>${e(lead.title)}</h2><span class="paper-story-desc">${e(lead.description)}</span><span class="paper-story-more">Read the story <span aria-hidden="true">→</span></span></span>
  </a>
  <h2 class="paper-archive-title">More savings stories</h2>
  <div class="paper-story-grid">
    ${rest.map(post => postCard(post, 'h3')).join('\n    ')}
  </div>
  ${download(apps.savings, 'topic-end')}
</main>
${footer()}
</body>
</html>`, latestBlogPostDate);

  for (const post of archive) {
    const path = postPath(post);
    write(path, renderFrugalPost(post, path, dateLabel(post.published), keepReading(post)), post.published, [site + post.visual.src]);
  }
}
