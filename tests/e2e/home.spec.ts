import { test, expect } from '@playwright/test';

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
    await expect(page).toHaveTitle(/ACEFF Futsal/i);
    const heroHeading = page.locator('h1');
    const visibleHeading = (await heroHeading.innerText()).replace(/\s+/g, ' ');
    expect(visibleHeading).toMatch(/Do primeiro drible à alta competição\./i);
  });

  test('deve possuir navegação para as seções principais', async ({ page }) => {
    await expect(
      page
        .getByRole('banner')
        .getByRole('link', { name: /^ACEFF Futsal Toledo · Paraná/i })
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
      page.getByRole('link', { name: 'Galeria', exact: true }).first()
    ).toBeVisible();
  });

  test('deve exibir seções Sobre, Formação, Categorias e Pilares', async ({
    page
  }) => {
    await expect(page.locator('#sobre')).toBeVisible();
    await expect(page.locator('#formacao')).toBeVisible();
    await expect(page.locator('#categorias')).toBeVisible();
    await expect(page.locator('#galeria')).toBeVisible();
    await expect(page.locator('#patrocinadores')).toBeVisible();
    await expect(
      page
        .locator('#patrocinadores')
        .getByRole('link', { name: 'Seja um apoiador' })
    ).toBeVisible();
    await expect(page.locator('#matricula')).toBeVisible();
    await expect(page.locator('#faq')).toBeVisible();
    await expect(page.locator('#localizacao')).toBeVisible();
  });

  test('consolida as fotografias em uma seção da home', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'ACEFF em imagens' })
    ).toHaveCount(1);
    await expect(
      page.getByRole('heading', { name: 'Atletas da ACEFF' })
    ).toHaveCount(0);
    await expect(page.locator('#competicoes')).toHaveCount(0);
    await expect(
      page.getByRole('heading', { name: 'A ACEFF em quadra' })
    ).toHaveCount(0);
    const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
    if (await menu.isVisible()) await menu.click();
    await expect(
      page.locator('header a[href="/campeonatos"]:visible')
    ).toBeVisible();
    await expect(page.locator('footer a[href="/campeonatos"]')).toBeAttached();
    await page.locator('header a[href="/campeonatos"]:visible').click();
    await expect(
      page.getByRole('heading', { name: 'Competições da ACEFF' })
    ).toBeVisible();
  });

  test('abre o Instagram oficial da ACEFF em nova aba', async ({
    page,
    context
  }) => {
    const enrollment = page.locator('#matricula');
    const instagram = 'https://www.instagram.com/aceffutfutsal/';
    const link = enrollment.getByRole('link', {
      name: 'Fale com a ACEFF pelo Instagram'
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

  test('copia a mensagem integral e anuncia o resultado', async ({
    page,
    context
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const enrollment = page.locator('#matricula');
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
      'Olá! Tenho interesse em matricular meu filho(a) na ACEFF Futsal. Ele(a) tem [idade] anos. Quais turmas estão disponíveis? Gostaria também de saber sobre a possibilidade de realizar uma aula experimental.'
    );
  });

  test('mantém a mensagem selecionável quando a cópia falha', async ({
    page
  }) => {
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
  });

  test('deve exibir endereço oficial correto na seção de localização', async ({
    page
  }) => {
    const address = page.locator('#localizacao');
    await expect(
      address.getByText('Av. Egydio Gerônymo Munaretto, 4000', { exact: true })
    ).toBeVisible();
    await expect(address.getByText('CEP 85911-000')).toBeVisible();
    await expect(
      address.getByRole('link', { name: 'Traçar Rota no Mapa' })
    ).toHaveAttribute('href', /maps\.google\.com/);
  });
});
