import { Page } from '@playwright/test';
import { test, expect } from './test-fixtures';

import commonMocks from './mocks/common.mocks.json' with { type: 'json' };
import { getFixtureData, setupCommonTest } from './test-tools';

const CONTENT_URL = 'https://konfo-content.untuvaopintopolku.fi';
const TUTU_OPAS_PATH = '1763640000000/fi/tutkintojenTunnustamisenPalveluopas.json';

const mockTutuOpasContentful = async (page: Page) => {
  const manifest = commonMocks.find((mock) => mock.url === `${CONTENT_URL}/manifest.json`)
    ?.response.body;

  await page.route(`${CONTENT_URL}/manifest.json`, (route) =>
    route.fulfill({
      json: {
        ...manifest,
        tutkintojenTunnustamisenPalveluopas: { fi: TUTU_OPAS_PATH },
      },
    })
  );

  const opasJson = await getFixtureData('tutu-opas.json');

  await page.route(`${CONTENT_URL}/${TUTU_OPAS_PATH}`, (route) =>
    route.fulfill({
      json: [
        {
          id: 'tutu-palveluopas-test',
          type: 'tutkintojenTunnustamisenPalveluopas',
          nimi: 'Tutkintojen tunnustamisen palveluopas',
          opasJson,
        },
      ],
    })
  );
};

test.describe('Tutkintojen tunnustamisen palveluopas', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
    await mockTutuOpasContentful(page);
    await page.goto(
      '/konfo/fi/tutkintojen-tunnustaminen/tutkintojen-tunnustamisen-palveluopas'
    );
  });

  test('Should be able to start wizard, follow a path to information view and get to konfo', async ({
    page,
  }) => {
    await expect(
      page.getByRole('heading', { name: 'Tutkintojen tunnustamisen palveluopas' })
    ).toBeVisible();
    const startButton = page.getByRole('button', { name: 'Aloita' });
    await startButton.click();
    await expect(
      page.getByRole('heading', { name: 'Mitä haluat tehdä Suomessa?' })
    ).toBeVisible();
    const studyButton = page.getByRole('button', { name: 'Haluan opiskella' });
    await studyButton.click();
    await expect(
      page.getByRole('heading', { name: 'Mitä haluat opiskella?' })
    ).toBeVisible();
    const degreeButton = page.getByRole('button', { name: /Haluan suorittaa tutkinnon/ });
    await degreeButton.click();
    await expect(
      page.getByRole('heading', { name: /Hae opiskelupaikkaa/ })
    ).toBeVisible();
    const opintopolkuLink = page.getByText('Siirry Opintopolku-palveluun');
    await opintopolkuLink.click();
    // https://opintopolku.fi/ on opintopolun etusivu
    await expect(page).toHaveURL(/\/fi$/);
  });

  test('Should move focus to the heading of each new view', async ({ page }) => {
    const startHeading = page.getByRole('heading', {
      level: 1,
      name: 'Tutkintojen tunnustamisen palveluopas',
    });
    // Sivun ensimmäisellä latauksella otsikkoa ei fokusoida
    await expect(startHeading).not.toBeFocused();

    await page.getByRole('button', { name: 'Aloita' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Mitä haluat tehdä Suomessa?' })
    ).toBeFocused();
    // Vastausryhmä on nimetty kysymyksellä
    await expect(
      page.getByRole('group', { name: 'Mitä haluat tehdä Suomessa? Valitse yksi' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Haluan opiskella' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Mitä haluat opiskella?' })
    ).toBeFocused();

    await page.getByRole('button', { name: /Haluan suorittaa tutkinnon/ }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: /Hae opiskelupaikkaa/ })
    ).toBeFocused();

    await page.getByRole('button', { name: 'Aloita alusta' }).click();
    await expect(startHeading).toBeFocused();
  });

  test('Breadcrumb drawer should be a named dialog with the full path as a list', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page
      .getByRole('navigation', { name: 'Murupolku' })
      .getByRole('button', { name: '...' })
      .click();
    const drawer = page.getByRole('dialog', { name: 'Murupolku' });
    await expect(drawer.getByRole('listitem')).toHaveText([
      'Etusivu',
      'Tutkintojen tunnustaminen',
      'Tutkintojen tunnustamisen palveluopas',
    ]);
    // Nimiä ei katkaista ellipsiksella
    const lastItemText = drawer.locator('[aria-current="page"]');
    expect(
      await lastItemText.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
    ).toBe(true);
    await expect(lastItemText).toHaveCSS('white-space', 'normal');

    const closeButton = drawer.getByRole('button', { name: 'Sulje', exact: true });
    await expect(closeButton).toBeVisible();
    await closeButton.click();
    await expect(closeButton).toBeHidden();
  });

  test('Should be able get back to start page with Aloita alusta button', async ({
    page,
  }) => {
    await expect(
      page.getByRole('heading', { name: 'Tutkintojen tunnustamisen palveluopas' })
    ).toBeVisible();
    const startButton = page.getByRole('button', { name: 'Aloita' });
    await startButton.click();
    await expect(
      page.getByRole('heading', { name: 'Mitä haluat tehdä Suomessa?' })
    ).toBeVisible();
    const workButton = page.getByRole('button', { name: 'Haluan työskennellä' });
    await workButton.click();
    await expect(
      page.getByRole('heading', { name: 'Millaisissa tehtävissä haluat työskennellä?' })
    ).toBeVisible();
    const backToStartButton = page.getByRole('button', { name: 'Aloita alusta' });
    await backToStartButton.click();
    await expect(
      page.getByRole('heading', { name: 'Tutkintojen tunnustamisen palveluopas' })
    ).toBeVisible();
  });
});
