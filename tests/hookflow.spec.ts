import { test } from "@playwright/test";
test(test1,()=>{
    console.log("product is added to cart");  
})
test(test2,()=>{
    console.log("product is modified to cart");  
})
test(test3,()=>{
    console.log("product is deleted from cart");  
})
test.beforeAll(async()=>{
    console.log("database connectivity");
    
})
test.afterAll(async()=>{
    console.log("closing database connectivity");
    
})
test.beforeEach(async()=>{
    console.log("navingating to application and login");
    
})
test.afterEach(async()=>{
    console.log("logout and close browser");
    
})