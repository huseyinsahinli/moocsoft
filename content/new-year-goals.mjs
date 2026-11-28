import { apps, site, escape as e } from './apps.mjs';
import { appPreview, footer, head } from './components.mjs';

export const newYearPost = {
  slug: 'new-year-goals-2027',
  title: 'How to Set New Year Goals You Can Keep in 2027',
  description: 'Plan your first eight weeks of 2027 with a bicycle commute, a $300 savings goal and a Friday check-in. See how to track each contribution in Frugal.',
  published: '2026-11-28',
  visual: {
    src: '/assets/blog/bike-commute-fund.webp', width: 1200, height: 800,
    alt: 'A teal bicycle helmet beside a penciled route, coins and a savings envelope on a sunlit table',
  },
};

export function renderNewYearPost(path, publishedLabel) {
  const { title, description, published, visual } = newYearPost;
  const article = {
    '@type': 'Article', headline: title, description, datePublished: published, dateModified: published,
    inLanguage: 'en', url: site + path, mainEntityOfPage: site + path, image: [site + visual.src],
    author: { '@type': 'Organization', name: 'Moocsoft', url: site + '/#about' },
  };
  return head(title, description, path, [article], apps.savings, [], visual, { stylesheets: ['etsy-blog'] }) + `
<main id="main-content" class="guide-shell paper-blog">
  <nav class="guide-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span aria-current="page">2027 New Year goals</span></nav>
  <article>
    <header class="new-year-intro">
      <div class="guide-hero"><div class="guide-byline">By Moocsoft · <time datetime="${published}">${publishedLabel}</time></div>
        <h1>${e(title)}</h1>
        <p>Last summer, Maya could hear the bike bell of a colleague arriving for the early shift while she was still circling the block for parking. This year she wants to be the one ringing the bell. There’s a bike in her hallway, a repair estimate to get and one Friday in March she’d like to ride to work.</p>
      </div>
      <img src="${visual.src}" srcset="/assets/blog/bike-commute-fund-600.webp 600w, ${visual.src} 1200w" sizes="(max-width: 760px) 95vw, 42vw" width="1200" height="800" alt="${e(visual.alt)}" fetchpriority="high">
    </header>
    <div class="guide-article paper-post-body new-year-body">
      <p>Maya’s story and dollar amounts are fictional. Follow her first eight weeks, then borrow the parts that fit your own resolution. We’ll use Frugal, the savings tracker we make at Moocsoft, for the money she puts aside.</p>
      <section><h2>Pick a day you want to live differently</h2>
        <p>Look back through last year’s calendar. Which ordinary day would you happily repeat? Which one would you change? A note like “I loved walking home with Ana on Wednesdays” can become a standing Wednesday walk. A half-finished sketchbook can become an hour drawing at the kitchen table after Saturday breakfast. Both give you somewhere to be when the week gets busy.</p>
        <p>Try finishing this sentence on paper: <strong>“On ___, I want to be able to ___ because ___.”</strong> Maya writes, “On March 12, I want to ride my own bike to the early shift and get home while it’s still light.” Now she can find out where to lock the bike and how much time to leave for the ride. If you have five ideas, choose the one you’d most like to make room for in January. Save the others for your February review.</p>
      </section>
      <section><h2>Price the first ride</h2>
        <p>Maya asks the shop to look at the bike she already owns. For this example she allows $180 for the service and parts, $70 for a lock and $50 for lights. She already has a helmet. Her total is $300, and there’s $60 left in the envelope she started last summer. That leaves $240 to find before she books the service.</p>
        <p>Make your own list with a price or estimate beside each item. Circle anything you could borrow or already have. For a language goal, you might find that the library has the book you wanted and that the only cost is the bus fare to a weekly conversation group. If your goal costs nothing, go straight to reserving the time for it.</p>
      </section>
      <section><h2>Put eight Fridays on the calendar</h2>
        <p>From January 8 through February 26, Maya counts eight Fridays. Dividing the $240 still to save by eight gives her a starting pace of $30 per Friday. She checks that amount against the money left after her usual bills. You can use the <a href="/tools/savings-goal-calculator/">savings goal calculator</a> to try the same arithmetic with your target and dates.</p>
        <div class="paper-table"><table><caption>Maya’s bike fund if each $30 contribution happens</caption>
          <thead><tr><th scope="col">Check-in</th><th scope="col">Set aside so far</th><th scope="col">Still needed</th></tr></thead>
          <tbody><tr><th scope="row">Before January 8</th><td>$60</td><td>$240</td></tr>
          <tr><th scope="row">January 15 · week 2</th><td>$120</td><td>$180</td></tr>
          <tr><th scope="row">January 29 · week 4</th><td>$180</td><td>$120</td></tr>
          <tr><th scope="row">February 26 · week 8</th><td>$300</td><td>$0</td></tr></tbody>
        </table></div>
        <p>Keep a second line on the calendar for the ride itself. During January, Maya walks the final block of her route and finds the staff bike rack behind the building. After the service, she’ll ride the route on a day off and time the trip door to door. Those small errands give her something to do even on a week when she has no money to add.</p>
      </section>
      <section><h2>What if Friday comes up short?</h2>
        <p>Suppose the fourth Friday is expensive and Maya can put aside $15. She’s now saved $165, including the original $60. Four Fridays remain and the gap is $135. Closing it by February 26 would take $33.75 each time. Looking at her bills, she decides that $30 still fits more comfortably. Four more $30 contributions bring her to $285, and a final $15 on March 5 gets her to $300. She calls the shop to check that it can still service the bike before her first commute.</p>
        <p>At your own check-in, write down what changed and make one decision. You can move the date, change what you plan to buy or leave this week’s contribution at zero. With irregular income, use the day a payment arrives as your check-in. Count the cash available that day before assigning any of it to the goal.</p>
      </section>
      <section><h2>Keep the receipt and the resolution together</h2>
        <p>In <a href="/savings-goal-tracker/">Frugal</a>, Maya names her goal “First Friday bike commute” and sets the target at $300. She records the $60 already in the envelope once. Each Friday, she sets the money aside first, then logs that amount. On the short week, her entry reads $15. When she opens the goal again, the $165 total tells her exactly where to pick up.</p>
        <p>If she takes money back for groceries, she can record a withdrawal and check how much remains. Her bank or envelope holds the money. Frugal keeps the record she can bring to the next Friday check-in.</p>
      </section>
    </div>
    ${appPreview('savings', {
      heading: 'Start your 2027 savings goal in Frugal',
      description: 'Give your goal the name of the thing you’ll get to do. Enter your starting amount, then come back after your first contribution to see how much closer you are.',
    })}
    <section class="guide-article paper-post-body new-year-body"><h2>A ten-minute start for your own January</h2>
      <ol><li><strong>Spend two minutes choosing the day.</strong> Describe what you’ll be doing, where you’ll be and why you’d like to be there.</li>
      <li><strong>Spend five minutes finding one real number.</strong> Look up a class fee, ask for a repair estimate or check the bus timetable. Write down what you already have and what you still need.</li>
      <li><strong>Use the last three minutes to book the next step.</strong> Put a check-in on your calendar and name the action you’ll take when it appears. “Friday after breakfast, put the first $10 in the envelope” is specific enough to do when you’re half awake.</li></ol>
      <p>Give the first day its own place in the record. When Maya reaches work on March 12, she plans to take one photo of her bike at the rack. Months later, that’s the part of the plan she’ll want to remember.</p>
      <p class="guide-editor-note">Published by Moocsoft, the studio behind Frugal, with AI assistance. <a href="/editorial-policy/">Read our editorial policy</a>.</p>
    </section>
  </article>
</main>
${footer()}
</body>
</html>`;
}
