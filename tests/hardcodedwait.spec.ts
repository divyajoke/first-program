import {  test} from "@playwright/test";
test("hardcodewait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForTimeout(3000)
    let autosuggest:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggest);
    
})