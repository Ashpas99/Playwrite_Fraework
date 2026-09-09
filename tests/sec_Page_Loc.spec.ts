import {test, expect, Locator} from "@playwright/test"

 test("Verify Locators by role", async ({page})=>{

     await page.goto("https://athen.tech/automating-web-form-validation-with-selenium/");

     await page.waitForLoadState();

    await test.step('Verify user is able to enter website', async () => {
        await page.locator("//input[@type='url' and @name ='url']").fill("3456756");
    });
    /*
     //5. page.getVByLabel() -- used for form elements
    
    const  labelName = page.getByLabel('Name ').first()
    await labelName.fill("Ashish");

    await page.getByLabel('Email ').first().fill("ash@gmail.com");  
    
   
    


    //6. page.getByPlaceholder()  -- find elements using placeholder attribute
    const req:Locator = page.getByPlaceholder('Enter your mail id')
    
    await test.step('Verify email placeholder is visible', async () => {
        await expect(req).toBeVisible();
    });
    await req.fill("ash@gm.com");
*/

    

})