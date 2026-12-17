import { expect, test } from './test-fixtures';

import { expectPageAccessibilityOk, getSection, setupCommonTest } from './test-tools';

const KIELITUTKINNOT_URL = '/konfo/fi/kielitutkinnot';

test.describe('Kielitutkinnot-laskeutumissivu', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
  });

  test('Should render hero with title, ingress and description', async ({ page }) => {
    await page.goto(KIELITUTKINNOT_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kielitutkinnot');
    await expect(
      page.getByText('Yleiset kielitutkinnot ovat aikuisille tarkoitettuja', {
        exact: false,
      })
    ).toBeVisible();
    await expect(
      page.getByRole('listitem').filter({ hasText: 'haet työ- tai opiskelupaikkaa' })
    ).toBeVisible();
  });

  test('Should render section headings from contentful', async ({ page }) => {
    await page.goto(KIELITUTKINNOT_URL);
    // Julkaisut-osiossa ei ole nostoja, joten sitä ei näytetä
    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'YKI-testiin osallistuminen',
      'Lisätietoa YKI:stä',
      'Usein kysytyt kysymykset',
      'Ajankohtaista',
      'Yhteystiedot',
    ]);
    await expect(page.getByText('yki@oph.fi')).toBeVisible();
  });

  test('Should render nostot as internal and external links', async ({ page }) => {
    await page.goto(KIELITUTKINNOT_URL);
    const section = getSection(page, 'YKI-testiin osallistuminen');
    await expect(section.getByRole('link')).toHaveCount(2);

    // Ulkoinen linkki avautuu uuteen ikkunaan ja domain näytetään linkkitekstissä
    const external = section.getByRole('link', { name: /^Ilmoittautuminen/ });
    await expect(external).toHaveAttribute('href', 'https://yki.opintopolku.fi/');
    await expect(external).toHaveAttribute('target', '_blank');
    await expect(external).toContainText('(yki.opintopolku.fi)');
    await expect(external).toHaveAccessibleName(/ \(Avautuu uuteen välilehteen\)$/);

    // Sisäinen linkki lokalisoidaan ja avautuu samaan ikkunaan
    const internal = section.getByRole('link', { name: 'Tutkintopäivät' });
    await expect(internal).toHaveAttribute('href', '/konfo/fi/sisaltohaku');
    await expect(internal).not.toHaveAttribute('target');
    await expect(internal).toHaveAccessibleName('Tutkintopäivät');
    await internal.click();
    await expect(page).toHaveURL(/\/konfo\/fi\/sisaltohaku/);
  });

  test('Should expand FAQ accordion to show the answer', async ({ page }) => {
    await page.goto(KIELITUTKINNOT_URL);
    const section = getSection(page, 'Usein kysytyt kysymykset');
    // Julkaisematonta kysymystä ei näytetä
    await expect(section.getByRole('button')).toHaveCount(1);
    const kysymys = section.getByRole('button', { name: 'Paljonko YKI-testi maksaa?' });
    await expect(kysymys).toHaveAttribute('aria-expanded', 'false');
    await kysymys.click();
    await expect(kysymys).toHaveAttribute('aria-expanded', 'true');
    await expect(
      section.getByText('Tutkintomaksu riippuu tutkinnon tasosta.')
    ).toBeVisible();
  });

  test('Should render ajankohtaista nosto with type, keywords and date', async ({
    page,
  }) => {
    await page.goto(KIELITUTKINNOT_URL);
    const section = getSection(page, 'Ajankohtaista');
    await expect(section.getByText('Uutinen', { exact: true })).toBeVisible();
    await expect(
      section.getByRole('heading', { level: 3, name: 'Uusi tutkintokieli' })
    ).toBeVisible();
    await expect(section.getByRole('listitem')).toHaveText(['YKI', 'Kielet']);
    await expect(section.getByText('Julkaistu 15.11.2026')).toBeVisible();
  });

  test('Should hide contentful sections without nostot', async ({ page }) => {
    await page.route(
      'https://konfo-content.untuvaopintopolku.fi/*/fi/kielitutkinnotLaskeutumissivu.json',
      (route) =>
        route.fulfill({
          json: [
            {
              id: 'kielitutkinnot-1',
              name: 'Kielitutkinnot',
              type: 'kielitutkinnotLaskeutumissivu',
              ykiTestiinOsallistuminenOtsikko: 'YKI-testiin osallistuminen',
              ykiTestiinOsallistuminenNostot: [],
              ykiLisatietoaOtsikko: 'Lisätietoa YKI:stä',
              ykiLisatietoaNostot: [],
              useinKysytytKysymyksetOtsikko: 'Usein kysytyt kysymykset',
              useinKysytytKysymyksetLista: [],
              ajankohtaistaOtsikko: 'Ajankohtaista',
              ajankohtaistaNostot: [],
              yhteystiedotOtsikko: 'Yhteystiedot',
              yhteystiedotSisalto: 'Yhteystiedot sisältö',
            },
          ],
        })
    );
    await page.goto(KIELITUTKINNOT_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kielitutkinnot');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Yhteystiedot']);
  });

  test('Should pass accessibility checks', async ({ page }) => {
    await page.goto(KIELITUTKINNOT_URL);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Yhteystiedot' })
    ).toBeVisible();
    await expectPageAccessibilityOk(page);
  });
});
