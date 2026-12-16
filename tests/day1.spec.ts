import { test, expect } from '@playwright/test'

test('Title check', async({page}) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
    await expect(page.getByRole('link', {name: 'Get started'})).toBeVisible();
});