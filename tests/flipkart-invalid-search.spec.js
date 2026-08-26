import { test, expect } from '@playwright/test';

test('Search with an invalid product keyword', async ({ page }) => {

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

    await searchBox.fill('xyzabc987654');

    await searchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('body')).toContainText('xyzabc987654', {
        timeout: 15000
    });

    console.log('Invalid search executed successfully');
    console.log('Current URL:', page.url());
});