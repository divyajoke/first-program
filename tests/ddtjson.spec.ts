import {test,expect} from "@playwright/test"
import fs from "fs"

//const path="testdata/data.json"
//const path="testdata/saucedata.json"
const path="testdata/validinvalid.json"
let data=JSON.parse
(fs.readFileSync(path,'utf-8'))

/*test("singlesetdata",()=>{
    console.log(data.url)
    console.log(data.username)
    console.log(data.password)
    console.log(data.assertion)
})

// test.describe("mutipleset",()=>{
// for(const d of data){
// test(`multiple set of 
//     data ${http://d.id}`,()=>{
//     console.log(d.url)
//     console.log(d.username)
//     console.log(d.password)
//     console.log(d.assertion) 
// })
// }
// })

/*test("saucedemo login with single set of data",async({page})=>{
await page.goto(data.url)
await page.locator("#user-name").fill(data.username)
await page.locator("#password").fill(data.password)
await page.locator("#login-button").click()
await expect(page).toHaveURL(data.assertion)
})
*/

test.describe("saucedemologin with multiple set of data",()=>{
    for (const {id,url,username,password,assertion} of data){
        test(`sauce demo login with multiple set of data ${id}`,async({page})=>{
            await page.goto("url")
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(password)
            await page.locator("#login-button").click()
            expect(page).toHaveURL(assertion)
        })
    }

    test.describe.only("saucedemologin with valid and invalid set of data",()=>{
        for (const {id,url,username,password,assertion} of data.valid){
            test(`saucedemo with valid data ${id}`,async({page})=>{
                await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(password)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(assertion)
            })
        }
        for (const {id,url,username,password,assertion} of data.invalid){
            test(`saucedemo with valid data ${id}`,async({page})=>{
                await page.goto(url)
            await page.locator("#user-name").fill(username)
            await page.locator("#password").fill(password)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(assertion)
            })
        }
    })
