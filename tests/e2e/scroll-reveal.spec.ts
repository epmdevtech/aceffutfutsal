import { expect, test, type Page } from '@playwright/test';

const introduction =
  'section[aria-labelledby="home-institutional-title"] [data-reveal="fade-up"]';
const photo = '[data-reveal="image-mask"]';
const line = '.hero__geometry [data-reveal="line"]';
const poles =
  'section[aria-labelledby="home-locations-title"] [data-reveal-item]';
const pilot = [introduction, photo, line, poles].join(',');
const state = 'data-reveal-state';
const desktop = 'Desktop Standard (1366px)';
const mobile = 'Mobile Modern (390px)';

declare global {
  interface Window {
    revealStarts: { name: string; delay: string }[];
    revealObservers: Set<Element>[];
  }
}

async function instrument(page: Page) {
  await page.addInitScript((pilotSelector) => {
    window.revealStarts = [];
    window.revealObservers = [];
    document.addEventListener('animationstart', (event) => {
      if (
        event.animationName.startsWith('aceff-reveal-') &&
        event.target instanceof Element &&
        event.target.matches(pilotSelector)
      ) {
        window.revealStarts.push({
          name: event.animationName,
          delay: getComputedStyle(event.target).animationDelay
        });
      }
    });
    const NativeObserver = IntersectionObserver;
    window.IntersectionObserver = class extends NativeObserver {
      private targets = new Set<Element>();

      override observe(target: Element) {
        if (target.matches('[data-reveal], [data-reveal-item]')) {
          if (!window.revealObservers.includes(this.targets)) {
            window.revealObservers.push(this.targets);
          }
          this.targets.add(target);
        }
        super.observe(target);
      }

      override unobserve(target: Element) {
        this.targets.delete(target);
        super.unobserve(target);
      }

      override disconnect() {
        this.targets.clear();
        super.disconnect();
      }
    };
  }, pilot);
}

function revealStats(page: Page) {
  return page.evaluate(() => ({
    starts: window.revealStarts,
    observed: window.revealObservers.map((targets) => targets.size)
  }));
}

async function navigateSpa(page: Page, target: string) {
  await page.evaluate((url) => {
    window.history.pushState({}, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }, target);
}

async function scrollTo(page: Page, selector: string, inset = 110) {
  await page
    .locator(selector)
    .first()
    .evaluate((target, inset) => {
      window.scrollTo({
        top: target.getBoundingClientRect().top + scrollY - inset,
        behavior: 'instant'
      });
    }, inset);
}

test('mantém a abertura, a foto e os links disponíveis com o script atrasado', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  let resume!: () => void;
  const scriptReady = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route('**/assets/*.js', async (route) => {
    await scriptReady;
    await route.continue();
  });
  try {
    await page.goto('/', { waitUntil: 'commit' });
    await expect(page.locator('#hero h1')).toBeVisible();
    const image = page.locator('.hero__image');
    await expect(image).toHaveAttribute('fetchpriority', 'high');
    await expect(image).toHaveAttribute(
      'srcset',
      /hero-champion-800.webp 800w/
    );
    await expect(image).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero__cta')).toHaveAttribute(
      'href',
      '/matriculas'
    );
    await expect(
      page.getByRole('link', { name: 'Conheça a Aceffut' })
    ).toHaveAttribute('href', '/sobre');
    await expect(page.locator(`[${state}]`)).toHaveCount(0);
  } finally {
    resume();
  }
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
});

test('revela o texto, a foto e os polos uma vez e mantém as ações', async ({
  page
}, testInfo) => {
  test.skip(![desktop, mobile].includes(testInfo.project.name));
  const wide = testInfo.project.name === desktop;
  await instrument(page);
  await page.goto('/');
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  await expect(page.locator(photo)).toHaveAttribute(state, 'prepared');
  if (wide) {
    await expect
      .poll(async () => (await revealStats(page)).starts)
      .toContainEqual({
        name: 'aceff-reveal-line',
        delay: '0s'
      });
  } else {
    await expect(page.locator(line)).not.toHaveAttribute(state);
    expect((await revealStats(page)).starts).toEqual([]);
  }
  await expect(page.locator('.hero__cta')).toBeEnabled();
  expect((await revealStats(page)).observed).toEqual([expect.any(Number)]);
  expect((await revealStats(page)).observed[0]).toBeGreaterThan(4);

  await scrollTo(page, 'section[aria-labelledby="home-institutional-title"]');
  await expect
    .poll(async () => (await revealStats(page)).starts)
    .toContainEqual({
      name: wide ? 'aceff-reveal-mask' : 'aceff-reveal-in',
      delay: '0s'
    });
  await expect(page.locator(introduction)).not.toHaveAttribute(state);
  await expect(page.locator(photo)).toHaveCSS('clip-path', 'none');
  await expect(
    page.getByRole('link', { name: 'Conheça a Aceffut' })
  ).toBeEnabled();

  await scrollTo(page, 'section[aria-labelledby="home-locations-title"]');
  await expect
    .poll(async () =>
      (await revealStats(page)).starts
        .filter(({ name }) => name === 'aceff-reveal-up')
        .map(({ delay }) => delay)
    )
    .toEqual(['0s', '0s', wide ? '0.08s' : '0.06s']);
  await expect(page.locator(`${poles}[${state}]`)).toHaveCount(0);
  await expect(
    page.getByRole('link', { name: 'Saiba como se matricular' })
  ).toHaveAttribute('href', '/matriculas');
  const complete = await revealStats(page);
  await expect(page.locator(`:is(${pilot})[${state}]`)).toHaveCount(0);

  const back = page.getByRole('button', { name: 'Voltar ao topo' });
  await back.click();
  await expect(page.locator('.site-brand')).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await scrollTo(page, introduction);
  await scrollTo(page, poles);
  expect((await revealStats(page)).starts).toEqual(complete.starts);
});

