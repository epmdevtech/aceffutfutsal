import { expect, test, type Page } from '@playwright/test';
import { getAchievementsPresentation } from '../../src/data/achievements';
import { getTransparency } from '../../src/data/transparency';

const prototype = process.env.ACEFF_PROTOTYPE === '1';
const hasAchievements =
  getAchievementsPresentation(prototype).seasons.length > 0;
const hasTransparency = Boolean(getTransparency(prototype));
const destinations = [
  ['Início', '/'],
  ['Sobre', '/sobre'],
  ['Formação', '/formacao'],
  ...(prototype ? [['Equipe', '/equipe']] : []),
  ...(hasAchievements ? [['Conquistas', '/conquistas']] : []),
  ['Notícias', '/noticias'],
  ['Galeria', '/galeria'],
  ['Apoiadores', '/apoiadores']
];
const footerDestinations = [
  ['Início', '/'],
  ['Formação', '/formacao'],
  ['Galeria', '/galeria'],
  ['Matrículas', '/matriculas'],
  ['Sobre', '/sobre'],
  ...(prototype ? [['Equipe', '/equipe']] : []),
  ...(hasAchievements ? [['Conquistas', '/conquistas']] : []),
  ['Notícias', '/noticias'],
  ['Apoiadores', '/apoiadores'],
  ['Pilares da Aceffut', '/sobre#pilares'],
  ...(hasTransparency ? [['Transparência', '/transparencia']] : [])
];

async function openNavigation(page: Page) {
  const trigger = page.getByRole('button', { name: 'Abrir menu de navegação' });
  if (await trigger.isVisible()) {
    await trigger.press('Enter');
    return page.getByRole('navigation', { name: 'Navegação Mobile' });
  }
  return page.getByRole('navigation', { name: 'Navegação Principal' });
}

test('padroniza os destinos em todas as páginas e indica a página atual', async ({
  page
}) => {
  const routes = [
    '/',
    '/sobre',
    '/noticias',
    '/galeria',
    ...(hasAchievements ? ['/conquistas'] : [])
  ];
  for (const route of routes) {
    await page.goto(route);
    const menu = await openNavigation(page);
    const links = await menu
      .getByRole('link')
      .evaluateAll((items) =>
        items.map((item) => [
          item.textContent?.trim(),
          item.getAttribute('href')
        ])
      );
    expect(links).toEqual(
      (page.viewportSize()?.width ?? 0) < 1280
        ? [
            ...destinations,
            ['Matrículas', '/matriculas'],
            ['@aceffutfutsal', 'https://www.instagram.com/aceffutfutsal/']
          ]
        : destinations
    );
    await expect(menu.locator('[aria-current="page"]')).toHaveAttribute(
      'href',
      route
    );
    if ((page.viewportSize()?.width ?? 0) < 1280) {
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
    }
    const footer = page.getByRole('navigation', {
      name: 'Navegação',
      exact: true
    });
    expect(
      await footer
        .getByRole('link')
        .evaluateAll((items) =>
          items.map((item) => [
            item.textContent?.trim(),
            item.getAttribute('href')
          ])
        )
    ).toEqual(footerDestinations);
    await expect(footer.locator('[aria-current="page"]')).toHaveAttribute(
      'href',
      route
    );
    await expect(page.locator('.site-header__cta')).toHaveAttribute(
      'href',
      '/matriculas'
    );
  }
});

test('liga Conquistas à disponibilidade da rota e mantém Notícias ativa em uma matéria', async ({
  page,
  request
}) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(
    footer.getByRole('link', { name: 'Conquistas', exact: true })
  ).toHaveCount(hasAchievements ? 1 : 0);
  const menu = await openNavigation(page);
  const archive = menu.getByRole('link', { name: 'Conquistas', exact: true });
  await expect(archive).toHaveCount(hasAchievements ? 1 : 0);
  expect((await request.get('/conquistas')).status()).toBe(
    hasAchievements ? 200 : 404
  );
  if (hasAchievements) {
    await expect(archive).toBeVisible();
    const firstLink = menu.getByRole('link', { name: 'Início', exact: true });
    if ((page.viewportSize()?.width ?? 0) < 1280) {
      await expect(firstLink).toBeFocused();
    } else {
      await firstLink.focus();
    }
    const archiveIndex = destinations.findIndex(
      ([, path]) => path === '/conquistas'
    );
    for (let index = 0; index < archiveIndex; index++) {
      await page.keyboard.press('Tab');
    }
    await expect(archive).toBeFocused();
    await expect(archive).toHaveCSS('outline-style', 'solid');
    await archive.press('Enter');
    await expect(page).toHaveURL(/\/conquistas$/);
    await expect(
      page.getByRole('main').getByRole('heading', { level: 1 })
    ).toHaveText('Conquistas');
  }

  await page.goto('/noticias/metodologia-iniciacao-ao-rendimento');
  const articleMenu = await openNavigation(page);
  await expect(
    articleMenu.getByRole('link', { name: 'Notícias' })
  ).toHaveAttribute('aria-current', 'location');
  if ((page.viewportSize()?.width ?? 0) < 1280) {
    await page.keyboard.press('Escape');
    await expect(articleMenu).toBeHidden();
  }
  await expect(footer.getByRole('link', { name: 'Notícias' })).toHaveAttribute(
    'aria-current',
    'location'
  );
});

