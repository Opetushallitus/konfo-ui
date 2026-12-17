import { expect, test } from './test-fixtures';

import { expectPageAccessibilityOk, getSection, setupCommonTest } from './test-tools';

const TUTU_URL = '/konfo/fi/tutkintojen-tunnustaminen';

test.describe('Tutkintojen tunnustamisen laskeutumissivu', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
  });

  test('Should render hero with title and ingress', async ({ page }) => {
    await page.goto(TUTU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Tutkintojen tunnustaminen'
    );
    await expect(
      page.getByText('Tutkintojen tunnustamisella tarkoitetaan päätöstä', {
        exact: false,
      })
    ).toBeVisible();
  });

  test('Should render section headings from contentful', async ({ page }) => {
    await page.goto(TUTU_URL);
    // Videot-osiossa ei ole nostoja, joten sitä ei näytetä
    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'Tarvitsetko päätöksen?',
      'Päätöksen hakeminen',
      'Usein kysytyt kysymykset',
      'Yhteystiedot',
    ]);
    await expect(page.getByText('recognition@oph.fi')).toBeVisible();
  });

  test('Should render palveluopas box with a link to palveluopas', async ({ page }) => {
    await page.goto(TUTU_URL);
    const section = getSection(page, 'Tarvitsetko päätöksen?');
    await expect(section.getByText('Palveluopas', { exact: true })).toBeVisible();
    await expect(
      section.getByRole('heading', {
        level: 3,
        name: 'Tutkintojen tunnustamisen palveluopas',
      })
    ).toBeVisible();
    await expect(section.getByText('Selvitä, tarvitsetko päätöksen.')).toBeVisible();

    // Laatikon ainoa linkki on painike, jonka teksti tulee contentfulin linkki-entryn teksti-kentästä
    await expect(section.getByRole('link')).toHaveCount(1);
    const link = section.getByRole('link', { name: 'Aloita selvitys' });
    await expect(link).toHaveAttribute(
      'href',
      '/konfo/fi/tutkintojen-tunnustaminen/tutkintojen-tunnustamisen-palveluopas'
    );
    await link.click();
    await expect(page).toHaveURL(
      /\/konfo\/fi\/tutkintojen-tunnustaminen\/tutkintojen-tunnustamisen-palveluopas$/
    );
  });

  test('Should render nostot as internal and external links', async ({ page }) => {
    await page.goto(TUTU_URL);
    const external = getSection(page, 'Päätöksen hakeminen').getByRole('link', {
      name: /^Hae päätöstä/,
    });
    await expect(external).toHaveAttribute('href', 'https://www.oph.fi/fi/tunnustaminen');
    await expect(external).toHaveAttribute('target', '_blank');
    await expect(external).toContainText('(oph.fi)');
    await expect(external).toHaveAccessibleName(/ \(Avautuu uuteen välilehteen\)$/);

    const internal = getSection(page, 'Usein kysytyt kysymykset').getByRole('link', {
      name: 'Kysymyksiä tunnustamisesta',
    });
    await expect(internal).toHaveAttribute('href', '/konfo/fi/sisaltohaku');
    await expect(internal).not.toHaveAttribute('target');
    await expect(internal).toHaveAccessibleName('Kysymyksiä tunnustamisesta');
  });

  test('Should hide contentful sections without nostot and Yhteystiedot section without sisalto', async ({
    page,
  }) => {
    await page.route(
      'https://konfo-content.untuvaopintopolku.fi/*/fi/tutkintojenTunnustaminenLaskeutumissivu.json',
      (route) =>
        route.fulfill({
          json: [
            {
              id: 'tutu-1',
              name: 'Tutkintojen tunnustaminen',
              type: 'tutkintojenTunnustaminenLaskeutumissivu',
              paatoksenTarveOtsikko: 'Tarvitsetko päätöksen?',
              paatoksenHakeminenOtsikko: 'Päätöksen hakeminen',
              paatoksenHakeminenKortit: [],
              useinKysytytKysymyksetOtsikko: 'Usein kysytyt kysymykset',
              useinKysytytKysymyksetLista: [],
              videotOtsikko: 'Videot',
              videot: [],
              yhteystiedotOtsikko: 'Yhteystiedot',
            },
          ],
        })
    );
    await page.goto(TUTU_URL);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Tutkintojen tunnustaminen'
    );
    await expect(page.getByRole('heading', { level: 2 })).not.toHaveText([
      'Yhteystiedot',
    ]);
  });

  test('Should pass accessibility checks', async ({ page }) => {
    await page.goto(TUTU_URL);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Yhteystiedot' })
    ).toBeVisible();
    await expectPageAccessibilityOk(page);
  });
});
