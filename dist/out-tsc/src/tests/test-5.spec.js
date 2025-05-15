import { test } from '@playwright/test';
test.use({
    headless: false, // This ensures the browser opens with the test
});
test('test', async ({ page }) => {
    await page.goto('http://localhost:4200/#/login');
    await page.getByPlaceholder('user@domain.com').click();
    await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
    await page.getByPlaceholder('user@domain.com').press('Tab');
    await page.getByPlaceholder('*****').fill('Pass@1234');
    await page.getByPlaceholder('*****').press('Enter');
    await page.getByText('Choose this Org').click();
    await page.locator('#mat-snack-bar-container-live-0 svg').nth(1).click();
    await page.locator('[id="\\30 0000884navBarFooterui"] div').nth(1).click();
    await page.getByRole('button', { name: 'Magic Mode' }).click();
    await page.locator('div:nth-child(5) > .view').click();
    // Locate the navbar body by its class
    const navbarBody = page.locator('.navbarBody');
    // Locate the grid stack items within the navbar body
    const navBarItems = navbarBody.locator('.grid-stack-item');
    // await navBarItems.highlight()
    // await navBarItems.click()
    // //filter
    // await page.locator('#bodyGridMM > div > .grid-stack-content').first().highlight();
    // await page.locator('#bodyGridMM > div > .grid-stack-content').first().click();
    // //groupBy
    // await page.locator('#bodyGridMM > div:nth-child(2) > .grid-stack-content').click();
    // await page.locator('#bodyGridMM > div:nth-child(2) > .grid-stack-content').highlight();
    // await page.locator('#headerGridMM div').filter({ hasText: 'Filter' }).first().click();
    // await page.locator('#headerGridMM div').filter({ hasText: 'Group By' }).first().click();
    // const element = await page.locator('.grid-stack-item.tableColumns.hoverClass');
    await page.waitForTimeout(2000);
    // element.highlight()
    // element.nth(1).click();
    await page.waitForTimeout(2000);
    // await page.locator('[id="\\30 000050200000510column"] div').filter({ hasText: 'Name.1' }).first().click();
    // await page.locator('[id="\\30 000117600000510column"] div').filter({ hasText: 'Application' }).first().click();
});
//# sourceMappingURL=test-5.spec.js.map