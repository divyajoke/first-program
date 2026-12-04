import {  expect, test} from "@playwright/test";
test("click",async({page})=>{
    //await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    //await page.locator("#btn").click()
    //await expect(page.locator(".text-green-600")).toContainText("You selected")
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1 ")
    //await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
    //await page.locator("//div[text()='Yes']").click({button:'middle'})
    //await expect(page.locator("//div[text()='Yes']")).toContainText("Yes")

    //boundingbox
    let box =await page.locator("#btn_a").boundingBox()
    await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:'right'})
    await page.waitForTimeout(2000)
})
    test("doubleclick",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
        await page.locator("#btn_a").click({clickCount:2})
        await page.locator("#btn_a").dblclick()
        await expect(page.locator(".text-green-600")).toContainText("You selected")
        //let box =await page.locator("#btn_a").boundingBox()
        //await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2})
        //await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2)
    })

    test("clickandhold",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
        await page.locator("#circle").hover()
       // let circle = await page.locator("#circle").boundingBox()
       // await page.mouse.move(circle!.x+circle!.width/2,circle!.y+circle!.height/2)
       // await page.mouse.down()
        //await page.waitForTimeout(5000)
       // await page.mouse.up()

    })

    test("dragdrop",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragTocorrect?sublist=2")
        /*let sourcelement =  page.locator("//div[text()='Mobile Charger']")
        let targetelement =  page.locator("//div[text()='Mobile Accessories']/parent::div")
        //1 way -locator based
        await sourcelement.dragTo(targetelement)
        await page.waitForTimeout(2000) */

        //2 way hover,mousedown,mouseup
      /* await page.locator("//div[text()='Mobile Charger']").hover()
        await page.mouse.down()
       await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
        await page.mouse.up()
        await page.waitForTimeout(2000)*/

        //3 way move,down,up
        await page.locator("//div[text()='Mobile Charger']").hover()
        await page.mouse.down()
       let target= await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
       await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
       await page.mouse.up()
       await page.waitForTimeout(2000)
    })

    test.only("scrollingvertical",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/scroll/newtabvertical")
        //scrolling vertically - hence we are putting x value as 0 and y value as any value expect 0
        //scroll using mouse 
        await page.mouse.wheel(0,1000)
        await page.waitForTimeout(1000)
        await page.mouse.wheel(0,500)
        //scroll to element
        await page.goto("https://doodles.google/ ")
        await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
        await page.waitForTimeout(2000)
    })

    test("horizantal",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal ")
        //scrolling horizantally - hence we are putting x value as any expect 0 and y value as 0
        await page.mouse.wheel(1500,0)
        await page.mouse.wheel(1000,0)

      
    })
