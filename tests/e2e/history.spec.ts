import { expect, test } from '@playwright/test';

const titles = [
  'Constituição da Aceffut',
  'Utilidade pública municipal',
  'Utilidade pública estadual'
];

test('exibe os três marcos publicados, em ordem e com fontes acessíveis', async ({
  page,
  browser,
  baseURL
}) => {
  const response = await page.goto('/sobre#historia');
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sobre a Aceffut' })
  ).toBeVisible();
  const timeline = page.getByRole('region', { name: 'Marcos da Aceffut' });
  await expect(
    timeline.getByText('Cronologia em revisão editorial')
  ).toHaveCount(0);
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
    const staticResponse = await staticPage.goto('/sobre');
    expect(staticResponse?.status()).toBe(200);
    await expect(
      staticPage
        .getByRole('region', { name: 'Marcos da Aceffut' })
        .getByRole('heading', { level: 3 })
    ).toHaveText(titles);
    await expect(
      staticPage.getByText('Cronologia em revisão editorial')
    ).toHaveCount(0);
  } finally {
    await noScript.close();
  }
});
