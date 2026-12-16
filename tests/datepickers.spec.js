import{test, expect} from '@playwright/test';

async function selectDate(page, targetMonth, targetYear, targetDay, isFuture){

    while(true){
     const currentMonth = await page.locator(".ui-datepicker-month").innerText();
     const currentYear = await page.locator(".ui-datepicker-year").innerText();
     
     if (currentMonth === targetMonth && currentYear === targetYear){
        break;
     }

     if(isFuture){
        await page.locator(".ui-icon-circle-triangle-e").click();
     }else{
        await page.locator(".ui-icon-circle-triangle-w").click();
     }
   }

   const dates = await page.locator(".ui-datepicker-calendar tbody td").all();
   for(const date of dates){
      const dateDay = await date.innerText()
      if(dateDay === targetDay){
         await date.click();  
         break;
      }
   }

   //await page.locator(".ui-datepicker-calendar tbody td", {hasText:targetDay}).first().click();
    
}

test("date pickers from calendar", async({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay#popups");
    await page.locator("#datepicker1").click();

    const targetMonth = "December";
    const targetYear = "2019";
    const targetDay = "23";

    await selectDate(page,targetMonth, targetYear, targetDay, false)

    await expect(page.locator("#datepicker1")).toHaveValue("12/23/2019");

    await page.locator("#datepicker2").click();
    await page.locator(".ui-datepicker-month").selectOption("Dec");
    await page.locator(".ui-datepicker-year").selectOption("2016");
    await page.locator(".ui-datepicker-calendar td", {hasText:"23"}).click();
})

test("red bus date picker", async({page})=>{
   await page.goto("https://www.redbus.in");
   await page.waitForSelector("i.icon-date_range");
   await page.locator('[aria-label ="Select date of journey"]').click();

   const targetMonthYear = "January 2027";
   const targetDay = "13";

   await selectTravelDate(page, targetMonthYear, targetDay, true);

   await expect(page.locator('[aria-label ="Select date of journey"]')).toContainText("13 Jan, 2027")

   await page.getByLabel("From").pressSequentially("Hyd");
   await expect(page.locator("[class*='listItem___']", {hasText:"Lakdikapul"})).toBeVisible();
   //await page.waitForTimeout(2000);
   await page.locator("[class*='listItem___']", {hasText:"LB Nagar"}).click()

   // await page.keyboard.press("ArrowDown");
   // await page.keyboard.press("ArrowDown");
   // await page.keyboard.press("ArrowDown");
   // await page.keyboard.press("Enter");
   await expect(page.getByLabel("From")).toHaveValue("LB Nagar, Hyderabad");

   //await page.waitForTimeout(2000);



   await page.locator("input#destinput").pressSequentially("bhimavaram");
   await page.waitForTimeout(2000)
   await page.keyboard.press("ArrowDown");
   await page.keyboard.press("Enter");
   await page.getByLabel("Search buses").click();
   await expect(page.locator('[aria-label="LB Nagar, Hyderabad to Bhimavaram"]')).toBeVisible();


   //await page.waitForTimeout(5000);



})

async function selectTravelDate(page, targetMonthYear, targetDay, isFuture) {

   while(true){
      const currentMonthYear = await page.locator("[class*= 'monthYear___']").innerText();
     if(targetMonthYear === currentMonthYear){
      break;
     }
     if(isFuture){
      await page.locator("i.icon-arrow").last().click();
     }else{
      console.log("The date can't be selected as it was past and completed, Please try to select the future Date")
     }

   }

   await page.locator("[class*='datesWrap'] li", {hasText:targetDay}).click();

   


   
}