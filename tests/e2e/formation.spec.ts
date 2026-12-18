import { expect, test } from '@playwright/test';
import {
  categoryOption,
  formationPhases,
  sportCategories
} from '../../src/data/categories';

const preview = process.env.ACEFF_PROTOTYPE === '1';

test.beforeEach(async ({ page }) => {
  await page.route('https://www.google.com/maps/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '' })
  );
  await page.goto('/formacao#formacao');
});

test('atualiza painel, fase e CTA para as seis categorias', async ({
  page
}) => {
  const formation = page.locator('#formacao');
  const tabs = formation.getByRole('tab');
  const panel = formation.getByRole('tabpanel');
  await expect
    .poll(() =>
      formation.evaluate((section) => {
        const header = document.querySelector('header');
        if (!header) return false;
        const headerRect = header.getBoundingClientRect();
        const scrollPadding =
          parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop
          ) || 0;
        const gap = section.getBoundingClientRect().top - headerRect.bottom;
        return (
          gap >= 0 && gap <= Math.max(16, scrollPadding - headerRect.height + 4)
        );
      })
    )
    .toBe(true);
  await expect(tabs).toHaveCount(6);
  await expect(
    formation.getByRole('tab', { selected: true })
  ).toHaveAccessibleName(/SUB-07/);
  await expect(panel).toHaveCount(1);
  await expect(panel.getByRole('heading', { name: 'SUB-07' })).toBeVisible();
  await expect(
    formation.locator('#categorias [data-active=true]')
  ).toContainText('Iniciação');
  await expect(formation.locator('[data-past="true"]')).toHaveCount(0);
  await expect(
    panel.getByRole('link', { name: 'Consultar vagas para SUB-07' })
  ).toHaveAttribute('href', '/matriculas?categoria=sub-07');
  const pictures = new Set<string>();

  for (const [index, category] of sportCategories.entries()) {
    const name = category.name.toUpperCase();
    const phase = formationPhases.find(({ id }) => id === category.phase)!;
    const tab = tabs.nth(index);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(formation.locator('[data-past="true"]')).toHaveCount(index);
    await expect(
      formation.locator('#categorias [data-active=true]')
    ).toContainText(phase.name);
    await expect(
      panel.getByRole('heading', { name, exact: true })
    ).toBeVisible();
    await expect(panel.locator('.formation-panel__age')).toHaveText(
      category.range
    );
    await expect(panel.locator('.formation-panel__number')).toHaveCount(0);
    await expect(
      panel
        .getByRole('list', { name: 'Competências de referência' })
        .getByRole('listitem')
    ).toHaveText(category.highlights);
    await expect(
      panel.getByRole('link', { name: `Consultar vagas para ${name}` })
    ).toHaveAttribute('href', `/matriculas?categoria=${category.id}`);
    const image = panel.getByRole('img');
    await image.scrollIntoViewIfNeeded();
    pictures.add(
      await image.evaluate(async (photo: HTMLImageElement) => {
        await photo.decode();
        return new URL(photo.currentSrc).pathname;
      })
    );
  }

  expect(pictures.size).toBe(6);
  for (const picture of pictures)
    expect(picture).toMatch(/^\/images\/thumbnails\//);
  if (preview) {
    await expect(
      panel.getByText('Demonstração visual · ênfases a confirmar')
    ).toBeVisible();
  } else {
    await expect(panel.getByText('Foco da etapa')).toHaveCount(0);
  }
});

test('navega por teclado e leva a seleção até o contato existente', async ({
  page,
  context
}) => {
  const formation = page.locator('#formacao');
  const first = formation.getByRole('tab', { name: /SUB-07/ });
  const last = formation.getByRole('tab', { name: /SUB-17/ });
  await first.focus();
  await page.keyboard.press('End');
  await expect(last).toBeFocused();
  await expect(last).toHaveCSS('outline-style', 'solid');
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute('tabindex', '0');
  await page.keyboard.press('Tab');
  await expect(formation.getByRole('tabpanel')).toBeFocused();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  const second = formation.getByRole('tab', { name: /SUB-09/ });
  await expect(second).toBeFocused();
  await page.keyboard.press('Space');
  await expect(second).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(first).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(last).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(last).toHaveAttribute('aria-selected', 'true');
  await expect(formation.getByRole('status')).toContainText(
    'SUB-17 selecionada'
  );
  await formation
    .getByRole('link', { name: 'Consultar vagas para SUB-17' })
    .click();
  await expect(page).toHaveURL(/\/matriculas\?categoria=sub-17$/);

  await page.reload();
  const enrollment = page.locator('#matricula');
  const category = sportCategories[sportCategories.length - 1];
  await expect(
    enrollment.getByRole('status').filter({ hasText: 'Categoria de interesse' })
  ).toContainText(categoryOption(category));
  await expect(enrollment.locator('.aceff-enrollment__message')).toContainText(
    categoryOption(category)
  );
  await expect(
    enrollment.getByRole('link', { name: /Instagram/ })
  ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await enrollment.getByRole('button', { name: 'Copiar mensagem' }).click();
  await expect(enrollment.getByText('Mensagem copiada!')).toBeVisible();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toContain(
    `as turmas da categoria ${categoryOption(category)}`
  );
  expect(clipboard).toBe(
    await enrollment.locator('.aceff-enrollment__message-text').textContent()
  );
  expect(clipboard).not.toContain('Copie o texto');

  await enrollment.getByRole('link', { name: 'Ver outras categorias' }).click();
  await expect(page).toHaveURL(/\/formacao#categorias$/);
  await expect(page.locator('#categorias')).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/\/matriculas\?categoria=sub-17$/);
  await expect(enrollment.getByText(/Categoria de interesse/)).toBeVisible();
});
