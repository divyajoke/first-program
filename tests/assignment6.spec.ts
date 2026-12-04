//mouseaction
/* navigate to yono application,enter the password,click and hold eye icon
verify entered password ,release control from i icon 
*/
/* import { expect, test } from "@playwright/test";
test("mouseaction",async({page})=>{
    await page.goto("https://yonobusiness.sbi.bank.in/yonobusinesslogin")
    await page.locator("#password").fill("Abc@123")
    let pass = await page.locator(".addIcon").first().boundingBox()
    await page.mouse.move(pass!.x+pass!.width/2,pass!.y+pass!.height/2)
    await page.mouse.down()
    expect(page.locator("#password")).toHaveValue("Abc@123")
    await page.mouse.up()
    await page.waitForTimeout(3000)
}) */

//keyboardaction - capital text you have to add
import { test } from "@playwright/test";
    test.only("keyboard action",async({page})=>{
        await page.goto("https://demowebshop.tricentis.com/")
        await page.locator(".search-box-text").focus()

        await page.keyboard.press("Shift+H")
        await page.keyboard.press("Shift+E")
        await page.keyboard.press("shift+L")
        await page.keyboard.press("Shift+L")
        await page.keyboard.press("Shift+O")
     
        await page.waitForTimeout(2000)
})