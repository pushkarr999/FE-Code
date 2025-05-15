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
    await page.locator('.viewSwitcher > div:nth-child(2)').click();
    apiCallCount = 0;
    successfulStatuses = [];
});
let apiCallCount = 0;
let successfulStatuses = [];
test.describe('New Field Drop', () => {
    test('Type 1 Integer field on random form', async ({ page }) => {
        await page.waitForTimeout(500); // Optional, to make sure elements are loaded
        let onDroppedForm = await dropField(page, 'Integer');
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        await page.waitForTimeout(1500);
        element.highlight();
        element.click();
        await page.waitForTimeout(500);
        element.click();
        // //delete created item
        // await page.locator('#mat-snack-bar-container-live-1 svg').nth(1).click();
        // await page.locator('div:nth-child(3)').first().click();
        // const removeButton = page.getByRole('button', { name: 'Remove' });
        // await removeButton.waitFor({ state: 'visible' });
        // await removeButton.click();
        // await page.locator('app-button').filter({ hasText: 'Delete' }).locator('label').locator('svg').click();
        // await page.waitForTimeout(1000);
        // await element.waitFor({ state: 'detached' });
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 2 Float field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 3 String field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 0 Boolean field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        //wait for loader to stop
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 5 Date & Time field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 4 Selection field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 6 One to Many on random form', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        await dropField(page, 'one-to-many');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('One to Many field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testotm' + randomString);
        await page.getByRole('button', { name: 'Next' }).click();
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        await page.getByRole('button', { name: 'Save' }).click();
        // await page.pause();
        //Common code
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        const box = await element.boundingBox();
        await page.mouse.click(box.x + 70, box.y + box.height / 2);
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    // one to many table on container
    test('Type 6 One to Many table on container', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        const typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'one-to-many' })
            .first()
            .locator('div');
        const container = await page.locator('app-container');
        const containerArea = await container.boundingBox();
        dragAndDropOnTop(page, typeOfFeildItem, container, 30, 30);
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('One to Many field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testotm' + randomString);
        // await page.getByRole('button', { name: 'Next' }).click();
        const nextButton = page.getByRole('button', { name: 'Next' });
        const saveButton = page.getByRole('button', { name: 'Save' });
        // Click on the 'Next' button if it's visible, otherwise click on the 'Save' button
        if (await nextButton.isVisible()) {
            await nextButton.click();
        }
        else if (await saveButton.isVisible()) {
            await saveButton.click();
        }
        else {
            throw new Error('Neither "Next" nor "Save" button is available');
        }
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinForm;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[1]?.data;
                if (responseData) {
                    const statusCode = jsonResponse.data[1]?.status;
                    //Verify that api sends the correct success status code
                    expect(statusCode == 201 || statusCode == 202).toBe(true);
                    if (Object.keys(responseData).includes('view') &&
                        url.includes('/api/v2/create') &&
                        Object.keys(responseData).includes('fields_id')) {
                        fieldviewDroppedinForm = responseData._id;
                        console.log('fieldview key', fieldviewDroppedinForm);
                    }
                    apiCallCount++;
                    successfulStatuses.push(jsonResponse.data[1].status);
                }
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 7 Many to One field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 8 Many to Many field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    // many to many table on container
    test('Type 8 Many to Many table on container', async ({ page }) => {
        test.setTimeout(45000);
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        const typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'many-to-many' })
            .first()
            .locator('div');
        const container = await page.locator('app-container');
        const containerArea = await container.boundingBox();
        dragAndDropOnTop(page, typeOfFeildItem, container, 30, 30);
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('One to Many field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testotm' + randomString);
        // await page.getByRole('button', { name: 'Next' }).click();
        const nextButton = page.getByRole('button', { name: 'Next' });
        const saveButton = page.getByRole('button', { name: 'Save' });
        // Click on the 'Next' button if it's visible, otherwise click on the 'Save' button
        if (await nextButton.isVisible()) {
            await nextButton.click();
        }
        else if (await saveButton.isVisible()) {
            await saveButton.click();
        }
        else {
            throw new Error('Neither "Next" nor "Save" button is available');
        }
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinForm;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[1]?.data;
                if (responseData) {
                    const statusCode = jsonResponse.data[1]?.status;
                    //Verify that api sends the correct success status code
                    expect(statusCode == 201 || statusCode == 202).toBe(true);
                    if (Object.keys(responseData).includes('view') &&
                        url.includes('/api/v2/create') &&
                        Object.keys(responseData).includes('fields_id')) {
                        fieldviewDroppedinForm = responseData._id;
                        console.log('fieldview key', fieldviewDroppedinForm);
                    }
                    apiCallCount++;
                    successfulStatuses.push(jsonResponse.data[1].status);
                }
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 9 Related field on random form', async ({ page }) => {
        await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
        dropField(page, 'related field');
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Related field');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testrlt' + randomString);
        await page.getByRole('button', { name: 'Next' }).click();
        const dataItems = await page.locator('div.displayModel');
        await dataItems.last().waitFor({ state: 'visible' });
        await dataItems.locator('div').first().click();
        const dataItemlevel2 = await page.locator('div.displayModel');
        await dataItemlevel2.last().waitFor({ state: 'visible' });
        await dataItemlevel2.locator('div').first().click();
        await page.getByRole('button', { name: 'Save' }).click();
        // await page.pause()
        //Common code
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 16 Multi Selection field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 17 Date field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Type 18 Time field on random form', async ({ page }) => {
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
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        const box = await element.boundingBox();
        await page.mouse.click(box.x + 70, box.y + box.height / 2);
        // element.click();
        await page.waitForTimeout(1000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
});
test.describe('New Component Drop', () => {
    test('Dropping Form on Container', async ({ page }) => {
        await page.waitForTimeout(1000);
        const typeOfFeildItem = await page
            .locator('app-magic-cards')
            .filter({ hasText: 'form' })
            .first()
            .locator('div');
        // await typeOfFeildItem.click();
        const container = await page.locator('app-container');
        const containerArea = await container.boundingBox();
        dragAndDropOnTop(page, typeOfFeildItem, container, 30, 30);
        await expect(page.locator('//app-new-field-modal')).toBeVisible();
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Playwright Dropped Form');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testfrom' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(jsonResponse.data[0].status);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(2000);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
    test('Dropping Table on Container', async ({ page }) => {
        await page.waitForTimeout(1000);
        //hardcoded way of getting type of item using id
        const typeOfFeildItem = page
            .locator('div[id="5"].grid-stack-content.fillParent')
            .first();
        const container = await page.locator('app-container');
        const containerArea = await container.boundingBox();
        dragAndDropOnTop(page, typeOfFeildItem, container, 30, 30);
        await expect(page.locator('//app-new-field-modal')).toBeVisible();
        const randomString = generateRandomLowercaseString();
        await page
            .locator('div')
            .filter({ hasText: /^Name:$/ })
            .nth(1)
            .locator('input')
            .fill('Playwright Dropped Table');
        await page
            .locator('div')
            .filter({ hasText: /^Key:$/ })
            .nth(1)
            .locator('input')
            .fill('testtable' + randomString);
        //clicking save button
        await page.getByRole('button', { name: 'Save' }).click();
        //Common code
        let fieldviewDroppedinForm;
        // Reading API responses
        page.on('response', async (response) => {
            const url = response.url();
            console.log('api', url);
            if (url.includes('/api/v2/create') || url.includes('/api/v4/update')) {
                const responseBody = await response.body();
                const jsonResponse = JSON.parse(responseBody.toString());
                const responseData = jsonResponse.data[1]?.data;
                if (responseData) {
                    const statusCode = jsonResponse.data[1]?.status;
                    //Verify that api sends the correct success status code
                    expect(statusCode == 201 || statusCode == 202).toBe(true);
                    if (Object.keys(responseData).includes('view') &&
                        url.includes('/api/v2/create') &&
                        Object.keys(responseData).includes('fields_id')) {
                        fieldviewDroppedinForm = responseData._id;
                        console.log('fieldview key', fieldviewDroppedinForm);
                    }
                    apiCallCount++;
                    successfulStatuses.push(jsonResponse.data[1].status);
                }
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
        element.highlight();
        element.click();
        await page.waitForTimeout(1500);
        //delete dropped item for clean up purposes
        await deleteItemAfterDrop(page, element);
    });
});
test.describe('Dropping Existing Field', () => {
    test('Existing Field on Random form', async ({ page }) => {
        await page.waitForTimeout(500); // Optional, to make sure elements are loaded
        let onDroppedForm = await dropField(page, 'Existing Fields');
        await expect(page.locator('//app-add-resource-modal')).toBeVisible();
        //select a particular item and press save in add resource modal
        await page.waitForTimeout(1000);
        const tableContent = page.locator('.mdc-data-table__content');
        const checkboxes = tableContent.locator('input[type="checkbox"]');
        checkboxes.nth(16).check();
        await page.waitForTimeout(500);
        //clicking add button
        await page.getByRole('button', { name: 'Add' }).click();
        //Common code
        let fieldviewDroppedinForm;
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
                    fieldviewDroppedinForm = responseData._id;
                    console.log('fieldview key', fieldviewDroppedinForm);
                }
                apiCallCount++;
                successfulStatuses.push(statusCode);
                console.log('create/update api called', apiCallCount, successfulStatuses, responseData, fieldviewDroppedinForm);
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
        const formItems = await page.locator('.grid-stack-item');
        let element;
        await page
            .locator('app-loader')
            .waitFor({ state: 'detached', timeout: 15000 });
        if (fieldviewDroppedinForm) {
            element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
        }
        await element.waitFor({ state: 'visible' });
        console.log('form Item Count:', await formItems.count());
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
                offsetHeight, { steps: 30 });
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
            await page.mouse.move(updatedDestinationArea.x + offsetWidth, updatedDestinationArea.y + offsetHeight, { steps: 30 });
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
    //get all needed froms from the Container
    const container = await page.locator('app-container');
    const formBuilders = await container.locator('app-form-builder:not(:has-text("MetaData"))');
    await formBuilders.last().waitFor({ state: 'visible' });
    formBuilders.highlight();
    const countOfForms = await formBuilders.count();
    console.log('Count of Forms:', countOfForms);
    // select a random form to drop the field
    const randomForm = await formBuilders.nth(Math.floor(Math.random() * countOfForms));
    // const randomForm = await formBuilders.nth(3);
    await randomForm.waitFor({ state: 'visible' });
    // await randomForm.click();
    await randomForm.highlight();
    //call drag drop fucntion that takes typeOfField,destination,offsetHeight and offsetWidth
    dragAndDropAtCenter(page, typeOfFeildItem, randomForm, 50, 0);
    if (type != 'Existing Fields') {
        await page.locator('//app-new-field-modal').waitFor({ state: 'visible' });
        await expect(page.locator('//app-new-field-modal')).toBeVisible();
    }
    return randomForm;
}
//function that checks api response codes, toaster visibility, and item Visibility
// async function checkApiToasterVisibility(page: Page, onDroppedForm: Locator) {
//   let fieldviewDroppedinForm: any;
//   //READING API RESPONSES
//   page.on('response', async (response) => {
//     const url = response.url();
//     console.log('api',url)
//     if (response.url().includes('/api/v2/create') || response.url().includes('/api/v4/update')) {
//       const responseBody = await response.body();
//       const jsonResponse = JSON.parse(responseBody.toString());
//       const responseData = jsonResponse.data[0].data
//       const statusCode = jsonResponse.data[0].status
//       //Verify that api sends the correct success status code
//       expect(statusCode === 201 || statusCode=== 202).toBe(true);
//       // console.log('jsonresponse',responseBody,jsonResponse,responseData)
//       if(Object.keys(responseData).includes('view') && response.url().includes('/api/v2/create')){
//         fieldviewDroppedinForm = responseData._id
//         console.log('fieldview key',fieldviewDroppedinForm)
//       }
//       apiCallCount++; // Increment count for each call
//       successfulStatuses.push(jsonResponse.data[0].status); // Store the status of the response
//       console.log('create/update api called',apiCallCount,successfulStatuses,responseData,fieldviewDroppedinForm)
//     }
//   });
//   //TOASTER VALIDATION
//   const toasterDiv = await page.locator('.toasterDiv');
//   // Wait for the toaster to be visible
//   await toasterDiv.waitFor({ state: 'visible', timeout: 5000 });
//   // Verify the toaster has an error class (indicating an error message)
//   const hasErrorClass = await toasterDiv.evaluate(
//     (element) => element.classList.contains('errorMessage') || element.classList.contains('errorsMessage')
//   );
//   expect(hasErrorClass).toBe(false); // Assert that one of the error classes is present
//   // Optionally, check the content inside the toaster
//   const toasterTitle = await toasterDiv.locator('.title').textContent();
//   const toasterMessage = await toasterDiv.locator('.message').textContent();
//   console.log('Toaster title: ', toasterTitle); // You can adjust the content based on your expected messages
//   console.log('Toaster message: ', toasterMessage); // Check if it's the correct error message
//   // await expect(toasterTitle).toContain('Error'); // Adjust t
//   //VERIFY VISIBILITY OF DROPPED ITEM
//   const formItems = await onDroppedForm.locator('.grid-stack-item')
//   let element:any
//   await page.locator('app-loader').waitFor({ state: 'detached', timeout: 15000 });
//   if(fieldviewDroppedinForm){
//     element = await page.locator(`//*[@gs-id="${fieldviewDroppedinForm}"]`);
//   }
//   await element.waitFor({ state: 'visible' });
//   console.log('form Item Count:', await formItems.count())
//   element.highlight()
//   element.click()
//   await page.waitForTimeout(1000); // Optional, to make sure elements are loaded
// }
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
//# sourceMappingURL=MMDetailDragDrop.spec.js.map