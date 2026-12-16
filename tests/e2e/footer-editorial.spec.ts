import { expect, test, type Page } from '@playwright/test';

const wine = 'rgb(66, 6, 9)';
const gold = 'rgb(208, 174, 95)';
const viewports = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1080]
] as const;

async function gridColumnCount(page: Page, selector: string) {
  return page.locator(selector).evaluate((element) => {
    const columns = getComputedStyle(element).gridTemplateColumns;
    return columns === 'none' ? 0 : columns.split(' ').length;
  });
}

async function expectNoBackToTopOverlap(page: Page) {
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight)
  );
  const back = page.locator('.back-to-top');
  await expect(back).toBeVisible();
  const backBox = (await back.boundingBox())!;
  const collisions = await page
    .locator('#site-footer')
    .evaluate((footer, box) => {
      const selector = 'a, button, address, h2, p';
      return [...footer.querySelectorAll(selector)].flatMap((element) => {
        const rect = element.getBoundingClientRect();
        const withinGrid = Boolean(element.closest('.site-footer__grid'));
        const overlaps =
          box.x < rect.right &&
          box.x + box.width > rect.left &&
          (withinGrid ||
            (box.y < rect.bottom && box.y + box.height > rect.top));
        return overlaps
          ? [(element.textContent ?? '').trim().slice(0, 40)]
          : [];
      });
    }, backBox);
  expect(collisions).toEqual([]);
}

test('estrutura o Footer editorial em três colunas com geometria decorativa', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const footer = page.locator('#site-footer');
  await expect(footer).toBeVisible();
  await expect(footer).toHaveCSS('background-color', wine);
  await expect(footer.locator('.site-footer__divider svg')).toBeVisible();
  await expect(footer.locator('.site-footer__divider')).toHaveAttribute(
    'aria-hidden',
    'true'
  );
  await expect(footer.locator('.site-footer__geometry')).toHaveAttribute(
    'aria-hidden',
    'true'
  );
  await expect(footer.locator('.site-footer__geometry svg')).toHaveCount(3);
  expect(await gridColumnCount(page, '.site-footer__grid')).toBe(3);
  await expect(footer.locator('.site-footer__nav-group')).toHaveCount(2);
  await expect(footer.locator('.site-footer__crest')).toHaveAttribute(
    'src',
    '/images/brand/aceff-crest-v2.webp'
  );
  await expect(footer.getByText('Toledo · Paraná')).toBeVisible();
  await expect(
    footer.getByText(
      'Formação esportiva no futsal para crianças e adolescentes de 5 a 17 anos.'
    )
  ).toBeVisible();
  await expect(
    footer.getByRole('heading', { name: 'Navegação', exact: true })
  ).toBeVisible();
  await expect(
    footer.getByRole('heading', { name: 'Contato', exact: true })
  ).toBeVisible();
});

