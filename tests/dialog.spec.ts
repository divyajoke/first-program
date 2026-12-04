import { expect, test} from "@playwright/test";
test("dialog",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",async(dialog)=>{
        console.log(dialog.type()); //return type of popup
         console.log(dialog.message());
         if(dialog.type()==="alert"){
            await dialog.accept()
            expect(dialog.message()).toContain("I am an alert box")
         }
         
            
        })

        
        
    })
    test("dialog",async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/")
    page.once("dialog",async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        if(dialog.type()==="alert"){
            await dialog.accept()
            expect(dialog.message()).toContain("I am an alert box")
            }
        else if(dialog.type()==="confirm"){
            await dialog.accept()
            expect(dialog.message()).toContain("press a button!")
            }
        else if(dialog.type()==="prompt"){
            expect(dialog.message()).toContain("please enter your name :")
            expect(dialog.defaultValue()).toContain("harry potter")
            await dialog.accept("divya")
            }
        })
    
    await page.locator("//button[@id = 'alertBtn']").click()
    await page.locator("//button[@id= 'confirmBtn']").click()
    expect(page.locator("#demo")).toHaveText("You pressed Cancel!")
    await page.locator("//button[@id= 'promptBtn']").click()
    expect(page.locator("#demo")).toHaveText("Hello Harry Potter! How are you today?")
    })
    
