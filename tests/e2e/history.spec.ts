import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const titles = [
  'Constituição da Aceffut',
  'Utilidade pública municipal',
  'Utilidade pública estadual'
];

test('mantém a cronologia editorial fora do build público', async ({
  page,
  request
}) => {
  test.skip(preview, 'Verificação do build público');
  const response = await page.goto('/sobre');
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sobre a Aceffut' })
  ).toBeVisible();
  await expect(page.locator('#historia')).toHaveCount(0);

  const html = await response?.text();
  const scripts = await page
    .locator('script[type="module"][src]')
    .evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLScriptElement).src)
    );
  expect(scripts.length).toBeGreaterThan(0);
  const modules = await Promise.all(
    scripts.map(async (script) => {
      const asset = await request.get(script);
      expect(asset.ok()).toBe(true);
      return asset.text();
    })
  );
  for (const title of titles) {
    expect(html).not.toContain(title);
    expect(modules.join('\n')).not.toContain(title);
  }
});

test('apresenta os marcos em ordem no HTML e na prévia, com fontes acessíveis', async ({
  page,
  browser,
  baseURL
}) => {
  test.skip(!preview, 'Verificação da prévia combinada');
  await page.goto('/sobre#historia');
  const timeline = page.getByRole('region', { name: 'Marcos da Aceffut' });
  await expect(
    timeline.getByText('Cronologia em revisão editorial')
  ).toBeVisible();
  await expect(timeline.getByRole('heading', { level: 3 })).toHaveText(titles);
  expect(
    await timeline
      .locator('time')
      .evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute('datetime'))
      )
  ).toEqual(['2021-01-27', '2021-08-31', '2022']);

  const links = timeline.getByRole('link');
  await expect(links).toHaveCount(3);
  await links.first().focus();
  for (const link of await links.all()) {
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute('href', /^https:\/\//);
    await expect(link).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Tab');
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);

  const noScript = await browser.newContext({
    baseURL,
    javaScriptEnabled: false
  });
  try {
    const staticPage = await noScript.newPage();
    await staticPage.goto('/sobre');
    await expect(
      staticPage
        .getByRole('region', { name: 'Marcos da Aceffut' })
        .getByRole('heading', { level: 3 })
    ).toHaveText(titles);
  } finally {
    await noScript.close();
  }
});
