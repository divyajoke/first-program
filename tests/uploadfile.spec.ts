import { expect, test } from "@playwright/test";
import path from "path"
test("singlefile upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/ ")
    //single file
    /*await page.locator("#singleFileInput").setInputFiles("C:/QspiderAutomation/playwrightnotes/Assertion.pdf")
    await page.locator("//button[text()='Upload Single File']").click()
     await expect(page.locator("//button[text()='Upload Single File']")).toContainText(/Assertion.pdf/)

     //multiple file
     await page.locator("#multipleFilesInput").setInputFiles(["C:/QspiderAutomation/playwrightnotes/BrowserControlMethods.pdf"
        ,"C:/QspiderAutomation/playwrightnotes/BuiltInLocator.pdf"])
     await page.locator("//button[text()='Upload Multiple Files']").click()
     await expect(page.locator("#multipleFilesStatus")).toHaveText(/BrowserControlMethods\.pdf[\s\S]*BuiltInLocator\.pdf/)
        
     //approach 2 
     //single file
     await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../uploadfile/test1.txt")])
     await page.locator("//button[text()='Upload Single File']").click()
     expect(page.locator("#singleFileStatus")).toContainText("test1.txt") */
     //multiple file
     await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../uploadfile/test1.txt"),path.join(__dirname,"../uploadfile/test2.txt")])
     await page.locator("//button[text()='Upload Multiple Files']").click()
     await expect(page.locator("#multipleFilesStatus")).toHaveText(/test1\.txt[\s\S]*test2\.txt/)
     await page.waitForTimeout(2000)

     //remove attached file
     await page.locator("#multipleFilesInput").setInputFiles([])
     await page.locator("//button[text()='Upload Multiple Files']").click()
     await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")
    
})  