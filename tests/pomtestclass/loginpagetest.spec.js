 const {test,expect} = require('@playwright/test');
 const {LoginPage} = require('../../pageObject/LoginPage.js');

 //C:\Users\2464440\OneDrive - Cognizant\Desktop\Playwrite\pageObject\LoginPage.js

 const url = "https://rahulshettyacademy.com/client";
 const username = "justtest@gmail.com";
 const password = "Tu@123456";

 let loginPage;

 test.beforeEach(async({page}) =>{
      loginPage = new LoginPage(page);
      await loginPage.launchURL(url);
 });


 test('Check the login with valid credentials', async() => {

    await loginPage.validLogin(username,password);
    await expect(loginPage.homePageIdentifier).toBeVisible();

 });

  test('Check the login with invalid credentials', async() => {

    await loginPage.invalidLogin(username,"userpassword");
    await expect(loginPage.errorMessage).toHaveText("Incorrect email or password.");

 });