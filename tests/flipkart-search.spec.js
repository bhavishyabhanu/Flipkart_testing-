import { test, expect } from '@playwright/test';

test('Search for a valid product keyword shows relevant results', async ({ page }) => {

    await page.goto('https://www.flipkart.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });

    const closeButton = page.locator('button._2KpZ6l._2doB4z');

    if (await closeButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await closeButton.click();
    }

    const searchBox = page.locator('input[name="q"]:not([readonly])');

    await expect(searchBox).toBeVisible({
        timeout: 10000
    });

    await searchBox.fill('iphone 15');

    await searchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('body')).toContainText('iphone 15', {
        timeout: 15000
    });

    console.log('Search test passed successfully');
    console.log('Current URL:', page.url());
});