test('preserva destinos, agrupamento, contato e chamada de matrículas', async ({
  page
}) => {
  await page.goto('/sobre');
  const footer = page.locator('#site-footer');
  const groups = footer.locator('.site-footer__nav-group');
  expect(
    await groups
      .first()
      .getByRole('link')
      .evaluateAll((links) =>
        links.map((link) => [
          link.textContent?.trim(),
          link.getAttribute('href')
        ])
      )
  ).toEqual([
    ['Início', '/'],
    ['Formação', '/formacao'],
    ['Galeria', '/galeria'],
    ['Matrículas', '/matriculas']
  ]);
  const institutional = await groups
    .last()
    .getByRole('link')
    .evaluateAll((links) =>
      links.map((link) => [link.textContent?.trim(), link.getAttribute('href')])
    );
  expect(institutional).toEqual(
    expect.arrayContaining([
      ['Sobre', '/sobre'],
      ['Notícias', '/noticias'],
      ['Apoiadores', '/apoiadores'],
      ['Pilares da Aceffut', '/sobre#pilares']
    ])
  );
  await expect(
    groups.last().getByRole('link', { name: 'Sobre', exact: true })
  ).toHaveAttribute('aria-current', 'page');
  await expect(
    footer.getByRole('link', { name: 'Pilares da Aceffut' })
  ).toHaveAttribute('href', '/sobre#pilares');
  await expect(
    footer.getByRole('link', { name: /Instagram @aceffutfutsal/ })
  ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
  await expect(
    footer.getByRole('link', { name: /Instagram @aceffutfutsal/ })
  ).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(footer.locator('address')).toContainText('Toledo');
  const poles = footer.getByRole('link', { name: 'Ver polos e rotas' });
  await expect(poles).toHaveAttribute('href', '/matriculas#localizacao');
  await expect(
    footer.getByText('Confirme horários e vagas com a Aceffut.')
  ).toBeVisible();
  await expect(
    footer.getByRole('link', { name: 'Informações sobre matrículas' })
  ).toHaveAttribute('href', '/matriculas');
  await expect(
    footer.getByRole('link', { name: /EPM DevTech/ })
  ).toHaveAttribute('href', 'https://epmdevtech.com.br/');

  await page.goto('/noticias/metodologia-iniciacao-ao-rendimento');
  const news = page
    .locator('#site-footer')
    .getByRole('link', { name: 'Notícias', exact: true });
  await expect(news).toHaveAttribute('aria-current', 'location');
  await expect
    .poll(() =>
      news.evaluate((link) => getComputedStyle(link, '::after').transform)
    )
    .not.toBe('matrix(0, 0, 0, 1, 0, 0)');
});

test('expõe foco visível de alto contraste nos links do Footer', async ({
  page
}) => {
  await page.goto('/');
  const link = page
    .locator('#site-footer')
    .getByRole('link', { name: 'Formação', exact: true });
  await link.focus();
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await expect(link).toHaveCSS('outline-color', gold);
  await expect(link).toHaveCSS('outline-width', '2px');
});

test('adapta colunas e evita overflow e sobreposição do retorno ao topo', async ({
  page
}) => {
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const columns = await gridColumnCount(page, '.site-footer__grid');
    if (width >= 1024) expect(columns).toBe(3);
    else if (width >= 768) expect(columns).toBe(2);
    else expect(columns).toBe(1);
    const navColumns = await gridColumnCount(page, '.site-footer__nav-groups');
    expect(navColumns).toBe(width <= 320 ? 1 : 2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1
      )
    ).toBe(true);
    await expect(page.locator('.site-footer__contacts')).toBeVisible();
    await expectNoBackToTopOverlap(page);
  }
});

for (const move of ['reduce', 'no-preference'] as const) {
  test(`revela o Footer sem prender conteúdo com movimento: ${move}`, async ({
    page
  }) => {
    await page.emulateMedia({ reducedMotion: move });
    await page.goto('/');
    const footer = page.locator('#site-footer');
    if (move === 'reduce') {
      await expect(footer.locator('[data-reveal-state]')).toHaveCount(0);
      await expect(footer.locator('.site-footer__identity')).toHaveCSS(
        'opacity',
        '1'
      );
    } else {
      await expect(footer.locator('.site-footer__identity')).toHaveAttribute(
        'data-reveal-state',
        'prepared'
      );
      await page.locator('#site-footer').scrollIntoViewIfNeeded();
      await expect(footer.locator('[data-reveal-state]')).toHaveCount(0);
      await expect(footer.locator('.site-footer__identity')).toHaveCSS(
        'opacity',
        '1'
      );
    }
  });
}

test('mantém o rodapé imediato em rotas e matérias inexistentes', async ({
  page
}) => {
  await page.setViewportSize({ width: 390, height: 440 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const path of ['/pagina-inexistente', '/noticias/materia-inexistente']) {
    expect((await page.goto(path))?.status()).toBe(404);
    const footer = page.getByRole('contentinfo');
    await expect(footer.locator('.site-footer__identity')).toHaveCSS(
      'opacity',
      '1'
    );
    await expect(footer.locator('[data-reveal-state]')).toHaveCount(0);
  }
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega conteúdo, navegação e contato no HTML inicial', async ({
    page
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/sobre');
    const footer = page.getByRole('contentinfo');
    await expect(footer.locator('.site-footer__identity')).toBeVisible();
    await expect(
      footer.getByRole('navigation', { name: 'Navegação', exact: true })
    ).toBeVisible();
    await expect(footer.locator('address')).toContainText('Toledo');
    await expect(
      footer.getByRole('link', { name: 'Informações sobre matrículas' })
    ).toHaveAttribute('href', '/matriculas');
    await expect(
      footer.getByRole('link', { name: 'Pilares da Aceffut' })
    ).toHaveAttribute('href', '/sobre#pilares');
    await expect(
      footer.getByRole('link', { name: 'Sobre', exact: true })
    ).toHaveAttribute('aria-current', 'page');
  });
});
