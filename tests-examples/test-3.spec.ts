import { test, expect } from '@playwright/test';

test('addDevice', async ({ page }) => {


  // page.on('response', (response) => {
  //   const url = response.url();
  //   console.log(response, url)
  // });
  
  await page.goto('http://localhost:4200/#/login');
  await page.getByPlaceholder('user@domain.com').click();
  await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
  await page.getByPlaceholder('user@domain.com').press('Tab');
  await page.getByPlaceholder('*****').fill('Pass@123');
  await page.getByPlaceholder('*****').press('Enter');
  await page.getByText('Choose this Org').click();
  await page.getByRole('button', { name: 'Devices' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('row', { name: 'New test DT' }).getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByPlaceholder('Enter Value').click();
  await page.getByPlaceholder('Enter Value').fill('new Test device');
  await page.locator('#mat-select-value-3').click();
  await page.getByRole('option', { name: 'Bar', exact: true }).click();
  await page.locator('#mat-select-4').click();
  await page.getByText('Test Super').click();
  await page.getByLabel('Test Super').press('Escape');
  await page.locator('[id="\\30 001756700006688form"] span').nth(1).click();
  await page.waitForTimeout(1000)
});