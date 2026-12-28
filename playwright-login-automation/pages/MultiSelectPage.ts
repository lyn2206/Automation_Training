import { type Locator, type Page } from '@playwright/test';

export class MultiSelectPage {
  readonly fruits: Locator;
  readonly selectedOptions: Locator;

  constructor(private readonly page: Page) {
    this.fruits = page.locator('#fruits');
    this.selectedOptions = this.fruits.locator('option:checked');
  }

  async goto() {
    // Hosted on a different site, so baseURL is not used here.
    await this.page.goto('https://output.jsbin.com/osebed/2');
  }

  async selectFruits(values: string[]) {
    await this.fruits.selectOption(values);
  }
}
