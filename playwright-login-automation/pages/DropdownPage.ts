import { type Locator, type Page } from '@playwright/test';

export class DropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async goto() {
    await this.page.goto('/dropdown');
  }

  async selectByLabel(label: string) {
    await this.dropdown.selectOption({ label });
  }
}
