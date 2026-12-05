// Local browser regression test; requires a static server and development-only Playwright.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const base = process.env.MOOCSOFT_TEST_URL || 'http://127.0.0.1:4193';
const moneyNumber = text => Number(text.replace(/[^\d.-]/g, ''));
const savingsPath = '/tools/52-week-savings-calculator/';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const errors = [];
    for (const width of [390, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'en-US' });
      await context.route('https://fonts.googleapis.com/**', route => route.abort());
      await context.route('https://fonts.gstatic.com/**', route => route.abort());
      await context.addInitScript(() => { window.print = () => { window.__printCalls = (window.__printCalls || 0) + 1; }; });
      const page = await context.newPage();
      page.on('pageerror', error => errors.push(error.message));
      const layout = async () => {
        assert.equal(await page.locator('h1').count(), 1);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `No page overflow at ${width}px`);
        for (const link of await page.locator('.app-install .install-link').all()) {
          const box = await link.boundingBox();
          assert(box && box.y >= 0 && box.y + box.height < 900 && box.height >= 44, 'Top download link visible and touch-sized');
        }
      };
      const downloadCsv = async selector => {
        const promise = page.waitForEvent('download');
        await page.locator(selector).click();
        const download = await promise;
        assert.match(download.suggestedFilename(), /\.csv$/);
        return readFileSync(await download.path(), 'utf8').replace(/^\uFEFF/, '');
      };

      assert.equal((await page.goto(base + savingsPath)).status(), 200);
      await layout();
      assert(await page.locator('#export-plan').isDisabled());
      await page.locator('#savings-form button[type=submit]').click();
      assert.equal(await page.locator('#total-saved').innerText(), '$1,378.00');
      assert.equal(await page.locator('#weekly-plan-rows tr').count(), 52);
      const csv = await downloadCsv('#export-plan');
      assert.equal(csv.trim().split('\r\n').at(-1), '52,52.00,1378.00,USD');
      assert.equal(await page.locator('#first-deposit').innerText(), '$1.00');
      assert.equal(await page.locator('#final-deposit').innerText(), '$52.00');
      await page.locator('#deposit-order').selectOption('reverse');
      assert(await page.locator('#weekly-plan').isHidden(), 'Order changes invalidate the visible chart');
      assert(await page.locator('#export-plan').isDisabled());
      assert(await page.locator('#print-plan').isDisabled());
      assert.equal(await page.locator('#start-label').textContent(), 'Final (smallest) deposit');
      assert.equal(await page.locator('#step-label').textContent(), 'Decrease each week');
      await page.locator('#savings-form button[type=submit]').click();
      assert.equal(await page.locator('#total-saved').innerText(), '$1,378.00');
      assert.equal(await page.locator('#first-deposit').innerText(), '$52.00');
      assert.equal(await page.locator('#final-deposit').innerText(), '$1.00');
      assert.equal(await page.locator('#first-quarter').innerText(), '$598.00');
      const reverseCsv = (await downloadCsv('#export-plan')).trim().split('\r\n');
      assert.equal(reverseCsv[1], '1,52.00,52.00,USD');
      assert.equal(reverseCsv.at(-1), '52,1.00,1378.00,USD');
      assert.match(await page.locator('#plan-summary').innerText(), /First deposit: \$52\.00; decrease by \$1\.00 each week/);
      await page.locator('#print-plan').click();
      assert.equal(await page.evaluate(() => window.__printCalls), 1);
      await page.emulateMedia({ media: 'print' });
      assert(await page.locator('.site-header').isHidden());
      assert(await page.locator('.calculator-layout').isHidden());
      assert(await page.locator('#plan-summary').isVisible());
      assert(await page.locator('#weekly-plan-rows tr').last().isVisible());
      assert.equal(await page.locator('#weekly-plan-rows td').first().evaluate(el => getComputedStyle(el).color), 'rgb(0, 0, 0)');
      assert.equal(await page.locator('#weekly-plan-rows tr').first().locator('td').first().innerText(), '$52.00');
      assert.equal(await page.locator('#weekly-plan-rows tr').last().locator('td').first().innerText(), '$1.00');
      if (process.env.MOOCSOFT_QA_DIR) await page.locator('#savings-chart').screenshot({path: `${process.env.MOOCSOFT_QA_DIR}/savings-print-${width}.png`});
      await page.emulateMedia({ media: 'screen' });
      await page.locator('#weekly-increase').fill('0.50');
      assert(await page.locator('#weekly-plan').isHidden());
      assert(await page.locator('#export-plan').isDisabled());
      assert(await page.locator('#print-plan').isDisabled());
      await page.locator('[data-start="0.50"]').click();
      assert.equal(await page.locator('#total-saved').innerText(), '$689.00');
      await page.locator('[data-start="10"]').click();
      assert.equal(await page.locator('#total-saved').innerText(), '$520.00');
      assert.equal(await page.locator('#first-deposit').innerText(), '$10.00');
      assert.equal(await page.locator('#final-deposit').innerText(), '$10.00');
      assert.match(await page.locator('#plan-summary').innerText(), /deposit \$10\.00 every week/);
      await page.locator('#deposit-order').selectOption('standard');
      assert(await page.locator('#result-content').isHidden());
      await page.locator('#weeks').selectOption('13');
      await page.locator('#start-amount').fill('0.01');
      await page.locator('#weekly-increase').fill('0.01');
      await page.locator('#currency').selectOption('GBP');
      await page.locator('#savings-form button[type=submit]').click();
      assert.equal(await page.locator('#total-saved').innerText(), '£0.91');
      assert.equal((await downloadCsv('#export-plan')).trim().split('\r\n').at(-1), '13,0.13,0.91,GBP');
      for (const weeks of ['13', '26', '52']) {
        await page.locator('#weeks').selectOption(weeks);
        await page.locator('#deposit-order').selectOption('reverse');
        await page.locator('#savings-form button[type=submit]').click();
        const penniesCsv = (await downloadCsv('#export-plan')).trim().split('\r\n');
        const count = Number(weeks);
        const expectedTotal = (count * (count + 1) / 2 / 100).toFixed(2);
        assert.equal(penniesCsv[1], `1,${(count / 100).toFixed(2)},${(count / 100).toFixed(2)},GBP`);
        assert.equal(penniesCsv.at(-1), `${count},0.01,${expectedTotal},GBP`);
        assert.equal(await page.locator('#weekly-plan-rows tr').count(), count);
      }
      for (const value of ['', '-1', '0.001', '1000000.01']) {
        await page.locator('#start-amount').fill(value);
        await page.locator('#savings-form button[type=submit]').click();
        assert(await page.locator('#result-content').isHidden());
        assert(await page.locator('#export-plan').isDisabled());
      }
      assert.equal((await page.goto(base + savingsPath + '?order=reverse')).status(), 200);
      assert.equal(await page.locator('#deposit-order').inputValue(), 'reverse');
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://moocsoft.net/tools/52-week-savings-calculator/');
      assert(await page.locator('#export-plan').isDisabled(), 'Public mode link does not create a plan or export stale inputs');
      await page.locator('#savings-form button[type=submit]').click();
      assert.equal(await page.locator('#first-deposit').innerText(), '$52.00');
      assert.equal((await page.goto(base + savingsPath + '?order=unrecognized')).status(), 200);
      assert.equal(await page.locator('#deposit-order').inputValue(), 'standard');
      await layout();

      await context.close();
    }
    const nojs = await browser.newContext({ javaScriptEnabled: false });
    await nojs.route('https://fonts.googleapis.com/**', route => route.abort());
    await nojs.route('https://fonts.gstatic.com/**', route => route.abort());
    const page = await nojs.newPage();
    await page.goto(base + savingsPath);
    assert.equal(await page.locator('noscript a').count(), 2);
    for (const link of await page.locator('noscript a').all()) assert(await link.isVisible());
    assert.equal(await page.locator('noscript a').last().getAttribute('href'), '/guides/reverse-52-week-savings-challenge/');
    assert.deepEqual(errors, []);
    console.log('PASS: 52-week calculator mobile/desktop layouts, arithmetic, CSVs, print, input invalidation, bounds and no-JS fallbacks.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
