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
  const destinations = [
    'https://sapl.toledo.pr.leg.br/media/sapl/public/materialegislativa/2021/14171/pl_112_-_utilidade_publica.pdf#page=2',
    'https://storage2.assembleia.pr.leg.br/file/public-media/ordem_dia/c7qStACO7e1ZgESXQjRrUaxZR0EgBJQbxIHSrBr9.pdf#page=37',
    'https://storage2.assembleia.pr.leg.br/file/public-media/transparencia/atividades_parlamentares/2022/Sino%CC%81pse%20-%202022.pdf#page=25'
  ];
  const desktop = (page.viewportSize()?.width ?? 0) >= 1024;
  const line = (await timeline
    .locator('svg.aceff-about__history-line')
    .boundingBox())!;
  const boxes = await Promise.all(
    (await links.all()).map((link) => link.boundingBox())
  );
  expect(desktop ? line.width : line.height).toBeGreaterThan(200);
  expect(desktop ? line.height : line.width).toBeLessThanOrEqual(2);
  if (desktop) {
    expect(
      Math.max(...boxes.map((box) => box!.y)) -
        Math.min(...boxes.map((box) => box!.y))
    ).toBeLessThan(1);
  }
  await links.first().focus();
  for (const [index, link] of (await links.all()).entries()) {
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute('href', destinations[index]);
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
