import {test, expect} from '@playwright/test';

test("Account Registration", async({page})=>{
    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.getByRole("link", {name: 'Register'}).click();
    await expect(page.getByText("Signing up is easy!")).toBeVisible();
    await page.getByRole("row",{name: 'First Name:'}).getByRole("textbox").fill("sherujan");
    await page.getByRole("row",{name: 'Last Name:'}).getByRole("textbox").fill("test");
    await page.getByRole("row",{name: 'Address:'}).getByRole("textbox").fill("kila kila")
    await page.getByRole("row",{name: 'City:'}).getByRole("textbox").fill("pathalgoan")
    await page.getByRole("row",{name: 'State:'}).getByRole("textbox").fill("Chattisgarh")
    await page.getByRole("row",{name: 'Zip Code:'}).getByRole("textbox").fill("632125")
    await page.getByRole("row",{name: 'Phone #:'}).getByRole("textbox").fill("6546378113")
    await page.getByRole("row",{name: 'SSN:'}).getByRole("textbox").fill("873")
    await page.getByRole("row",{name: 'Username:'}).getByRole("textbox").fill(`Tiger_${Date.now()}`)
    await page.getByRole("row",{name: 'Password:'}).getByRole("textbox").fill("1234")
    await page.getByRole("row",{name: 'Confirm:'}).getByRole("textbox").fill("1234");
    await page.getByRole("button",{name:"REGISTER"}).click();

    await expect(page.locator(".title")).toContainText("Tiger_");
    const successMessage = page.getByText("Your account was created successfully. You are now logged in.")
    await expect(successMessage).toBeVisible();
    console.log(await page.locator('#rightPanel').textContent());

})

test("validation with soft assertions", async({page})=>{
 
    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.getByRole("link", {name: 'Register'}).click();
    await expect(page.getByText("Signing up is easy!")).toBeVisible();
    await page.getByRole("row",{name: 'First Name:'}).getByRole("textbox").fill("sherujan");
    await page.getByRole("row",{name: 'Last Name:'}).getByRole("textbox").fill("test");
    await page.getByRole("row",{name: 'Address:'}).getByRole("textbox").fill("kila kila")
    await page.getByRole("row",{name: 'City:'}).getByRole("textbox").fill("")
    await page.getByRole("row",{name: 'State:'}).getByRole("textbox").fill("")
    await page.getByRole("row",{name: 'Zip Code:'}).getByRole("textbox").fill("632125")
    await page.getByRole("row",{name: 'Phone #:'}).getByRole("textbox").fill("")
    await page.getByRole("row",{name: 'SSN:'}).getByRole("textbox").fill("873")
    await page.getByRole("row",{name: 'Username:'}).getByRole("textbox").fill(`Tiger_${Date.now()}`)
    await page.getByRole("row",{name: 'Password:'}).getByRole("textbox").fill("")
    await page.getByRole("row",{name: 'Confirm:'}).getByRole("textbox").fill("1234");
    await page.getByRole("button",{name:"REGISTER"}).click();

    await expect.soft(page.getByText("Last name is required.")).toBeVisible();
    await expect(page.getByText("City is required.")).toBeVisible();
    await expect(page.getByText("State is required.")).toBeVisible();
    await expect.soft(page.getByText("Zip Code is required.")).toBeVisible();
    await expect(page.getByText("Password is required.")).toBeVisible();

    await expect(test.info().errors).toHaveLength(0);
    

    // const errorMessage = page.locator(".error")
    // await expect(errorMessage).toBeVisible();
    // console.log(await errorMessage.textContent());
})

test("dropdown and fileUpload", async({page})=>{
    await page.goto("https://demoqa.com/webtables");
    await page.waitForTimeout(10000);

    await page.goto('https://www.saucedemo.com/');

      //Login
      await page.getByPlaceholder("Username").fill("standard_user");
      await page.getByPlaceholder("Password").fill("secret_sauce");
      await page.getByRole("button", { name: "Login" }).click();
      const sort = await page.locator(".active_option");
      await page.selectOption(".product_sort_container", "Price (high to low)")
      await expect(sort).toHaveText("Price (high to low)");
    //   await page.waitForTimeout(3000)
      await page.selectOption(".product_sort_container", {label:"Price (low to high)"});
      await expect(sort).toHaveText("Price (low to high)");
    //   await page.waitForTimeout(3000)
      await page.selectOption(".product_sort_container", {value:"az"});
      await expect(sort).toHaveText("Name (A to Z)");
    //   await page.waitForTimeout(3000)
      await page.selectOption(".product_sort_container", {index:1})
      await expect(sort).toHaveText("Name (Z to A)");
    //   await page.waitForTimeout(3000)

    //   await page.waitForTimeout(3000);

    await page.goto("https://practice.expandtesting.com/upload");
    const uplodField = page.getByTestId("file-input")
    await uplodField.setInputFiles("data/Document 1.docx")
    await expect(uplodField).toHaveValue("C:\\fakepath\\Document 1.docx");
    await page.waitForTimeout(3000);
    
})