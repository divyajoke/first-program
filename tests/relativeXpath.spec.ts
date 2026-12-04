import { test } from "@playwright/test";
test("xpathbyartribute",async({page})=>{
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
   await page.locator("//input[@name='password']").fill("admin123")
   await page.locator("//input[@type='submit']").click()
})

test("xpathbytext",({page})=>{
    page.goto("https://www.saucedemo.com")
    page.locator("//input[@id='user-name']").fill("standard_user")
    page.locator("//input[@id='password']").fill("secret_sauce")
    page.locator("//input[@id='login-button']").click()
    page.locator("//div[text()='Sauce Labs Backpack']").click()

    }
    )

test("xpathbycotains",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[contains(@id,'twotab')]").fill("mobile")
    await page.locator("//input[contains(@id,'nav-search')]").click()
    await page.locator("//span[contains (text(),'iQOO Z11 ')]").click()
})

test("xpathbymultipleattributes",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@type='text' and @value ='Search store']").fill("mobile")
    await page.waitForTimeout(2000)
})

test("xpathbymultipleattribute",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Main_Page")
    await page.locator
    ("//input[@aria-label='Search Wikipedia' and @name='search' and @title='Search Wikipedia [alt-f]']").fill("hello")
    await page.waitForTimeout(2000)
})

test("xpathbysurrounding",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
    await page.waitForTimeout(2000)
})

test.only("xpathbystarts-with",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[starts-with(@id,'twotab')]").fill("mobile")
    await page.locator("//input[starts-with(@id,'nav')]").click()
    await page.locator("//span[starts-with(text(),'Ringke PC Alles')]").first().click()
    await page.waitForTimeout(2000)
})
test("xpathbyindexing",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//input[@value='Add to cart'])[5]").click()
    await page.waitForTimeout(2000)
})

test("xpathbyindexing",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//input[@value='Add to cart'])[last()]").click()

})

test("xpathbyindexing",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
})

test("xpathbynormalizespace",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//a[normalize-space(text())='Books'])[1]").click()
})

test("xpathbyaxes",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//a[text()='14.1-inch Laptop']/ancestor::div[@class='product-item']//input[@value='Add to cart']").click()
    await page.waitForTimeout(2000)
})