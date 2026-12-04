import { test } from "@playwright/test";
test("xpathbysurrounding",async({page})=>{
    await page.goto("https://www.easemytrip.com")
    await page.locator("//input[@placeholder='Departure']").click()
    await page.locator
    ("//div[text()='Oct 2026']/../..//li[@id='frth_5_23/10/2026']").click()
    await page.waitForTimeout(2000)
})