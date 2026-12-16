import { test, expect } from '@playwright/test'

test.describe('describe check the tests', () => {

    test.beforeEach( async({ page }) => {
        await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    })

    test('title_ParaBankingCheck', async({ page }) => {
        expect(await page.title()).toBe('ParaBank | Welcome | Online Banking');
        expect(await page.title()).toMatch(/ParaBank/);
    });

    test.skip('visiblity_check', { tag: '@smoke' }, async({ page }) => {
        await expect(page.getByRole('textbox').nth(0)).toBeVisible();
        await expect(page.getByRole('textbox').nth(1)).toBeVisible();
        await expect(page.locator('input[name="username"]')).toBeVisible();
    });

    test('register_check @smoke', async({ page }) => {
        // test.slow();
        await page.getByRole("link", { name: "wrong"}).click();
        await expect(page).toHaveURL(/register/);
    });

    test.fixme('fixme_check', async({ page }) => {
        await page.getByRole("link", { name: "Register"}).click();
        await expect(page).toHaveURL(/register/);
    });
})