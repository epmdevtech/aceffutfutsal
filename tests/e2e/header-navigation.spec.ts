import { expect, test } from '@playwright/test';

test('mantém o acesso à matrícula e destinos válidos na navegação', async ({
  page
}) => {
  await page.goto('/');

  await expect(page.locator('.site-header__cta')).toHaveAttribute(
    'href',
    '#matricula'
  );
  await expect(
    page
      .locator('#hero')
      .getByRole('link', { name: 'Informações sobre matrículas' })
  ).toHaveAttribute('href', '#matricula');
  await expect(page.locator('#matricula')).toBeAttached();

  for (const id of ['hero', 'sobre', 'formacao', 'categorias', 'galeria']) {
    const navigation = page.locator('.site-nav');
    await expect(navigation.locator(`a[href="#${id}"]`)).toHaveCount(1);
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
});

test('abre e fecha o menu Mais por teclado e clique externo', async ({
  page
}) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1280);
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Mais', exact: true });
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const panel = page.locator('#menu-mais');
  await expect(panel.getByRole('link', { name: 'Apoiadores' })).toHaveAttribute(
    'href',
    '#patrocinadores'
  );
  await expect(
    panel.getByRole('link', { name: 'Perguntas frequentes' })
  ).toHaveAttribute('href', '#faq');

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await trigger.click();
  await page.mouse.click(10, 120);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('abre o menu móvel com foco acessível e o fecha por Escape', async ({
  page
}) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1280);
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Abrir menu de navegação' });
  await expect(trigger).toBeVisible();
  await trigger.click();

  const menu = page.getByRole('navigation', { name: 'Navegação Mobile' });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Início' })).toBeFocused();
  await expect(
    menu.getByRole('link', { name: 'Informações sobre matrículas' })
  ).toHaveAttribute('href', '#matricula');

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(
    page.getByRole('button', { name: 'Abrir menu de navegação' })
  ).toBeFocused();
});
