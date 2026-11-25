import { expect, test } from '@playwright/test';

const prototype = process.env.ACEFF_PROTOTYPE === '1';
const article = '/noticias/metodologia-iniciacao-ao-rendimento';
const oldName = /\b(?:acceffutsal|acceff|aceffutsal|aceff(?:\s+futsal)?)\b/i;

test('padroniza o nome visível e os metadados e preserva o Instagram oficial', async ({
  page
}) => {
  for (const route of [
    '/',
    '/noticias',
    article,
    ...(prototype ? ['/galeria'] : [])
  ]) {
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

test('exibe perfis demonstrativos no carrossel e permite navegar a partir do menu', async ({
  page
}) => {
  test.skip(!prototype, 'Perfis demonstrativos somente no protótipo');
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
