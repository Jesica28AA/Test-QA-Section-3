import { test } from '@playwright/test';
import { env } from '../src/config/env';
import { errorMessages } from '../src/fixtures/testData';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';

test.describe('Customer login and validation', () => {
  test('logs in with valid standard user credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(env.users.standard.username, env.users.standard.password);

    await productsPage.expectLoaded();
  });

  test('shows the expected error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(env.users.invalid.username, env.users.invalid.password);

    await loginPage.expectInvalidLoginError(errorMessages.invalidCredentials);
  });
});

