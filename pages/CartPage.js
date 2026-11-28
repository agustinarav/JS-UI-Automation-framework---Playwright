class CartPage {
    constructor(page) {
        this.page = page;
        this.removeButton = page.locator('#remove-sauce-labs-backpack');
        this.cartItem = page.locator('.cart_item');
    }
    async removeProduct() {
        await this.removeButton.click();
    }
}
export default CartPage;