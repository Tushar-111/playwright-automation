import {test, expect} from '@playwright/test';

test("Post Call example", async({request}) => {

    const authData = {
                        "username":"admin",
                        "password":"password123"
                    }

    const response = await request.post("https://restful-booker.herokuapp.com/auth",
        {
            headers:{"Content-Type":"application/json"},
            data:authData
        }

    );

    console.log(response.status());
    console.log(await response.json());

    expect(response.status()).toBe(200);

});