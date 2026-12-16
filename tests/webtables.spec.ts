import {test,expect, Page} from '@playwright/test';

test('webtable handling', async({page})=>{
 
    await page.goto("https://testautomationpractice.blogspot.com/")

    await webtable('Network (Mbps)', 'System', page);
    
    // if(colIndex>-1){

    // } else {
    //     throw exception
    // }
    // await page.waitForTimeout(2000);
})

async function webtable(header: string, browser: string, page: Page) {
    const cols = page.locator("#headers th")
    const colsCount =await cols.count();
    let colIndex;

    for(let i=0; i<colsCount; i++){
        const value = await cols.nth(i).innerText();
        if(value == header){
            colIndex=i
        }
    }

    const row = page.locator("#taskTable tr").filter({ hasText: browser});
    console.log(await row.innerText());
    console.log(await row.locator('td').nth(colIndex!).innerText());
}