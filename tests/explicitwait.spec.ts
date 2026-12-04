import {  expect, test} from "@playwright/test";
test("elementbasedwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    //eleement based wait -text()
   // await page.locator("//div[@role='row']",{hasText:'s for woman'}).waitFor()
    //element based wait-timeout()
    await page.locator("//div[@role='row']").first().waitFor({timeout:1000})
    //element based wait-state
    //await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    //element based wiat-selector
    //await page.waitForSelector("//div[@role='row']")

    let autosuggest:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggest);
    
})

//page based wait
test("pagebased-navigation",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/")
    await page.locator("#username").fill("tomsmith")
    await page.locator("#password").fill("SuperSecretPassword!")
    await Promise.all([
        page.locator("[type='submit']").click(),
        page.waitForNavigation()
    ])
    await expect(page).toHaveURL(/secure/)
})

test("pagebased-loadstate",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart-count").click()
    //await page.waitForLoadState('domcontentloaded')
    //await page.waitForLoadState('load')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(/cart/)
})

test("pagebased-event",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hi i want to download file")
    let [downloadfile] = await Promise.all ([
         page.waitForEvent('download'),
         page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    
})

test("customwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart").click()
    await page.waitForFunction(()=>{
        return document.readyState === 'complete'
    })
})

test.only("custom",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForFunction(()=>{
       let ele= document.querySelectorAll(".s-suggestion-container")
       ele.length>1

    })
    let autosuggest:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggest);
})