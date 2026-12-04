import {test} from "@playwright/test";
test.skip("browserControls",async({page})=>{
    await page.goto("https://www.instagram.com")
    let size = page.viewportSize()
    console.log(size);
 await  page.setViewportSize({width:500,height:1000}) 
 await page.waitForTimeout(3000)
 let titleofapp:string=await page.title()
 let titleurl:string = page.url()
    console.log(titleofapp);
    console.log(titleurl);
    
    
})