test('um polo que chega sozinho entra sem o atraso do grupo', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await instrument(page);
  await page.goto('/');
  const first = page.locator(poles).first();
  const second = page.locator(poles).last();
  await expect(first).toHaveAttribute(state, 'prepared');
  await scrollTo(page, poles, await page.evaluate(() => innerHeight - 8));
  await expect(first).not.toHaveAttribute(state);
  await expect(second).toHaveAttribute(state, 'prepared');
  await scrollTo(page, 'section[aria-labelledby="home-locations-title"]');
  await expect(second).not.toHaveAttribute(state);
  const delays = (await revealStats(page)).starts.map(({ delay }) => delay);
  expect(delays).toEqual(['0s', '0s']);
});

test('fecha a entrada por foco e fragmento sem atraso e conserva links operáveis', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.goto('/');
  const title = page.locator('#home-institutional-title');
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  await title.evaluate((target) => {
    target.setAttribute('tabindex', '-1');
    (target as HTMLElement).focus({ preventScroll: true });
  });
  await expect(title).toBeFocused();
  await expect(page.locator(introduction)).toHaveCSS('opacity', '1');
  await expect(page.locator(introduction)).not.toHaveAttribute(state);
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Conheça a Aceffut' })
  ).toBeFocused();

  await page.goto('/');
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  await navigateSpa(page, '/#home-institutional-title');
  await expect(page.locator(introduction)).not.toHaveAttribute(state);
  await expect(title).toBeInViewport();
  await page.goto('/#home-institutional-title');
  await expect(title).toBeInViewport();
  await expect(page.locator(introduction)).not.toHaveAttribute(state);
});

test('conclui o ancestral da âncora durante o evento nativo de fragmento', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.goto('/');
  const target = page.locator(introduction);
  await expect(target).toHaveAttribute(state, 'prepared');
  const stateDuringHashChange = await target.evaluate((element) => {
    const oldURL = window.location.href;
    window.history.replaceState(
      window.history.state,
      '',
      '#home-institutional-title'
    );
    window.dispatchEvent(
      new HashChangeEvent('hashchange', {
        oldURL,
        newURL: window.location.href
      })
    );
    return element.getAttribute('data-reveal-state');
  });
  expect(stateDuringHashChange).toBeNull();
  await expect(target).toHaveCSS('opacity', '1');
});

for (const api of ['matchMedia', 'AbortController'] as const) {
  test(`mantém a Home em repouso se faltar ${api}`, async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== mobile);
    await page.addInitScript((name) => {
      Object.defineProperty(window, name, { value: undefined });
    }, api);
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));
    await page.goto('/');
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator(introduction)).toHaveCSS('opacity', '1');
    await expect(page.locator(`[${state}]`)).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test('a preferência de movimento volta ao repouso sem preparar de novo', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  await instrument(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator(introduction)).toHaveCSS('opacity', '1');
  expect(await revealStats(page)).toEqual({ starts: [], observed: [] });

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  await scrollTo(page, introduction);
  await expect
    .poll(async () =>
      (await revealStats(page)).starts.some(
        ({ name }) => name === 'aceff-reveal-up'
      )
    )
    .toBe(true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator(`[${state}]`)).toHaveCount(0);
  await expect(page.locator(photo)).toHaveCSS('clip-path', 'none');
  expect((await revealStats(page)).observed).toEqual([0]);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await scrollTo(page, poles);
  await expect(page.locator(poles).last()).toHaveCSS('opacity', '1');
  await expect(page.locator(`[${state}]`)).toHaveCount(0);
});

