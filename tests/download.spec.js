import{test, expect} from '@playwright/test';
import fs from 'fs';

test("download file", async({page})=>{
    await page.goto("https://demoqa.com/upload-download");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", {name:"Download"}).click();
    const download = await downloadPromise;
    const fileName = download.suggestedFilename();
    await download.saveAs(`downloads/${fileName}`)
    expect(download.suggestedFilename()).toBe(fileName);
})

test("download file using promise.all", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const[download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button",{name:"Download File"}).click()
    ])

    const downloadPath = `downloads/${download.suggestedFilename()}`
    await download.saveAs(downloadPath);

    const fileExists = fs.existsSync(downloadPath);
    expect(fileExists).toBeTruthy();

    if(fileExists){
        fs.unlinkSync(downloadPath);
    }


})

test("open pdf", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    expect(page).toHaveURL(/autoplay/)

    const[pdfPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.getByRole('button', {name: 'Open PDF'}).click()
    ])

    expect(pdfPage).toBeTruthy();
    await page.waitForTimeout(6000);
})

test("new tab handling", async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://sdetqa.vercel.app/autoplay#popups");

    const[newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button', {name:'New Tab'}).click()
    ])

    console.log(await newTab.title());
    await expect(newTab).toHaveTitle(/Playwright/);
    await expect(newTab).toHaveURL('https://playwright.dev/');

})                       

test('new window handling', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://sdetqa.vercel.app/autoplay#popups");
    const [newWindow]= await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button', {name:'New Window'}).click()

    ])

    console.log(await newWindow.title());

    await expect(newWindow).toHaveTitle(/Playwright/);
    await expect(newWindow).toHaveURL(/dev/);
    await context.close();
})

test("alerts handling", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay#popups");

    page.on('dialog', async(dialog)=>{
        expect(dialog.message()).toBe('Confirm?');
        console.log(dialog.message());
        expect(dialog.type()).toBe("confirm");
        console.log(dialog.type());
        await dialog.dismiss();
       
    })
    await page.getByRole("button",{name:"Confirm"}).click();
})

test("prompt dialog", async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay#popups")
    page.on("dialog", async(dialog)=>{
        if(dialog.type()==="Prompt"){
            expect(dialog.message()).toContain("Enter name:")
            console.log(await dialog.type());
            console.log(await dialog.message());
            await dialog.accept("Playwright");
        }else{
            await dialog.accept();
        }
    })
    await page.getByRole("button",{name:"Prompt"}).click();
})