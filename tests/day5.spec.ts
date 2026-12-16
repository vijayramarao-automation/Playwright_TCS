import { test, expect } from '@playwright/test'
import fs from 'fs';
import path from 'path'; 

test('Frame check', async({page}) => {
    await page.goto('https://demoqa.com/frames');
    let pframe = page.frameLocator('#frame1');
    await expect(pframe.locator('#sampleHeading')).toHaveText("This is a sample page");

    await page.goto('https://demoqa.com/nestedframes');
    let pframe1 = page.frameLocator('#frame1');
    await expect(pframe1.locator('body')).toHaveText("Parent frame");
    let childFrame1 = pframe1.frameLocator('iframe');
    await expect(childFrame1.locator('body p')).toHaveText("Child Iframe");

    await expect(page.locator('#sampleHeading')).toHaveCount(0);
});

test('Alert check', async({page}) => {
    await page.goto('https://demoqa.com/alerts');
    // page.once('dialog', async dialog => {
    //     console.log(`Type: ${dialog.type()}`);
    //     console.log(`Message: ${dialog.message()}`);
    //     await dialog.accept();
    // });
    await page.locator('#alertButton').click();

    page.once('dialog', async dialog => {
        console.log(`Type: ${dialog.type()}`);
        console.log(`Message: ${dialog.message()}`);
        await dialog.accept();
    });
    await page.locator('#confirmButton').click();
    await expect(page.locator('#confirmResult')).toHaveText("You selected Ok");
    page.once('dialog', async dialog => {
        console.log(`Type: ${dialog.type()}`);
        console.log(`Message: ${dialog.message()}`);
        await dialog.dismiss();
    });
    await page.locator('#confirmButton').click();
    await expect(page.locator('#confirmResult')).toHaveText("You selected Cancel");


    page.once('dialog', async dialog => {
        console.log(`Type: ${dialog.type()}`);
        console.log(`Message: ${dialog.message()}`);
        await dialog.accept("Aarav");
    });
    await page.locator('#promtButton').click();
    await expect(page.locator('#promptResult')).toHaveText("You entered Aarav");
});

test('dropdown check', async({page}) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#selectOne').click();
    await page.getByText('Prof.', {exact:true}).click();
    await expect(page.locator('#selectOne')).toContainText("Prof.");

    
    await page.selectOption("#oldSelectMenu","Blue");
});

test('Checkbox check', async({page}) => {
    await page.goto('https://demoqa.com/checkbox');
    await page.getByLabel('Select Home').click();
    await expect(page.locator("#result")).toHaveText("You have selected :homedesktopdocumentsdownloadsnotescommandsworkspaceofficewordFileexcelFilereactangularveupublicprivateclassifiedgeneral");
    
    await page.reload();
    await page.locator('.rc-tree-switcher').click();
    await page.getByLabel('Select Desktop').click();
    await expect(page.locator("#result")).toHaveText("You have selected :desktopnotescommands");
});

test('Radio check', async({page}) => {
    await page.goto('https://demoqa.com/radio-button');
    await page.locator("label[for='yesRadio']").check();
    await expect(page.locator("#yesRadio")).toBeChecked();
    await expect(page.locator(".text-success")).toHaveText("Yes");

    await page.locator("label[for='impressiveRadio']").check();
    await expect(page.locator("#impressiveRadio")).toBeChecked();
    await expect(page.locator("#yesRadio")).not.toBeChecked();
    
    await expect(page.locator("#noRadio")).toBeDisabled();
});


test('Webtable check', async({page}) => {
    await page.goto('https://demoqa.com/webtables');
    
    await expect(page.locator('.web-tables-wrapper table tbody tr')).toHaveCount(3);
    await expect(page.locator('.web-tables-wrapper table tbody tr').nth(0)).toContainText("Cierra");

    await page.getByPlaceholder("Type to search").fill("Kierra");

    await page.locator('.web-tables-wrapper table tbody tr').filter({ hasText: "Kierra" }).getByTitle("Edit").click();

    await expect(page.locator("#firstName")).toHaveValue("Kierra");
    await page.locator('#submit').click();
    await page.getByTitle('Delete').click();


    await page.getByPlaceholder("Type to search").fill("");
    await expect(page.locator('.web-tables-wrapper table tbody tr')).toHaveCount(2);
});

test('date picker check', async({page}) => {
    await page.goto('https://demoqa.com/date-picker');

    await page.locator('#datePickerMonthYearInput').click();
    await page.locator('#datePickerMonthYearInput').fill('09/24/2025');
    await expect(page.locator('#datePickerMonthYearInput')).toHaveValue('09/24/2025');

    await page.locator('#datePickerMonthYearInput').click();
    await page.selectOption(".react-datepicker__month-select","January");
    await page.selectOption(".react-datepicker__year-select","2026");
    await page.locator(".react-datepicker__day--001:not(.react-datepicker__day--outside-month)").click();
    await expect(page.locator('#datePickerMonthYearInput')).toHaveValue('01/01/2026');
});

test('file download check', async({page}) => {
    await page.goto('https://demoqa.com/upload-download');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download' }).click(),
    ]);

    // // Read the suggested filename
     const fileName = download.suggestedFilename();
    // console.log('Downloaded filename:', fileName);

    // expect(fileName).toBe('sampleFile.jpeg');
    // download.saveAs('downloads/'+download.suggestedFilename());
    // const filePath = path.join(process.cwd(), 'downloads', 'sampleFile.jpeg');
    // expect(fs.existsSync(filePath)).toBe(true);

    // Create downloads directory if it doesn't exist
    const downloadDir = path.join(process.cwd(), 'downloads');

    fs.mkdirSync(downloadDir, { recursive: true });

    // Save downloaded file
    const filePath = path.join(downloadDir, fileName);

    await download.saveAs(filePath);

    // Verify file exists
    expect(fs.existsSync(filePath)).toBe(true);

});

test('dynamic ui check', async({page}) => {
    await page.goto('https://demoqa.com/dynamic-properties');
    await expect(page.locator('#enableAfter')).toBeEnabled({ timeout: 6000 });
    await page.locator('#enableAfter').click();
    await expect(page.locator('#visibleAfter')).toBeVisible();
    await expect(page.getByText('This text has random Id')).toBeVisible();

    const id = await page.getByText('This text has random Id').getAttribute('id');
    console.log(id); // string | null
    await page.reload();
    expect(await page.getByText('This text has random Id').getAttribute('id')).not.toBe(id);
});