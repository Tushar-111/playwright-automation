const{test,expect} = require('@playwright/test');

test('Client App Login', async ({page})=>{

    const email = "justtest@gmail.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Tu@123456");
    await page.locator("input[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();

    for(let i=0; i< count; i++){
       if(await products.nth(i).locator("b").textContent() === productName){
        // add product to cart
            await products.nth(i).locator("text=Add To Cart").click();
            break;
       }
    }

    // await page.pause();

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    // here it checking the product ZARA COAT 3 is visible in the cart or not
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    // assertion is used to verfiy the cart
    expect(bool).toBeTruthy();

    // Checkout Button click
    await page.locator("button[type*='button']").nth(1).click();

    // handling auto suggestion dropdown
    // refer press squentially from playwright doc for auto suggestion dropdown
    await page.locator("input[placeholder*='Select Country']").pressSequentially("ind");

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();

    for(let i=0; i< optionsCount; i++){
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text.trim() === "India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.getByText('justtest@gmail.com', { exact: true })).toHaveText(email);
    
    await page.locator('a:has-text("PLACE ORDER")').click();
    // await page.locator(".action_submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order Id : " ,orderId);
    

    // Given an order ID
    // go and search that in my orders
    // all orders are arrange in form of tables
    // here we are matching orderid with the orders inside my order 


    await page.locator("button[routerlink*='myorders']").click();
    // wait until the table is showing up
    await page.locator("tbody").waitFor();
    
    const rows = await page.locator("tbody tr");

    for(let i=0; i< await rows.count(); ++i){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(rowOrderId.includes(orderId)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();

    console.log("Order ID Details : ", orderIdDetails);
    //await page.pause();

});



    // Using special locators in playwright


// const { test, expect } = require('@playwright/test');
 
// test('@Webst Client App login', async ({ page }) => {
//    //js file- Login js, DashboardPage
//    const email = "anshika@gmail.com";
//    const productName = 'ZARA COAT 3';
//    const products = page.locator(".card-body");
//    await page.goto("https://rahulshettyacademy.com/client");
//    await page.getByPlaceholder("email@example.com").fill(email);
//    await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
//    await page.getByRole('button',{name:"Login"}).click();
//    await page.waitForLoadState('networkidle');
//    await page.locator(".card-body b").first().waitFor();
   
//    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
//    .getByRole("button",{name:"Add to Cart"}).click();
 
//    await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
//    //await page.pause();
//    await page.locator("div li").first().waitFor();
//    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
//    await page.getByRole("button",{name :"Checkout"}).click();
 
//    await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
//    await page.getByRole("button",{name :"India"}).nth(1).click();
//    await page.getByText("PLACE ORDER").click();
 
//    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
// });