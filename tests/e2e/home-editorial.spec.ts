import { expect, test } from '@playwright/test';
import { getSitePosts } from '../../scripts/post-content';
import { getAchievementsPresentation } from '../../src/data/achievements';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const { frontmatter: latest } = getSitePosts(
  preview ? 'prototype' : 'production'
)[0];
const hasAchievements = getAchievementsPresentation(preview).seasons.length > 0;
const articlePath = `/noticias/${latest.slug}`;
const destinations = [articlePath, '/noticias'];
if (hasAchievements) destinations.push('/conquistas');

test('mostra o mesmo destaque e os mesmos destinos na Home ao navegar pelo React', async ({
  page,
  request
}) => {
  const initial = await page.goto('/');
  expect(initial?.status()).toBe(200);

  const section = page.getByRole('region', { name: 'Notícias da Aceffut' });
  const links = section.getByRole('link');
  await expect(links).toHaveCount(destinations.length);
  const getPaths = () =>
    links.evaluateAll((items) =>
      items.map((item) => item.getAttribute('href'))
    );
  expect(await getPaths()).toEqual(destinations);

  await page.evaluate(() => {
    history.pushState({}, '', '/sobre');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(section).toHaveCount(0);
  await page.goBack();

  await expect(section.getByRole('heading', { level: 3 })).toHaveText(
    latest.title
  );
  expect(await getPaths()).toEqual(destinations);
  const date = latest.publishedAt ?? latest.updatedAt;
  if (date) {
    await expect(section.locator('time')).toHaveAttribute('datetime', date);
  } else {
    await expect(section.locator('time')).toHaveCount(0);
  }
  await expect(section.getByText('Em revisão editorial')).toHaveCount(
    latest.status === 'review' ? 1 : 0
  );

  expect((await request.get('/conquistas')).status()).toBe(
    hasAchievements ? 200 : 404
  );
  if (preview) {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    expect(await (await request.get('/sitemap.xml')).text()).not.toContain(
      '<loc>'
    );
    expect(await (await request.get('/robots.txt')).text()).toContain(
      'Disallow: /'
    );
  }
});

test('mantém o bloco e as chamadas do Hero legíveis nas larguras extremas', async ({
  page
}) => {
  await page.goto('/');
  const section = page.getByRole('region', { name: 'Notícias da Aceffut' });
  for (const width of [320, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(section).toBeVisible();
    await expect(page.locator('#hero').getByRole('link')).toHaveCount(2);
    const documentWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    expect(documentWidth).toBeLessThanOrEqual(width);
  }
});

test.describe('destinos com JavaScript desativado', () => {
  test.use({ javaScriptEnabled: false });

  test('permite alcançar os links do bloco com Tab e abrir cada destino', async ({
    page
  }) => {
    await page.goto('/');
    const heroLink = page.getByRole('link', { name: 'Conheça a Aceffut' });
    const section = page.getByRole('region', { name: 'Notícias da Aceffut' });
    const links = section.getByRole('link');
    await expect(links).toHaveCount(destinations.length);
    await heroLink.focus();

    for (const [index, path] of destinations.entries()) {
      const link = links.nth(index);
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS('outline-style', 'solid');
      await expect(link).toHaveAttribute('href', path);
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }

    for (const [index, path] of destinations.entries()) {
      const link = links.nth(index);
      await link.press('Enter');
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(
        page.getByRole('main').getByRole('heading', { level: 1 })
      ).toBeVisible();
      await page.goBack();
    }
  });
});
