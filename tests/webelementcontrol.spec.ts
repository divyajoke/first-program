import { Locator, test } from "@playwright/test";
test("fill",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").fill("mobile")
    await page.waitForTimeout(2000)
    await page.locator("//input[@id='small-searchterms']").fill("hello")
})

test("type",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").type("mobile")
    await page.waitForTimeout(2000)
    await page.locator("//input[@id='small-searchterms']").type("hello")
})

test("clear and click",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").type("mobile")
    await page.locator("//input[@id='small-searchterms']").clear()
    await page.waitForTimeout(2000)
    await page.locator("//input[@id='small-searchterms']").fill("laptop")
    await page.locator("//input[@value='Search store']").click()
    await page.waitForTimeout(2000)
})

test("inner text",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textofele : string=await page.getByRole("link",{name:'$25 Virtual Gift Card'}).innerText()
    console.log(textofele);
    let allproduct:Locator =page.locator(".product-title")
    console.log(allproduct)
    const Count=await allproduct.Count()
    for(let i=0;i<Count;i++){
        console.log(await allproduct.nth(i).innerText());
        }
})

test("textcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textofelem : string=await page.getByRole("link",{name:'$25 Virtual Gift Card'}).textContent()
    console.log(textofelem);
    console.log(textofelem);
    let allproduct:Locator=page.locator(".product-title")
    console.log(allproduct);
    console.log(await allproduct.nth(2).textContent());
    const Count = await allproduct.count()
    for(let i=0;i<Count;i++){
        console.log(await allproduct.nth(i).textContent());
        
    }

    test("inputvalue",async({page})=>{
        await page.goto("https://demowebshop.tricentis.com/")
        let textfield=page.locator("input#small-searchterms")
        await textfield.fill("hello")
        console.log(await textfield.inputValue());
        
    })
})

test("inputvalue",async({page})=>{
    await textfield.fill(hello)
    console.log(await textfield.inputValue());   
})

test("alltextcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let allproduct :string[] = await page.locator(".product-title").allTextContents()
    console.log(allproduct);  
})

test("allinnertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let allproduct :string[] = await page.locator(".product-title").allInnerTexts()
    console.log(allproduct);  
})

test("all",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let allproduct :Locator[]=await page.locator(".product-title").all()
    for(let product of allproduct){
        console.log(await product.innerText());   
    }
    console.log(allproduct);
    
})

test("getattribute",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield :Locator = page.locator("input#small-searchterms")
    console.log(await textfield.getAttribute("type"));
    console.log(await textfield.getAttribute("class"));
    console.log(await textfield.getAttribute("id"));
    console.log(await textfield.getAttribute("value"));
 
})

test("isvisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    let img :Locator= page.getByAltText('Sauce Labs Backpack')
    await page.waitForTimeout(2000)
    console.log(await img.isVisible());  
})

test("isenabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("divya")
    await page.locator("[name='pass']").fill("123")
    let button :Locator =page.locator("[aria-label='log in']")
    await page.waitForTimeout(2000)
    console.log(await button.isEnabled());
    
})

test("isdisable",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("divya")
    await page.locator("[name='pass']").fill("123")
    let button :Locator =page.locator("[aria-label='log in']")
    await page.waitForTimeout(2000)
    console.log(await button.isDisabled());
    })

test("iseditable",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield :Locator=page.locator("input#small-searchterms")
    console.log(await textfield.isEditable());
    
})


test("check and uncheck",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/ ")
    await page.locator("#female").check()
    await page.waitForTimeout(2000)
    await page.locator("#sunday").check()
     await page.waitForTimeout(2000)
    await page.locator("#sunday").uncheck()
})

test("ischecked",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/ ")
   console.log(await page.locator("#female").isChecked())
       await page.locator("#female").check()
console.log(await page.locator("#female").isChecked())
})

test("waitfor",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button",{name:'Login'}).click()
    let img :Locator = page.getByAltText("Tricentis Demo Web Shop")
    await page.getByAltText("Tricentis Demo Web Shop").waitFor({state:'visible',timeout:2000})
    console.log(await img.isVisible());
    
})