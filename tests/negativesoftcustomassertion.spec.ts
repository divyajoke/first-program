import { expect, test } from "@playwright/test";
test("negativeassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await expect(page).not.toHaveURL("https://demowebshop.tricentis.comsss/")

    let title :string = await page.title()
     expect(title).not.toBe("Demo Web Shopss")
})

test("soft assertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/")
    await expect.soft(page).toHaveTitle("Demo Web Shopss")
    let texts = await page.getByRole("link",{name:'Register'}).textContent()
     expect.soft(texts).toBe("Register")
})

test.only("custome message",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await expect(page,'url is not correct').toHaveURL("https://demowebshop.tricentis.com/")
    await expect(page,'page title is not correct').toHaveTitle("Demo Webss Shop")
    let texts = await page.getByRole("link",{name:'Register'}).textContent()
     expect(texts,'text is wrong').toBe("Register")
})