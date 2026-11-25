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

  test('usa somente o canal de matrícula configurado', async ({
    page,
    context
  }) => {
    const enrollment = page.locator('#matricula');
    const number = process.env.VITE_WHATSAPP_NUMBER?.trim();

    if (!number || !/^[1-9][0-9]{7,14}$/.test(number)) {
      await expect(
        enrollment.getByRole('link', {
          name: 'Fale com a ACEFF pelo Instagram'
        })
      ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
      await expect(enrollment.locator('form')).toHaveCount(0);
      return;
    }

    const submit = enrollment.getByRole('button', { name: /enviar mensagem/i });
    await submit.click();
    await expect(
      enrollment.getByText(
        'Nome do responsável deve ter pelo menos 3 caracteres'
      )
    ).toBeVisible();
    await expect(enrollment.locator('#parentName')).toBeFocused();

    await enrollment.locator('#parentName').fill('Responsavel Teste');
    await enrollment.locator('#athleteName').fill('Atleta Teste');
    await enrollment.locator('#athleteAge').fill('10');
    await enrollment.locator('#phone').fill('00000000000');
    await enrollment.locator('#category').selectOption({ index: 1 });

    await context.route('https://wa.me/**', (route) =>
      route.fulfill({ body: 'Destino simulado' })
    );
    const whatsappRequest = context.waitForEvent('request', {
      predicate: (request) => request.url().startsWith('https://wa.me/')
    });
    await submit.click();
    const url = new URL((await whatsappRequest).url());
    expect(url.pathname).toBe('/' + number);
    expect(url.searchParams.get('text')).toContain('Responsavel Teste');
    await expect(
      enrollment.getByRole('heading', { name: /sua mensagem está pronta/i })
    ).toBeFocused();
    await expect(
      enrollment.getByRole('link', { name: /abrir conversa no whatsapp/i })
    ).toBeVisible();
    await enrollment
      .getByRole('button', { name: 'Preparar outra mensagem' })
      .click();
    await expect(enrollment.locator('#parentName')).toBeFocused();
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
