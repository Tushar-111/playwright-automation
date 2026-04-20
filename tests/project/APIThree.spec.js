const {test,expect, request} = require('@playwright/test');

const username = "justtest@gmail.com";
const password = "Tu@123456";
let token;
let orderID;

const payload = {userEmail: username, userPassword: password};
const orderPayload = {orders: [{"country": "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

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

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
       {
            data: orderPayload,
            headers:{
                "authorization" : token
            }
       }  
    );

    const orderResponseJson = await orderResponse.json();

    orderID = await orderResponseJson.orders[0];
    console.log("Order ID : ", orderID);

}); 


 test("Place order and validate it", async({page}) => {

    await page.addInitScript( (value)=> {
        window.localStorage.setItem('token',value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");

    await page.getByRole('button',{name: 'ORDERS'}).click();
    await page.locator("tbody").waitFor();
    const rows= page.locator("tbody tr");
    const rowscount = await rows.count();

        for(let i=0; i<rowscount; i++){
            const orderIDText = await rows.nth(i).locator("th").textContent()
                if(orderID.includes(orderIDText)){
                    console.log("Order ID Matched : ");
                    await rows.nth(i).locator("button").first().click()
                    break;
                }
            }

    const orderSummery = await page.locator("div.col-text").textContent();
    expect(orderID.includes(orderSummery)).toBeTruthy();

 });
