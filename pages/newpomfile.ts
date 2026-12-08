import {Locator, Page  } from "@playwright/test";
class LoginPage{
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator
    assertion:Locator
    filter :Locator
    constructor(page:Page){
        this.page=page
        this.filter =page.locator(".product_sort_containergit ")
        this.username=page.locator("#user-name")
        this.password=page.locator("#password")
        this.loginbutton = page.locator("#login-button")
        this.assertion =page.locator("//div[text()='Swag Labs']")

    }
    async loginmethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
    }
}
export default LoginPage