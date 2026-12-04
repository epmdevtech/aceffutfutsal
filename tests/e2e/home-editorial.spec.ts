import { expect, test } from '@playwright/test';
import { getSitePosts } from '../../scripts/post-content';
import { getAchievementsPresentation } from '../../src/data/achievements';
import { getSocialProgram } from '../../src/data/social-program';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const { frontmatter: latest } = getSitePosts(
  preview ? 'prototype' : 'production'
)[0];
const hasAchievements = getAchievementsPresentation(preview).seasons.length > 0;
const socialProgram = getSocialProgram(preview);
const articlePath = `/noticias/${latest.slug}`;
const newsDestinations = [articlePath, '/noticias'];

test('mostra o mesmo destaque e os mesmos destinos na Home ao navegar pelo React', async ({
  page,
  request
}) => {
  const initial = await page.goto('/');
  expect(initial?.status()).toBe(200);

  const section = page.getByRole('region', { name: 'Notícias da Aceffut' });
  const links = section.getByRole('link');
  await expect(links).toHaveCount(newsDestinations.length);
  const getPaths = () =>
    links.evaluateAll((items) =>
      items.map((item) => item.getAttribute('href'))
    );
  expect(await getPaths()).toEqual(newsDestinations);

  await page.evaluate(() => {
    history.pushState({}, '', '/sobre');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(section).toHaveCount(0);
  await page.goBack();

  await expect(section.getByRole('heading', { level: 3 })).toHaveText(
    latest.title
  );
  expect(await getPaths()).toEqual(newsDestinations);
  const date = latest.publishedAt ?? latest.updatedAt;
  if (date) {
    await expect(section.locator('time')).toHaveAttribute('datetime', date);
  } else {
    await expect(section.locator('time')).toHaveCount(0);
  }
  await expect(section.getByText('Em revisão editorial')).toHaveCount(
    latest.status === 'review' ? 1 : 0
  );

  await expect(
    page.getByRole('region', { name: 'Conquistas da Aceffut' })
  ).toHaveCount(hasAchievements ? 1 : 0);
  await expect(
    page.getByRole('region', { name: 'Projetos sociais' })
  ).toHaveCount(socialProgram ? 1 : 0);
  await expect(
    page.getByRole('main').locator('a[href="/atletas-revelados"]')
  ).toHaveCount(0);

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
  const institutional = page.getByRole('region', {
    name: 'Futsal que aproxima atletas e famílias'
  });
  for (const width of [320, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(section).toBeVisible();
    await expect(institutional).toBeVisible();
    await expect(page.locator('#hero').getByRole('link')).toHaveCount(1);
    if (hasAchievements) {
      const photo = page.getByRole('img', {
        name: 'Dois atletas da Aceffut comemoram na quadra'
      });
      await photo.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          photo.evaluate((image: HTMLImageElement) => image.naturalWidth)
        )
        .toBeGreaterThan(0);
    }
    const documentWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    expect(documentWidth).toBeLessThanOrEqual(width);
  }
});

test.describe('destinos com JavaScript desativado', () => {
  test.use({ javaScriptEnabled: false });

  test('apresenta somente os resultados e registros sociais elegíveis na Home', async ({
    page,
    request
  }) => {
    await page.goto('/');
    const achievements = page.getByRole('region', {
      name: 'Conquistas da Aceffut'
    });
    const social = page.getByRole('region', { name: 'Projetos sociais' });
    const main = page.getByRole('main');
    await expect(main.locator('a[href="/atletas-revelados"]')).toHaveCount(0);
    await expect(main.getByText('Trajetória ilustrativa')).toHaveCount(0);
    await expect(main.locator('a[href="/conquistas"]')).toHaveCount(
      hasAchievements ? 1 : 0
    );
    await expect(main.locator('a[href="/projetos-sociais"]')).toHaveCount(
      socialProgram ? 1 : 0
    );

    if (preview) {
      await expect(achievements.getByRole('heading', { level: 3 })).toHaveText(
        'Campeã Sub-12'
      );
      await expect(achievements).toContainText(
        'Estadual Novo Futsal Paraná · 2025'
      );
      await expect(achievements.getByRole('listitem').locator('p')).toHaveText([
        '3º lugar · Sub-10',
        '3ª Copa NFP de Futsal Escolinhas · 2026',
        'Vice-campeã · Sub-13',
        'Estadual Novo Futsal Paraná · 2025'
      ]);
      await expect(
        achievements.getByText('Em revisão editorial')
      ).toBeVisible();
      await expect(
        achievements.getByText('Foto do acervo da Aceffut.')
      ).toBeVisible();
      await expect(social).toContainText(
        'Registros históricos do futsal no contraturno escolar em Toledo, em 2023 e 2024.'
      );
      await expect(social.locator('time')).toHaveAttribute(
        'datetime',
        '2024-06'
      );
      await expect(social).toContainText('mais de 150 inscritos');
      await expect(
        social.getByText('Registro histórico em revisão')
      ).toBeVisible();
    } else {
      await expect(achievements).toHaveCount(0);
      await expect(social).toHaveCount(0);
      expect((await request.get('/projetos-sociais')).status()).toBe(
        socialProgram ? 200 : 404
      );
    }
  });

  test('apresenta indicadores confirmados e uma introdução própria à Aceffut', async ({
    page
  }) => {
    await page.goto('/');
    const highlights = page.locator('.hero-strip');
    await expect(highlights.locator('dt')).toHaveText(['5–17', '6']);
    await expect(highlights.locator('dd')).toHaveText(
      ['anos de idade atendidos', 'categorias por idade, do Sub-07 ao Sub-17'],
      { useInnerText: true }
    );
    await expect(page.locator('#hero .hero__lead')).toContainText('Toledo');

    const summary = page.getByRole('region', {
      name: 'Futsal que aproxima atletas e famílias'
    });
    await expect(summary).toContainText(
      'fases de iniciação, desenvolvimento e rendimento'
    );
    const image = summary.getByRole('img', { name: /Atletas e famílias/ });
    await expect(image).toHaveAttribute(
      'src',
      '/images/institutional/familia-aceffut.webp'
    );
    const aboutLink = summary.getByRole('link', { name: 'Conheça a Aceffut' });
    await expect(
      page.getByRole('main').locator('a[href="/sobre"]')
    ).toHaveCount(1);
    const summaryText = await summary.locator('p').allTextContents();

    await aboutLink.press('Enter');
    await expect(page).toHaveURL(/\/sobre$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      /Sobre a Aceffut/
    );
    const aboutText = await page
      .getByRole('main')
      .locator('p')
      .allTextContents();
    const normalize = (value: string) => value.trim().replace(/\s+/g, ' ');
    for (const paragraph of summaryText) {
      expect(aboutText.map(normalize)).not.toContain(normalize(paragraph));
    }
  });

  test('permite alcançar os links do bloco com Tab e abrir cada destino', async ({
    page
  }) => {
    await page.goto('/');
    const aboutLink = page.getByRole('link', { name: 'Conheça a Aceffut' });
    const section = page.getByRole('region', {
      name: /^(Conquistas da Aceffut|Projetos sociais|Notícias da Aceffut)$/
    });
    const links = section.getByRole('link');
    const destinations = [
      ...(hasAchievements ? ['/conquistas'] : []),
      ...(socialProgram ? [socialProgram.path] : []),
      ...newsDestinations
    ];
    await expect(links).toHaveCount(destinations.length);
    await aboutLink.focus();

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
