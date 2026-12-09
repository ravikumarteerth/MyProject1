import {test} from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  console.log(`Page title is: ${title}`);
}     