import{test,expect} from '@playwright/test';

test('Test get API', async({request})=>{

    const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    //console.log(resp);
    //const respBody = await resp.body();
    //console.log(respBody);

    // get response as json
    const respJson = await resp.json();
    //console.log(respJson);


    const respHeaders = resp.headers();
    // we can also get array of headers 

});