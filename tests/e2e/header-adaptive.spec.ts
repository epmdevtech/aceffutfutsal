import { expect, test, type Page } from '@playwright/test';

type HeaderMetrics = {
  state: string | null;
  height: number;
  crest: number;
  background: string;
  backdropFilter: string;
  shadow: string;
  transition: string;
  goldOpacity: string;
  goldColor: string;
};

async function readHeader(page: Page): Promise<HeaderMetrics> {
  return page.evaluate(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    const crest = document.querySelector<HTMLElement>('.site-brand__crest');
    if (!header || !crest) throw new Error('cabeçalho ausente');
    const style = getComputedStyle(header);
    const line = getComputedStyle(header, '::after');
    return {
      state: header.getAttribute('data-state'),
      height: header.getBoundingClientRect().height,
      crest: crest.getBoundingClientRect().height,
      background: style.backgroundColor,
      backdropFilter: style.backdropFilter,
      shadow: style.boxShadow,
      transition: style.transitionDuration,
      goldOpacity: line.opacity,
      goldColor: line.backgroundColor
    };
  });
}

function expectedHeights(width: number) {
  return width >= 768
    ? { defaultHeight: 88, compactHeight: 64 }
    : { defaultHeight: 72, compactHeight: 60 };
}

test('adapta altura, escudo, superfície e histerese ao rolar', async ({
  page
}) => {
  const width = page.viewportSize()?.width ?? 1280;
  const { defaultHeight, compactHeight } = expectedHeights(width);
  await page.goto('/');
  const header = page.locator('.site-header');

  await expect(header).toHaveAttribute('data-state', 'default');
  const top = await readHeader(page);
  expect(top.height).toBeCloseTo(defaultHeight, 0);
  expect(top.background).toBe('rgb(255, 255, 255)');
  expect(top.backdropFilter).toBe('none');
  expect(top.goldOpacity).toBe('0');
  expect(top.goldColor).toBe('rgb(208, 174, 95)');
  expect(top.transition).toContain('0.28s');

  await page.evaluate(() => window.scrollTo(0, 90));
  await expect(header).toHaveAttribute('data-state', 'compact');
  await expect
    .poll(async () => Math.round((await readHeader(page)).height))
    .toBe(compactHeight);
  await page.waitForTimeout(320);
  const compact = await readHeader(page);
  expect(compact.crest).toBeLessThan(top.crest);
  expect(compact.background).toMatch(/rgba\(255, 255, 255, 0\.9/);
  expect(compact.backdropFilter).toContain('blur(');
  expect(compact.shadow).toContain('rgba(43, 17, 20, 0.08)');
  expect(compact.goldOpacity).toBe('0.5');

  await page.evaluate(() => window.scrollTo(0, 50));
  await page.waitForTimeout(60);
  await expect(header).toHaveAttribute('data-state', 'compact');

  await page.evaluate(() => window.scrollTo(0, 10));
  await expect(header).toHaveAttribute('data-state', 'default');
  await expect
    .poll(async () => Math.round((await readHeader(page)).height))
    .toBe(defaultHeight);
});

test('não oscila dentro da faixa de histerese', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('.site-header');

  for (const position of [30, 60, 79, 30]) {
    await page.evaluate((y) => window.scrollTo(0, y), position);
    await page.waitForTimeout(40);
    await expect(header).toHaveAttribute('data-state', 'default');
  }

  await page.evaluate(() => window.scrollTo(0, 85));
  await expect(header).toHaveAttribute('data-state', 'compact');

  for (const position of [79, 60, 30, 79]) {
    await page.evaluate((y) => window.scrollTo(0, y), position);
    await page.waitForTimeout(40);
    await expect(header).toHaveAttribute('data-state', 'compact');
  }

  await page.evaluate(() => window.scrollTo(0, 20));
  await expect(header).toHaveAttribute('data-state', 'default');
});

test('preserva rota ativa, linha dourada, CTA e foco visível', async ({
  page
}) => {
  const width = page.viewportSize()?.width ?? 1280;
  await page.goto('/sobre');
  const header = page.locator('.site-header');
  const cta = header.locator('.site-header__cta');
  await expect(cta).toHaveAttribute('href', '/matriculas');
  if (width >= 360) await expect(cta).toBeVisible();

  if (width >= 1280) {
    const active = header.getByRole('link', { name: 'Sobre', exact: true });
    await expect(active).toHaveAttribute('aria-current', 'page');
    await expect(active).toHaveCSS('color', 'rgb(121, 14, 32)');
    const line = await active.evaluate(
      (element) => getComputedStyle(element, '::after').backgroundColor
    );
    expect(line).toBe('rgb(208, 174, 95)');

    await page.locator('.site-brand').focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(active).toBeFocused();
    await expect(active).toHaveCSS('outline-style', 'solid');
  } else {
    await page
      .getByRole('button', { name: 'Abrir menu de navegação' })
      .press('Enter');
    const mobile = page.getByRole('navigation', { name: 'Navegação Mobile' });
    const active = mobile.getByRole('link', { name: 'Sobre', exact: true });
    await expect(active).toHaveAttribute('aria-current', 'page');
    await expect(active).toHaveCSS('color', 'rgb(121, 14, 32)');
    await expect(
      mobile.getByRole('link', { name: 'Matrículas', exact: true })
    ).toHaveAttribute('href', '/matriculas');
    await page.keyboard.press('Escape');
  }
});

