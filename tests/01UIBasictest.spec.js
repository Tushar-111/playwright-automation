const {test,expect} = require('@playwright/test');


// this treated as one test case
// {brower} - it called as fixers
    // fixers are nothing but global variables which can be used across the test cases

    test.only('Browser Context Playwright Test', async ({browser}) => 
    {
       
        const context = await browser.newContext();
        const page = await context.newPage();

        const username = page.locator("input[name=username]");
        const password = page.locator("input[name=password]");
        const submitButton = page.locator("button[type=submit]");

        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        // get title - use assertion
        console.log(await page.title());
        // await expect(page).toHaveTitle('Google');

        // await page.locator(username).fill("Admin");
        // await page.locator("input[name=password]").fill("admin123");
        // await page.locator("button[type=submit]").click();

        await username.fill("Admin");
        await password.fill("admin123");
        await submitButton.click();



            // If login fails, then the error message will display in alert box and print here in console
        //console.log(await page.getByRole('alert').textContent());
             //Invalid credentials

        // extract the text from browser
        // await expect(page.getByRole('alert')).toContainText('Invalid credentials');
        // will fail if Invalid credentials is not found

    });




//     test('First Playwrite Test', async({page}) => {


//     // chrome - plugins/cookies

//     // const context = await browser.newContext();
//     // const page = await context.newPage();
//     // no need of above two line, beacuse we are using fixers [browser and page]

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

// });