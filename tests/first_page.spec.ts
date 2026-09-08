import {test, expect, Locator} from "@playwright/test"

test("Verify Paywright Locators", async ({page})=>{

    /*const context = await  browser.newContext();
    await context.addInitScript(()=>{
        Object.defineProperty(navigator, 'webdriver', {
            get: () => undefined,
        });
    });
    const page = await context.newPage()*/

    await page.goto("https://rahulshettyacademy.com/");

    //1.page.getByAltText() - identifies the element by its alt text attribute

    await page.waitForTimeout(10000);
    const sponsAd:Locator =  page.getByAltText("Rahul Shetty Academy")
    await expect(sponsAd).toBeVisible();

    
    //3.page.getByText() - identifies the element by its text content / inner text / sub string
    //use this locaor to find non interactive elements like div, span, p, h1, h2, h3, h4, h5, h6 etc
    const textVal:Locator = page.getByText("Practice Apps");
    await expect(textVal).toBeVisible();
     
    await textVal.click();
    //await expect(page,getByText("9,999")).toBeVisible();
    

    //2.page.getByTestId() - identifies the element by its 'data-testid' attribute
    //const imgAva : Locator = page.getByTestId("Mobile Apps")
    //await expect(imgAva).toBeVisible();
    //dynamic locator - find with test ID and inner text
    // await expect(page.getByTestID('value')).toHaveText("innerText");
    //if dev changes attribute  data-testid to data-testno then just add key:values under use object in config file (playwright.config.ts)==> testIdAttribute: 'data-testno'


      
    //4. page.getByRole() - Locatinng by role (role is not as attribute)
    //Role locators includes buttons, checkboxes, headings, links, lists, tables
    const resButton: Locator = page.getByRole('button', {name: 'Resources'})
    await expect (resButton).toBeVisible();
    await resButton.click();


    const intPrrep : Locator = page.getByRole('menuitem', {name : 'Interview Preparation'})
    await expect(intPrrep).toBeVisible();

    //5. page.getVByLabel() -- used for form elements

   
    

    
})