import { expect, test } from './test-fixtures';
import { expectURLEndsWith, setupCommonTest } from './test-tools';

test.describe('Sivut', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
  });

  test('Language change should be reflected in URL and page content', async ({
    page,
  }) => {
    await page.goto(
      '/konfo/fi/sivu/paikan-vastaanotto-ja-ilmoittautuminen-korkeakouluun'
    );

    await expect(
      page.getByRole('heading', {
        name: /paikan vastaanotto ja ilmoittautuminen korkeakouluun/i,
      })
    ).toBeVisible();
    await page.getByRole('button', { name: /suomi/i }).click();
    await page.getByRole('link', { name: /Svenska/i, includeHidden: false }).click();

    await expect(
      page.getByRole('heading', {
        name: /mottagande av studieplats i gemensam ansökan och anmälning till högskolor/i,
      })
    ).toBeVisible();
    await expectURLEndsWith(
      page,
      '/sv/sivu/mottagande-av-studieplats-i-gemensam-ansoekan-och-anmaelning-till-hoegskolor'
    );

    await page.goBack();

    await expectURLEndsWith(
      page,
      '/fi/sivu/paikan-vastaanotto-ja-ilmoittautuminen-korkeakouluun'
    );
    await expect(
      page.getByRole('heading', {
        name: /paikan vastaanotto ja ilmoittautuminen korkeakouluun/i,
      })
    ).toBeVisible();
  });

  test('Should expand embedded UKK accordion to show the answer but should not show embedded UKK accordion in the answer', async ({
    page,
  }) => {
    await page.goto('/konfo/fi/sivu/usein-kysyttya-korkeakouluun-hakemisesta');
    await expect(
      page.getByRole('heading', {
        name: 'Hakeminen',
      })
    ).toBeVisible();
    const kysymys = page.getByRole('button', {
      name: 'Tarvitseeko hakemista varten kirjautua/rekisteröityä?',
    });
    await expect(kysymys).toHaveAttribute('aria-expanded', 'false');
    await kysymys.click();
    await expect(kysymys).toHaveAttribute('aria-expanded', 'true');

    const answer = page.getByText(
      'Ei tarvitse. Täytä yhteishaun hakulomake etusivun hakukalenterista tai koulutuksen tiedoista koulutushaussa. Lähetettyäsi hakemuksen löydät sen kirjautumalla Oma Opintopolku -palveluun tai käyttämällä saamaasi muokkauslinkkiä.'
    );
    await expect(answer).toBeVisible();
    await expect(
      answer.getByRole('button', {
        name: 'Miten vastaanotettu korkeakoulupaikka vaikuttaa jatkossa mahdollisuuksiin saada uusi opiskelupaikka korkeakoulussa?',
      })
    ).toBeHidden();
    await expect(
      page.getByRole('heading', {
        name: 'Voinko hakea ja saada paikan sekä ammatillisesta koulutuksesta että korkeakoulutuksesta?',
      })
    ).toBeVisible();
  });
});
