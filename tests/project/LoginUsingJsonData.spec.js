 const {test,expect} = require('@playwright/test');
 const {LoginPage} = require('../../pageObject/LoginPage.js');

 // to use json file data
 // convert JSON ----> JSON String -----> again into -------> JSON Object
 // then it will look like
    // {
    //     username = "justtest@gmail.com",
    //     userpassword = "Tu@123456",
    //     invalidPassword = "viruuuu",
    //     URL = "https://rahulshettyacademy.com/client"
    // }

 const data = JSON.parse(JSON.stringify(require("../../utils/logindata.json")))


 let loginPage;

 test.beforeEach(async({page}) =>{
      loginPage = new LoginPage(page);
      await loginPage.launchURL(data.URL);
 });


 test('Check the login with valid credentials', async() => {

    await loginPage.validLogin(data.username,data.userpassword);
    await expect(loginPage.homePageIdentifier).toBeVisible();

 });

  test('Check the login with invalid credentials', async() => {

    await loginPage.invalidLogin(data.username,data.InvalidPassword);
    await expect(loginPage.errorMessage).toHaveText("Incorrect email or password.");

 });