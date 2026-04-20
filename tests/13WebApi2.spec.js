
// here we areg going to learn how to use API token
// and
// how we can skip the login page and directly go to dashboard page



const {test, expect, request} = require('@playwright/test');

const loginpayload = {userEmail:"justtest@gmail.com",userPassword:"Tu@123456"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960ea76c941646b7a8b3dd5"}]};

let token;
let orderId;

// execute only once before all test cases
// means execute only once before test1,test2,test3
test.beforeAll(async() => {

    // 1. Login API call to get the token
    
    // Fix: Add ignoreHTTPSErrors: true  here
    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true
    });

});


// execute before each test case
// it executes before test1 , execute before test2 , execute before test3
test.beforeEach(async() => {

});

test('Place the order', async ({ page }) => {

    const apiUtils = new APIUtils(apiContext);

    // here we can add token and insert javascript to browser local storage
    // here value == token
    // argument for this function is given after , here token is that argument
    await page.addInitScript( value =>{
        window.localStorage.setItem('token', value);

    },token);


    await page.goto("https://rahulshettyacademy.com/client/");

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   await page.pause();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});