import {test,expect} from "@playwright/test";
test("verify title of body",async({page}) => {
    await page.goto("https://www.instagram.com")
    expect(page).toHaveTitle("Instagram")
    let titleofpage :string = await page.title()
    console.log(titleofpage);
    
})