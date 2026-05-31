import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.checkoutButton = page.getByTestId('checkout');
    this.cartItems = page.getByTestId('inventory-item');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectItems(productNames: string[]): Promise<void> {
    await expect(this.cartItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      await expect(this.page.getByTestId('inventory-item-name').filter({ hasText: productName })).toBeVisible();
    }
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

