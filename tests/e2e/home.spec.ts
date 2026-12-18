import { test, expect } from '@playwright/test';
import { getAchievementsPresentation } from '../../src/data/achievements';
import { getSocialProgram } from '../../src/data/social-program';

const preview = process.env.ACEFF_PROTOTYPE === '1';

test.describe('Página Inicial (Home)', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://www.google.com/maps/**', (route) =>
      route.abort()
    );
    await page.goto('/', { waitUntil: 'domcontentloaded' });
  });

  test('deve carregar a home com título e chamadas institucionais', async ({
    page
  }) => {
    await expect(page).toHaveTitle(/Aceffut/i);
    const headline = 'Do primeiro drible à alta competição.';
    const heroHeading = page.getByRole('heading', { level: 1 });
    await expect(heroHeading).toHaveCount(1);
    await expect(heroHeading).toHaveText(headline);
    await expect(heroHeading).toHaveAccessibleName(headline);
    await expect(page.locator('#hero .hero__eyebrow')).toHaveCount(0);
    const visibleHeading = (await heroHeading.innerText()).replace(/\s+/g, ' ');
    expect(visibleHeading).toBe(headline.toUpperCase());
  });

  test('mantém a identificação geográfica legível e os textos do rodapé em creme', async ({
    page
  }) => {
    const header = page.getByRole('banner');
    const place = header.locator('.site-brand__place');
    const footer = page.getByRole('contentinfo');
    const defaultSize =
      (page.viewportSize()?.width ?? 0) >= 1280 ? '14px' : '12px';
    await expect(place).toHaveCSS('font-size', defaultSize);
    await page.evaluate(() =>
      window.scrollTo({ top: 300, behavior: 'instant' })
    );
    await expect(header).toHaveAttribute('data-state', 'compact');
    await expect(place).toHaveCSS('font-size', '12px');

    await expect(footer).toHaveCSS('background-color', 'rgb(66, 6, 9)');
    const secondaryText = footer.locator(
      '.site-footer__guidance, .site-footer__bottom > p'
    );
    await expect(secondaryText).toHaveCount(3);
    for (const paragraph of await secondaryText.all()) {
      await expect(paragraph).toHaveCSS('color', 'rgb(242, 239, 236)');
    }
  });

  test('deve possuir navegação para as seções principais', async ({ page }) => {
    await expect(
      page
        .getByRole('banner')
        .getByRole('link', { name: /^Aceffut Toledo · Paraná/i })
    ).toBeVisible();

    const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
    if (await menu.isVisible()) {
      await menu.focus();
      await page.keyboard.press('Enter');
      await expect(
        page.getByRole('navigation', { name: 'Navegação Mobile' })
      ).toBeVisible();
    } else {
      await expect(
        page.getByRole('navigation', { name: 'Navegação Principal' })
      ).toBeVisible();
    }

    await expect(
      page
        .getByRole('navigation', { name: /Navegação (Principal|Mobile)/ })
        .getByRole('link', { name: 'Galeria', exact: true })
    ).toBeVisible();
  });

  test('mantém a Home compacta e as áreas acessíveis por página', async ({
    page
  }) => {
    const homeSections = page.locator('main > section');
    const earlierSections =
      Number(getAchievementsPresentation(preview).seasons.length > 0) +
      Number(Boolean(getSocialProgram(preview)));
    await expect(homeSections).toHaveCount(6 + earlierSections);
    await expect(homeSections.first()).toHaveAttribute('id', 'hero');
    await expect(homeSections.nth(1)).toHaveAccessibleName(
      'Futsal que aproxima atletas e famílias'
    );
    await expect(homeSections.nth(2 + earlierSections)).toHaveAccessibleName(
      'Notícias da Aceffut'
    );
    await expect(homeSections.nth(3 + earlierSections)).toHaveAccessibleName(
      'Aceffut em imagens'
    );
    await expect(homeSections.nth(4 + earlierSections)).toHaveAccessibleName(
      'Apoiadores da Aceffut'
    );
    await expect(homeSections.last()).toHaveAccessibleName(
      'Polos de treinamento em Toledo'
    );
    await expect(page.locator('main .hero-strip')).toBeVisible();

    await page.goto('/sobre');
    await expect(page.locator('#sobre')).toBeVisible();
    await page.getByRole('link', { name: 'Conheça a formação' }).click();
    await expect(page.locator('#formacao')).toBeVisible();
    await expect(page.locator('#categorias')).toBeVisible();

    await page.goto('/apoiadores');
    await expect(page.locator('#patrocinadores')).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Abrir Instagram' })
    ).toBeVisible();

    await page.goto('/');
    const poles = page.getByRole('region', {
      name: 'Polos de treinamento em Toledo'
    });
    await expect(poles.getByRole('heading', { level: 3 })).toHaveText([
      'Jardim Panorama',
      'Colégio Vicentino Incomar'
    ]);
    await expect(poles).toContainText('Av. Egydio Gerônymo Munaretto, 4000');
    await expect(poles).toContainText('R. Rui Barbosa, 1324');
    await expect(page.locator('#aceff-location-map')).toHaveCount(0);
    await expect(
      page.getByRole('main').getByRole('link', {
        name: 'Informações sobre matrículas'
      })
    ).toHaveAttribute('href', '/matriculas');
    await poles.getByRole('link', { name: 'Saiba como se matricular' }).click();
    await expect(page).toHaveURL(/\/matriculas$/);
    const enrollment = page.locator('#matricula');
    await expect(enrollment).toBeVisible();
    await expect(
      enrollment.getByRole('link', { name: 'Consultar categorias' })
    ).toHaveAttribute('href', '/formacao#categorias');
    await expect(page.locator('#faq')).toBeVisible();
    await expect(page.locator('#localizacao')).toBeVisible();
  });

  test('apresenta a galeria em página própria', async ({ page }) => {
    const gallery = page.getByRole('region', { name: 'Aceffut em imagens' });
    await expect(
      gallery.getByRole('link', { name: /^Ver imagem ampliada/ })
    ).toHaveCount(6);
    await gallery.getByRole('link', { name: 'Ver galeria completa' }).click();
    await expect(page).toHaveURL(/\/galeria$/);
    await expect(
      page.getByRole('heading', { name: 'Aceffut em imagens', level: 1 })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Atletas da Aceffut' })
    ).toHaveCount(0);
    await expect(page.locator('#competicoes')).toHaveCount(0);
    await expect(
      page.getByRole('heading', { name: 'A Aceffut em quadra' })
    ).toHaveCount(0);
    const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
    if (await menu.isVisible()) await menu.click();
    await expect(page.getByRole('link', { name: 'Competições' })).toHaveCount(
      0
    );
    await expect(
      page.locator(
        'a[href="/campeonatos"], a[href="#competicoes"], a[href="/#competicoes"]'
      )
    ).toHaveCount(0);
  });

  test('abre o Instagram oficial da Aceffut em nova aba', async ({
    page,
    context
  }) => {
    await page.goto('/matriculas');
    const enrollment = page.locator('#matricula');
    const instagram = 'https://www.instagram.com/aceffutfutsal/';
    const link = enrollment.getByRole('link', {
      name: 'Fale com a Aceffut pelo Instagram'
    });
    await expect(link).toHaveAttribute('href', instagram);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(enrollment.locator('form')).toHaveCount(0);

    await context.route(instagram, (route) =>
      route.fulfill({ body: 'Destino simulado' })
    );
    const popup = context.waitForEvent('page');
    await link.click();
    const instagramPage = await popup;
    await expect(instagramPage).toHaveURL(instagram);
    expect(await instagramPage.evaluate(() => window.opener)).toBeNull();
    await instagramPage.close();
  });

  test('valida a categoria de Matrículas e oferece consulta quando o valor é inválido', async ({
    page
  }) => {
    await page.goto('/matriculas?categoria=sub-11&origem=formacao');
    const enrollment = page.locator('#matricula');
    const categories = enrollment.getByRole('link', {
      name: 'Consultar categorias'
    });
    const category = enrollment.getByText(
      'Categoria de interesse: Sub-11 (10 e 11 anos)'
    );
    const message = enrollment.locator('.aceff-enrollment__message-text');
    const navigate = (search: string) =>
      page.evaluate((query) => {
        history.pushState({}, '', `/matriculas${query}`);
        dispatchEvent(new PopStateEvent('popstate'));
      }, search);

    await expect(category).toBeVisible();
    await expect(message).toContainText(
      'turmas da categoria Sub-11 (10 e 11 anos)'
    );
    for (const invalid of [
      '?categoria=desconhecida',
      '?categoria=',
      '?categoria=SUB-11',
      '?categoria=sub-11&categoria=sub-13',
      '?categoria=sub-11&categoria=sub-11'
    ]) {
      await navigate(invalid);
      await expect(category).toHaveCount(0);
      await expect(message).toContainText('turmas de futsal');
      await expect(categories).toBeVisible();
      await navigate('?categoria=sub-11');
      await expect(category).toBeVisible();
    }
    await navigate('?categoria=desconhecida');
    await categories.focus();
    await expect(categories).toBeFocused();
    await expect(categories).toHaveCSS('outline-style', 'solid');
    expect((await categories.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/formacao#categorias$/);
    await expect(page.locator('#categorias')).toBeInViewport();
  });

  test('copia a mensagem integral e anuncia o resultado', async ({
    page,
    context
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/matriculas');
    const enrollment = page.locator('#matricula');
    await expect(
      page.getByRole('heading', { name: 'Matrículas', level: 1 })
    ).toBeVisible();
    await expect(
      enrollment.getByRole('heading', {
        name: 'Mensagem pronta'
      })
    ).toBeVisible();
    await expect(enrollment.getByText(/substitua \[idade\]/)).toBeVisible();
    const copy = enrollment.getByRole('button', { name: 'Copiar mensagem' });
    await enrollment
      .getByRole('link', { name: 'Consultar categorias' })
      .focus();
    await page.keyboard.press('Tab');
    await expect(copy).toBeFocused();
    await copy.press('Enter');

    await expect(enrollment.getByText('Mensagem copiada!')).toHaveAttribute(
      'role',
      'status'
    );
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(
      'Olá! Gostaria de consultar as turmas de futsal para um atleta de [idade] anos. É possível agendar uma aula experimental?'
    );
    await page.keyboard.press('Tab');
    await expect(
      enrollment.getByRole('link', {
        name: 'Fale com a Aceffut pelo Instagram'
      })
    ).toBeFocused();
  });

  test('mantém a mensagem selecionável quando a cópia falha', async ({
    page
  }) => {
    await page.goto('/matriculas');
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: undefined
      });
    });
    const enrollment = page.locator('#matricula');
    await enrollment.getByRole('button', { name: 'Copiar mensagem' }).click();
    await expect(
      enrollment.getByText('Copie a mensagem manualmente.')
    ).toHaveAttribute('role', 'status');
    const selection = await page.evaluate(() =>
      window.getSelection()?.toString()
    );
    expect(selection).toBe(
      await enrollment.locator('.aceff-enrollment__message-text').textContent()
    );
  });

  test('deve expandir e recolher perguntas no FAQ', async ({ page }) => {
    await page.goto('/matriculas');
    const faq = page.getByRole('region', { name: 'Perguntas Frequentes' });
    const open = faq.locator('details[open]');
    const firstFaq = faq.locator('summary').first();
    await expect(open).toContainText('@aceffutfutsal');
    await firstFaq.focus();
    await expect(firstFaq).toHaveCSS('outline-style', 'solid');
    await firstFaq.press('Enter');
    await expect(open).toHaveCount(0);
    await firstFaq.press('Enter');
    await expect(open).toContainText('aula experimental');

    await faq
      .locator('summary')
      .filter({ hasText: 'Onde acontecem os treinos?' })
      .press('Enter');
    await expect(open).toHaveCount(1);
    await expect(open).toContainText('Jardim Panorama');
    await expect(open).toContainText('Colégio Vicentino Incomar');
    await expect(
      open.getByRole('link', { name: 'Ver polos e rotas' })
    ).toHaveAttribute('href', '/matriculas#localizacao');
    await faq
      .locator('summary')
      .filter({ hasText: 'A partir de qual idade é possível matricular?' })
      .press('Enter');
    await expect(open).toContainText(
      '5 a 17 anos, em 6 categorias do Sub-07 ao Sub-17'
    );
    await faq
      .locator('summary')
      .filter({ hasText: 'Quais são os valores das mensalidades e horários?' })
      .press('Enter');
    await expect(open).toContainText('Consulte horários, valores e vagas');
  });

  test('sincroniza os polos entre os painéis e os marcadores', async ({
    page,
    context
  }) => {
    await page.route('https://tile.openstreetmap.org/**', (route) =>
      route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>'
      })
    );
    await page.goto('/matriculas');
    const location = page.locator('#localizacao');
    const map = location.getByRole('region', {
      name: 'Mapa interativo dos polos da Aceffut'
    });
    const panorama = location.getByRole('article', { name: 'Jardim Panorama' });
    const incomar = location.getByRole('article', {
      name: 'Colégio Vicentino Incomar'
    });
    const firstMarker = map.getByRole('button', {
      name: 'Polo 1 · Jardim Panorama'
    });
    const secondMarker = map.getByRole('button', { name: 'Polo 2 · Centro' });

    await expect(panorama).toHaveAttribute('data-active', 'true');
    await expect(
      panorama.getByText('Av. Egydio Gerônymo Munaretto, 4000', { exact: true })
    ).toBeVisible();
    await expect(panorama.getByText(/CEP 85911-000/)).toBeVisible();

    const link = panorama.getByRole('link', { name: /traçar rota/i });
    const incomarLink = incomar.getByRole('link', { name: /traçar rota/i });
    await expect(incomarLink).toBeVisible();
    const incomarRoute = new URL((await incomarLink.getAttribute('href'))!);
    expect(incomarRoute.searchParams.get('destination')).toBe(
      'R. Rui Barbosa, 1324 - Centro, Toledo - PR, 85900-040, Brasil'
    );
    expect(incomarRoute.searchParams.get('destination_place_id')).toBe(
      'ChIJVVUFnoCV85QRyTsL0-02DHQ'
    );
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    const route = new URL((await link.getAttribute('href'))!);
    expect(route.origin + route.pathname).toBe(
      'https://www.google.com/maps/dir/'
    );
    expect(route.searchParams.get('destination')).toContain('Munaretto, 4000');
    expect(route.searchParams.get('destination_place_id')).toBe(
      'ChIJr1-3L4GV85QR3ZTBwqCWQVU'
    );

    await map.scrollIntoViewIfNeeded();
    await expect(firstMarker).toHaveAttribute('aria-pressed', 'true');
    await expect(secondMarker).toHaveAttribute('aria-pressed', 'false');
    await incomar.getByRole('button', { name: 'Ver no mapa' }).click();
    await expect(incomar.getByRole('heading')).toBeFocused();
    await expect(incomar).toHaveAttribute('data-active', 'true');
    await expect(panorama).toHaveAttribute('data-active', 'false');
    await expect(secondMarker).toHaveAttribute('aria-pressed', 'true');
    await expect(incomarLink).toHaveAttribute('href', incomarRoute.href);

    await context.route('https://www.google.com/maps/dir/**', (route) =>
      route.fulfill({ body: 'Destino simulado' })
    );
    const popup = context.waitForEvent('page');
    await incomarLink.click();
    const routePage = await popup;
    await expect(routePage).toHaveURL(incomarRoute.href);
    expect(await routePage.evaluate(() => window.opener)).toBeNull();
    await routePage.close();

    await firstMarker.click();
    await expect(firstMarker).toHaveAttribute('aria-pressed', 'true');
    await expect(panorama).toHaveAttribute('data-active', 'true');
    await expect(incomar).toHaveAttribute('data-active', 'false');
  });

  test('copia o endereço do polo ativo e orienta quando a cópia falha', async ({
    page,
    context
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/matriculas');
    const location = page.locator('#localizacao');
    const copy = location.getByRole('button', { name: 'Copiar endereço' });

    await copy.click();
    await expect(location.getByText('Endereço copiado!')).toHaveAttribute(
      'role',
      'status'
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      'Av. Egydio Gerônymo Munaretto, 4000 - Jardim Panorama, Toledo - PR, 85911-000, Brasil'
    );

    await location.getByRole('button', { name: 'Ver no mapa' }).click();
    await copy.click();
    await expect(location.getByText('Endereço copiado!')).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      'R. Rui Barbosa, 1324 - Centro, Toledo - PR, 85900-040, Brasil'
    );

    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: undefined
      });
    });
    await copy.click();
    await expect(location.getByText(/copiá-lo manualmente/)).toHaveAttribute(
      'role',
      'status'
    );
  });
});

