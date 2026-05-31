import { expect, type Locator, type Page } from '@playwright/test';

export type CustomerInformation = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  readonly title: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly confirmationHeader: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.confirmationHeader = page.getByTestId('complete-header');
  }

  async expectInformationStepLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async completeCustomerInformation(customer: CustomerInformation): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async expectOverviewLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async expectOrderTotalIsItemTotalPlusTax(): Promise<void> {
    const itemTotal = this.parseCurrency(await this.itemTotal.textContent());
    const tax = this.parseCurrency(await this.tax.textContent());
    const total = this.parseCurrency(await this.total.textContent());

    expect(Number((itemTotal + tax).toFixed(2))).toBe(total);
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderConfirmation(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.confirmationHeader).toHaveText('Thank you for your order!');
  }

  private parseCurrency(value: string | null): number {
    if (!value) {
      throw new Error('Expected currency text, but received an empty value.');
    }

    return Number(value.replace(/[^0-9.]/g, ''));
  }
}

