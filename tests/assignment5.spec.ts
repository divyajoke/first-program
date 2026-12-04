//assigment on explicitwait
import {test  } from "@playwright/test";
test("explicitwait",async({page})=>{
    await page.goto("https://www.shoppersstack.com/")
    await page.locator("//h1[text()='TOP CATEGORIES TO CHOOSE FROM']",{hasText:'TOP CATEGORIES TO CHOOSE FROM'}).waitFor()
    await page.waitForTimeout(2000)
   await page.getByAltText("kids").click()
    await page.getByAltText("Apple Group Latest Fancy Stylish Baby Girls Pista Green Crop Top Pure Viscos Cotton with Flower Printed Design Skirts").click()
    await page.locator("//input[@id='Check Delivery']").fill("591237")
    await page.locator("#Check").waitFor({state:"visible"})

})

test.only("checkbox",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
   let checkboxs =  page.locator("//input[@type='checkbox' and @class='form-check-input']")
   let Count = await checkboxs.count()
   for(let i=0;i<Count;i++){
    await checkboxs.nth(i).check()
     await checkboxs.nth(2).uncheck()
     await checkboxs.nth(3).uncheck()
   }
   }
   
})