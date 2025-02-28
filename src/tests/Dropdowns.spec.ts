import { test, expect, type Page, Locator } from '@playwright/test';
import exp from 'constants';

test.use({
    headless: false,  // This ensures the browser opens with the test
});

// const testURL = 'http://localhost:4200/#/login'
const testURL = 'https://uatworkflow.eazyiot.in/#/login'
const destinationPage = 'https://uatworkflow.eazyiot.in/#/detail?resourceId=00000000&collection=playwrighttestingones&collectionId=00026946&tabId=00026946'



// test.describe('Save From Dropdown', () => {
let browser;
let page: Page;
let context: any;


  // Runs once before any tests in this block
test.beforeAll(async ({ browser: _browser }) => {
    browser = _browser;
    context = await browser.newContext();
    page = await context.newPage();
    

    // Perform login actions only once, this will be shared across all tests
    await page.goto(testURL);
    await page.getByPlaceholder('user@domain.com').click();
    await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
    await page.getByPlaceholder('user@domain.com').press('Tab');
    await page.getByPlaceholder('*****').fill('Pass@1234');
    await page.getByPlaceholder('*****').press('Enter');
    await page.getByText('Choose this Org').click();
    await page.locator('#mat-snack-bar-container-live-0 svg').nth(1).click();
    // await page.getByRole('button', { name: /^Playwright Testing$/ }).click();
    // await page.getByText('MM Detail view').click();
    await page.waitForTimeout(500)
    await page.goto(destinationPage)
    });


test('Save from Dropdown', async () => {

    page.on('response', async(response) => {
        const url = response.url()
        const status = response.status()
        console.log('api called: ',url)
        if (url.includes('/api/v4/update') ) { 
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());

            const responseData = jsonResponse.data[0].data;
            const statusCode = jsonResponse.data[0].status
            //Verify that api sends the correct success status code
            expect(statusCode === 201 || statusCode=== 202).toBe(true);
            console.log(
                'create/update api called',
                url,
                responseData
        )}
    })

    //all forms in container
    const forms = page.locator('app-form-builder:has-text("Dropdowns Test")');

    const dropdownForm = page.locator('app-form-builder:has-text("Dropdowns Test")');
    const saveButton = dropdownForm.locator('mat-icon[data-mat-icon-name="save"]');
    const fetchButton = dropdownForm.locator('mat-icon[data-mat-icon-name="refresh"]');
    
    // get all dropdowns in form
    const dropdowns = dropdownForm.locator('app-dropdown,app-theme-dropdown')
    await dropdowns.last().waitFor({ state:'visible' })
    const dropdownCount = await dropdowns.count()
    console.log('itemCount:', dropdownCount)

    //running process for all dropdowns
    for(let i = 0; i < dropdownCount; i++) {
        const item = dropdowns.nth(i)
        const title = await item.locator('label').textContent()
        console.log('running:', title)

        await test.step(`${title}`,async() => {
            //open dropdown
            await item.locator('.mat-mdc-text-field-wrapper').click()
            
            const options = page.locator('[role="listbox"] >> mat-option:not(.mdc-list-item--selected)');
            
            await options.locator('mat-icon[data-mat-icon-name="buttonLoader"]').waitFor({ state: 'detached'})

            // await options.highlight();
            const randomOption = options.nth(Math.floor(Math.random() * await options.count())) 

            const isMultiSelect = await randomOption.locator('.mat-pseudo-checkbox').count() > 0;
            
            //select random opition
            await randomOption.click()

            //store selected option for checking later
            const selectedOption = await item.locator('.mat-mdc-text-field-wrapper').textContent()
            console.log('selectedOption before save :', selectedOption, 'type:', isMultiSelect ? 'MultiSelect':'SingleSelect')

            //extra click for closing multi select dropdown
            if(isMultiSelect){
                const box = await item.boundingBox()
                if(box)
                await page.mouse.click(box.x, box.y)
            }


            await page.waitForTimeout(200); // Optional, to make sure elements are loaded


            await saveButton.click()

            await dropdownForm.locator('mat-icon[data-mat-icon-name="smallLoader"]').waitFor({ state: 'detached'})

            //closing toaster 
            const toasterDiv = await page.locator('.toasterDiv');
            const icon = toasterDiv.locator('[svgicon="modalcross"]');
            await icon.first().click();
            
            await fetchButton.click();
            
            await dropdownForm.locator('mat-icon[data-mat-icon-name="smallLoader"]').waitFor({ state: 'detached'})

            console.log('selectedOption after',await item.locator('.mat-mdc-text-field-wrapper').textContent())
            
            //verifying visibility
            expect(await item.locator('.mat-mdc-text-field-wrapper').textContent() == selectedOption).toBe(true)
        })
    }

});




