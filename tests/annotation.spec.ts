import {test } from "@playwright/test";
test.describe("login",()=>{
    test("valid login ",({page})=>{
        console.log("valid login");
        })
        test("invalid login",({page})=>{
            console.log("invalid login");
            
        })
})
test("settimeout",async({page})=>{
    test.setTimeout(60000)
await page.goto("https://www.instagram.com")
})