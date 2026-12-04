import {  test} from "@playwright/test";
test("locators",async({page})=>{
 await page.goto("https://www.youtube.com/")
 await page.getByRole("combobox",{name:'Search'}).fill("swami tarak mantra")
 await page.
})