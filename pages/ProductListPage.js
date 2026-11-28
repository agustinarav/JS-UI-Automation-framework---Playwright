class ProductListPage {
    constructor(page) {
        this.page = page;        
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartLink = page.locator('.shopping_cart_link');
    }
    async addProductToCart() {
        await this.addToCartButton.click();
    }
    async goToCart() {
        await this.cartLink.click();
    }
}
export default ProductListPage;