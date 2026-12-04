import {test ,expect,Locator } from "@playwright/test";
test("getByAltText", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/electronics")
    let logo :Locator = page.getByAltText("Tricentis Demo Web Shop",{exact:true})
    await expect(logo).toBeVisible()
}
)
test("getBytext",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/electronics")
  let text:Locator=await page.getByText("Featured products")
   expect(text).toBeVisible()
})

test("getbyrole",async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/electronics")
   await page.getByRole("link",{name:'Register'}).click()
   await page.getByRole("radio",{name:'Female',exact:true}).click()
  await page.getByRole("textbox",{name:'First name'}).fill("diya")
  await page.getByRole("textbox",{name:'Last name'}).fill("joke")
  await page.getByRole("textbox",{name:'Email'}).fill("divya@gmail.com")
  await page.getByRole("textbox",{name:'Password',exact:true}).fill("dj@7890")
  await page.getByRole("textbox",{name:'confirm password'}).fill("ok")

})

test("getByLabel",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/electronics")
await page.getByRole("link",{name:'Log in'}).click()
await page.getByLabel("Email:").fill("divya")
await page.getByLabel("Password:").fill("divya@123")
await page.waitForTimeout(2000)
})

test.only("getByplaceholder",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.getByPlaceholder("Search for Products, Brands and More").fill("Mobiles")
    await page.waitForTimeout(2000)
})

test("getbytitle",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/electronics")
    await page.getByTitle("Show details for Build your own cheap computer").first().click()
    await page.waitForTimeout(2000)
})
test("getbytestid",async({page})=>{
    await page.goto("https://www.saucecode.com")
    await page.getByTestId("username").fill("diya")
    await page.waitForTimeout(2000)
})