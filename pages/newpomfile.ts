import {Locator, Page  } from "@playwright/test";
class LoginPage{
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator
    assertion:Locator
    constructor(page:Page){
        this.page=page
        this.assertion =page.locator("//div[text()='Swag Labs']")
       // this.username = page.locator("//input[@class='input_error form_input error']")
        this.username=page.locator("#user-name")
        this.password=page.locator("#password")
        this.loginbutton = page.locator("#login-button")
    }
    
    async loginmethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
    }
    async loginmethods(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
    }
        
    }

export default LoginPage