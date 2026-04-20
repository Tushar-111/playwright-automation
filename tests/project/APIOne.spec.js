const {test,expect, request} = require('@playwright/test');

const productName = "iphone 13 pro";
const username = "justtest@gmail.com";
const password = "Tu@123456";
let token;

const payload = {userEmail: username, userPassword: password};

// Hooks in Playwright
test.beforeAll( async () =>{
    // Launch the browser
    const apiContext = await request.newContext();
    // Make API call to login and get token
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
        data: payload
    });

    //console.log("Login API response : ", await loginResponse.json());
    const loginResponseJson = await loginResponse.json();

    token = loginResponseJson.token;
    console.log("Token : ", token);

}); 


 test("Place order and validate it",{tag:'@API'}, async({page}) => {

    page.addInitScript( (value)=> {
        window.localStorage.setItem('token',value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
    
    await expect(page.getByRole('button', {name: 'Home'})).toBeVisible();

    const products = page.locator("div.card-body");
    // 
    const productText = await products.locator("b").allTextContents();
    console.log("Products on page : ", productText);

    const count = await products.count();

    for(let i=0; i<count; i++){
       const currentProductText = await products.nth(i).locator("b").textContent();
       if(currentProductText === productName){
        await products.nth(i).getByRole('button', {name:'Add To Cart'}).click();
        break;
       }
    }

    await expect(page.locator("#toast-container")).toBeVisible();

    console.log(productName, " added to cart");

    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.getByRole('button', {name:'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
   
    // dynamic drop down
    const dropDownValues = page.locator(".ta-results button");
    await dropDownValues.first().waitFor();
    const countOfDropDown = await dropDownValues.count();

    for(let i=0; i<countOfDropDown; i++){
        const text = await dropDownValues.nth(i).textContent();
        if(text.trim() === "India"){
            await dropDownValues.nth(i).click();
            break;
        }
    }

    await page.locator('a:has-text("PLACE ORDER")').click();
    await expect(page.locator(".hero-primary")).toHaveAttribute('class','hero-primary');
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order ID : ", orderId);

    await page.getByRole('button',{name: 'ORDERS'}).click();

    await page.locator("tbody").waitFor()
    const rows= page.locator("tbody tr")
    const rowscount = await rows. count()
        for(let i=0; i<rowscount; i++){
            const orderIDText = await rows.nth(i).locator("th").textContent()
                if(orderId.includes(orderIDText)){
                    console.log("Order ID Matched : ");
                    await rows.nth(i).locator("button").first().click()
                    break;
                }
            }

    const orderSummery = await page.locator("div.col-text").textContent();
    expect(orderId.includes(orderSummery)).toBeTruthy();

 });
