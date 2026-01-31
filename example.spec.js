const { test, expect } = require('@playwright/test');

test('Playwright is working - Basic test', async ({ page }) => {
  // Navigate to a test website
  await page.goto('https://example.com');
  
  // Check if page title contains 'Example'
  const title = await page.title();
  expect(title).toContain('Example');
  
  console.log('✓ Playwright test passed!');
});

test('Check page has heading', async ({ page }) => {
  await page.goto('https://example.com');
  
  // Check if h1 element exists
  const heading = await page.locator('h1');
  await expect(heading).toBeTruthy();
  
  console.log('✓ Heading found!');
});
