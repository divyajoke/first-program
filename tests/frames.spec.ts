import { expect, test } from "@playwright/test";
test("singleframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame_1 =  page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    await frame_1?.locator("[name='mytext1']").fill("hello")
    await page.waitForTimeout(2000)

   /* //2 way
    let frame_2 = page.frameLocator("[src='frame_1.html']")
     await frame_2.locator("[name='mytext1']").fill("hello")
     //3rd way
     let frame_3 = page.locator("//frame[@src='frame_1.html']").contentFrame()
     await frame_3.locator("[name='mytext1']").fill("hello")
     */
})
test("multiple frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame_1 =  page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    await frame_1?.locator("[name='mytext1']").fill("hello")
    let frame_2  = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2'})
    await frame_2?.locator("[name='mytext2']").fill("hey")
    let frame_3 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
    await frame_3?.locator("[name='mytext3']").fill("mobile")
     let frame_4 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4'})
    await frame_4?.locator("[name='mytext4']").fill("mobile")

    //2nd way
    /*let frame_11 = page.frameLocator("[src='frame_1.html']")
    await frame_11.locator("[name='mytext1']").fill("hello")
    let frame_12 = page.frameLocator("[src='frame_2.html']")
    await frame_12.locator("[name='mytext2']").fill("hey")
    let frame_13 = page.frameLocator("[src='frame_3.html']")
    await frame_13.locator("[name='mytext3']").fill("hey") */

    let frame_21 = page.locator("//frame[@src='frame_1.html']").contentFrame()
     await frame_21.locator("[name='mytext1']").fill("hello")
    })
    test.only("nestedframe",async({page})=>{
        await page.goto("https://ui.vision/demo/webtest/frames")
        let parentname =  page.locator("[src='frame_3.html']")
        let childframe = parentname.frameLocator("//iframe")
        let radiobutton = childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
        await radiobutton.check()
        await page.waitForTimeout(2000)
        await expect(radiobutton).toBeChecked()            
    })