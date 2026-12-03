import { expect, test } from '@playwright/test';

const titles = [
  'Formação integral',
  'Integração familiar',
  'Esporte e comunidade'
];
const descriptions = [
  'A prática do futsal reúne fundamentos do jogo, respeito às regras e convivência em equipe.',
  'Pais e responsáveis fazem parte da formação e podem acompanhar as atividades dos atletas.',
  'O futsal aproxima atletas, famílias e a comunidade esportiva de Toledo.'
];

test('apresenta os pilares em ordem e preserva os percursos de Sobre', async ({
  page,
  browser,
  baseURL
}) => {
  const response = await page.goto('/sobre#pilares');
  expect(response?.status()).toBe(200);
  const pillars = page.getByRole('region', { name: 'Pilares da Aceffut' });
  await expect(pillars.getByRole('heading', { level: 2 })).toHaveText(
    'Pilares da Aceffut'
  );
  await expect(pillars.getByRole('heading', { level: 3 })).toHaveText(titles);
  await expect(pillars.locator('li p')).toHaveText(descriptions);
  await expect(pillars.locator('[aria-hidden="true"]')).toHaveCount(0);

  const columns = await pillars
    .getByRole('list')
    .evaluate(
      (list) => getComputedStyle(list).gridTemplateColumns.split(' ').length
    );
  expect(columns).toBe((page.viewportSize()?.width ?? 0) >= 768 ? 3 : 1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
  await expect(page.locator('#historia + #pilares')).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'Conheça a formação' })
  ).toHaveAttribute('href', '/formacao');
  for (const [label, destination] of [
    ['Notícias', '/noticias'],
    ['Galeria', '/galeria']
  ]) {
    await expect(
      page
        .getByRole('contentinfo')
        .getByRole('link', { name: label, exact: true })
    ).toHaveAttribute('href', destination);
  }

  const noScript = await browser.newContext({
    baseURL,
    javaScriptEnabled: false
  });
  try {
    const staticPage = await noScript.newPage();
    await staticPage.goto('/sobre');
    const staticPillars = staticPage.getByRole('region', {
      name: 'Pilares da Aceffut'
    });
    await expect(staticPillars.getByRole('heading', { level: 3 })).toHaveText(
      titles
    );
    await expect(staticPillars.locator('li p')).toHaveText(descriptions);
  } finally {
    await noScript.close();
  }
});
