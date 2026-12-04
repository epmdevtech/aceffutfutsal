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
    const heroHeading = page.locator('h1');
    const visibleHeading = (await heroHeading.innerText()).replace(/\s+/g, ' ');
    expect(visibleHeading).toMatch(/Do primeiro drible à alta competição\./i);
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
        .getByRole('banner')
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
    await expect(homeSections).toHaveCount(5 + earlierSections);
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
    await expect(homeSections.last()).toHaveAccessibleName(
      'Apoiadores da Aceffut'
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
      page.getByRole('link', { name: 'Fale sobre patrocínio no Instagram' })
    ).toBeVisible();

    await page.goto('/');
    await page
      .getByRole('link', { name: 'Informações sobre matrículas' })
      .click();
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
      gallery.getByRole('button', { name: /^Ver imagem ampliada/ })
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

  test('oferece consulta de categorias quando a categoria é inválida', async ({
    page
  }) => {
    await page.goto('/matriculas?categoria=desconhecida');
    const enrollment = page.locator('#matricula');
    await expect(enrollment.getByText(/Categoria de interesse/)).toHaveCount(0);
    await enrollment
      .getByRole('link', { name: 'Fale com a Aceffut pelo Instagram' })
      .focus();
    await page.keyboard.press('Tab');
    const categories = enrollment.getByRole('link', {
      name: 'Consultar categorias'
    });
    await expect(categories).toBeFocused();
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
      enrollment.getByRole('heading', {
        name: 'Envie uma mensagem pelo Instagram'
      })
    ).toBeVisible();
    await expect(
      enrollment.getByText('Abra o perfil da Aceffut e toque em Mensagem.', {
        exact: false
      })
    ).toBeVisible();
    await expect(
      enrollment.getByText(
        'Copie o texto, cole na conversa pelo Instagram e troque [idade] pela idade do atleta.'
      )
    ).toBeVisible();
    const copy = enrollment.getByRole('button', { name: 'Copiar mensagem' });
    await copy.focus();
    await expect(copy).toBeFocused();
    await copy.press('Enter');

    await expect(enrollment.getByText('Mensagem copiada!')).toHaveAttribute(
      'role',
      'status'
    );
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(
      'Olá! Tenho interesse em matricular meu filho(a) na Aceffut. Ele(a) tem [idade] anos. Quais turmas estão disponíveis? Gostaria também de saber sobre a possibilidade de realizar uma aula experimental.'
    );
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
      await enrollment.getByText(/^Olá! Tenho interesse/).textContent()
    );
  });

  test('deve expandir e recolher perguntas no FAQ', async ({ page }) => {
    await page.goto('/matriculas');
    await page.locator('#faq').scrollIntoViewIfNeeded();

    await expect(
      page.getByRole('heading', { name: 'Não encontrou sua dúvida?', level: 3 })
    ).toBeVisible();

    const firstFaq = page.locator('#faq button').first();
    await expect(firstFaq).toBeVisible();

    await expect(firstFaq).toHaveAttribute('aria-expanded', 'true');
    await firstFaq.press('Enter');
    await expect(firstFaq).toHaveAttribute('aria-expanded', 'false');
    await firstFaq.press('Enter');
    await expect(firstFaq).toHaveAttribute('aria-expanded', 'true');

    await page
      .locator('#faq')
      .getByRole('link', { name: 'Ver opções de contato' })
      .click();
    await expect(page).toHaveURL(/\/matriculas#matricula$/);
    await expect(
      page
        .locator('#matricula')
        .getByRole('link', { name: 'Fale com a Aceffut pelo Instagram' })
    ).toBeVisible();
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
    const incomarLink = incomar.getByRole('link', { name: /traçar rota/i });
    const incomarRoute = new URL((await incomarLink.getAttribute('href'))!);
    expect(incomarRoute.searchParams.get('destination')).toBe(
      'R. Rui Barbosa, 1324 - Centro, Toledo - PR, 85900-040, Brasil'
    );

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
