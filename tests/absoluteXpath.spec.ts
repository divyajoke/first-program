import { test } from "@playwright/test";
test("AbsoluteXpath",async({page})=>{
await page.goto("http://127.0.0.1:5500/tests/registerform.html")
await page.locator('xpath=html/body/form/fieldset/input[1]').fill("divya")
await page.waitForTimeout(2000)
await page.locator('xpath=html/body/form/fieldset/input[2]').fill("joke")
await page.locator('xpath=html/body/form/fieldset/input[3]').fill("dj@123")
await page.locator('xpath=html/body/form/fieldset/input[5]').click()
await page.locator('xpath=html/body/form/fieldset/input[6]').click()
await page.waitForTimeout(2000)

})
