//testcase1
import { expect, Locator, test } from "@playwright/test";
test("first product",async({page})=>{
    await page.goto("https://automationexercise.com/products")
    await page.locator(".product-overlay").first().hover()
    await page.waitForTimeout(2000)
    await page.locator("//a[@data-product-id='1']").first().click()
    await page.locator("//p[text()='Your product has been added to cart.']",{hasText:'Added!'}).waitFor()
    expect(page.locator("//p[text()='Your product has been added to cart.']")).toContainText("Your product has been added to cart")
})
//testcase2
test("testcase2",async({page})=>{
    await page.goto("https://www.easemytrip.com/")
     await page.locator("//input[@placeholder='Departure']").click()
})

//testcase3
test.only("testcase3",async({page})=>{
    await page.goto(" https://www.google.com")
    await page.locator("#ti6dpd").fill("play")
    let suggestion:Locator[]=await page.locator(".eIPGRd").all()
    for(let allsuggestion of suggestion){
        let text= await allsuggestion.textContent()
        if(text?.includes(" store download"))
            {
           await allsuggestion.click({force:true})
                    break
        }
    }
    
})

test("https://opensource-demo.orangehrmlive.com/",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/")
    await page.locator("//input[@placeholder='Username']").fill("Admin")
    await page.locator("//input[@placeholder='Password']").fill("admin123")
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL("/dashboard/")
    await page.locator("//span[text()='PIM']").click()
    await page.getByText("Add Employee").click()
    await page.getByPlaceholder("First Name").fill("diya")
    await page.getByPlaceholder("Last Name").fill("shetty")
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL("viewPersonalDetails")
    await page.getByText("viewPersonalDetails").click()
    await page.locator("//label[text()='Employee Name']/../..//input[@placeholder = 'Type for hints...']").fill("diya")
    await page.locator("//button[@type='submit']").click()
    expect(page.locator("//button[@type='submit']")).toHaveText("diya ")
    await page.locator(".oxd-userdropdown-name").click()
    
})