import { expect, test } from '@playwright/test';

const titles = [
  'Formação integral',
  'Integração familiar',
  'Esporte e comunidade'
];
const descriptions = [
  'A prática do futsal reúne fundamentos do jogo, respeito às regras e convivência em equipe.',
  'Pais e responsáveis fazem parte da formação e podem acompanhar as atividades dos atletas.',
  'O futsal aproxima atletas, famílias e a comunidade esportiva de Toledo.'
];

test('apresenta os pilares em ordem e preserva os percursos de Sobre', async ({
  page,
  browser,
  baseURL
}) => {
  const response = await page.goto('/sobre#pilares');
  expect(response?.status()).toBe(200);
  const pillars = page.getByRole('region', { name: 'Pilares da Aceffut' });
  await expect(pillars.getByRole('heading', { level: 2 })).toHaveText(
    'Pilares da Aceffut'
  );
  for (const title of titles) {
    await expect(
      pillars.getByRole('heading', { level: 3, name: title, exact: true })
    ).toBeVisible();
  }
  const photos = [
    '/images/institutional/treino-quadra.webp',
    '/images/institutional/familia-aceffut.webp',
    '/images/championships/conquista-trofeu.webp'
  ];
  const captions = [
    'Treinamento e instrução técnica no ginásio.',
    'Pais, responsáveis e atletas reunidos na quadra.',
    'Atletas da Aceffut erguem o troféu.'
  ];
  await expect(pillars.locator('li p')).toHaveText(descriptions);
  const buttons = pillars.getByRole('button');
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'true');
  let aspectRatio: number | undefined;
  for (const [index, button] of (await buttons.all()).entries()) {
    const panel = pillars.locator(
      `#${await button.getAttribute('aria-controls')}`
    );
    await button.focus();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(button).toBeFocused();
    await expect(pillars.locator('button[aria-expanded="true"]')).toHaveCount(
      1
    );
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.getByText(descriptions[index])).toBeVisible();
    const photo = panel.getByRole('img');
    await expect(photo).toHaveAttribute('src', photos[index]);
    await expect(panel.locator('figcaption')).toHaveText(captions[index]);
    if ((page.viewportSize()?.width ?? 0) >= 1024) {
      const box = (await photo.boundingBox())!;
      const buttonBox = (await button.boundingBox())!;
      expect(box.x).toBeGreaterThan(buttonBox.x + buttonBox.width);
      if (aspectRatio !== undefined)
        expect(box.width / box.height).toBeCloseTo(aspectRatio);
      aspectRatio = box.width / box.height;
    } else {
      await expect
        .poll(async () => {
          const photoBox = await photo.boundingBox();
          const controlBox = await button.boundingBox();
          return photoBox && controlBox
            ? photoBox.y - (controlBox.y + controlBox.height)
            : 0;
        })
        .toBeGreaterThan(0);
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reducedDuration = await pillars
    .locator('.aceff-about__pillar-expand')
    .first()
    .evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).transitionDuration)
    );
  expect(reducedDuration).toBeLessThan(0.001);
  await buttons.first().focus();
  await page.keyboard.press('Space');
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'true');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
  await expect(page.locator('#historia + #pilares')).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'Conheça a formação' })
  ).toHaveAttribute('href', '/formacao');
  for (const [label, destination] of [
    ['Notícias', '/noticias'],
    ['Galeria', '/galeria']
  ]) {
    await expect(
      page
        .getByRole('contentinfo')
        .getByRole('link', { name: label, exact: true })
    ).toHaveAttribute('href', destination);
  }

  const noScript = await browser.newContext({
    baseURL,
    javaScriptEnabled: false
  });
  try {
    const staticPage = await noScript.newPage();
    await staticPage.goto('/sobre');
    const staticPillars = staticPage.getByRole('region', {
      name: 'Pilares da Aceffut'
    });
    for (const [index, description] of descriptions.entries()) {
      await expect(
        staticPillars.getByRole('heading', {
          level: 3,
          name: titles[index],
          exact: true
        })
      ).toBeVisible();
      await expect(staticPillars.getByText(description)).toBeVisible();
      await expect(staticPillars.getByRole('img').nth(index)).toHaveAttribute(
        'src',
        photos[index]
      );
      await expect(staticPillars.getByRole('img').nth(index)).toBeVisible();
    }
  } finally {
    await noScript.close();
  }
});
