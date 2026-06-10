import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly registerLink: Locator;
  readonly loginEmailInHeader: Locator;
  readonly computersMenu: Locator;
  readonly desktopsMenuItem: Locator;
  readonly shoppingCartHeaderLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.loginEmailInHeader = page.locator('.header-links a.account');
    this.computersMenu = page.locator('ul.top-menu > li').filter({ hasText: 'Computers' }).first();
    this.desktopsMenuItem = page.getByRole('link', { name: 'Desktops' }).first();
    this.shoppingCartHeaderLink = page.getByRole('link', { name: 'Shopping cart' }).first();
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'commit', timeout: 60_000 });
  }
}
