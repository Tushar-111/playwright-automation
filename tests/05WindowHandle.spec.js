const{test,expect} = require('@playwright/test');

test.only('Windows Handle', async({browser})=>{

        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const docLink = await page.locator(".blinkingText[href='https://rahulshettyacademy.com/documents-request']");

        // const page2 = await context.waitForEvent('page'); // this returns Promise
        // // waitForEvent() - this method waits for pages/windows to open and return that page as an object.
        // //   We can use that object to perform actions on the new page.

        // These both should done at same time, otherwise it will throw error
        // do not put await here, it should be in promise.all - beacuse our requirement is they both should be done at same time 
        
        // this is where we required asynchronous code
        // we need to do both actions at the same time
        // because we have to wait for the new page to open after clicking the link, 
        // and we also need to click the link to open the new page.

        // that's why we are using Promise.all() and not using await here
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            docLink.click(),
        ]);
        
        // Use the newPage object to locate elements on the second tab
        const textContent = await newPage.locator(".red").first().textContent();
    
        console.log(textContent);
});
