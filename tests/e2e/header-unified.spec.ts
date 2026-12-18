import { expect, test, type Page } from '@playwright/test';

async function indicatorMatches(page: Page, label: string) {
  const nav = page.getByRole('navigation', { name: 'Navegação Principal' });
  const link = nav.getByRole('link', { name: label, exact: true });
  await expect
    .poll(async () => {
      const [indicator, target] = await Promise.all([
        nav.locator('.site-nav__limelight').boundingBox(),
        link.boundingBox()
      ]);
      return Boolean(
        indicator &&
        target &&
        Math.abs(indicator.x - target.x) < 1 &&
        Math.abs(indicator.width - target.width) < 1
      );
    })
    .toBe(true);
  await expect(nav.locator('.site-nav__limelight')).toHaveCSS('opacity', '1');
}

test('Limelight acompanha rota, ponteiro, foco, compactação e resize', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/sobre');
  await indicatorMatches(page, 'Sobre');
  const nav = page.getByRole('navigation', { name: 'Navegação Principal' });
  await nav.getByRole('link', { name: 'Formação' }).hover();
  await indicatorMatches(page, 'Formação');
  await page.mouse.move(0, 300);
  await indicatorMatches(page, 'Sobre');
  await page.locator('.site-brand').focus();
  await page.keyboard.press('Tab');
  await indicatorMatches(page, 'Início');
  await page.keyboard.press('Tab');
  await indicatorMatches(page, 'Sobre');
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  await expect(page.locator('.site-header')).toHaveAttribute(
    'data-state',
    'compact'
  );
  await indicatorMatches(page, 'Sobre');
  await page.setViewportSize({ width: 1280, height: 900 });
  await indicatorMatches(page, 'Sobre');
  await page.goto('/noticias/metodologia-iniciacao-ao-rendimento');
  await indicatorMatches(page, 'Notícias');
  await expect(nav.getByRole('link', { name: 'Notícias' })).toHaveAttribute(
    'aria-current',
    'location'
  );
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 }
]) {
  test(`modal acessível e responsivo em ${viewport.width}px`, async ({
    page
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/sobre');
    await expect(page.locator('.site-nav')).toHaveAttribute(
      'data-limelight',
      'ready'
    );
    await page.evaluate(() =>
      window.scrollTo({ top: 400, behavior: 'instant' })
    );
    await expect(page.locator('.site-header')).toHaveAttribute(
      'data-state',
      'compact'
    );
    const trigger = page.getByRole('button', {
      name: 'Abrir menu de navegação'
    });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Menu de navegação' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Início' })).toBeFocused();
    await expect(dialog.getByRole('link', { name: 'Sobre' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    await expect(
      dialog.getByRole('link', { name: 'Matrículas' })
    ).toHaveAttribute('href', '/matriculas');
    await expect(
      dialog.getByRole('link', { name: /Instagram/ })
    ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
    await expect
      .poll(async () => {
        const box = await dialog.boundingBox();
        return Boolean(
          box &&
          Math.abs(box.x) < 1 &&
          Math.abs(box.y) < 1 &&
          box.width === viewport.width &&
          box.height === viewport.height
        );
      })
      .toBe(true);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe(
      'hidden'
    );
    await page.keyboard.press('Shift+Tab');
    await expect(
      dialog.getByRole('button', { name: 'Fechar menu de navegação' })
    ).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('link', { name: /Instagram/ })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(
      dialog.getByRole('button', { name: 'Fechar menu de navegação' })
    ).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(400);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    await trigger.click();
    await dialog
      .getByRole('button', { name: 'Fechar menu de navegação' })
      .click();
    await expect(dialog).toBeHidden();
    await trigger.click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(dialog).toBeHidden();
    await expect(
      page.getByRole('navigation', { name: 'Navegação Principal' })
    ).toBeVisible();
    await page.setViewportSize(viewport);
    await trigger.click();
    await dialog.getByRole('link', { name: 'Formação' }).click();
    await expect(page).toHaveURL(/\/formacao$/);
    await expect(dialog).toBeHidden();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
      )
      .toBe(true);
  });
}

test('menu respeita movimento reduzido e viewport pequena', async ({
  page
}) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/sobre');
  await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveCSS('animation-name', 'none');
  const instagram = dialog.getByRole('link', { name: /Instagram/ });
  await instagram.focus();
  await expect(instagram).toBeInViewport();
  expect(
    await dialog.evaluate(
      (element) => element.scrollWidth <= element.clientWidth
    )
  ).toBe(true);
  await dialog.getByRole('link', { name: 'Matrículas' }).click();
  await expect(page).toHaveURL(/\/matriculas$/);
});
