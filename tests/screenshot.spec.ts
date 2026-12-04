import { expect, test } from "@playwright/test";
test("screenshot manually",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let timestamp=Date.now()
    await page.screenshot({path:'screenshot/DeviceMotionEvent.png'+timestamp+'.png',fullPage:true})
    let logo = await page.getByAltText('Tricentis Demo Web Shop')
    await logo.screenshot({path:'screenshot/logo.png'+timestamp+'.png'})
})
test.only("screenshotbyconfig",async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator("//input[@id='user-name']").fill("standard_user")
   await page.locator("//input[@id='passwords']").fill("secret_sauce")
   await page.locator("//input[@id='login-button']").click()
   await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})