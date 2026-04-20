const{test,expect} = require('@playwright/test');

test ('Browser Context Validating Cart Page' , async({page}) => {

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator("#userEmail").fill("justtest@gmail.com");
    await page.locator("#userPassword").fill("Tu@123456");
    await page.locator("input[value='Login']").click();

    // wait till all network calls are completed
    // if we did not care about network calls, then we can get empty array of titles
    //await page.waitForLoadState('networkidle');

    await page.locator(".card-body b").first.waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

});