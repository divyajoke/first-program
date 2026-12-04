import {test  } from "@playwright/test";
test.use({actionTimeout:2500})
test("autowait",async({page})=>{ 
 await page.goto("https://www.saucedemo.com/")
    page.setDefaultTimeout(25000)
    await page.getByPlaceholder("Username").fill("standard_user",{timeout:2000})
    await page.getByPlaceholder("rrr").fill("secret_sauceee")
    await page.getByRole("button",{name:'Login'}).click()
    })
test("autoawait",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/")
    await page.
})