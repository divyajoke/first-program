import {  test} from "@playwright/test";
test("saudemo",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    await page.isVisible("Swag Labs")
    await page.getByText("Test.allTheThings() T-Shirt (Red)").click()
    await page.getByRole("button",{name:'Add to cart'}).click()
    await page.locator("//span[@class='shopping_cart_badge']").click()
    await page.isVisible("Your Cart")

})