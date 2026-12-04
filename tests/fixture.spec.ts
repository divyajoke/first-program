import {test} from "@playwright/test";
//page fixture
test("pagefixture",async ({page}) => {
   await page.goto("https://www.instagram.com/?hl=en") 
   await page.waitForTimeout(2000)
   await page.goto("https://www.facebook.com/")
   await page.waitForTimeout(3000)
})
   

//browser fixture
test("browserfixture",async ({browser}) => {
    let context1 = await browser.newContext()
    let page1= await context1.newPage()
    await page1.goto("https://www.facebook.com/")
    let context2 = await browser .newContext()
    let page2 = await context2.newPage()
    await page2.goto("https://www.instagram.com/?hl=en")
})


//context
test("contextfixture",async ({context}) => {
    let page1 =await context.newPage()
    await page1.goto("https://www.facebook.com/")
    let page2 = await context.newPage()
    await page2.goto("https://www.instagram.com/?hl=en")
})

//browsername
test("browsername",async ({page,browserName}) => {
    await page.goto("https://www.facebook.com/")
    console.log(browserName); 
})
    