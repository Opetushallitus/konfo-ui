import AxeBuilder from '@axe-core/playwright';

import { expect, test } from './test-fixtures';
import {
  expectPageAccessibilityOk,
  expectURLEndsWith,
  fixtureFromFile,
  getSearchButton,
  getSearchInput,
  getSection,
  koulutuksetWithKestoRajain,
  setupCommonTest,
} from './test-tools';

// Konfon etusivu on koulutukseen hakeutumisen laskeutumissivu
const ETUSIVU_URL = '/konfo/fi';

test.describe('Koulutukseen hakeutumisen laskeutumissivu', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
    await page.route(
      '/konfo-backend/search/oppilaitokset**',
      fixtureFromFile('search-oppilaitokset-all.json')
    );
    await page.route(
      '/konfo-backend/search/koulutukset**',
      fixtureFromFile('search-koulutukset-all.json')
    );
  });

  test('Should render title and section headings image', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Hakeutuminen koulutukseen'
    );
    // Ylätason nostojen osiolla ei ole otsikkoa, joten nostojen otsikot ovat osio-otsikoiden
    // tasolla (h2) eivätkä hakuosion alaotsikoita
    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'Etsi koulutuksia tai oppilaitoksia',
      'Yhteishaku',
      'Kielitutkinnot',
      'Tutkintojen tunnustaminen',
      'Oikopolut',
      'Ajankohtaista',
      'Ohjeet ja tuki',
    ]);
  });

  test('Should render ylätason nostot', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    for (const name of ['Yhteishaku', 'Kielitutkinnot', 'Tutkintojen tunnustaminen']) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
    }
    await page.getByRole('link', { name: 'Kielitutkinnot', exact: true }).click();
    await expect(page).toHaveURL(/\/konfo\/fi\/kielitutkinnot$/);
  });

  test('Should render oikopolut link groups with working links', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    const section = getSection(page, 'Oikopolut');
    await expect(section.getByRole('heading', { level: 3 })).toHaveText([
      'Koulutukset',
      'Hakeminen',
    ]);
    await expect(section.getByRole('link')).toHaveCount(3);

    await section.getByRole('link', { name: 'Ammatillinen koulutus' }).click();
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Ammatillinen koulutus');
  });

  test('Should show only the first row of ajankohtaista until "Näytä kaikki" is clicked', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    const section = getSection(page, 'Ajankohtaista');
    // Isolla näytöllä ensimmäisellä rivillä on kolme laatikkoa
    await expect(section.getByRole('heading', { level: 3 })).toHaveCount(3);

    const naytaKaikki = section.getByRole('button', { name: 'Näytä kaikki' });
    await naytaKaikki.click();
    await expect(section.getByRole('heading', { level: 3 })).toHaveCount(4);
    await expect(
      section.getByRole('heading', { level: 3, name: 'Kysymyksiä tunnustamisesta' })
    ).toBeVisible();
    await expect(naytaKaikki).toBeHidden();
  });

  test('"Näytä kaikki" should move focus to the first newly shown nosto', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    const section = getSection(page, 'Ajankohtaista');
    await section.getByRole('button', { name: 'Näytä kaikki' }).press('Enter');
    await expect(
      section.getByRole('link', { name: 'Kysymyksiä tunnustamisesta' })
    ).toBeFocused();
  });

  test('Should render ohjeet ja tuki nostot as links', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    const section = getSection(page, 'Ohjeet ja tuki');
    await expect(section.getByRole('heading', { level: 3 })).toHaveText([
      'Oma Opintopolku (Avautuu uuteen välilehteen)',
      'Opetushallitus (Avautuu uuteen välilehteen)',
      'Osaamispolku (Avautuu uuteen välilehteen)',
    ]);
    await expect(section.getByRole('link', { name: 'Opetushallitus' })).toHaveAttribute(
      'href',
      'https://www.oph.fi/fi'
    );
  });

  test('Should have skip to content link hidden by default, and show it when pressing tab', async ({
    page,
  }) => {
    test.slow();
    await page.goto(ETUSIVU_URL);
    const siirrySisaltoonLink = page.getByRole('link', { name: 'Siirry sisältöön' });
    await expect(siirrySisaltoonLink).toHaveCSS('opacity', '0');
    await expect(siirrySisaltoonLink).not.toBeInViewport();
    // Täytyy odottaa ensin, että focus on resetoitu oikeaan elementtiin.
    // Jos tabia painetaan tätä ennen, ei fokus siirry "siirry sisältöön"-linkkiin
    await expect(page.locator('#focus-reset-target')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(siirrySisaltoonLink).toBeVisible();
  });

  test('Should have decorative footer logos', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByAltText('Opintopolun logo')).toHaveCount(0);
    await expect(page.getByAltText('Opetushallituksen logo')).toHaveCount(0);
    await expect(page.locator('footer img[alt=""]')).toHaveCount(2);
  });

  test('Footer should have contentinfo landmark', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    // eslint-disable-next-line playwright/no-networkidle
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('contentinfo')).toBeVisible();

    const footer = page.getByRole('contentinfo');
    await expect(
      footer.getByRole('navigation', { name: 'Alatunnisteen valikko' })
    ).toBeVisible();

    const logoImages = footer.locator('img');
    for (const img of await logoImages.all()) {
      await expect(img).toHaveAttribute('alt', '');
    }

    const results = await new AxeBuilder({ page })
      .withRules([
        'landmark-contentinfo-is-top-level',
        'landmark-no-duplicate-contentinfo',
        'image-alt',
      ])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('Should pass koulutustyyppi filter selection to haku page', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('auto');
    await page.getByRole('button', { name: /^Rajaa etsimääsi/ }).click();
    await page.getByTestId('valitse_koulutustyyppi').click();
    await page
      .getByRole('checkbox', { name: 'Lukiokoulutukset', exact: true })
      .filter({ visible: true })
      .check();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await getSearchButton(page).click();
    await expectURLEndsWith(
      page,
      '/konfo/fi/haku/auto?koulutustyyppi=lk&order=desc&size=20&sort=score'
    );
  });

  test('Rajain expand button should have visible keyboard focus indicator', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    await page.getByRole('button', { name: /^Rajaa etsimääsi/ }).click();
    await page.getByTestId('valitse_koulutustyyppi').click();
    const expandButton = page.getByTestId('show-more-amk').filter({ visible: true });
    const checkboxRow = page
      .getByRole('checkbox', { name: 'Ammattikorkeakoulujen koulutukset', exact: true })
      .filter({ visible: true });

    await checkboxRow.focus();
    await page.keyboard.press('Tab');
    await expect(expandButton).toBeFocused();
    // Sivu käyttää oph-design-systemin teemaa, joten fokusrengas ei saa olla Konfon teeman varassa
    await expect(expandButton).not.toHaveCSS('box-shadow', 'none');
  });

  test('Koulutuksen kesto slider should keep focus and announce values with units', async ({
    page,
  }) => {
    await page.route('/konfo-backend/search/koulutukset**', koulutuksetWithKestoRajain);
    await page.goto(ETUSIVU_URL);
    await page.getByRole('button', { name: /^Rajaa etsimääsi/ }).click();
    await page.getByTestId('valitse_koulutuksenkesto').click();

    const minThumb = page.getByRole('slider', { name: 'Koulutuksen kesto vähintään' });
    const maxThumb = page.getByRole('slider', { name: 'Koulutuksen kesto enintään' });
    await expect(minThumb).toHaveAttribute('aria-valuetext', '0 kuukautta');
    await expect(maxThumb).toHaveAttribute('aria-valuetext', '6 vuotta');

    await minThumb.focus();
    await page.keyboard.press('ArrowRight');
    await expect(minThumb).toHaveAttribute('aria-valuetext', '1 kuukausi');
    await expect(minThumb).toBeFocused();

    await maxThumb.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(maxThumb).toHaveAttribute('aria-valuetext', '5 vuotta 11 kuukautta');
    await expect(maxThumb).toBeFocused();
  });

  test('Search keyword stays in the search field after searching from front page', async ({
    page,
  }) => {
    await page.route(
      '/konfo-backend/search/koulutukset**',
      fixtureFromFile('search-koulutukset-auto.json')
    );

    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('ajoneuvo');
    await getSearchButton(page).click();

    await expectURLEndsWith(
      page,
      '/konfo/fi/haku/ajoneuvo?order=desc&size=20&sort=score'
    );
    await expect(page.getByRole('progressbar').last()).toBeHidden();
    await expect(getSearchInput(page)).toHaveValue('ajoneuvo');
  });

  test('Should reset search keyword when returning to front page', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('auto');
    await getSearchButton(page).click();
    await expectURLEndsWith(page, '/konfo/fi/haku/auto?order=desc&size=20&sort=score');
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Hakeutuminen koulutukseen'
    );
    await expect(getSearchInput(page)).toHaveValue('');
  });

  test('Should pass accessibility checks', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ohjeet ja tuki' })
    ).toBeVisible();
    await expectPageAccessibilityOk(page);
  });
});
