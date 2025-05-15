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
    await page.locator('div:nth-child(5) > .view').click();
    apiCallCount = 0;
    successfulStatuses = [];
});
let apiCallCount = 0;
let successfulStatuses = [];
test('New type 12 Model field', async ({ page }) => {
    await page.waitForTimeout(1000);
    const typeOfFeildItem = await page
        .locator('app-magic-cards')
        .filter({ hasText: 'Model' })
        .first()
        .locator('div');
    // await typeOfFeildItem.click();
    // Locate the navbar body by its class
    const navbarBody = page.locator('.navbarBody');
    await navbarBody.waitFor({ state: 'visible' });
    await navbarBody.highlight();
    // Locate the grid stack items within the navbar body
    const navBarItems = navbarBody.locator('.grid-stack-item');
    console.log('Count of items:', await navBarItems.count());
    dragAndDropOnTop(page, typeOfFeildItem, navbarBody, 30, 30);
    await expect(page.locator('//app-nav-bar-modal')).toBeVisible(); //
    await page.getByRole('button', { name: 'New Model' }).click();
    //filling name, key, data Type
    const randomString = generateRandomLowercaseString();
    await page
        .locator('div')
        .filter({ hasText: /^Name:$/ })
        .nth(1)
        .locator('input')
        .fill('Model field' + ' ' + randomString.slice(0, 3));
    await page
        .locator('div')
        .filter({ hasText: /^Key:$/ })
        .nth(1)
        .locator('input')
        .fill('testmdl' + randomString);
    //clicking save button
    await page.getByRole('button', { name: 'Save' }).click();
    //Common codefilterColumn
    let fieldviewDroppedinTable;
    // Reading API responses
    page.on('response', async (response) => {
        const url = response.url();
        console.log('api', url);
        if (url.endsWith('/create') || url.includes('/api/v4/update')) {
            //url.includes('/api/v2/createModel') ||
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
        else if (url.endsWith('/createModel')) {
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());
            const responseData = jsonResponse.result.modal[0];
            const statusCode = jsonResponse.status;
            //Verify that api sends the correct success status code
            expect(statusCode == 'success').toBe(true);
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
    const columnItems = await page.locator('.grid-stack-item');
    let element;
    await page
        .locator('app-loader')
        .waitFor({ state: 'detached', timeout: 15000 });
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
test('New type 21 Sub Model Field', async ({ page }) => {
    await page.waitForTimeout(1000);
    const typeOfFeildItem = await page
        .locator('app-magic-cards')
        .filter({ hasText: 'Model' })
        .first()
        .locator('div');
    // await typeOfFeildItem.click();
    // Locate the navbar body by its class
    const navbarBody = page.locator('.navbarBody');
    await navbarBody.waitFor({ state: 'visible' });
    await navbarBody.highlight();
    // Locate the grid stack items within the navbar body
    const navBarItems = navbarBody.locator('.grid-stack-item');
    console.log('Count of items:', await navBarItems.count());
    dragAndDropOnTop(page, typeOfFeildItem, navbarBody, 30, 30);
    await expect(page.locator('//app-nav-bar-modal')).toBeVisible(); //
    await page.getByRole('button', { name: 'Existing Model' }).click();
    const subModelItems = await page
        .locator('.displayModel')
        .locator('.popupLabels');
    await subModelItems.last().waitFor({ state: 'visible' });
    const randomItem = await subModelItems.nth(Math.floor(Math.random() * (await subModelItems.count())));
    const labelText = await randomItem.locator('.labelText').textContent();
    console.log('labeltext:', labelText, 'count:', Math.floor(Math.random() * (await subModelItems.count())));
    await randomItem.click();
    //clicking next button
    await page.getByRole('button', { name: 'Next' }).click();
    //filling name, key, data Type
    const randomString = generateRandomLowercaseString();
    await page
        .locator('div')
        .filter({ hasText: /^Name:$/ })
        .nth(1)
        .locator('input')
        .fill(labelText + ' ' + 'Sub Model');
    await page
        .locator('div')
        .filter({ hasText: /^Key:$/ })
        .nth(1)
        .locator('input')
        .fill('testsmdl' + randomString);
    // await page.pause()
    //clicking save button
    await page.getByRole('button', { name: 'Save' }).click();
    //Common codefilterColumn
    let fieldviewDroppedinTable;
    // Reading API responses
    page.on('response', async (response) => {
        const url = response.url();
        console.log('api', url);
        if (url.endsWith('/create') || url.includes('/api/v4/update')) {
            //url.includes('/api/v2/createModel') ||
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
        else if (url.endsWith('/createModel')) {
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());
            const responseData = jsonResponse.result.modal[0];
            const statusCode = jsonResponse.status;
            //Verify that api sends the correct success status code
            expect(statusCode == 'success').toBe(true);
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
    const columnItems = await page.locator('.grid-stack-item');
    let element;
    await page
        .locator('app-loader')
        .waitFor({ state: 'detached', timeout: 15000 });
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
test('Existing Model Field', async ({ page }) => {
    await page.waitForTimeout(1000);
    const typeOfFeildItem = await page
        .locator('app-magic-cards')
        .filter({ hasText: 'Existing Field' })
        .first()
        .locator('div');
    // await typeOfFeildItem.click();
    // Locate the navbar body by its class
    const navbarBody = page.locator('.navbarBody');
    await navbarBody.waitFor({ state: 'visible' });
    await navbarBody.highlight();
    // Locate the grid stack items within the navbar body
    const navBarItems = navbarBody.locator('.grid-stack-item');
    console.log('Count of items:', await navBarItems.count());
    dragAndDropOnTop(page, typeOfFeildItem, navbarBody, 30, 30);
    await expect(page.locator('//app-add-resource-modal')).toBeVisible(); //
    // await page.getByRole('button', { name: 'New Model' }).click();
    //select a particular item and press save in add resource modal
    await page.waitForTimeout(1000);
    const tableContent = page.locator('.mdc-data-table__content');
    const checkboxes = tableContent.locator('input[type="checkbox"]');
    // await checkboxes.highlight()
    checkboxes.nth(16).check();
    await page.waitForTimeout(500);
    // await page.pause();
    //clicking add button
    await page.getByRole('button', { name: 'Add' }).click();
    // //filling name, key, data Type
    // const randomString = generateRandomLowercaseString()
    // await page.locator('div').filter({ hasText: /^Name:$/ }).nth(1).locator('input').fill('Model field' + ' ' + randomString.slice(0,3))
    // await page.locator('div').filter({ hasText: /^Key:$/ }).nth(1).locator('input').fill('testmdl'+ randomString)
    // //clicking save button
    // await page.getByRole('button', { name: 'Save' }).click();
    //Common code
    let fieldviewDroppedinTable;
    // Reading API responses
    page.on('response', async (response) => {
        const url = response.url();
        console.log('api', url);
        if (url.endsWith('/create') || url.includes('/api/v4/update')) {
            //url.includes('/api/v2/createModel') ||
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
        else if (url.endsWith('/createModel')) {
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());
            const responseData = jsonResponse.result.modal[0];
            const statusCode = jsonResponse.status;
            //Verify that api sends the correct success status code
            expect(statusCode == 'success').toBe(true);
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
    const columnItems = await page.locator('.grid-stack-item');
    let element;
    await page
        .locator('app-loader')
        .waitFor({ state: 'detached', timeout: 15000 });
    if (fieldviewDroppedinTable) {
        element = await page.locator(`//*[@gs-id="${fieldviewDroppedinTable}"]`);
    }
    // await element.waitFor({ state: 'visible' });
    await expect(element).toBeVisible();
    console.log('column Item Count:', await columnItems.count());
    element.highlight();
    element.click();
    await page.waitForTimeout(1000);
    //delete dropped item for clean up purposes
    await deleteItemAfterDrop(page, element);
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
async function deleteItemAfterDrop(page, element) {
    //delete created item
    // await page.locator('#mat-snack-bar-container-live-1 svg').nth(1).click();
    const toasterDiv = await page.locator('.toasterDiv');
    const icon = toasterDiv.locator('[svgicon="modalcross"]');
    await icon.first().click();
    await page.waitForTimeout(1000);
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
//# sourceMappingURL=MMNavDragDrop.spec.js.map