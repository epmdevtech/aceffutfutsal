import { expect, test } from '@playwright/test';

const article = '/noticias/metodologia-iniciacao-ao-rendimento';
const oldName = /\b(?:acceffutsal|acceff|aceffutsal|aceff(?:\s+futsal)?)\b/i;
const demoContent =
  /Helena Vale|Os perfis e retratos são fictícios|Perfis demonstrativos|team-demo\//;
const prototype = process.env.ACEFF_PROTOTYPE === '1';

test('padroniza o nome visível e os metadados e preserva o Instagram oficial', async ({
  page
}) => {
  for (const route of ['/', '/noticias', article, '/galeria']) {
    await page.goto(route);
    await expect(page.locator('.site-brand__name')).toHaveText('Aceffut');
    await expect(page).toHaveTitle(/Aceffut/);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
      'content',
      'Aceffut'
    );
    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const structuredData = JSON.parse(json ?? '{}');
    expect(structuredData.publisher?.name ?? structuredData.name).toBe(
      'Aceffut'
    );
    const labels = await page.evaluate(() => [
      document.body.innerText,
      ...Array.from(document.querySelectorAll('[alt], [aria-label]')).flatMap(
        (element) =>
          ['alt', 'aria-label'].map(
            (attribute) => element.getAttribute(attribute) ?? ''
          )
      ),
      ...Array.from(
        document.querySelectorAll(
          'meta[name="description"], meta[property^="og:"]'
        )
      ).map((element) => element.getAttribute('content') ?? '')
    ]);
    expect(labels.some((label) => oldName.test(label))).toBe(false);
    await expect(
      page
        .getByRole('contentinfo')
        .getByRole('link', { name: /@aceffutfutsal/i })
    ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: /EPM DevTech/ })
    ).toHaveAttribute('href', 'https://epmdevtech.com.br/');
  }
});

test('omite perfis demonstrativos, atalhos e retratos do pacote público', async ({
  page,
  request
}) => {
  test.skip(
    prototype ||
      process.env.ACEFF_GALLERY_DEMO === '1' ||
      process.env.ACEFF_SPONSOR_DEMO === '1',
    'Verificação do build padrão'
  );
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Mais', exact: true });
  if (await menu.isVisible()) await menu.click();
  else
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
  await expect(
    page.getByRole('link', { name: 'Equipe', exact: true })
  ).toHaveCount(0);
  await expect(page.locator('#equipe, [href$="#equipe"]')).toHaveCount(0);

  const html = await (await request.get('/')).text();
  expect(html).not.toMatch(/id="equipe"|#equipe/);
  expect(html).not.toMatch(demoContent);
  const modules = await page
    .locator('script[type="module"][src]')
    .evaluateAll((scripts) =>
      scripts.map((script) => (script as HTMLScriptElement).src)
    );
  expect(modules.length).toBeGreaterThan(0);
  for (const url of modules) {
    const response = await request.get(url);
    expect(response.ok()).toBe(true);
    expect(await response.text()).not.toMatch(demoContent);
  }

  for (const id of [
    '01',
    '02',
    '03',
    '04',
    '05',
    '06',
    '07',
    '08',
    '09',
    '10'
  ]) {
    expect((await request.get(`/images/team-demo/${id}.webp`)).status()).toBe(
      404
    );
  }
});

test('exibe perfis demonstrativos no carrossel e permite navegar a partir do menu @prototype', async ({
  request,
  page
}) => {
  test.skip(!prototype, 'Verificação da prévia combinada');
  const html = await (await request.get('/')).text();
  expect(html).toContain('id="equipe"');
  expect(html).toContain('Os perfis e retratos são fictícios');
  expect(html).toContain('/images/team-demo/01.webp');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const team = page.getByRole('region', {
    name: 'Quem faz a formação acontecer.'
  });
  const menu = page.getByRole('button', { name: 'Mais', exact: true });
  if (await menu.isVisible()) await menu.click();
  else
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
  const teamLink = page
    .getByRole('banner')
    .getByRole('link', { name: 'Equipe', exact: true });
  await expect(teamLink).toHaveAttribute('href', '#equipe');
  await teamLink.click();
  await expect(page).toHaveURL(/#equipe$/);
  await expect(team).toBeInViewport();
  await expect(
    team.getByText(/Os perfis e retratos são fictícios/)
  ).toBeVisible();
  const order = await team.evaluate((element) => [
    element.previousElementSibling?.classList.contains('aceff-methodology'),
    element.nextElementSibling?.id
  ]);
  expect(order).toEqual([true, 'galeria']);

  const track = team.getByRole('list', { name: 'Perfis demonstrativos' });
  const portraits = track.locator('img');
  await expect(portraits).toHaveCount(10);
  const loaded = await portraits.evaluateAll(async (images) => {
    return Promise.all(
      images.map(async (item) => {
        const image = item as HTMLImageElement;
        image.loading = 'eager';
        await image.decode();
        return {
          src: new URL(image.currentSrc).pathname,
          width: image.naturalWidth,
          height: image.naturalHeight
        };
      })
    );
  });
  expect(new Set(loaded.map(({ src }) => src)).size).toBe(10);
  for (const { src, width, height } of loaded) {
    expect(src).toMatch(/^\/images\/team-demo\/\d{2}\.webp$/);
    expect(width / height).toBe(3 / 4);
  }

  const width = page.viewportSize()!.width;
  const visible = width >= 1024 ? 4 : width >= 768 ? 2 : 1;
  const status = team.getByRole('status');
  await expect(status).toHaveText(`Perfis 1 a ${visible} de 10.`);
  const previous = team.getByRole('button', { name: 'Perfil anterior' });
  const next = team.getByRole('button', { name: 'Próximo perfil' });
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(status).toHaveText(`Perfis 2 a ${visible + 1} de 10.`);
  await track.focus();
  await page.keyboard.press('End');
  await expect(status).toHaveText(`Perfis ${11 - visible} a 10 de 10.`);
  await expect(next).toBeDisabled();
  await page.keyboard.press('ArrowLeft');
  await expect(status).toHaveText(`Perfis ${10 - visible} a 9 de 10.`);
  await page.keyboard.press('Home');
  await expect(status).toHaveText(`Perfis 1 a ${visible} de 10.`);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  ).toBe(false);
  await expect(
    page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'Equipe', exact: true })
  ).toHaveAttribute('href', '/#equipe');
});
