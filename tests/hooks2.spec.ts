import { expect, test } from "@playwright/test";
test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator("//input[@id='user-name']").fill("standard_user")
   await page.locator("//input[@id='password']").fill("secret_sauce")
   await page.locator("//input[@id='login-button']").click()
})
test.afterEach(async({page})=>{
    await page.locator("#react-burger-menu-btn").click()
    await page.locator("#logout_sidebar_link").click()
})
test("testcase1",async({page})=>{
   
    await page.locator("//div[text()='Sauce Labs Backpack']").click()
    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await page.locator("#add-to-cart-sauce-labs-backpack").click()
    await page.locator(".shopping_cart_link").click()
    await page.locator("#checkout").click()
    await page.locator("#first-name").fill("divaya")
    await page.locator("#last-name").fill("joke")
    await page.locator("#postal-code").fill("591258")
    await page.locator("#continue").click()
    await page.locator("#finish").click()
    expect(page.locator("//h2[text()='Thank you for your order!']")).toHaveText("Thank you for your order!")

})
test("testcase2",async({page})=>{
    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await page.locator(".product_sort_container").selectOption({label:'Price (low to high)'})
    await page.locator(".btn_inventory").first().click()
})