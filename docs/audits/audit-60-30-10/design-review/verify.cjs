const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const base = process.env.ACEFF_REVIEW_URL || 'http://127.0.0.2:5219';
const root = process.env.ACEFF_REVIEW_OUTPUT || __dirname;
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 768, height: 1024 }, reducedMotion: 'reduce'
    });
    await page.route('**/*', route => new URL(route.request().url()).origin === base
      ? route.continue() : route.abort());

    await page.goto(base);
    const action = page.locator('.hero__cta');
    assert.equal(await action.getAttribute('href'), '/matriculas');
    const box = await action.boundingBox();
    assert.ok(box.y + box.height <= 1000);
    const style = () => action.evaluate(e => {
      const s = getComputedStyle(e);
      return { background: s.backgroundColor, text: s.color, outline: s.outline };
    });
    const states = { normal: await style() };
    await action.hover();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.hero__cta')).backgroundColor === 'rgb(242, 239, 236)');
    states.hover = await style();
    await page.mouse.down();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.hero__cta')).backgroundColor === 'rgb(198, 160, 74)');
    states.active = await style();
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await page.keyboard.press('Tab');
    await action.focus();
    states.focus = await style();
    assert.equal(states.normal.background, 'rgb(208, 174, 95)');
    assert.match(states.focus.outline, /solid/);

    await page.goto(base + '/formacao');
    const tabs = page.getByRole('tab');
    assert.equal(await tabs.count(), 6);
    const categories = [];
    for (const tab of await tabs.all()) {
      await tab.click();
      assert.equal(await tab.getAttribute('aria-selected'), 'true');
      const panel = page.getByRole('tabpanel');
      const contact = panel.getByRole('link', { name: /Consultar vagas/ });
      const url = new URL(await contact.getAttribute('href'), base);
      assert.equal(url.pathname, '/matriculas');
      assert.match(url.search, /sub-/i);
      categories.push({ tab: await tab.innerText(), title: await panel.locator('h3').innerText(), href: url.pathname + url.search });
    }
    assert.equal(new Set(categories.map(category => category.href)).size, 6);
    const selected = page.getByRole('tab', { selected: true });
    const last = await selected.innerText();
    await selected.focus();
    await page.keyboard.press('ArrowLeft');
    const focused = await page.locator('[role="tab"]:focus').innerText();
    assert.notEqual(focused, last);
    assert.equal(await selected.innerText(), last);
    await page.keyboard.press('Enter');
    const previous = await selected.innerText();
    assert.notEqual(previous, last);

    const review = await page.request.get(base + '/__revisao/');
    assert.ok(review.ok());
    if (!process.env.ACEFF_REVIEW_OUTPUT) {
      assert.equal(review.headers()['x-robots-tag'], 'noindex, nofollow');
    }
    fs.writeFileSync(path.join(root, 'measurements', 'interactions.json'),
      JSON.stringify({ heroEnd: box.y + box.height, states, categories, previous }, null, 2) + '\n');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
