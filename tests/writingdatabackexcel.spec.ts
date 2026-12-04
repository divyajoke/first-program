import {  test} from "@playwright/test";
import excel from "exceljs"
import path from "path"
test("writing data in excel",async()=>{
    const filepath = path.join(__dirname,"../testdata/data.xlsx")
    let book= new excel.Workbook()
    await book.xlsx.readFile(filepath)
    let sheet= book.getWorksheet("sheet3")
    if(!sheet){
        sheet=book.addWorksheet("sheet3")

    }   
    sheet.getRow(1).getCell(1).value="playwright"
    await book.xlsx.writeFile(filepath) 
})

//writing data from application
test.only("from application writing data",async({page})=>{
     const filepath = path.join(__dirname,"../testdata/data.xlsx")
    let book= new excel.Workbook()
    await book.xlsx.readFile(filepath)
    let sheet= book.getWorksheet("sheet4")
    if(!sheet){
        sheet=book.addWorksheet("sheet4")

    }  
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("books")
    await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
    let alldata = await page.locator("//div[@role='row']").allTextContents()
    for(let i=0; i<alldata.length; i++){
        sheet!.getRow(i+1).getCell(1).value=alldata[i]
    }
    await book.xlsx.writeFile(filepath)
})