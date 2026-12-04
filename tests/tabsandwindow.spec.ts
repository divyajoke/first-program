import { expect, test } from "@playwright/test";
test("new tab",async({browser})=>{
    let context = await browser.newContext()
    let patenttab = await context.newPage()
    await patenttab.goto("https://testautomationpractice.blogspot.com/")
    let [childtab] = await Promise.all([
        context.waitForEvent('page'),
        patenttab.locator("//button[text()='New Tab']").click()
        
    ])
        console.log(await patenttab.title())
        await expect(patenttab).toHaveURL("https://testautomationpractice.blogspot.com/")
        console.log(await childtab.title())
        await expect(childtab).toHaveURL("https://www.pavantestingtools.com/")
})
    test("new window",async({browser})=>{
            let context = await browser.newContext()
            let parentpage = await context.newPage()
            await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")

            let [childwindow] = await Promise.all([
                 parentpage.waitForEvent('popup'),
                parentpage.locator("//button[text()='view more']").first().click()
            ])
            //await parentpage.waitForTimeout(2000)
            await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")
        })
    test("new tab1",async({browser})=>{
        let context = await browser.newContext()
        let parentpage = await context.newPage()
        await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=1")

        let [childtab]= await Promise.all([
            context.waitForEvent('page'),
            parentpage.locator("//button[text()='view more']").first().click()
            ])
        let text = await childtab.locator("//h1[text()='Luxury Watch']").textContent()
       expect(childtab.locator("//h1[text()='Luxury Watch']")).toHaveText("Luxury Watch")
    })

    test("multiplewindow",async({browser})=>{
        let context = await browser.newContext()
        let parentpage = await context.newPage()
        await parentpage.goto("https://www.shoppersstack.com/products_page/70")

        let [newwindow]= await Promise.all([
            parentpage.waitForEvent('popup'),
            parentpage.locator("#compare").first().click()
        ])
        let allwindow = context.pages()
        console.log(allwindow.length);

        console.log(allwindow[0].url());
        console.log(allwindow[1].url());
        console.log(allwindow[2].url())
        console.log(allwindow[3].url())

       for(let pw of allwindow){
        const titleofwindow = await pw.title()
        if(titleofwindow.includes('Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!') ){
        await pw.setViewportSize({width:1366,height:500})
        let searchfield =  pw.locator("[placeholder='Search for Products, Brands and More']").first()
        await searchfield.fill("iphone")
        await expect(searchfield).toHaveValue("iphone")
        }
       }
    })

    test.only("notification",async({browser})=>{
        let context = await browser.newContext()
        {
            Permissions :["notifications"]
        }
        let page = await context.newPage()
        await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
        await page.locator("#browNotButton").click()
        let result = await page.evaluate(()=>{
            return Notification.requestPermission()
            console.log(result);
            
        })

    })