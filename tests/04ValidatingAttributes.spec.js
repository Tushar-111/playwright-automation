const {test,expect} = require('@playwright/test');

test('YI controls', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator('#username');
    const password = page.locator('#password');
    const dropdown = page.locator('select.form-control');
    const docLink = page.locator("[href*='documents-request']");

    await dropdown.selectOption("Consultant");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect (page.locator("#terms")).toBeChecked();

    await page.locator("#terms").uncheck();

    expect(await page.locator("#terms").isChecked()).toBeFalsy();


    await expect(docLink).toHaveAttribute("class","blinkingText");

    // page.pause();
});