test('menu mobile suspende o estado e devolve o foco', async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  test.skip(width >= 1280, 'menu mobile indisponível no desktop amplo');
  const { compactHeight } = expectedHeights(width);

  await page.goto('/');
  const header = page.locator('.site-header');
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveAttribute('data-state', 'compact');

  const trigger = page.getByRole('button', {
    name: 'Abrir menu de navegação'
  });
  await trigger.press('Enter');
  const menu = page.getByRole('navigation', { name: 'Navegação Mobile' });
  await expect(menu).toBeVisible();
  await expect(header).toHaveAttribute('data-state', 'compact');
  await expect(page.locator('.site-mobile__link').first()).toBeFocused();
  await page.waitForTimeout(250);

  const top = await page.locator('#mobile-menu').evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return Math.round(rect.top);
  });
  expect(top).toBeCloseTo(compactHeight, 0);

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(header).toHaveAttribute('data-state', 'compact');

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveAttribute('data-state', 'default');
});

test('âncoras e voltar ao topo não ficam sob o cabeçalho', async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  const { defaultHeight } = expectedHeights(width);

  await page.goto('/matriculas#localizacao');
  const target = page.locator('#localizacao');
  await expect(target).toBeInViewport();
  const geometry = await page.evaluate(() => {
    const header = document
      .querySelector('.site-header')!
      .getBoundingClientRect();
    const section = document
      .getElementById('localizacao')!
      .getBoundingClientRect();
    return { headerBottom: header.bottom, sectionTop: section.top };
  });
  expect(geometry.sectionTop).toBeGreaterThanOrEqual(geometry.headerBottom - 1);

  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight)
  );
  const backToTop = page.getByRole('button', { name: 'Voltar ao topo' });
  await expect(backToTop).toBeEnabled();
  await backToTop.click();
  await expect
    .poll(async () => page.evaluate(() => Math.round(window.scrollY)), {
      timeout: 5000
    })
    .toBe(0);
  await expect(page.locator('.site-header')).toHaveAttribute(
    'data-state',
    'default'
  );
  await expect
    .poll(async () =>
      Math.round(
        await page.evaluate(
          () =>
            document.querySelector('.site-header')!.getBoundingClientRect()
              .height
        )
      )
    )
    .toBe(defaultHeight);
});

test('sem IntersectionObserver mantém o estado padrão e a navegação', async ({
  page
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'IntersectionObserver', {
      value: undefined,
      configurable: true
    });
  });
  await page.goto('/sobre');
  const header = page.locator('.site-header');
  await expect(header).toHaveAttribute('data-state', 'default');
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(100);
  await expect(header).toHaveAttribute('data-state', 'default');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.locator('.site-header__cta')).toHaveAttribute(
    'href',
    '/matriculas'
  );
  expect(errors).toEqual([]);
});

test.describe('movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' });

  test('troca de estado sem animação', async ({ page }) => {
    const width = page.viewportSize()?.width ?? 1280;
    const { compactHeight } = expectedHeights(width);
    await page.goto('/');
    const header = page.locator('.site-header');
    await page.evaluate(() => window.scrollTo(0, 300));
    await expect(header).toHaveAttribute('data-state', 'compact');
    await expect
      .poll(async () => Math.round((await readHeader(page)).height), {
        timeout: 400
      })
      .toBe(compactHeight);
    const compact = await readHeader(page);
    expect(parseFloat(compact.transition)).toBeLessThan(0.05);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveAttribute('data-state', 'default');
  });
});

test('Scroll Reveal não prepara nem anima o cabeçalho e não há overflow', async ({
  page
}) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 320, height: 568 });

  for (const route of ['/', '/sobre', '/noticias', '/galeria', '/matriculas']) {
    await page.goto(route);
    const header = page.locator('.site-header');
    await expect(header).toBeVisible();
    expect(
      await header.evaluate(
        (element) =>
          element.hasAttribute('data-reveal') ||
          element.hasAttribute('data-reveal-state')
      )
    ).toBe(false);
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect(header).toHaveAttribute('data-state', 'compact');
    await expect(header).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      )
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mantém marca, destinos e CTA no HTML inicial', async ({ page }) => {
    const width = page.viewportSize()?.width ?? 1280;
    await page.goto('/');
    await expect(page.locator('.site-header')).toHaveAttribute(
      'data-state',
      'default'
    );
    await expect(
      page.getByRole('link', { name: 'Página inicial' })
    ).toBeVisible();
    if (width >= 1280) {
      await expect(
        page
          .getByRole('navigation', { name: 'Navegação Principal' })
          .getByRole('link', { name: 'Sobre', exact: true })
      ).toBeVisible();
    }
    if (width >= 360) {
      await expect(page.locator('.site-header__cta')).toBeVisible();
    }
    await expect(
      page
        .getByRole('contentinfo')
        .getByRole('navigation', { name: 'Navegação', exact: true })
        .getByRole('link', { name: 'Galeria', exact: true })
    ).toBeVisible();
  });
});
