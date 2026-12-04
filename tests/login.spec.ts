import {test,expect  } from "@playwright/test";
import LoginPage from "../pages/loginpage";
import singledata from "../testdata/singledata.json"

/*test ("login+POM",async({page})=>{
let lp = new LoginPage(page)
await page.goto("https://www.saucedemo.com/")
await lp.username.fill("standard_user")
await lp.password.fill("secret_sauce")
await http://lp.loginbutton.click()
})
*/

test.only("login+POM+ddt",async({page})=>{
    let lp = new LoginPage(page)
    await page.goto(singledata.url)
    await lp.username.fill(singledata.username)
    await lp.password.fill(singledata.password)
    await lp.loginbutton.click()
    await expect(page).toHaveURL(singledata.assertion)
})

test("login+pommethod+ddt",async({page})=>{
    let lp=new LoginPage(page);
lp.loginmethod(singledata.url,singledata.username,singledata.password)
})