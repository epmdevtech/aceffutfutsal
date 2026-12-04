import { expect, test } from '@playwright/test';
import { getSitePosts } from '../../scripts/post-content';
import { getAchievementsPresentation } from '../../src/data/achievements';
import { gazetaDeToledoCoverage } from '../../src/data/press';
import { getSocialProgram } from '../../src/data/social-program';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const articles = getSitePosts(preview ? 'prototype' : 'production')
  .slice(0, 3)
  .map(({ frontmatter }) => frontmatter);
const [latest] = articles;
const hasAchievements = getAchievementsPresentation(preview).seasons.length > 0;
const socialProgram = getSocialProgram(preview);
const pressPath = '/noticias#aceffut-na-midia';
const newsDestinations = [
  ...articles.map(({ slug }) => `/noticias/${slug}`),
  '/noticias',
  pressPath
];

test('preserva a proporção e aproxima capa e título da notícia principal', async ({
  page
}) => {
  test.skip(preview, 'Capa do destaque fotográfico do build público');
  await page.goto('/');
  const news = page.getByRole('region', { name: 'Notícias da Aceffut' });
  const story = news.getByRole('article').first();
  const cover = story.getByRole('img');
  await cover.scrollIntoViewIfNeeded();
  await expect
    .poll(() => cover.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const frame = await cover.boundingBox();
    const title = await story.getByRole('heading').boundingBox();
    const summary = await story.getByText(latest.description).boundingBox();
    expect(frame).not.toBeNull();
    expect(title).not.toBeNull();
    expect(summary).not.toBeNull();
    if (!frame || !title || !summary) continue;

    const naturalRatio = await cover.evaluate(
      (image: HTMLImageElement) => image.naturalWidth / image.naturalHeight
    );
    expect(Math.abs(frame.width / frame.height - naturalRatio)).toBeLessThan(
      0.02
    );

    if (width === 320) {
      expect(title.y).toBeGreaterThanOrEqual(frame.y + frame.height);
    } else {
      expect(title.x).toBeGreaterThanOrEqual(frame.x + frame.width);
      expect(title.y).toBeLessThan(frame.y + frame.height);
    }
    if (width === 390) {
      expect(summary.y).toBeGreaterThanOrEqual(frame.y + frame.height);
      expect(summary.x).toBeCloseTo(frame.x);
    }
    if (width >= 768) expect(summary.x).toBeCloseTo(title.x);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(width);
  }
});

test('mantém o identificador esportivo inteiro a 768 px', async ({ page }) => {
  test.skip(!hasAchievements, 'Destaque de Conquistas no catálogo elegível');
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const sports = page.getByRole('region', { name: 'Conquistas da Aceffut' });
  const heading = sports.getByRole('heading', { level: 3 });
  await expect(heading).toHaveText('Campeã Sub-12');
  await expect
    .poll(() =>
      heading.evaluate((title) =>
        Math.abs(
          title.getBoundingClientRect().height -
            parseFloat(getComputedStyle(title).lineHeight)
        )
      )
    )
    .toBeLessThan(1);
  await expect(
    sports.getByRole('img', {
      name: 'Dois atletas da Aceffut comemoram na quadra'
    })
  ).toBeVisible();
});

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
    articles.map(({ title }) => title)
  );
  expect(await getPaths()).toEqual(newsDestinations);
  const stories = section.getByRole('article');
  for (const [index, article] of articles.entries()) {
    const story = stories.nth(index);
    const date = article.publishedAt ?? article.updatedAt;
    if (date) {
      await expect(story.locator('time')).toHaveAttribute('datetime', date);
    } else {
      await expect(story.locator('time')).toHaveCount(0);
    }
    await expect(story.getByText('Em revisão editorial')).toHaveCount(
      article.status === 'review' ? 1 : 0
    );
  }
  await expect(stories.first()).toContainText(latest.description);
  const editorialCover = section.getByRole('img');
  await expect(editorialCover).toHaveCount(
    latest.cover.startsWith('/images/brand/') ? 0 : 1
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

test('carrega as fotos responsivas, amplia com teclado e mostra as marcas confirmadas', async ({
  page
}) => {
  await page.goto('/');
  const gallery = page.getByRole('region', { name: 'Aceffut em imagens' });
  const photos = gallery.locator('img');
  await expect(photos).toHaveCount(6);
  const earlierSources = [
    await page.locator('#hero img').first().getAttribute('src'),
    '/images/institutional/familia-aceffut.webp',
    latest.cover,
    ...(hasAchievements ? ['/images/celebrations/comemoracao-gol.webp'] : [])
  ];
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    const source = await photo.getAttribute('srcset');
    expect(source).toMatch(/-320\.webp 320w/);
    for (const earlier of earlierSources) {
      if (earlier)
        expect(source).not.toContain(
          earlier.split('/').at(-1)?.replace('.webp', '-thumb.webp')
        );
    }
    await expect
      .poll(() =>
        photo.evaluate((image: HTMLImageElement) => image.naturalWidth)
      )
      .toBeGreaterThan(0);
  }
  const firstPhoto = gallery
    .getByRole('button', { name: /^Ver imagem ampliada/ })
    .first();
  await firstPhoto.focus();
  await expect(firstPhoto).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  const lightbox = page.getByRole('dialog');
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByRole('img')).toHaveCSS('object-fit', 'contain');
  await expect(lightbox.getByRole('status')).toContainText('1 de 6');
  await page.keyboard.press('ArrowRight');
  await expect(lightbox.getByRole('status')).toContainText('2 de 6');
  await page.keyboard.press('Escape');
  await expect(firstPhoto).toBeFocused();

  const sponsors = page.getByRole('region', { name: 'Apoiadores da Aceffut' });
  const logos = sponsors.getByRole('img');
  await expect(logos).toHaveCount(3);
  for (const [index, name] of [
    'Vertys Solar Group',
    'Primato Cooperativa Agroindustrial',
    'Omegasat Tecnologia e Segurança'
  ].entries()) {
    const logo = logos.nth(index);
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toHaveAttribute('alt', name);
    await expect
      .poll(() =>
        logo.evaluate((image: HTMLImageElement) =>
          Math.abs(
            image.clientWidth -
              (image.clientHeight * image.naturalWidth) / image.naturalHeight
          )
        )
      )
      .toBeLessThan(4);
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
      await expect(page).toHaveURL((url) => url.pathname + url.hash === path);
      await expect(
        page.getByRole('main').getByRole('heading', { level: 1 })
      ).toBeVisible();
      await page.goBack();
    }
  });

  test('abre a reportagem e os destinos institucionais do HTML inicial', async ({
    page
  }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Aceffut na mídia' }).click();
    await expect(page).toHaveURL(
      (url) => url.pathname + url.hash === pressPath
    );
    const press = page.getByRole('region', { name: 'Aceffut na mídia' });
    await expect(press).toContainText('Gazeta de Toledo');
    await expect(press.locator('time')).toHaveAttribute(
      'datetime',
      '2023-10-13'
    );
    await expect(press.getByRole('link')).toHaveAttribute(
      'href',
      gazetaDeToledoCoverage.href
    );

    for (const [name, path] of [
      ['Ver galeria completa', '/galeria'],
      ['Conheça os apoiadores', '/apoiadores']
    ]) {
      await page.goto('/');
      const link = page.getByRole('link', { name });
      await link.focus();
      await expect(link).toHaveCSS('outline-style', 'solid');
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await link.press('Enter');
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(
        page.getByRole('main').getByRole('heading', { level: 1 })
      ).toBeVisible();
    }
  });
});
