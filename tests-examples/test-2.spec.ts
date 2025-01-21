import { test, expect } from '@playwright/test';

test.use({ headless: false });

test('Google search for Facebook, scroll down incrementally, and go to the next page', async ({ page }) => {
  // Navigate to Google's homepage
  await page.goto('https://www.google.com');

  // Accept cookies if the prompt appears
  const acceptCookiesButton = page.locator('text="I agree"').first();
  if (await acceptCookiesButton.isVisible()) {
    await acceptCookiesButton.click();
  }

  // Type "Facebook" in the search bar and press Enter
  await page.getByLabel('Search', { exact: true }).fill('Facebook');
  await page.getByLabel('Search', { exact: true }).press('Enter');

  // Wait for search results to load
  await page.waitForSelector('#search');

  // Scroll down incrementally
  let previousHeight = await page.evaluate(() => document.body.scrollHeight);
  const scrollAmount = 300; // Amount to scroll by (in pixels)

  // while (true) {
    await page.evaluate(() => {
      window.scrollBy(0, 300);
    });
    await page.waitForTimeout(500); // Pause briefly between scrolls

  //   const currentHeight = await page.evaluate(() => document.body.scrollHeight);
  //   if (currentHeight === previousHeight) {
  //     break; // Stop scrolling if no new content is loaded
  //   }
  //   previousHeight = currentHeight;
  // }

  // Click the "Next" button to go to the next page
  const nextButton = page.locator('a[aria-label="Next"]');
  if (await nextButton.isVisible()) {
    await nextButton.click();
    await page.waitForNavigation();
  } else {
    throw new Error('Next button not found.');
  }

  // Verify that the page URL includes `start=` for the second page of search results
  const url = page.url();
  expect(url).toContain('start=10');
});
