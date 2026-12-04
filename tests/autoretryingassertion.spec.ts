import { expect, test } from "@playwright/test";
test("withoutassertion",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")
    let actualurl =page.url()
    if(actualurl == "https://en.wikipedia.org/wiki/Main_Pagess" ){
        console.log("url is correct,pass");  
    }
    else{
        console.log("url is not correct,fail");  
    }
})
//to overcome this we are using assertion if test is failed then it is not creating any report
test.only("autoretrying",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")
    //tohave url
    await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")
    //tohave title
    await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout :2000})
    //tobevisible
    let textfield = page.locator("[placeholder='Search Wikipedia']").first()
    await expect(textfield).toBeVisible()
    //tohave value
    await textfield.fill("mobile")
    await expect(textfield).toHaveValue("hello")
    //tocontain text ->it will check partial string
    let text = page.locator("//a[text()='Wikipedia']")
    await expect(text).toContainText("wiki")
    // tohavetext it will check exact string
    await expect(text).toHaveText("Wikipedia")
    //tohave screenshot
    await expect(page).toHaveScreenshot("wiki.png")
})


