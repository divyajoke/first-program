import {expect, test  } from "@playwright/test";
test("nonretrying",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let title:string=await page.title()
    expect(title).toBe("Demo Web Shop")
    let url:string = page.url()
    expect(url).toBe("https://demowebshop.tricentis.com/")
    let texts = await page.getByRole("link",{name:'Register'}).textContent()
    expect(texts).toBe("Register")

    //tomatch
    expect(texts).toMatch(/Reg/)
    //tocontain
    expect(texts).toContain("Regist")
    //tobegreaterthan
    let count = await page.locator("//a").count()
    expect(count).toBeGreaterThan(25)
    //tobetruthy
    let status ="hi"
    expect(status).toBeTruthy()
    //undefined
    let a= "divya"
    expect(a).toBeUndefined()
})