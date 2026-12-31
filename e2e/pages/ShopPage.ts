import { expect, type Page } from '@playwright/test';
import { type ThemeType } from '../../src/theme-context.ts';

export class ShopPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(to: string = '/') {
    await this.page.goto(to);
  }

  async addProductCup() {
    await this.page
      .getByRole('button', { name: /добавить/iu })
      .first()
      .click();
  }

  async decreaseProductCup() {
    await this.page.getByRole('button', { name: /-/iu }).first().click();
  }

  async checkCupToBeVisible(count: number) {
    await expect(this.page.getByText('Название: Кружка')).toBeVisible();
    await expect(this.page.getByText(`Количество ${count}`, { exact: true })).toBeVisible();
  }

  async clickOnCartLink() {
    await this.page.getByRole('link', { name: /cart/iu }).click();
    await expect(this.page).toHaveURL('/cart');
  }

  async changeTheme(theme: ThemeType) {
    await this.page.getByRole('combobox', { name: /тема/iu }).selectOption(theme);
  }

  async checkTheme(theme: ThemeType) {
    const htmlLocator = this.page.locator('html');

    await expect(htmlLocator).toHaveAttribute('data-theme', theme);
  }
}
