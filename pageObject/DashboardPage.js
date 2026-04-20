class DashboardPage{


    constructor(page){
        this.page = page;
        this.products = page.locator("div.card-body");
        this.addToCartConfirmation = page.locator("#toast-container");
        this.viewPageProductName = page.locator("div h2");
        this.continueShoppingBtn = page.locator(".continue");
    }

    async searchAndAddToCart(productName){

    const count = await this.products.count();

        for(let i=0; i<count; i++){
        const currentProductText = await this.products.nth(i).locator("b").textContent();
        if(currentProductText === productName){ 
            await this.products.nth(i).locator('button').filter({ hasText: 'Add To Cart' }).first().click();
            break;
            }
        }
        await this.addToCartConfirmation.waitFor();

    }

    async searchAndViewTheProduct(productName){
    const count = await this.products.count();

        for(let i=0; i<count; i++){
        const currentProductText = await this.products.nth(i).locator("b").textContent();
        if(currentProductText === productName){ 
            await this.products.nth(i).locator('button').filter({ hasText: 'View' }).first().click();
            break;
            }
        }
        await this.continueShoppingBtn.waitFor();

    }

    async pauseThePage(){
        await this.page.pause();
    }

}

module.exports = {DashboardPage};