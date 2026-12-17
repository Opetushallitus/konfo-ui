import { Page } from '@playwright/test';

import { expect, test } from './test-fixtures';
import { expectPageAccessibilityOk, setupCommonTest } from './test-tools';

// Oletusnäkymä (1280px) on alle Full HD -leveyden, joten valikko avautuu sisällön päälle
const SIVU_URL = '/konfo/fi/sivu/paikan-vastaanotto-ja-ilmoittautuminen-korkeakouluun';

const getMenuButton = (page: Page) =>
  page.getByRole('button', { name: 'Avaa tai sulje valikko' });

const getMenuSearchInput = (page: Page) =>
  page.locator('#side-menu').getByRole('textbox', { name: /Etsi tietoa opintopolusta/ });

const isContentInert = (page: Page) =>
  page.locator('#app-main-content').evaluate((el) => el.closest('[inert]') != null);

const getFocusLocation = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    if (el?.closest('#side-menu')) {
      return 'menu';
    }
    if (el?.closest('header')) {
      return 'header';
    }
    return 'other';
  });

const openMenu = async (page: Page) => {
  await page.goto(SIVU_URL);
  await getMenuButton(page).click();
  await expect(getMenuButton(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(getMenuSearchInput(page)).toBeFocused();
};

test.describe('Sisällön päälle avautuva sivuvalikko', () => {
  test.beforeEach(async ({ page, context, baseURL }) => {
    await setupCommonTest({ page, context, baseURL });
  });

  test('Content under the menu is inert while the menu is open', async ({ page }) => {
    await page.goto(SIVU_URL);
    expect(await isContentInert(page)).toBe(false);
    await getMenuButton(page).click();
    await expect.poll(() => isContentInert(page)).toBe(true);
  });

  test('Keyboard focus moves between the menu and the header', async ({ page }) => {
    await openMenu(page);

    // Taaksepäin hakukentästä päästään valikkonappiin
    await page.keyboard.press('Shift+Tab');
    await expect(getMenuButton(page)).toBeFocused();

    // Valikon viimeisestä kohdasta eteenpäin päästään headerin muihin elementteihin
    await page
      .locator('#side-menu')
      .locator('a[href], button:not([disabled]), input')
      .filter({ visible: true })
      .last()
      .focus();
    await page.keyboard.press('Tab');
    expect(await getFocusLocation(page)).toBe('header');
  });

  test('Escape closes the menu and returns focus to the menu button', async ({
    page,
  }) => {
    await openMenu(page);
    await page.keyboard.press('Escape');
    await expect(getMenuButton(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(getMenuButton(page)).toBeFocused();
    await expect(getMenuSearchInput(page)).toBeHidden();
    await expect.poll(() => isContentInert(page)).toBe(false);
  });

  test('Clicking the backdrop closes the menu', async ({ page }) => {
    await openMenu(page);
    const viewport = page.viewportSize();
    await page.mouse.click(
      (viewport?.width ?? 1280) - 20,
      (viewport?.height ?? 720) - 20
    );
    await expect(getMenuButton(page)).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(() => isContentInert(page)).toBe(false);
  });

  test('Focus moves to the back button when opening a submenu and back when returning', async ({
    page,
  }) => {
    await openMenu(page);
    const submenuButton = page.locator('#side-menu [data-valikko-id]').first();
    const valikkoId = await submenuButton.getAttribute('data-valikko-id');

    await submenuButton.click();
    await expect(page.locator('#side-menu [data-valikko-back]')).toBeFocused();

    await page.locator('#side-menu [data-valikko-back]').click();
    await expect(
      page.locator(`#side-menu [data-valikko-id="${valikkoId}"]`)
    ).toBeFocused();
  });

  test('Should pass accessibility checks with the menu open', async ({ page }) => {
    await openMenu(page);
    await expectPageAccessibilityOk(page);
  });
});