test('consolida as aberturas e os rótulos dos destinos contextuais', async ({
  page
}) => {
  await page.goto('/sobre');
  const main = page.getByRole('main');
  await expect(main.getByText('Sobre a Aceffut', { exact: true })).toHaveCount(
    1
  );
  await expect(
    main.getByRole('heading', { level: 2, name: 'Idealizadores', exact: true })
  ).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'Conheça a formação' })
  ).toHaveAttribute('href', '/formacao');

  await page.goto('/formacao');
  const opening = main.getByRole('region', { name: 'Como se aprende futsal' });
  await expect(opening.getByRole('heading', { level: 1 })).toHaveText(
    'Formação no futsal'
  );
  await expect(opening.getByRole('heading', { level: 2 })).toHaveText(
    'Como se aprende futsal'
  );
  await expect(
    opening.getByRole('link', { name: 'Ver etapas por idade' })
  ).toHaveAttribute('href', '#formacao');
  await expect(
    main.getByRole('link', { name: /Consultar vagas para/ })
  ).toHaveCount(1);
  await expect(
    main.getByText('Consulte a Aceffut para confirmar as turmas disponíveis.')
  ).toHaveCount(0);

  for (const path of ['/', '/noticias']) {
    await page.goto(path);
    await expect(
      main.getByRole('link', { name: 'Ver conquistas por temporada' })
    ).toHaveCount(hasAchievements ? 1 : 0);
  }
});

test.describe('navegação do HTML inicial', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega os grupos do rodapé e distingue Transparência do aviso de prévia', async ({
    page,
    request
  }) => {
    await page.goto('/sobre');
    const footer = page.getByRole('contentinfo');
    const navigation = footer.getByRole('navigation', {
      name: 'Navegação',
      exact: true
    });
    await expect(
      navigation.getByRole('link', { name: 'Início' })
    ).toHaveAttribute('href', '/');
    await expect(
      navigation.getByRole('link', { name: 'Sobre' })
    ).toHaveAttribute('aria-current', 'page');
    await expect(
      navigation.getByRole('link', { name: 'Matrículas' })
    ).toHaveAttribute('href', '/matriculas');
    await expect(
      navigation.getByRole('link', { name: 'Conquistas', exact: true })
    ).toHaveCount(hasAchievements ? 1 : 0);
    await expect(
      footer.getByRole('heading', { name: 'Navegação', exact: true })
    ).toBeVisible();
    await expect(
      footer.getByRole('heading', { name: 'Contato', exact: true })
    ).toBeVisible();
    await expect(
      navigation.getByRole('link', { name: 'Pilares da Aceffut' })
    ).toHaveAttribute('href', '/sobre#pilares');
    await expect(navigation.getByRole('list')).toHaveCount(2);
    const transparency = footer.getByRole('link', {
      name: 'Transparência',
      exact: true
    });
    await expect(transparency).toHaveCount(hasTransparency ? 1 : 0);
    expect((await request.get('/transparencia')).status()).toBe(
      hasTransparency ? 200 : 404
    );
    if (hasTransparency)
      await expect(transparency).toHaveAttribute('href', '/transparencia');
    await expect(footer.getByText('Prévia de demonstração.')).toHaveCount(
      prototype ? 1 : 0
    );
    await expect(
      footer.getByText('Confirme horários e vagas com a Aceffut.')
    ).toBeVisible();
    await expect(
      footer.getByRole('link', { name: /Instagram @aceffutfutsal/ })
    ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
    await expect(
      footer.getByRole('link', { name: /EPM DevTech/ })
    ).toHaveAttribute('href', 'https://epmdevtech.com.br/');
    await expect(
      footer.getByText('Desenvolvido por', { exact: false })
    ).toBeVisible();
    await expect(footer.locator('address')).toContainText('Jardim Panorama');
    const poles = footer.getByRole('link', { name: 'Ver polos e rotas' });
    await poles.focus();
    await expect(poles).toHaveCSS('outline-style', 'solid');
    expect((await poles.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await poles.press('Enter');
    await expect(page).toHaveURL(/\/matriculas#localizacao$/);
    await expect(page.locator('#localizacao')).toBeInViewport();
  });
});

test('abre o menu móvel com foco e o fecha por Escape', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1280);
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Abrir menu de navegação' });
  await trigger.press('Enter');
  const menu = page.getByRole('navigation', { name: 'Navegação Mobile' });
  await expect(menu.getByRole('link', { name: 'Início' })).toBeFocused();
  await expect(page.locator('.site-header__menu-button')).toHaveAttribute(
    'aria-expanded',
    'true'
  );
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('permite pular a navegação e voltar pela história do navegador', async ({
  page
}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Ir para o conteúdo' })
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await page.getByRole('link', { name: 'Conheça a Aceffut' }).click();
  await expect(page).toHaveURL(/\/sobre$/);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Do primeiro'
  );
  await page.goForward();
  await expect(page).toHaveURL(/\/sobre$/);
});

test('encaminha links antigos aos destinos disponíveis', async ({ page }) => {
  const cases = [
    ['#sobre', '/sobre'],
    ['#categorias', '/formacao#categorias'],
    ['#equipe', prototype ? '/equipe' : '/sobre'],
    ['#galeria', '/galeria'],
    ['#matricula', '/matriculas'],
    ['#localizacao', '/matriculas#localizacao'],
    ['#faq', '/matriculas#faq']
  ];
  for (const [hash, destination] of cases) {
    await page.goto('/' + hash);
    await expect(page).toHaveURL(
      (url) => url.pathname + url.hash === destination
    );
  }
});
