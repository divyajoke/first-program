import {test} from "@playwright/test";
test("cssselector",async({page})=>{
await page.goto("https://www.saucedemo.com")
//id or tagnameid
await page.locator("#user-name").fill("diya")
await page.locator("input#user-name").fill("sanvi")

//attribute and tagname+attribute
await page.locator("[type='password']").fill('2345')
await page.locator("input[type='password']").fill('111')

//class and tagnem.class
await page.locator(".submit-button").click()
await page.locator("input.submit-button").click()
})
