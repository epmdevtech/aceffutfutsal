import { expect, test, type Page } from '@playwright/test';

const prototype = process.env.ACEFF_PROTOTYPE === '1';
const destinations = [
  ['Início', '/'],
  ['A Aceffut', '/sobre'],
  ['Formação', '/formacao'],
  ...(prototype ? [['Equipe', '/equipe']] : []),
  ['Notícias', '/noticias'],
  ['Galeria', '/galeria'],
  ['Apoiadores', '/apoiadores']
];

async function openNavigation(page: Page) {
  const trigger = page.getByRole('button', { name: 'Abrir menu de navegação' });
  if (await trigger.isVisible()) {
    await trigger.click();
    return page.getByRole('navigation', { name: 'Navegação Mobile' });
  }
  return page.getByRole('navigation', { name: 'Navegação Principal' });
}

test('padroniza os destinos em todas as páginas e indica a página atual', async ({
  page
}) => {
  for (const route of ['/', '/sobre', '/noticias', '/galeria']) {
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
        ? [...destinations, ['Matrículas', '/matriculas']]
        : destinations
    );
    await expect(menu.locator('[aria-current="page"]')).toHaveAttribute(
      'href',
      route
    );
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
    ).toEqual(destinations);
    await expect(page.locator('.site-header__cta')).toHaveAttribute(
      'href',
      '/matriculas'
    );
  }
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
