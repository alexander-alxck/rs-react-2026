import { test, expect } from '@playwright/test';
import { ShopPage } from './pages/ShopPage';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.

let shop: ShopPage;

test.beforeEach(async ({ page }) => {
  shop = new ShopPage(page);
  await shop.goto();
});

test('app loads and shows the starting heading', async ({ page }) => {
  await expect(page.getByRole('heading', { name: /mini shop/iu })).toBeVisible();
});

test('add one product', async () => {
  await shop.addProductCup();
  await shop.checkCupToBeVisible(1);
});

test('changes product quantity', async () => {
  await shop.addProductCup();
  await shop.addProductCup();
  await shop.checkCupToBeVisible(2);
  await shop.decreaseProductCup();
  await shop.checkCupToBeVisible(1);
});

test('cart state don"t change between routes', async ({ page }) => {
  await shop.addProductCup();
  await shop.checkCupToBeVisible(1);
  await shop.clickOnCartLink();
  await shop.checkCupToBeVisible(1);
  await page.reload();
  await shop.checkCupToBeVisible(1);
  await shop.goto();
  await shop.checkCupToBeVisible(1);
});

test('default theme will be dark', async () => {
  await shop.checkTheme('dark');
});

test('theme changes correctly', async () => {
  await shop.checkTheme('dark');
  await shop.changeTheme('light');
  await shop.checkTheme('light');
});
