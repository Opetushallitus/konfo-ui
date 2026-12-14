import path from 'path';

import AxeBuilder from '@axe-core/playwright';
import { BrowserContext, Locator, Page, Route, expect } from '@playwright/test';
import { escapeRegExp } from 'lodash-es';

const MOCKS_PATH = path.resolve(__dirname, './mocks');

export const mocksFromFile = async (ctx: { route: Page['route'] }, fileName: string) => {
  const mocks: Array<{
    url: string;
    method: string;
    response: { status: number; body: any };
  }> = (await import(path.resolve(MOCKS_PATH, fileName), { with: { type: 'json' } }))
    .default;

  await Promise.all(
    mocks.map(async (mock) => {
      const { url, response } = mock;
      await ctx.route(
        url,
        async (route) =>
          await route.fulfill({
            status: response.status,
            json: response.body,
          })
      );
    })
  );
};

export const setupCommonTest = async ({ page, context, baseURL }) => {
  await context.addCookies([
    {
      name: 'oph-mandatory-cookies-accepted',
      value: 'true',
      url: new URL(baseURL).origin,
    },
  ]);
  await setupCommonMocks(page);
};

// Images from konfo-files (koulutus/oppilaitos images) and konfo-content (Contentful assets)
const imageUrl = (ext: string) =>
  new RegExp(String.raw`^https://(konfo-files|konfo-content)\.[^/]+/.*\.(${ext})$`, 'i');

// Embedded iframes (Oskari map, YouTube videos)
const emptyHtml = (route: Route) => route.fulfill({ contentType: 'text/html', body: '' });

export const setupCommonMocks = async (page: Page) => {
  await page.route(imageUrl('jpe?g'), fixtureFromFile('placeholder.jpg'));
  await page.route(imageUrl('png'), fixtureFromFile('placeholder.png'));
  await page.route(imageUrl('svg'), fixtureFromFile('placeholder.svg'));

  await page.route('**/sv/translation.json', (route) => route.fulfill({ json: {} }));
  await page.route('https://occhat.elisa.fi/**', (route) => route.fulfill({ json: {} }));
  await page.route('https://cdn.askem.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' })
  );

  await page.route('https://hkp.maanmittauslaitos.fi/**', emptyHtml);
  await page.route('https://www.youtube.com/embed/**', emptyHtml);

  await mocksFromFile(page, 'common.mocks.json');
};

export const getCookie = async (context: BrowserContext, name: string) => {
  const cookies = await context.cookies();
  return cookies.find((c) => c.name === name)?.value;
};

export const getSearchInput = (page: Page) =>
  page.getByRole('combobox', { name: 'Etsi koulutuksia tai oppilaitoksia' });

export const getSearchButton = (page: Page) =>
  page.getByRole('button', { name: 'Hae koulutuksia', exact: true });

// Otsikollaan nimetty sivun osio (region-maamerkki), esim. laskeutumissivujen osiot
export const getSection = (page: Page, name: string) =>
  page.getByRole('region', { name, exact: true });

export const expectURLEndsWith = (page: Page, urlEnd: string) =>
  expect(page).toHaveURL(new RegExp(escapeRegExp(urlEnd) + '$'));

const FIXTURES_PATH = path.resolve(__dirname, './fixtures');

export const getFixturePath = (fileName: string) => path.resolve(FIXTURES_PATH, fileName);

export const fixtureFromFile = (fileName: string) => (route: Route) =>
  route.fulfill({ path: getFixturePath(fileName) });

// Koulutushaun vastaus, jossa on mukana koulutuksen keston rajain (yläraja 72 kk) kuten
// oikealla backendillä. Ilman sitä keston slider ei saa arvojaan rajaimelta.
export const koulutuksetWithKestoRajain = async (route: Route) => {
  const data = await getFixtureData('search-koulutukset-all.json');
  await route.fulfill({
    json: {
      ...data,
      filters: { ...data.filters, koulutuksenkestokuukausina: { count: 100, max: 72 } },
    },
  });
};

export const getFixtureData = async (fileName: string) =>
  (await import(getFixturePath(fileName), { with: { type: 'json' } }))?.default;

export const getByLabelLocator = async (outer: Locator | Page, label: Locator) => {
  // label.getAttribute('id') toimii jostain syystä epävakaasti tässä..
  const id = await label.evaluate((el) => el.getAttribute('id'));
  return outer.locator(`css=[aria-labelledby="${id}"]`);
};

export const expectPageAccessibilityOk = async (page: Page) => {
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScanResults.violations).toEqual([]);
};

// For debugging
export const outerHTML = (l: Locator) => l.evaluate((el) => el.outerHTML);
export const innerHTML = (l: Locator) => l.evaluate((el) => el.innerHTML);
