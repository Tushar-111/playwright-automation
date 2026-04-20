const {test, except} = require("@playwright/test");

test.beforeAll( async() =>{
    console.log("Before all tests");
});

test.beforeEach( async() =>{
    console.log("Before each test");
});

test.afterEach( async() => {
    console.log("After each test");
});

test.afterAll( async() => {
    console.log("After all tests");
});

test ("One", async ({page}) => {
    await console.log("Test one");
});

test ("Two", async ({page}) => {
    await console.log("Test two");
});

test ("Three", async ({page}) => {
    await console.log("Test three");
});