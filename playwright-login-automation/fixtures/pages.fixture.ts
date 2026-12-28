import { test as base } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { LoginPage } from '../pages/LoginPage';
import { MultiSelectPage } from '../pages/MultiSelectPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { UploadPage } from '../pages/UploadPage';

type PageFixtures = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multiSelectPage: MultiSelectPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  checkboxesPage: async ({ page }, use) => use(new CheckboxesPage(page)),
  dropdownPage: async ({ page }, use) => use(new DropdownPage(page)),
  multiSelectPage: async ({ page }, use) => use(new MultiSelectPage(page)),
  statusCodesPage: async ({ page }, use) => use(new StatusCodesPage(page)),
  uploadPage: async ({ page }, use) => use(new UploadPage(page)),
});

export { expect } from '@playwright/test';
