import { type Locator, type Page } from '@playwright/test';

export class CheckboxesPage {
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;

  constructor(private readonly page: Page) {
    // The checkboxes have no label or id, so they are located by position.
    const checkboxes = page.locator('#checkboxes').getByRole('checkbox');
    this.checkbox1 = checkboxes.nth(0);
    this.checkbox2 = checkboxes.nth(1);
  }

  async goto() {
    await this.page.goto('/checkboxes');
  }
}
