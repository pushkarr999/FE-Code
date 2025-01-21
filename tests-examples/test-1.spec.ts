import { test, expect } from '@playwright/test';

test.use({
  headless: false,  // This ensures the browser opens with the test
});

test('DragAndDropDetail', async ({ page }) => {

// test.use({ viewport: { width: 1920, height: 1080 } });

  // Step 1: Go to the login page
  await page.goto('http://localhost:4200/#/login');
  await page.getByPlaceholder('user@domain.com').click();
  await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
  await page.getByPlaceholder('user@domain.com').press('Tab');
  await page.getByPlaceholder('*****').fill('Pass@123');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByText('Choose this Org').click();
  await page.getByRole('button', { name: 'TestDemo' }).click();
  await page.getByText('New record', { exact: true }).click();
  await page.locator('[id="\\30 0000884navBarFooterui"] svg').click();
  await page.getByRole('button', { name: 'Magic Mode' }).click();

  // Step 2: Wait for the page to load properly
  await page.waitForTimeout(3000); // Optional, to make sure elements are loaded

  // Step 3: Select the draggable item and target area
  const item = await page.locator('app-magic-cards').filter({ hasText: 'Integer' }).locator('div');
  const area = await page.locator('[id="\\30 0026505"]');
  let offsetHeight = 32

  // Ensure both elements are visible and ready for interaction
  await expect(item).toBeVisible();
  await expect(area).toBeVisible();

  // Step 4: Perform the drag action using mouse events for better control
  const areaBox = await area.boundingBox();

  // Ensure the bounding box is not null (i.e., the element is visible)
  if (areaBox) {
    // Step 5: Perform the drag operation manually
    await item.hover();
    await page.mouse.down();
    await page.mouse.move(areaBox.x + areaBox.width / 2, (areaBox.y + areaBox.height / 2) + offsetHeight, { steps: 60 }); // Adding steps to make the drag smooth
    await page.mouse.up();
  } else {
    throw new Error('The item or target area is not visible or interactable');
  }

  await page.locator('div').filter({ hasText: /^Name:$/ }).nth(1).locator('input').fill('newFieldName')
  await page.locator('div').filter({ hasText: /^Key:$/ }).nth(1).locator('input').fill('newFieldKey')

  // Step 6: Optional - Wait and validate the drop action
  await page.waitForTimeout(2000); // Wait to observe the effect of the drag-and-drop

  
});
test('repositionFieldDetail', async ({ page }) => {
  // Step 1: Go to the login page
  await page.goto('http://localhost:4200/#/login');
  await page.getByPlaceholder('user@domain.com').click();
  await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
  await page.getByPlaceholder('user@domain.com').press('Tab');
  await page.getByPlaceholder('*****').fill('Pass@123');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByText('Choose this Org').click();
  await page.getByRole('button', { name: 'TestDemo' }).click();
  await page.getByText('New record', { exact: true }).click();
  await page.locator('[id="\\30 0000884navBarFooterui"] svg').click();
  await page.getByRole('button', { name: 'Magic Mode' }).click();

  // Step 2: Wait for the page to load properly
  await page.waitForTimeout(3000); // Optional, to make sure elements are loaded

  const area2 = await page.locator('[id="\\30 0026505"]');

  // Ensure both elements are visible and ready for interaction
  await expect(area2).toBeVisible();

  // Step 4: Perform the drag action using mouse events for better control
  const areaBox = await area2.boundingBox();

  // Ensure the bounding box is not null (i.e., the element is visible)
  if (areaBox) {
    // Step 5: Perform the drag operation manually
    await area2.hover()
    await page.mouse.down();
    await page.mouse.move(areaBox.x + areaBox.width / 2, (areaBox.y + areaBox.height / 2) + 32, { steps: 20 }); // Adding steps to make the drag smooth
    await page.mouse.up();
  } else {
    throw new Error('The item or target area is not visible or interactable');
  }

  // Step 6: Optional - Wait and validate the drop action
  await page.waitForTimeout(5000); // Wait to observe the effect of the drag-and-drop


});


test('DragAndDropList', async ({ page }) => {
  await page.goto('http://localhost:4200/#/login');
  await page.getByPlaceholder('user@domain.com').click();
  await page.getByPlaceholder('user@domain.com').fill('mitesh@yopmail.com');
  await page.getByPlaceholder('user@domain.com').press('Tab');
  await page.getByPlaceholder('*****').fill('Pass@123');
  await page.getByPlaceholder('*****').press('Enter');
  await page.getByText('Choose this Org').click();
  await page.getByRole('button', { name: 'TestDemo' }).click();
  await page.locator('[id="\\30 0000884navBarFooterui"] svg').click();
  await page.getByRole('button', { name: 'Magic Mode' }).click();


  await page.waitForTimeout(1000); // Optional, to make sure elements are loaded

  // Step 3: Select the draggable item and target area
  const item = await page.locator('app-magic-cards').filter({ hasText: 'Integer' }).locator('div');
  const area = await page.locator('[id="\\30 002650500026512column"] div').filter({ hasText: 'Identifier' }).first();

  // Ensure both elements are visible and ready for interaction
  await expect(item).toBeVisible();
  await expect(area).toBeVisible();

  // Step 4: Perform the drag action using mouse events for better control
  const areaBox = await area.boundingBox();

  // Ensure the bounding box is not null (i.e., the element is visible)
  if (areaBox) {
    // Step 5: Perform the drag operation manually
    await item.hover();
    await page.mouse.down();
    await page.mouse.move(areaBox.x + areaBox.width / 2, (areaBox.y + areaBox.height / 2), { steps: 60 }); // Adding steps to make the drag smooth
    await page.mouse.up();
  } else {
    throw new Error('The item or target area is not visible or interactable');
  }

  await page.locator('div').filter({ hasText: /^Name:$/ }).nth(1).locator('input').fill('newFieldName')
  await page.locator('div').filter({ hasText: /^Key:$/ }).nth(1).locator('input').fill('newFieldKey')

  // Step 6: Optional - Wait and validate the drop action
  await page.waitForTimeout(2000); // Wait to observe the effect of the drag-and-drop


});