test('Save from See More', async () => {
    
    page.on('response', async(response) => {
        const url = response.url()
        const status = response.status()
        console.log('api called: ',url)
        if (url.includes('/api/v4/update') ) { 
            const responseBody = await response.body();
            const jsonResponse = JSON.parse(responseBody.toString());

            const responseData = jsonResponse.data[0].data;
            const statusCode = jsonResponse.data[0].status
            //Verify that api sends the correct success status code
            expect(statusCode === 201 || statusCode=== 202).toBe(true);
            console.log(
                'create/update api called',
                url,
                responseData
        )}
    })

    //all forms in container
    const forms = page.locator('app-form-builder:has-text("Dropdowns Test")');

    const dropdownForm = page.locator('app-form-builder:has-text("Dropdowns Test")');
    const saveButton = dropdownForm.locator('mat-icon[data-mat-icon-name="save"]');
    const fetchButton = dropdownForm.locator('mat-icon[data-mat-icon-name="refresh"]');
    
    // get all dropdowns in form
    const dropdowns = dropdownForm.locator('app-dropdown,app-theme-dropdown')
    await dropdowns.last().waitFor({ state:'visible' })
    const dropdownCount = await dropdowns.count()
    console.log('itemCount:', dropdownCount)

    //running process for all dropdowns
    for(let i = 0; i < dropdownCount; i++) {
        const item = dropdowns.nth(i)
        const title = await item.locator('label').textContent()
        console.log('running:', title)

        await test.step(`${title}`,async() => {
            //open dropdown
            await item.locator('.mat-mdc-text-field-wrapper').click()
            
            const options = page.locator('[role="listbox"] >> mat-option:not(.mdc-list-item--selected)');
            const seeMore = page.locator('.seeMore');
            
            await options.locator('mat-icon[data-mat-icon-name="buttonLoader"]').waitFor({ state: 'detached'})

            // await options.highlight();
            const randomOption = options.nth(Math.floor(Math.random() * await options.count())) 

            const isMultiSelect = await randomOption.locator('.mat-pseudo-checkbox').count() > 0;
            
            await seeMore.click()



            await page.waitForTimeout(1000)

            const tableContent = page.locator('.mdc-data-table__content')
        
            const checkboxes = tableContent.locator('input[type="checkbox"]');
        
            // await checkboxes.highlight()
        
            checkboxes.nth(2).check()
            await page.waitForTimeout(500)
        
            // await page.pause();
        
            //clicking add button
            await page.getByRole('button', { name: 'Save' }).click()
        

            //select random opition
            // await randomOption.click()

            //store selected option for checking later
            const selectedOption = await item.locator('.mat-mdc-text-field-wrapper').textContent()
            console.log('selectedOption before save :', selectedOption, 'type:', isMultiSelect ? 'MultiSelect':'SingleSelect')

            //extra click for closing multi select dropdown
            if(isMultiSelect){
                const box = await item.boundingBox()
                if(box)
                await page.mouse.click(box.x, box.y)
            }


            await page.waitForTimeout(200); // Optional, to make sure elements are loaded


            await saveButton.click()

            await dropdownForm.locator('mat-icon[data-mat-icon-name="smallLoader"]').waitFor({ state: 'detached'})

            //closing toaster 
            const toasterDiv = await page.locator('.toasterDiv');
            const icon = toasterDiv.locator('[svgicon="modalcross"]');
            await icon.first().click();
            
            await fetchButton.click();
            
            await dropdownForm.locator('mat-icon[data-mat-icon-name="smallLoader"]').waitFor({ state: 'detached'})

            console.log('selectedOption after',await item.locator('.mat-mdc-text-field-wrapper').textContent())
            
            //verifying visibility
            expect(await item.locator('.mat-mdc-text-field-wrapper').textContent() == selectedOption).toBe(true)
        })
    }

});









    
    test.afterAll(async () => {
    // Close the page and context after all tests are done
    await page.close();
    await context.close();
    });





