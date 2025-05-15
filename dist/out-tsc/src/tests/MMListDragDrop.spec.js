import { test, expect } from '@playwright/test';
test.use({
    headless: true, // This ensures the browser opens with the test
});
// const testURL = 'http://localhost:4200/#/login'
const testURL = 'https://uatworkflow.eazyiot.in/#/login';
test.beforeEach(async ({ page }) => {
    await page.goto(testURL);
    await page.getByPlaceholder('user@domain.com').click();
    await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
    await page.getByPlaceholder('user@domain.com').press('Tab');
    await page.getByPlaceholder('*****').fill('Pass@1234');
    await page.getByPlaceholder('*****').press('Enter');
    await page.getByText('Choose this Org').click();
    await page.locator('#mat-snack-bar-container-live-0 svg').nth(1).click();
    await page.getByRole('button', { name: /^Playwright Testing$/ }).click();
    await page.locator('[id="\\30 0000884navBarFooterui"] svg').click();
    await page.getByRole('button', { name: 'Magic Mode' }).click();
    apiCallCount = 0;
    successfulStatuses = [];
});
let apiCallCount = 0;
let successfulStatuses = [];
test.describe('New Field Drop', () => {
    test.beforeEach(async ({ page }) => {
        //preconditions
    });
    test('type 1 Integer field at random column', async ({ page }) => {
        await page.waitForTimeout(500); // Optional, to make sure elements are loaded
        await dropField(page, 'Integer');
        //filling name, key, data Type
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Integer field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testint' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 2 Float field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'Float');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Float field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testflt' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 3 String field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'String');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('String field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('teststr' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 0 Boolean field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'Boolean');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Boolean field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testbool' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 5 Date & Time field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'dateTime');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Date & Time field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testdt' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 4 Selection field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'Selection');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Selection field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testselect' + randomString);
        await page.getByText('Choose a Data Type').click();
        // await page.getByRole('option', { name: 'VIEWs', exact: true }).click();
        await page.getByRole('option').nth(1).click();
        await page.getByRole('button', { name: 'Next' }).click();
        await page.getByPlaceholder('Enter Label').click();
        await page.getByPlaceholder('Enter Label').fill('option 1');
        await page.getByPlaceholder('Enter Label').press('Enter');
        await page.getByPlaceholder('Enter Label').fill('option2');
        await page.getByPlaceholder('Enter Label').press('Enter');
        await page
            .locator('.footerContainer > app-magic-button > .buttonStyle')
            .click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 7 Many to One field at random column', async ({ page }) => {
        await page.waitForTimeout(500); // Optional, to make sure elements are loaded
        await dropField(page, 'many-to-one');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Many to One field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testmto' + randomString);
        await page.getByRole('button', { name: 'Next' }).click();
        // await page.locator('div').filter({ hasText: /^Dashboards$/ }).nth(2).click();
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        // await page.waitForTimeout(2000); // Optional, to make sure elements are loaded
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 8 Many to Many field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'many-to-many');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Many to Many field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testmtm' + randomString);
        await page.getByRole('button', { name: 'Next' }).click();
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 16 Multi Selection field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'Multiple Selection');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Multi Selection field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testmutli' + randomString);
        await page.getByText('Choose a Data Type').click();
        // await page.getByRole('option', { name: 'VIEWs', exact: true }).click();
        await page.getByRole('option').nth(0).click();
        await page.getByRole('button', { name: 'Next' }).click();
        await page.getByPlaceholder('Enter Label').click();
        await page.getByPlaceholder('Enter Label').fill('option 1');
        await page.getByPlaceholder('Enter Label').press('Enter');
        await page.getByPlaceholder('Enter Label').fill('option2');
        await page.getByPlaceholder('Enter Label').press('Enter');
        await page
            .locator('.footerContainer > app-magic-button > .buttonStyle')
            .click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 17 Date field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'date');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Date field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testdate' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('type 18 Time field at random column', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'time');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Time field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testtime' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
});
test.describe('Existing Field Drop', () => {
    test('Existing Field at Random Column', async ({ page }) => {
        await page.waitForTimeout(1000);
        const typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'Existing Fields' })
            .first()
            .locator('div');
        // await typeOfFeildItem.click();
        const tableColumns = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        await tableColumns.last().waitFor({ state: 'visible' });
        tableColumns.highlight();
        const countOfColumns = await tableColumns.count();
        console.log('Count of Columns:', countOfColumns);
        // select a random column to drop the field
        const randomColumn = await tableColumns.nth(Math.floor(Math.random() * countOfColumns));
        // const randomColumn = await formBuilders.nth(3);
        await randomColumn.waitFor({ state: 'visible' });
        // await randomColumn.click();
        await randomColumn.highlight();
        dragAndDropOnTop(page, typeOfFeildItem, randomColumn, 30, 30);
        await expect(page.locator('//app-add-resource-modal')).toBeVisible(); //
        //select a particular item and press save in add resource modal
        await page.waitForTimeout(1000);
        const tableContent = page.locator('.mdc-data-table__content');
        const checkboxes = tableContent.locator('input[type="checkbox"]');
        // await checkboxes.highlight()
        checkboxes.nth(19).check();
        await page.waitForTimeout(500);
        //clicking add button
        await page.getByRole('button', { name: 'Add' }).click();
        //Common code
        let fieldviewDroppedinTable;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[0].data;
                const statusCode = jsonResponse.data[0].status;
                //Verify that api sends the correct success status code
                expect(statusCode === 201 || statusCode === 202).toBe(true);
                if (Object.keys(responseData).includes('view') &&
                    url.includes('/api/v2/create')) {
                    fieldviewDroppedinTable = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinTable);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinTable);
            }
        });
        // Toaster validation
        const toasterDiv = await page.locator('.toasterDiv');
        await toasterDiv.waitFor({ state: 'visible' });
        const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
            element.classList.contains('errorsMessage'));
        expect(hasErrorClass).toBe(false);
        const toasterTitle = await toasterDiv.locator('.title').textContent();
        const toasterMessage = await toasterDiv.locator('.message').textContent();
        console.log('Toaster title:', toasterTitle);
        console.log('Toaster message:', toasterMessage);
        // Verify visibility
        const columnItems = await page.locator('.grid-stack-item.tableColumns.hoverClass');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'hidden', timeout: 15000 });
        if (fieldviewDroppedinTable) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('column Item Count:', await columnItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
});
async function dragAndDropAtCenter(page, typeOfFeildItem, destination, offsetHeight, offsetWidth) {
    // Get the bounding box of the randomForm (destination)
    const destinationArea = await destination.boundingBox();
    if (destinationArea) {
        await destination.scrollIntoViewIfNeeded();
        // Hover over the typeOfFeildItem (source)
        await typeOfFeildItem.hover();
        // Start mouse drag
        await page.mouse.down();
        // Get the updated bounding box after scrolling into view
        const updatedDestinationArea = await destination.boundingBox();
        if (updatedDestinationArea)
            // Move the mouse to the center of the randomForm area with offsets to simulate drag
            await page.mouse.move(updatedDestinationArea.x +
                updatedDestinationArea.width / 2 +
                offsetWidth, updatedDestinationArea.y +
                updatedDestinationArea.height / 2 +
                offsetHeight, { steps: 60 });
        // Release the mouse to drop the item
        await page.mouse.up();
        await page.waitForTimeout(500);
    }
    else {
        throw new Error('The item or target area is not visible or interactable');
    }
}
async function dragAndDropOnTop(page, typeOfFeildItem, destination, offsetHeight, offsetWidth) {
    // Get the bounding box of the randomForm (destination)
    const destinationArea = await destination.boundingBox();
    if (destinationArea) {
        await destination.scrollIntoViewIfNeeded();
        // Hover over the typeOfFeildItem (source)
        await typeOfFeildItem.hover();
        // Start mouse drag
        await page.mouse.down();
        // Get the updated bounding box after scrolling into view
        const updatedDestinationArea = await destination.boundingBox();
        if (updatedDestinationArea)
            // Move the mouse to the center of the randomForm area with offsets to simulate drag
            await page.mouse.move(updatedDestinationArea.x + offsetWidth, updatedDestinationArea.y + offsetHeight, { steps: 60 });
        // Release the mouse to drop the item
        await page.mouse.up();
    }
    else {
        throw new Error('The item or target area is not visible or interactable');
    }
}
// function that takes typeOfFeildItem and drops the item in a random form
async function dropField(page, type) {
    // select the type icon
    let typeOfFeildItem;
    if (type === 'date') {
        // Now you know you've targeted the "date" item specifically
        typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'date' })
            .nth(1)
            .locator('div');
    }
    if (type === 'time') {
        // Now you know you've targeted the "date" item specifically
        typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'time' })
            .nth(1)
            .locator('div');
    }
    else {
        typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: type })
            .first()
            .locator('div');
    }
    //get all needed columns from the table
    const tableColumns = await page.locator('.grid-stack-item.tableColumns.hoverClass');
    await tableColumns.last().waitFor({ state: 'visible' });
    tableColumns.highlight();
    const countOfColumns = await tableColumns.count();
    console.log('Count of Columns:', countOfColumns);
    // select a random column to drop the field
    const randomColumn = await tableColumns.nth(Math.floor(Math.random() * countOfColumns));
    // const randomColumn = await formBuilders.nth(3);
    await randomColumn.waitFor({ state: 'visible' });
    // await randomColumn.click();
    await randomColumn.highlight();
    //call drag drop fucntion that takes typeOfField,destination,offsetHeight and offsetWidth
    dragAndDropOnTop(page, typeOfFeildItem, randomColumn, 30, 30);
    await page.locator('//app-new-field-modal').waitFor({ state: 'visible' });
    await expect(page.locator('//app-new-field-modal')).toBeVisible();
    // await page.pause();
    // return randomForm
}
//function that checks api response codes, toaster visibility, and item Visibility
async function checkApiToasterVisibility(page, onDroppedForm) {
    let fieldviewDroppedinForm;
    //READING API RESPONSES
    page.on('response', async (response) => {
        const url = response.url();
        console.log('api', url);
        if (response.url().includes('/api/v2/create') ||
            response.url().includes('/api/v4/update')) {
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());
            const responseData = jsonResponse.data[0].data;
            const statusCode = jsonResponse.data[0].status;
            //Verify that api sends the correct success status code
            expect(statusCode === 201 || statusCode === 202).toBe(true);
            // console.log('jsonresponse',responseBody,jsonResponse,responseData)
            if (Object.keys(responseData).includes('view') &&
                response.url().includes('/api/v2/create')) {
                fieldviewDroppedinForm = responseData._id;
                console.log('fieldview key', fieldviewDroppedinForm);
            }
            apiCallCount++; // Increment count for each call
            successfulStatuses.push(jsonResponse.data[0].status); // Store the status of the response
            console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
        }
    });
    //TOASTER VALIDATION
    const toasterDiv = await page.locator('.toasterDiv');
    // Wait for the toaster to be visible
    await toasterDiv.waitFor({ state: 'visible', timeout: 5000 });
    // Verify the toaster has an error class (indicating an error message)
    const hasErrorClass = await toasterDiv.evaluate((element) => element.classList.contains('errorMessage') ||
        element.classList.contains('errorsMessage'));
    expect(hasErrorClass).toBe(false); // Assert that one of the error classes is present
    // Optionally, check the content inside the toaster
    const toasterTitle = await toasterDiv.locator('.title').textContent();
    const toasterMessage = await toasterDiv.locator('.message').textContent();
    console.log('Toaster title: ', toasterTitle); // You can adjust the content based on your expected messages
    console.log('Toaster message: ', toasterMessage); // Check if it's the correct error message
    // await expect(toasterTitle).toContain('Error'); // Adjust t
    //VERIFY VISIBILITY OF DROPPED ITEM
    const formItems = await onDroppedForm.locator('.grid-stack-item');
    let element;
    await page.locator('app-loader').waitFor({ state: 'hidden', timeout: 15000 });
    if (fieldviewDroppedinForm) {
        element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
    }
    await element.waitFor({ state: 'visible' });
    console.log('form Item Count:', await formItems.count());
    element.highlight();
    element.click();
    await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
}
async function deleteItemAfterDrop(page, element) {
    //delete created item
    // await page.locator('#mat-snack-bar-container-live-1 svg').nth(1).click();
    const toasterDiv = await page.locator('.toasterDiv');
    const icon = toasterDiv.locator('[svgicon="modalcross"]');
    await icon.click();
    await page.locator('div:nth-child(3)').first().click();
    const removeButton = page.getByRole('button', { name: 'Remove' });
    await removeButton.waitFor({ state: 'visible' });
    await removeButton.click();
    await page
        .locator('app-button')
        .filter({ hasText: 'Delete' })
        .locator('label')
        .locator('svg')
        .click();
    await page.waitForTimeout(1000);
    await element.waitFor({ state: 'detached' });
}
function generateRandomLowercaseString(length = 5) {
    const characters = 'abcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('');
}
//# sourceMappingURL=MMListDragDrop.spec.js.map