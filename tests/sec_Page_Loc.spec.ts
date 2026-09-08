import {test, expect, Locator} from "@playwright/test"

 test("Verify Locators by role", async ({page})=>{

     await page.goto("https://athen.tech/automating-web-form-validation-with-selenium/");

     await page.waitForLoadState();

   

    const  labelName = page.getByLabel('Name ').first()
    await labelName.fill("Ashish");

    


    //6. page.getByPlaceholder()  -- find elements using placeholder attribute
    const req:Locator = page.getByPlaceholder('Enter your mail id')
    
    await test.step('Verify email placeholder is visible', async () => {
        await expect(req).toBeVisible();
    });
    await req.fill("ash@gm.com");


    await page.getByLabel('Email ').first().fill("ash@gmail.com");

})