import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import ProductListPage from '../pages/ProductListPage.js';
import CartPage from '../pages/CartPage.js';

test.describe('SauceDemo tests', () => {
    test('Successful login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Login with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'wrong_password');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Login with locked out user', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.login('locked_out_user', 'secret_sauce');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Remove product from shopping cart', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const productListPage = new ProductListPage(page);
        const cartPage = new CartPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');
        await productListPage.addProductToCart();
        await productListPage.goToCart();
        await cartPage.removeProduct();
        await expect(cartPage.cartItem).toHaveCount(0);

    });

});