test.describe('Jornada estática de Matrículas', () => {
  test.use({ javaScriptEnabled: false });

  test('abre Matrículas pela Home e entrega a mensagem, as rotas e o FAQ no HTML inicial', async ({
    page
  }) => {
    await page.goto('/');
    const poles = page.getByRole('region', {
      name: 'Polos de treinamento em Toledo'
    });
    const action = poles.getByRole('link', {
      name: 'Saiba como se matricular'
    });
    await action.focus();
    await expect(action).toHaveCSS('outline-style', 'solid');
    expect((await action.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await action.press('Enter');

    await expect(page).toHaveURL(/\/matriculas$/);
    await expect(
      page.getByRole('link', { name: 'Consultar categorias' })
    ).toHaveAttribute('href', '/formacao#categorias');
    await expect(
      page.getByRole('link', { name: 'Fale com a Aceffut pelo Instagram' })
    ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
    await expect(
      page.locator('#localizacao').getByRole('link', { name: /Traçar rota/ })
    ).toHaveCount(2);
    const faq = page.getByRole('region', { name: 'Perguntas Frequentes' });
    await faq
      .locator('summary')
      .filter({ hasText: 'Onde acontecem os treinos?' })
      .press('Enter');
    await expect(faq.locator('details[open]')).toContainText(
      'Colégio Vicentino Incomar'
    );
    await faq.getByRole('link', { name: 'Ver polos e rotas' }).press('Enter');
    await expect(page).toHaveURL(/\/matriculas#localizacao$/);
    await expect(page.locator('#localizacao')).toBeInViewport();
  });
});
