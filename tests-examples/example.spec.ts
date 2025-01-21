import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:4200/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('EazyIoT (Beta)');
});

test('login test', async ({ page }) => {
  await page.goto('http://localhost:4200/');


  // Locate the email input inside the first <app-auth-textbox> and fill the value
  const emailInput = await page.locator('app-auth-textbox:nth-of-type(1) input');
  await emailInput.fill('mitesh@yopmail.com');

  // Locate the password input inside the second <app-auth-textbox> and fill the value
  const passwordInput = await page.locator('app-auth-textbox:nth-of-type(2) input');
  await passwordInput.fill('Pass@1234');

  const emailInputValue = await emailInput.inputValue();
  const passwordInputValue = await passwordInput.inputValue();

  console.log('heres the input: ',emailInputValue,passwordInputValue)

  // Locate the signInButton div and perform an action (clicking the button inside it)
  await page.locator('.signInButton').click();


  // Locate the element with class 'title'
const titleElement = await page.locator('div.title');

// Check if the element is visible
const isVisible = await titleElement.isVisible();

if (isVisible) {
  console.log('The element "Choose your organization" is visible on the page');
} else {
  console.log('The element "Choose your organization" is NOT visible on the page');
}

  // Wait for the toaster to appear (it should have class `errorMessage` or `errorsMessage`)
  const toasterDiv = await page.locator('.toasterDiv');

  // Wait for the toaster to be visible
  await toasterDiv.waitFor({ state: 'visible' });

  // Verify the toaster has an error class (indicating an error message)
  const hasErrorClass = await toasterDiv.evaluate(
    (element) => element.classList.contains('errorMessage') || element.classList.contains('errorsMessage')
  );


  expect(hasErrorClass).toBe(true); // Assert that one of the error classes is present

  // Optionally, check the content inside the toaster
  const toasterTitle = await toasterDiv.locator('.title').textContent();
  const toasterMessage = await toasterDiv.locator('.message').textContent();

  console.log('Toaster title: ', toasterTitle); // You can adjust the content based on your expected messages
  console.log('Toaster message: ', toasterMessage); // Check if it's the correct error message

  // Optionally, assert that the toaster title contains a specific error message
  await expect(toasterTitle).toContain('Error'); // Adjust t

});
