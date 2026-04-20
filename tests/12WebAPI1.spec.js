
// here we areg going to learn how to use API token
// and
// how we can skip the login page and directly go to dashboard page



const {test, expect, request} = require('@playwright/test');

const loginpayload = {userEmail:"justtest@gmail.com",userPassword:"Tu@123456"};

let token;

// execute only once before all test cases
// means execute only once before test1,test2,test3
test.beforeAll(async() => {

    console.log("Before all tests");
    // Fix: Add ignoreHTTPSErrors: true  here
    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true
    });
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginpayload
        }
    );

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponsebody = await loginResponse.json();
    token = loginResponsebody.token;
    console.log(token);
});


// execute before each test case
// it executes before test1 , execute before test2 , execute before test3
test.beforeEach(async() => {

});

test('@Webst Client App login', async ({ page }) => {

    // here we can add token and insert javascript to browser local storage
    // here value == token
    // argument for this function is given after , here token is that argument
    await page.addInitScript( value =>{
        window.localStorage.setItem('token', value);

    },token);

    // here it will bypass the login page




   //js file- Login js, DashboardPage
   const email = "justtest@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");


//    await page.goto("https://rahulshettyacademy.com/client");
//    await page.locator("#userEmail").fill(email);
//    await page.locator("#userPassword").fill("Tu@123456");
//    await page.locator("[value='Login']").click();
//    await page.waitForLoadState('networkidle');


    await page.goto("https://rahulshettyacademy.com/client");

   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
 
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
 
   await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});