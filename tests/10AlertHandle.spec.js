const {test,expect} = require('@playwright/test');

test('Handle Alert', async({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // on method is used to handle the event/alert pop up
    // so it wait until dialog appeers and then it will handle the alert pop up
    //await page.locator("#alertbtn").click();

    await page.pause();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

});