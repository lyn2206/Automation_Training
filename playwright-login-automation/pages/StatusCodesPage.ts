import { type Locator, type Page } from '@playwright/test';

export class StatusCodesPage {
  readonly content: Locator;
  readonly hereLink: Locator;

  constructor(private readonly page: Page) {
    this.content = page.locator('#content');
    this.hereLink = this.content.getByRole('link', { name: 'here', exact: true });
  }

  async goto() {
    await this.page.goto('/status_codes');
  }

  async openStatusCode(code: number) {
    await this.content.getByRole('link', { name: String(code), exact: true }).click();
  }

  async backToList() {
    await this.hereLink.click();
  }
}
