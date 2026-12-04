import { Locator, test } from "@playwright/test";
test("visible text",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com/")
     let alllinks :Locator =page.locator("//a")
    console.log(alllinks);
    const count =await alllinks.count()
    for(let i=0;i<count ;i++){
        console.log(await alllinks.nth(i).innerText());
        
    }
})

test("text",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    let texts :Locator=  page.locator("//button[text()='Add to cart']")
    const count =await texts.count()
    for(let i=0;i<count ;i++){
        console.log(await texts.nth(i).innerText());
        
    }
})

test.only("demo",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    let product :Locator = page.locator(".product-title")
    //const count = await product.count()
        console.log(await product.nth(4).innerText());   
        console.log(await product.nth(5).innerText());
        
    
})