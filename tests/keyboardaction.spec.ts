import { test } from "@playwright/test";
test("",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").focus()
    await page.keyboard.type("siya")
    await page.locator("#email").focus()
    await page.keyboard.insertText("abc@gmail.com")
    await page.waitForTimeout(2000)

    //press
   /* await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V") */

    //down,up
   /* await page.keyboard.down("Tab")
    await page.keyboard.up("Tab")
    await page.keyboard.insertText("ABC");
    */

    //downup
    await page.keyboard.down("Control")
    await page.keyboard.down("A")
    await page.keyboard.up("Control")
    await page.keyboard.up("A")
    await page.keyboard.down("Control")
    await page.keyboard.down("C")
    await page.keyboard.up("Control")
    await page.keyboard.up("C")
    await page.keyboard.down("Tab")
    await page.keyboard.up("Tab")
    await page.keyboard.down("Control")
    await page.keyboard.down("V")
    

})