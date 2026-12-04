import {  Locator, test} from "@playwright/test";
test("standarddropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    //select by using value
    let country =  page.locator("#select3")
    await country.selectOption({value:"India"})
    //select by using label
    let state = page.locator("#select5")
    await state.selectOption({label:'Maharashtra'})
    //select by using indexing
    let city = page.locator("//label[text()='City']/..//select")
    await city.selectOption({index:2})
    //to fetch all option
    const alloption :string[]=await country.allTextContents()
    console.log(alloption);
    //to fetch value it is selcting currently
    /*await country.inputValue() 
    //to fetch only option
    let option = await page.locator("#select3 option[value='Poland']").textContent()
    console.log(option);
    */
   })

    //custom dropdown
    test("custom dropdown",async({page})=>{
        await page.goto("https://demoqa.com/select-menu")
        await page.locator("#selectOne").click()
        //selct the required option
        await page.getByText("Mr.",{exact:true}).click()
    })

    //multi select dropdown
   
    test("multiselect dropdown",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
        let multiselect = page.locator("#select-multiple-native")
        //select by using value
        await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
            {value:'Mens Casual Premium Slim Fit T-Shirts '},
            {value:'Mens Cotton Jacket'}
        ])
        await page.locator("//button[text()='Add']").click()
        //select by using label/visibel text
        await multiselect.selectOption([{label:'Mens Casual Premium ...'},
            {label:'Mens Cotton Jacket...'},{label:'Mens Casual Slim Fit...'}
        ])
        //select by using index
        await multiselect.selectOption([{index:1},{index:2},{index:3}])

        //deselect any dropdown
        await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
            {value:'Mens Casual Premium Slim Fit T-Shirts '}
        ])
        await multiselect.selectOption([{value:'Mens Casual Premium Slim Fit T-Shirts '}])

        //deselect all dropdown
        await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
            {value:'Mens Casual Premium Slim Fit T-Shirts '}
        ])
        await multiselect.selectOption([])
    })

    //autosuggestion
    test.only("autosuggestion",async({page})=>{
        await page.goto("https://www.amazon.in/")
        await page.locator("//input[@id = 'twotabsearchtextbox']").fill("mobile")
        let suggetion:Locator[]=await page.locator(".s-suggestion-container").all()
        for(let allsuggestion of suggetion){
            let text= await allsuggestion.textContent()
            if(text?.includes("e phone under 2000+0"))
                {
                    await allsuggestion.click({force:true})
                    break
            }
        }
        await page.waitForTimeout(2000)
    })
     
    
    
    
