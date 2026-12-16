import { test, expect } from '@playwright/test';
import Data from '../data/loginData.json';
//import { readCSV } from '../utils/csvReader'; 
//import { readExcel } from '../utils/xlsxReader';

//const loginData = readExcel('data/loginData.xlsx', 'Sheet1')

//const loginData = readCSV('data/loginData.csv')
test.describe.serial('login flow with different user', () => {
  for (const user of Data) {

    test(`Sauce Demo - ${user.Username}`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      //Login
      await page.getByPlaceholder("Username").fill(user.Username);
      await page.getByPlaceholder("Password").fill(user.Password);
      await page.getByRole("button", { name: "Login" }).click();

      await page.waitForTimeout(3000);
      if (user.Expected === "success") {
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
      } else {
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }



    });
  }
})



