import {test, expect, Locator} from "@playwright/test"

 test("Verify URL field by xpath", async ({page})=>{

     await page.goto("https://athen.tech/automating-web-form-validation-with-selenium/");

     await page.waitForLoadState();

    await test.step('Verify user is able to enter website', async () => {
        await page.locator("//input[@type='url' and @name ='url']").fill("3456756");
    });

    //types of xpath 
    //1.Absolute Xpath
    //2.Relative xpath
    //3.Contains method
    
    //check how many elements are return for same locator using count() method
    const elements: Locator = page.locator("//input")

    const eleCount:number = await elements.count();
    //console.log(await elements.textContent())  here it will give error becoz there are multiple elements available 

    console.log(`Elements count is ${eleCount}`)

    //Iterate all possible locators and print their values
    let inpNames: string[] = await elements.evaluateAll(inputs=> inputs.map(input=> input.getAttribute('name')))
    console.log(inpNames)

    //Get first, last & nth locator
    console.log("First element value is ", await elements.first().getAttribute('name'))
    console.log("Last element value is ", await elements.last().getAttribute('name'))
    console.log("Nth element value is ", await elements.nth(5).getAttribute('name')) // get any nth elelemnts using nth(index) method Index start from 'zero' 0


    //If element have inner text 
    const menuNames: Locator = page.locator("(//ul[@class='e-n-menu-heading'])[1]//li//span[@class ='e-n-menu-title-text']")
    let prodNames: string[] = await menuNames.allInnerTexts()   //user normal for loop to iterate values
    //let prodNames: string[] = await elements.allTextContents()
    
    //print all values
    for (let pNm of prodNames){
        console.log(pNm)
    }
})