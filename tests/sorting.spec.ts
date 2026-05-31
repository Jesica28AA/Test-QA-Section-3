import { test } from '@playwright/test';
import { env } from '../src/config/env';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';

test.describe('Sorting functionality', () => {
  test('sorts products by price from high to low', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(env.users.standard.username, env.users.standard.password);
    await productsPage.expectLoaded();

    await productsPage.sortByPriceHighToLow();

    await productsPage.expectFirstItemIsMostExpensive();
  });
});

