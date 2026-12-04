import { test } from "@playwright/test";
import excel from "exceljs"
import path from "path"
test("read single data",async()=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    let sheet = book.getWorksheet("singledata")
    let url = sheet?.getRow(2).getCell(1).toString()
    let username = sheet?.getRow(2).getCell(2).toString()
    let password = sheet?.getRow(2).getCell(3).toString()
    console.log(url);
    console.log(username);
    console.log(password);
    
} )

test.describe("read multiple data",()=>{
    const rowcount = 4
    for(let row =2;row<=rowcount;row++)
    {
        test(`multiple data ${row}`,async()=>{
            let book = new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
            let sheet = book.getWorksheet("multipledata")
            for(let column =1;column<=sheet?.actualColumnCount;column++)
            {
                let data = sheet?.getRow(row).getCell(column).toString()
                console.log(data);       
            }
        })
    }
})
//read from excel enter into application
test("read single datass",async({page})=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
    let sheet = book.getWorksheet("singledata")
    let url = sheet?.getRow(2).getCell(1).toString()
    let username = sheet?.getRow(2).getCell(2).toString()
    let password = sheet?.getRow(2).getCell(3).toString()
    await page.goto(url)
                await page.locator("#user-name").fill(username)
                await page.locator("#password").fill(password)
                await page.locator("#login-button").click()
                await page.waitForTimeout(2000)
                expect(page).toHaveURL(/inventory.html/)
    
} )
//
test.describe.only("read multiple datas",()=>{
    const rowcount = 4
    for(let row =2;row<=rowcount;row++)
    {
        test(`multiple data ${row}`,async()=>{
            let book = new excel.Workbook()
            await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
            let sheet = book.getWorksheet("multipledata")
            for(let column =1;column<=sheet?.actualColumnCount;column++)
            {
                let data[]:string = sheet?.getRow(row).getCell(column).toString()
            }
            await page.goto(url)
                await page.locator("#user-name").fill(data[1])
                await page.locator("#password").fill(data[1])
                await page.locator("#login-button").click()
                await page.waitForTimeout(2000)
                expect(page).toHaveURL(/inventory.html/)
    
            })
    }
})
