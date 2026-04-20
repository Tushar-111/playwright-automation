const{test,expect} = require('@playwright/test');

test('Handle Frammes in Web Page', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const text = await framePage.locator(".text h2").textContent();
    conmsole.log(text.split(" ")[1]);

});

test.only('ScreenShot ', async ({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    // Take screen Shot here
    await page.screenshot({path:'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();



});