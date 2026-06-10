import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly billingCountry: Locator;
  readonly billingCity: Locator;
  readonly billingAddress1: Locator;
  readonly billingZip: Locator;
  readonly billingPhone: Locator;
  readonly billingContinueBtn: Locator;
  readonly shippingAddressContinueBtn: Locator;
  readonly shippingMethodContinueBtn: Locator;
  readonly creditCardPaymentMethod: Locator;
  readonly paymentMethodContinueBtn: Locator;
  readonly cardholderNameInput: Locator;
  readonly cardNumberInput: Locator;
  readonly expiryMonthSelect: Locator;
  readonly expiryYearSelect: Locator;
  readonly cardCodeInput: Locator;
  readonly paymentInfoContinueBtn: Locator;
  readonly confirmOrderBtn: Locator;
  readonly orderSuccessMessage: Locator;
  readonly orderContinueBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.billingCountry = page.locator('#BillingNewAddress_CountryId');
    this.billingCity = page.locator('#BillingNewAddress_City');
    this.billingAddress1 = page.locator('#BillingNewAddress_Address1');
    this.billingZip = page.locator('#BillingNewAddress_ZipPostalCode');
    this.billingPhone = page.locator('#BillingNewAddress_PhoneNumber');
    this.billingContinueBtn = page.locator('#billing-buttons-container input.button-1.new-address-next-step-button');
    this.shippingAddressContinueBtn = page.locator('#shipping-buttons-container input.button-1.new-address-next-step-button');
    this.shippingMethodContinueBtn = page.locator('#shipping-method-buttons-container input.button-1.shipping-method-next-step-button');
    this.creditCardPaymentMethod = page.locator("input[name='paymentmethod'][value='Payments.Manual']");
    this.paymentMethodContinueBtn = page.locator('#payment-method-buttons-container input.button-1.payment-method-next-step-button');
    this.cardholderNameInput = page.locator('#CardholderName');
    this.cardNumberInput = page.locator('#CardNumber');
    this.expiryMonthSelect = page.locator('#ExpireMonth');
    this.expiryYearSelect = page.locator('#ExpireYear');
    this.cardCodeInput = page.locator('#CardCode');
    this.paymentInfoContinueBtn = page.locator('#payment-info-buttons-container input.button-1.payment-info-next-step-button');
    this.confirmOrderBtn = page.locator('#confirm-order-buttons-container input.button-1.confirm-order-next-step-button');
    this.orderSuccessMessage = page.locator('.order-completed .title strong');
    this.orderContinueBtn = page.locator('.order-completed-continue-button');
  }
}
