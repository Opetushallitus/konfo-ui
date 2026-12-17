import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';
import { expect, test } from './test-fixtures';

import {
  expectPageAccessibilityOk,
  expectURLEndsWith,
  fixtureFromFile,
  getSearchButton,
  getSearchInput,
  getSection,
  setupCommonTest,
} from './test-tools';

const ETUSIVU_URL = '/fi';

const getRajaaButton = (page: Page) =>
  page.getByRole('button', { name: /^Rajaa etsimääsi/ });

test.describe('Opintopolun etusivu', () => {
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

  test('Should render hero with title, text and desktop image', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Opintopolku');
    await expect(
      page.getByText('Kaikki Suomen koulutukset ja oppilaitokset yhdessä palvelussa.', {
        exact: false,
      })
    ).toBeVisible();
    // Selain valitsee kuvan <picture>-elementin <source>-ehdon perusteella (currentSrc)
    const heroImage = page.locator('.hero-image img');
    await expect
      .poll(() => heroImage.evaluate((img: HTMLImageElement) => img.currentSrc))
      .toMatch(/herokuva_opintopolku_etusivu_desktop\.svg$/);
    await expect(heroImage).toHaveAttribute('alt', '');
  });

  test('Should render headings in a valid hierarchy', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(['Opintopolku']);
    // Koulutustieto-osiolla ei ole otsikkoa, joten sen nostojen otsikot ovat osio-otsikoiden
    // tasolla (h2) eivätkä hakuosion alaotsikoita
    await expect(main.getByRole('heading', { level: 2 })).toHaveText([
      'Etsi koulutuksia tai oppilaitoksia',
      'Hakeutuminen koulutukseen',
      'Kielitutkinnot',
      'Tutkintojen tunnustaminen',
      'Yhteishaku',
      'Kirjautuneen palvelut',
      'Muut palvelut',
    ]);
    // Otsikollisten osioiden nostojen otsikot ovat osion otsikon alla (h3). Otsikot ovat
    // ulkoisia linkkejä, joten niissä on ruudunlukijalle teksti "Avautuu uuteen välilehteen".
    await expect(main.getByRole('heading', { level: 3 })).toHaveText([
      'Oma Opintopolku (Avautuu uuteen välilehteen)',
      'Opetushallitus (Avautuu uuteen välilehteen)',
      'Osaamispolku (Avautuu uuteen välilehteen)',
    ]);
    await expect(getSection(page, 'Kirjautuneen palvelut')).toBeVisible();
    await expect(getSection(page, 'Muut palvelut')).toBeVisible();
  });

  test('Should render koulutustieto without heading and region landmark', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    await expect(
      page.getByRole('heading', { name: 'Hakeutuminen koulutukseen' })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Koulutustieto' })).toHaveCount(0);
    await expect(getSection(page, 'Koulutustieto')).toHaveCount(0);
  });

  test('Should render koulutustieto nostot as internal links', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    for (const name of [
      'Hakeutuminen koulutukseen',
      'Kielitutkinnot',
      'Tutkintojen tunnustaminen',
    ]) {
      await expect(
        page.getByRole('heading', { level: 2, name }).getByRole('link', { name })
      ).toBeVisible();
    }

    await page.getByRole('link', { name: 'Hakeutuminen koulutukseen' }).click();
    await expect(page).toHaveURL(/\/konfo\/fi\/$/);
  });

  test('Should render koulutustieto nosto with multiple links as link buttons', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    // Otsikoton Koulutustieto-osio ei ole maamerkki, joten haetaan pääsisällöstä
    const section = page.getByRole('main');

    // Monen linkin nostossa otsikko ei ole linkki, vaan linkit ovat erillisiä painikkeita
    await expect(
      section.getByRole('heading', { level: 2, name: 'Yhteishaku' })
    ).toBeVisible();
    await expect(section.getByRole('link', { name: 'Yhteishaku' })).toHaveCount(0);

    // Sisäiset linkit lokalisoidaan nykyiselle kielelle
    await expect(section.getByRole('link', { name: 'Hae yhteishaussa' })).toHaveAttribute(
      'href',
      '/konfo/fi/haku'
    );
    await expect(
      section.getByRole('link', { name: 'Lisätietoa yhteishausta' })
    ).toHaveAttribute('href', 'https://www.oph.fi/fi/yhteishaku');
    await expect(section.getByRole('link', { name: 'Hakuohjeet' })).toHaveAttribute(
      'href',
      '/konfo/fi/sisaltohaku'
    );

    // Ulkoiset linkit avautuvat uuteen välilehteen, mikä kerrotaan ruudunlukijalle
    await expect(
      section.getByRole('link', { name: 'Lisätietoa yhteishausta' })
    ).toHaveAccessibleName('Lisätietoa yhteishausta (Avautuu uuteen välilehteen)');
    await expect(
      section.getByRole('link', { name: 'Hae yhteishaussa' })
    ).toHaveAccessibleName('Hae yhteishaussa');

    await section.getByRole('link', { name: 'Hae yhteishaussa' }).click();
    await expect(page).toHaveURL(/\/konfo\/fi\/haku(\?.*)?$/);
  });

  test('Should render kirjautuneen palvelut and muut palvelut nostot as links', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);

    const kirjautuneenPalvelut = getSection(page, 'Kirjautuneen palvelut');
    await expect(kirjautuneenPalvelut.getByRole('link')).toHaveCount(1);
    await expect(
      kirjautuneenPalvelut.getByRole('heading', { level: 3, name: 'Oma Opintopolku' })
    ).toBeVisible();
    await expect(
      kirjautuneenPalvelut.getByRole('link', { name: 'Oma Opintopolku' })
    ).toHaveAttribute('href', 'https://opintopolku.fi/oma-opintopolku');

    const muutPalvelut = getSection(page, 'Muut palvelut');
    await expect(muutPalvelut.getByRole('link')).toHaveCount(2);
    await expect(
      muutPalvelut.getByRole('link', { name: 'Opetushallitus' })
    ).toHaveAttribute('href', 'https://www.oph.fi/fi');
    await expect(
      muutPalvelut.getByRole('link', { name: 'Osaamispolku' })
    ).toHaveAttribute('href', 'https://osaamispolku.fi/');

    // Ulkoiset linkit avautuvat uuteen välilehteen, mikä kerrotaan ruudunlukijalle
    for (const link of [
      kirjautuneenPalvelut.getByRole('link', { name: 'Oma Opintopolku' }),
      muutPalvelut.getByRole('link', { name: 'Opetushallitus' }),
      muutPalvelut.getByRole('link', { name: 'Osaamispolku' }),
    ]) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAccessibleName(/ \(Avautuu uuteen välilehteen\)$/);
    }
  });

  test('Should hide contentful sections without nostot', async ({ page }) => {
    await page.route(
      'https://konfo-content.untuvaopintopolku.fi/*/fi/opintopolkuEtusivu.json',
      (route) =>
        route.fulfill({
          json: [
            {
              id: 'etusivu-1',
              name: 'Opintopolun etusivu',
              type: 'opintopolkuEtusivu',
              koulutustietoNostot: [],
              kirjautuneenPalvelutOtsikko: 'Kirjautuneen palvelut',
              kirjautuneenPalvelutNostot: [],
              muutPalvelutOtsikko: 'Muut palvelut',
              muutPalvelutNostot: [],
            },
          ],
        })
    );
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Opintopolku');
    await expect(
      page.getByRole('heading', { level: 2, name: 'Etsi koulutuksia tai oppilaitoksia' })
    ).toBeVisible();
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(1);
  });

  test('Should search with keyword', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('auto');
    await getSearchButton(page).click();
    await expectURLEndsWith(page, '/konfo/fi/haku/auto?order=desc&size=20&sort=score');
    await expect(getSearchInput(page)).toHaveValue('auto');
  });

  test('Should disable search button with too short keyword', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('au');
    await expect(getSearchButton(page)).toBeDisabled();
    await expect(page.getByRole('tooltip')).toHaveText('Syötä ainakin kolme merkkiä');
    // Ohje on myös hakukentän kuvaus, eikä tooltip nimeä Autocompleten kääre-elementtiä
    await expect(getSearchInput(page)).toHaveAccessibleDescription(
      /^Syötä ainakin kolme merkkiä/
    );
    await expect(page.locator('.MuiAutocomplete-root')).not.toHaveAttribute('aria-label');
  });

  test('Should announce the new page title after navigation', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Opintopolku');
    const announcer = page.getByRole('status').filter({ hasText: /Opintopolku$/ });
    // Ensimmäisellä latauksella ei ilmoiteta
    await expect(announcer).toHaveCount(0);
    await page.getByRole('link', { name: 'Kielitutkinnot' }).first().click();
    await expect(announcer).toHaveText('Kielitutkinnot - Opintopolku');
  });

  test('Should navigate to haku page with "Näytä kaikki" link', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await page
      .getByRole('link', { name: 'Näytä kaikki koulutukset ja oppilaitokset' })
      .click();
    await expect(page).toHaveURL(/\/konfo\/fi\/haku(\?.*)?$/);
  });

  test('Should pass koulutustyyppi filter selection from popover to haku page', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('auto');
    const rajaaButton = getRajaaButton(page);
    await expect(rajaaButton).toHaveAttribute('aria-expanded', 'false');
    await rajaaButton.click();
    await page.getByTestId('valitse_koulutustyyppi').click();
    await page
      .getByRole('checkbox', { name: 'Lukiokoulutukset', exact: true })
      .filter({ visible: true })
      .check();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    // Valittujen rajainten määrä näkyy painikkeessa
    await expect(rajaaButton).toContainText('1');
    await getSearchButton(page).click();
    await expectURLEndsWith(
      page,
      '/konfo/fi/haku/auto?koulutustyyppi=lk&order=desc&size=20&sort=score'
    );
  });

  test('Filter popovers should be named dialogs with accessible filter buttons', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    const rajaaButton = getRajaaButton(page);
    await expect(rajaaButton).toHaveAttribute('aria-haspopup', 'dialog');
    await rajaaButton.click();

    const rajaaDialog = page.getByRole('dialog', { name: 'Rajaa etsimääsi' });
    await expect(rajaaDialog).toBeVisible();
    // Valitse-painikkeen nimessä on rajaimen nimi, eikä rajaimen nimi ole otsikko
    const koulutustyyppiButton = rajaaDialog.getByRole('button', {
      name: 'Valitse Koulutustyyppi',
    });
    await expect(koulutustyyppiButton).toHaveAttribute('aria-expanded', 'false');
    await expect(rajaaDialog.getByRole('heading')).toHaveCount(0);

    await koulutustyyppiButton.click();
    // Modaalinen popover piilottaa taustan saavutettavuuspuusta, joten painike haetaan testId:llä
    await expect(page.getByTestId('valitse_koulutustyyppi')).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    const koulutustyyppiDialog = page.getByRole('dialog', { name: 'Koulutustyyppi' });
    // Rivi on ainoa checkbox: sisällä ei ole toista checkboxia eikä muita painikkeita
    const amkCheckbox = koulutustyyppiDialog.getByRole('checkbox', {
      name: 'Ammattikorkeakoulujen koulutukset',
      exact: true,
    });
    await expect(amkCheckbox).toHaveCount(1);
    await expect(amkCheckbox.getByRole('button')).toHaveCount(0);
    await expect(amkCheckbox.getByRole('checkbox')).toHaveCount(0);

    const results = await new AxeBuilder({ page })
      .withRules([
        'nested-interactive',
        'region',
        'duplicate-id-aria',
        'aria-valid-attr-value',
      ])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(results.incomplete.filter((r) => r.id === 'duplicate-id-aria')).toEqual([]);
  });

  test('Language selection should not be a heading and should have unique ids', async ({
    page,
  }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { name: 'Suomi' })).toHaveCount(0);
    await expect(page.locator('#language-accordion-content')).toHaveCount(1);
  });

  test('Should reset search keyword when returning to etusivu', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await getSearchInput(page).fill('auto');
    await getSearchButton(page).click();
    await expectURLEndsWith(page, '/konfo/fi/haku/auto?order=desc&size=20&sort=score');
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Opintopolku');
    await expect(getSearchInput(page)).toHaveValue('');
  });

  test('Should not render palvelut section of the default layout', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Opintopolku');
    await expect(page.getByRole('heading', { name: 'eHOKS', exact: true })).toBeHidden();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('Skip link should move keyboard focus to the main content', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(getSearchInput(page)).toBeVisible();
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Siirry sisältöön' });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
    // Seuraava Tab vie pääsisällön ensimmäiseen interaktiiviseen elementtiin eikä headeriin
    await page.keyboard.press('Tab');
    await expect(getSearchInput(page)).toBeFocused();
  });

  test('Should pass accessibility checks', async ({ page }) => {
    await page.goto(ETUSIVU_URL);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Muut palvelut' })
    ).toBeVisible();
    await expect(getRajaaButton(page)).toBeVisible();
    await expectPageAccessibilityOk(page);
  });
});