test('limpa a raiz substituída e não observa páginas sem alvos', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  await instrument(page);
  await page.goto('/');
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  const initialTargets = (await revealStats(page)).observed[0];
  await navigateSpa(page, '/rota-inexistente');
  await expect(page.locator('main h1')).toHaveText('Página não encontrada', {
    ignoreCase: true
  });
  await expect
    .poll(async () => (await revealStats(page)).observed)
    .toEqual([0]);
  await page.goBack();
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  expect((await revealStats(page)).observed).toEqual([0, initialTargets]);
  await page.goForward();
  await expect(page.locator('main h1')).toHaveText('Página não encontrada', {
    ignoreCase: true
  });
  await expect
    .poll(async () => (await revealStats(page)).observed)
    .toEqual([0, 0]);
});

for (const mode of [
  'absent',
  'registration error',
  'no measurement'
] as const) {
  test(`preserva Home e Matrículas em falha de observação: ${mode}`, async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== mobile);
    await page.addInitScript((mode) => {
      if (mode === 'registration error') {
        const NativeObserver = IntersectionObserver;
        window.IntersectionObserver = class extends NativeObserver {
          override observe(target: Element) {
            if (
              target.matches(
                '[data-reveal="image-mask"], .back-to-top-sentinel, #aceff-location-map'
              )
            ) {
              throw new Error('Falha de registro simulada');
            }
            super.observe(target);
          }
        };
        return;
      }
      Object.defineProperty(window, 'IntersectionObserver', {
        value: undefined
      });
      if (mode === 'no measurement') {
        Object.defineProperty(window, 'ResizeObserver', { value: undefined });
      }
    }, mode);
    await page.route('https://tile.openstreetmap.org/**', (route) =>
      route.fulfill({ status: 204 })
    );
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));
    await page.goto('/');
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator(introduction)).toHaveCSS('opacity', '1');
    await expect(page.locator(`[${state}]`)).toHaveCount(0);
    await expect(page.locator('.hero__cta')).toHaveAttribute(
      'href',
      '/matriculas'
    );
    await page.goto('/matriculas#localizacao');
    await expect(page.locator('main h1')).toHaveText('Matrículas');
    await expect(page.getByRole('link', { name: /Traçar rota/ })).toHaveCount(
      2
    );
    await expect(page.locator('.back-to-top')).toBeDisabled();
    if (mode === 'no measurement') {
      await expect(
        page.getByRole('button', { name: 'Aproximar mapa' })
      ).toBeDisabled();
    } else {
      await expect(
        page.getByRole('button', { name: 'Aproximar mapa' })
      ).toBeEnabled();
    }
    expect(errors).toEqual([]);
  });
}

for (const mode of [
  'construtor',
  'registro direto',
  'registro tardio'
] as const) {
  test(`preserva endereço e rotas quando a medição do mapa falha: ${mode}`, async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== mobile);
    await page.addInitScript((mode) => {
      if (mode !== 'registro tardio') {
        Object.defineProperty(window, 'IntersectionObserver', {
          value: undefined
        });
      }
      const NativeObserver = ResizeObserver;
      const fail = () => {
        document.documentElement.dataset.resizeFailure = mode;
        throw new Error('Falha de medição simulada');
      };
      window.ResizeObserver = class extends NativeObserver {
        constructor(callback: ResizeObserverCallback) {
          super(callback);
          if (mode === 'construtor') fail();
        }

        override observe(target: Element, options?: ResizeObserverOptions) {
          if (target.id === 'aceff-location-map') fail();
          super.observe(target, options);
        }
      };
    }, mode);
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));
    await page.goto('/matriculas#localizacao');
    if (mode === 'registro tardio') {
      await page.locator('#aceff-location-map').scrollIntoViewIfNeeded();
    }
    await expect(page.locator('html')).toHaveAttribute(
      'data-resize-failure',
      mode
    );
    await expect(page.locator('main h1')).toHaveText('Matrículas');
    await expect(page.locator('#localizacao address')).toHaveCount(2);
    await expect(page.getByRole('link', { name: /Traçar rota/ })).toHaveCount(
      2
    );
    await expect(
      page.getByRole('button', { name: 'Aproximar mapa' })
    ).toBeDisabled();
    expect(errors).toEqual([]);
  });
}

test('uma falha durante a entrada conclui os alvos ainda preparados', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.addInitScript(() => {
    const NativeObserver = IntersectionObserver;
    window.IntersectionObserver = class extends NativeObserver {
      override unobserve(target: Element) {
        if (target.matches('[data-reveal="fade-up"]')) {
          throw new Error('Falha de liberação simulada');
        }
        super.unobserve(target);
      }
    };
  });
  await page.goto('/');
  await expect(page.locator(introduction)).toHaveAttribute(state, 'prepared');
  await scrollTo(page, introduction);
  await expect(page.locator(`main [${state}]`)).toHaveCount(0);
  await expect(page.locator(poles).first()).toHaveCSS('opacity', '1');
});
