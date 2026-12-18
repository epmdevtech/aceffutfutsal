import { expect, test, type Page } from '@playwright/test';

const mobile = 'Mobile Modern (390px)';
const desktop = 'Desktop Standard (1366px)';
const storageKey = 'aceffut:brand-intro:v1';
const preloader = '.brand-preloader';

async function preparePage(
  page: Page,
  testInfo: { project: { name: string } }
) {
  test.skip(![mobile, desktop].includes(testInfo.project.name));
  if (testInfo.project.name === desktop) {
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  await page.route('https://*.tile.openstreetmap.org/**', (route) =>
    route.abort()
  );
}

async function waitForIntroEnd(page: Page) {
  await expect(page.locator(preloader)).toHaveCount(0, { timeout: 5000 });
  await expect(page.locator('html')).not.toHaveAttribute(
    'data-brand-intro',
    'running'
  );
}

test.describe('Abertura institucional da Home', () => {
  test('executa uma vez na primeira visita e remove o overlay em até 3 s', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(1);
    const duration = await page
      .locator(`${preloader}__curtain`)
      .evaluate((element) => getComputedStyle(element).animationDuration);
    expect(duration).toBe('3s');
    await expect(page.locator(preloader)).toHaveClass(/brand-preloader/);
    await expect(page.locator(`${preloader}__stroke--a`)).toHaveCount(1);
    await expect(page.locator(`${preloader}__stroke--b`)).toHaveCount(1);
    await waitForIntroEnd(page);
    expect(
      await page.evaluate((key) => sessionStorage.getItem(key), storageKey)
    ).toBe('1');
    await expect(page.locator('#hero h1')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('cobre a Home antes do bundle carregar, sem exibir a Hero', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    let resume!: () => void;
    const gate = new Promise<void>((resolve) => {
      resume = resolve;
    });
    await page.route('**/assets/*.js', async (route) => {
      await gate;
      await route.continue();
    });
    try {
      await page.goto('/', { waitUntil: 'commit' });
      await expect(page.locator('html')).toHaveClass(/brand-intro-pending/);
      await page.waitForSelector('body');
      const cover = await page.evaluate(() => {
        const style = getComputedStyle(document.body, '::before');
        return {
          background: style.backgroundColor,
          position: style.position,
          zIndex: style.zIndex
        };
      });
      expect(cover).toEqual({
        background: 'rgb(66, 6, 9)',
        position: 'fixed',
        zIndex: '101'
      });
    } finally {
      resume();
    }
    await expect(page.locator(preloader)).toHaveCount(1);
    await waitForIntroEnd(page);
    await expect(page.locator('html')).not.toHaveClass(/brand-intro-pending/);
  });

  test('não repete no reload nem no retorno à Home', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    await page.goto('/');
    await waitForIntroEnd(page);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(0);
    await expect(page.locator('#hero h1')).toBeVisible();
    await page.goto('/sobre');
    await expect(page.locator(preloader)).toHaveCount(0);
    await page
      .getByRole('banner')
      .getByRole('link', { name: /^Aceffut Toledo/i })
      .click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(preloader)).toHaveCount(0);
  });

  test('não executa em rotas internas nem em acesso por âncora', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    await page.goto('/sobre');
    await expect(page.locator(preloader)).toHaveCount(0);
    expect(
      await page.evaluate((key) => sessionStorage.getItem(key), storageKey)
    ).toBeNull();
    await page.goto('/#galeria');
    await expect(page.locator(preloader)).toHaveCount(0);
    await expect(page.locator('#galeria')).toBeVisible();
  });

  test('interrompe por Escape, teclado e rolagem', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(page.locator(preloader)).toHaveCount(0, { timeout: 800 });

    await page.goto('/');
    await page.evaluate(() => sessionStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(page.locator(preloader)).toHaveCount(0, { timeout: 800 });

    await page.evaluate(() => sessionStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(1);
    await page.mouse.wheel(0, 120);
    await expect(page.locator(preloader)).toHaveCount(0, { timeout: 800 });
  });

  test('falha do escudo não bloqueia a página e timeout remove o overlay', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    await page.route('**/images/brand/aceff-crest-v2.webp', (route) =>
      route.abort()
    );
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await waitForIntroEnd(page);
    await expect(page.locator('#hero h1')).toBeVisible();
    await expect(page.locator(preloader)).toHaveCount(0);

    const fresh = await page.context().newPage();
    await preparePage(fresh, testInfo);
    await fresh.addInitScript(() => {
      const inject = () => {
        const style = document.createElement('style');
        style.textContent = `.brand-preloader__curtain{animation:none !important}`;
        document.head?.appendChild(style);
      };
      if (document.head) inject();
      else document.addEventListener('DOMContentLoaded', inject);
    });
    await fresh.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(fresh.locator(preloader)).toHaveCount(1);
    await expect(fresh.locator(preloader)).toHaveCount(0, { timeout: 5000 });
    await expect(fresh.locator('#hero h1')).toBeVisible();
    await fresh.close();
  });

  test('mantém Header, Hero e Scroll Reveal funcionais sem overflow', async ({
    page
  }, testInfo) => {
    await preparePage(page, testInfo);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await waitForIntroEnd(page);
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.locator('#hero h1')).toHaveCSS('opacity', '1');
    const intro = page.locator(
      'section[aria-labelledby="home-institutional-title"] [data-reveal="fade-up"]'
    );
    await expect(intro).toHaveAttribute('data-reveal-state', 'prepared');
    await intro.scrollIntoViewIfNeeded();
    await expect(intro).not.toHaveAttribute('data-reveal-state');
    await page.evaluate(() =>
      window.scrollTo({ top: 300, behavior: 'instant' })
    );
    await expect(page.getByRole('banner')).toHaveAttribute(
      'data-state',
      'compact'
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
});

test.describe('Abertura com movimento reduzido e sem JavaScript', () => {
  test('não executa com prefers-reduced-motion', async ({
    browser
  }, testInfo) => {
    test.skip(![mobile, desktop].includes(testInfo.project.name));
    const context = await browser.newContext({
      reducedMotion: 'reduce',
      viewport:
        testInfo.project.name === desktop
          ? { width: 1440, height: 900 }
          : { width: 390, height: 844 }
    });
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(preloader)).toHaveCount(0);
    await expect(page.locator('#hero h1')).toBeVisible();
    expect(
      await page.evaluate((key) => sessionStorage.getItem(key), storageKey)
    ).toBeNull();
    await context.close();
  });

  test('mantém a Home acessível sem JavaScript', async ({
    browser
  }, testInfo) => {
    test.skip(![mobile, desktop].includes(testInfo.project.name));
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport:
        testInfo.project.name === desktop
          ? { width: 1440, height: 900 }
          : { width: 390, height: 844 }
    });
    const page = await context.newPage();
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('#hero h1')).toBeVisible();
    await expect(page.locator('.hero__cta')).toBeVisible();
    await expect(page.locator(preloader)).toHaveCount(0);
    await context.close();
  });
});
