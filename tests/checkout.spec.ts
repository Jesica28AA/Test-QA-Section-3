import { test } from '@playwright/test';
import { env } from '../src/config/env';
import { checkoutCustomer, productNames } from '../src/fixtures/testData';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';

test.describe('End-to-end checkout flow', () => {
  test('completes checkout with two distinct products and validates totals', async ({ page }) => {
    const selectedProducts = [productNames.backpack, productNames.bikeLight];
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(env.users.standard.username, env.users.standard.password);
    await productsPage.expectLoaded();

    for (const productName of selectedProducts) {
      await productsPage.addProductToCart(productName);
    }

    await productsPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItems(selectedProducts);

    await cartPage.checkout();
    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.completeCustomerInformation(checkoutCustomer);

    await checkoutPage.expectOverviewLoaded();
    await checkoutPage.expectOrderTotalIsItemTotalPlusTax();

    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderConfirmation();
  });
});

