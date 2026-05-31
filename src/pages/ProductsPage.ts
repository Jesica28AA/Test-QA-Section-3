import { expect, type Locator, type Page } from '@playwright/test';

export class ProductsPage {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.inventoryItems = page.getByTestId('inventory-item');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.productByName(productName);

    await expect(product).toBeVisible();
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortByPriceHighToLow(): Promise<void> {
    await this.sortDropdown.selectOption('hilo');
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.inventoryItems
      .getByTestId('inventory-item-price')
      .allTextContents();

    return priceTexts.map((priceText) => this.parseCurrency(priceText));
  }

  async expectFirstItemIsMostExpensive(): Promise<void> {
    const prices = await this.getProductPrices();
    const firstPrice = prices[0];

    expect(firstPrice, 'At least one product price should be displayed').toBeDefined();
    expect(firstPrice).toBe(Math.max(...prices));
  }

  private productByName(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
  }

  private parseCurrency(value: string): number {
    return Number(value.replace(/[^0-9.]/g, ''));
  }
}

