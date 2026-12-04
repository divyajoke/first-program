import {  test} from "@playwright/test";
test("practicess",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.locator("[placeholder='Search for Products, Brands and More']").first().fill("head")
    await page.pause()
    let mob = await page.locator("")
    await mob.waitFor({state:'visible'})
    mob.click()
})