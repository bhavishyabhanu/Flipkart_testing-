import { test, expect } from '@playwright/test';

test('Verify Flipkart homepage loads successfully', async ({ page }) => {
    await page.goto('https://www.flipkart.com/');

    expect(page).toHaveURL(/flipkart\.com/);
});