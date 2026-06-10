import { expect, Locator, test } from '@playwright/test';
import { billingAddress, expectedProductName, paymentCard } from '../../src/data/ui-testdata/ui-checkout-data';
import { createUniqueUser } from '../../src/utils/user';
import { CheckoutPage } from '../../src/pages/checkout.page';
import { HomePage } from '../../src/pages/home.page';
import { RegisterPage } from '../../src/pages/register.page';

test('Register and place order then verify order details', async ({ page }) => {
  const clickIfVisible = async (locator: Locator, timeout = 8_000): Promise<boolean> => {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      await locator.click();
      return true;
    } catch {
      return false;
    }
  };

  const home = new HomePage(page);
  const register = new RegisterPage(page);
  const checkout = new CheckoutPage(page);
  const user = createUniqueUser();

  await home.goto();

  await home.registerLink.click();
  await register.fillAndSubmit(user);

  await expect(register.successMessage).toContainText('Your registration completed');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(home.loginEmailInHeader).toHaveText(user.email);

  await home.computersMenu.hover();
  await home.desktopsMenuItem.click();

  await page.locator('.product-title').getByRole('link', { name: expectedProductName, exact: true }).click();
  await page.locator('#add-to-cart-button-72').click();
  await expect(page.locator('#bar-notification')).toContainText('The product has been added to your shopping cart');

  await home.shoppingCartHeaderLink.click();
  await page.locator('#CountryId').selectOption({ label: billingAddress.country });
  await page.locator('#termsofservice').check();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await checkout.billingCountry.selectOption({ label: billingAddress.country });
  await checkout.billingCity.fill(billingAddress.city);
  await checkout.billingAddress1.fill(billingAddress.address1);
  await checkout.billingZip.fill(billingAddress.zip);
  await checkout.billingPhone.fill(billingAddress.phone);
  await checkout.billingContinueBtn.click();

  await clickIfVisible(checkout.shippingAddressContinueBtn);
  await clickIfVisible(checkout.shippingMethodContinueBtn);

  let paymentMethodStepVisible = false;
  try {
    await checkout.paymentMethodContinueBtn.waitFor({ state: 'visible', timeout: 8_000 });
    paymentMethodStepVisible = true;
  } catch {
    paymentMethodStepVisible = false;
  }

  if (paymentMethodStepVisible) {
    if (await checkout.creditCardPaymentMethod.isVisible()) {
      await checkout.creditCardPaymentMethod.check();
    } else {
      await page.getByLabel('Credit Card').check();
    }
    await checkout.paymentMethodContinueBtn.click();
  }

  await checkout.cardholderNameInput.waitFor({ state: 'visible', timeout: 20_000 });
  await checkout.cardholderNameInput.fill(paymentCard.cardholderName);
  await checkout.cardNumberInput.fill(paymentCard.cardNumber);
  await checkout.expiryMonthSelect.selectOption(paymentCard.expiryMonth);
  await checkout.expiryYearSelect.selectOption(paymentCard.expiryYear);
  await checkout.cardCodeInput.fill(paymentCard.cvv);
  await checkout.paymentInfoContinueBtn.click();

  await checkout.confirmOrderBtn.click();

  await expect(checkout.orderSuccessMessage).toHaveText('Your order has been successfully processed!');
  await checkout.orderContinueBtn.click();

  await home.loginEmailInHeader.click();
  await page.locator('.block-account-navigation').getByRole('link', { name: 'Orders' }).click();
  await page.getByRole('button', { name: 'Details' }).first().click();

  const orderedProductRow = page
    .getByRole('row')
    .filter({ has: page.getByRole('link', { name: expectedProductName, exact: true }) })
    .first();
  await expect(orderedProductRow).toBeVisible();

  await expect(orderedProductRow.getByRole('cell').nth(2)).toContainText('1');
});

