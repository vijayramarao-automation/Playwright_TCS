import { test, expect, type Page } from '@playwright/test'

test.describe('day3 check', () => {

    test.describe.configure({ mode: 'serial' });

    let page: Page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('https://www.saucedemo.com');
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('login', async() => {
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
        await page.getByRole("button", {name: 'Login'}).click();
        expect(page.url()).toMatch(/inventory/);
        await page.waitForTimeout(3000);
    });

    test('Add cart', async() => {
        await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Add to cart' }).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
        await page.waitForTimeout(3000);
    });

    test('add cart of anotherProduct', async() => {
        // await page.getByRole('button', { name: 'Add to cart' }).click();
        await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
        await page.waitForTimeout(3000);
    });

    test('Homework', async() => {
        // await page.getByRole('button', { name: 'Add to cart' }).click();
        await page.locator('#shopping_cart_container').getByRole('button').click();
        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
        await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
        await page.waitForTimeout(3000);
    });
})