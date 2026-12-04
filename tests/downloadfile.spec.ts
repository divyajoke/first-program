import { expect, test } from "@playwright/test";
import path from "path"
import fs from "fs"
test("downloadpopup",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("i want to downloadfile")
    await page.locator("#fileName").fill("mytext.txt")
    let [downloadfile] = await Promise.all([
         page.waitForEvent('download'),
         page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename());
    
    //in project
    let downloadfolder="C:/QspiderAutomation/Playwright/download"
    let filename = downloadfile.suggestedFilename()
    downloadfile.saveAs(path.join(downloadfolder,filename))

    //in local system
    let downloadfolder ="C:/QspiderAutomation/playwrightnotes/download"
    let filename = downloadfile.suggestedFilename()
    downloadfile.saveAs(path.join(downloadfolder,filename))
    
    // to read data inside file
    let file = path.join(downloadfolder,filename)
    let data = fs.readFileSync(file,'utf-8')
    expect(data).toContainText("i want to downloadfile")
})