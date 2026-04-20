 const {test,expect} = require('@playwright/test');
 const {LoginPage} = require('../../pageObject/LoginPage.js');

 const datas = JSON.parse(JSON.stringify(require("../../utils/datadriven.json")))


 let loginPage;

for(const data of datas){

 test.beforeEach(async({page}) =>{
      loginPage = new LoginPage(page);
      await loginPage.launchURL(data.URL);
 });

    test(`Check the login with valid credentials ${data.name}`, async() => {

    await loginPage.validLogin(data.username,data.userpassword);
    await expect(loginPage.homePageIdentifier).toBeVisible();

 });

  test(`Check the login with invalid credentials ${data.name}`, async() => {

    await loginPage.invalidLogin(data.username,data.InvalidPassword);
    await expect(loginPage.errorMessage).toHaveText("Incorrect email or password.");

 });

 }



//  test.skip("Tetst", async() => {

//     const array = [{name:"Test"}, {name:"Test1"}]

//     for(const data of array){
//         console.log(data.name);
//     }

//  });
