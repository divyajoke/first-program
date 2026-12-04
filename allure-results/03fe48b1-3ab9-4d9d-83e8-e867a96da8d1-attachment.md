# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.spec.ts >> screenshotbyconfig
- Location: tests\screenshot.spec.ts:9:6

# Error details

```
TimeoutError: locator.fill: Timeout 25000ms exceeded.
Call log:
  - waiting for locator('//input[@id=\'passwords\']')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [active] [ref=e11]: standard_user
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | test("screenshot manually",async({page})=>{
  3  |     await page.goto("https://demowebshop.tricentis.com/")
  4  |     let timestamp=Date.now()
  5  |     await page.screenshot({path:'screenshot/DeviceMotionEvent.png'+timestamp+'.png',fullPage:true})
  6  |     let logo = await page.getByAltText('Tricentis Demo Web Shop')
  7  |     await logo.screenshot({path:'screenshot/logo.png'+timestamp+'.png'})
  8  | })
  9  | test.only("screenshotbyconfig",async({page})=>{
  10 |     await page.goto("https://www.saucedemo.com")
  11 |     await page.locator("//input[@id='user-name']").fill("standard_user")
> 12 |    await page.locator("//input[@id='passwords']").fill("secret_sauce")
     |                                                   ^ TimeoutError: locator.fill: Timeout 25000ms exceeded.
  13 |    await page.locator("//input[@id='login-button']").click()
  14 |    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
  15 | })
```