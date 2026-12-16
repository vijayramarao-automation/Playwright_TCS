import { test, expect } from '@playwright/test';

test('webtable handling', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const rows = await page.locator("#taskTable tbody tr")
    const rowsCount = await rows.count();
    const cols = await page.locator("#taskTable tr")
    const colsCount = await cols.count();

    console.log("No of rows:", rowsCount);
    console.log("No of cols:", colsCount);

    // for(let i=0; i<colsCount; i++){
    //     const value = await cols.nth(i).innerText();
    //     console.log(value);
    // }

    for (let j = 0; j < colsCount; j++) {
        const data = await cols.nth(j).innerText();
        console.log(data);
    }
    const header = await cols.locator('th').filter({ hasText: 'Network (Mbps)' })




    await page.waitForTimeout(2000);
})

test.only('page navigation with web table', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const cols = page.locator('#productTable tr th')
    const colsCount = await cols.count();
    const rows = page.locator('#productTable tbody tr')
    const rowsCount = await rows.count();
    console.log('No. of Rows:', rowsCount);
    console.log('No. of cols:', colsCount);

    //    const  matchedRow = rows.filter({has: page.locator('td'),
    //         hasText:'Laptop'
    //     })
    //     await matchedRow.locator('input').click();

    await selectProduct(rows, page, 'Smartphone');
    await selectProduct(rows, page, 'Tablet');
    await selectProduct(rows, page, 'Smartwatch');
    // await selectProduct(rows, page, 'Action Camera');
    // await selectProduct(rows, page, 'Digital Camera');
    // await selectProduct(rows, page, 'Fitness Tracker');


    const pages = page.locator('#pagination li a');
    const pageCount = await pages.count();

    for (let p = 0; p < pageCount; p++) {
        if (p > 0) {
            await pages.nth(p).click();
        }
        for (let i = 0; i < rowsCount; i++) {
            const row = rows.nth(i);
            const tds = row.locator('td');

            for (let j = 0; j < await tds.count() - 1; j++) {
                const value = await tds.nth(j).innerText(); 
                console.log(value);
            }
        }
        await page.waitForTimeout(3000);





    }



})

async function selectProduct(rows, page, name) {
    const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: name
    })
    await matchedRow.locator('input').click();
}

