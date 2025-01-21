import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/#/login');
  await page.getByPlaceholder('user@domain.com').click();
  await page.getByPlaceholder('user@domain.com').fill('');
  await page.getByPlaceholder('user@domain.com').press('CapsLock');
  await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
  await page.getByPlaceholder('*****').click();
  await page.getByPlaceholder('*****').fill('Pass@123');
  await page.getByPlaceholder('*****').press('Enter');
  await page.getByText('Choose this Org').click();
  await page.getByRole('button', { name: 'Playwright Testing', exact: true }).click();
  await page.getByText('MM Detail view').click();
  await page.locator('[id="\\30 0000884navBarFooterui"] div').nth(1).click();
  await page.getByRole('button', { name: 'Magic Mode' }).click();
  await page.locator('app-magic-cards').filter({ hasText: 'Integer' }).locator('div').click();
  await page.locator('app-magic-cards').filter({ hasText: 'Integer' }).locator('div').click();
  await page.getByPlaceholder('Enter Label').click();
  await page.getByPlaceholder('Enter Label').fill('Integer field');
  await page.getByPlaceholder('Enter Label').press('Tab');
  await page.getByPlaceholder('Enter key').fill('testintlasdk');
  await page.getByRole('button', { name: 'Save' }).click();




  await page.locator('#mat-input-73').click();
  await page.locator('#mat-input-73').click();
  await expect(page.getByText('Success', { exact: true })).toBeVisible();
  await page.locator('#mat-snack-bar-container-live-1 div').filter({ hasText: 'Success Provided data updated' }).nth(1).click();
  await page.locator('#mat-snack-bar-container-live-1 svg').nth(1).click();

await page.getByRole('button', { name: 'Save' }).click();
await expect(page.locator('#mat-snack-bar-container-live-2 div').filter({ hasText: 'Failed to Create data Unique' }).nth(1)).toBeVisible();
await page.getByText('Failed to Create data').click();
await page.getByText('Unique Validation Failed For').click();
await page.locator('#mat-snack-bar-container-live-2 svg').nth(1).click();



await page.getByRole('button', { name: 'Save' }).click();
await expect(page.locator('#mat-snack-bar-container-live-3 svg').first()).toBeVisible();
await page.getByText('Failed to Create data').click();
await page.locator('#mat-snack-bar-container-live-3 svg').nth(1).click();
await page.locator('app-container').click();
});