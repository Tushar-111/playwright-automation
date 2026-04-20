// screenshot
// Element specific screenshot

const {test,expect} = require("@playwright/test");

// Full Page screen shot
test('Full page screenshot', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.screenshot({path:'Fullpagescreenshot.png'});
});

test('Element screenshot', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#login").screenshot({path:'LoginBtnScreenShot.png'});
});


// visual testing. first time it get fail 
// but second time it will pass
test.only('Visual testing', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/client");
    expect(await page.screenshot()).toMatchSnapshot("visual.png");

});

