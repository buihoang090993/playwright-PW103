import { expect, Locator, Page } from '@playwright/test';
import { MaterialPage } from './material-page';

export class ProductPage extends MaterialPage {
    private readonly productCards;

    constructor(page: Page) {
        super(page);
        this.productCards = page.locator("div.product");
    }

    async gotoProductPage() {
        await await this.goToPage("Bài học 2: Product page");
    };

    async addToProductCart(productName: string, quantity: number) {
        await this.page.locator(`//div[text()='${productName}']/following-sibling::button`).click({ clickCount: quantity });
    }

    async getProductInShoppingCart() {
        const rowCount = await this.page.locator("#cart-items>tr").count();
        let products = [];

        for (let i = 1; i <= rowCount; i++) {
            products.push({
                name: await this.page.locator(`tbody#cart-items>tr:nth-of-type(${i})>td:nth-of-type(1)`).textContent(),
                price: await this.page.locator(`tbody#cart-items>tr:nth-of-type(${i})>td:nth-of-type(2)`).textContent(),
                quantity: await this.page.locator(`tbody#cart-items>tr:nth-of-type(${i})>td:nth-of-type(3)`).textContent(),
                total: await this.page.locator(`tbody#cart-items>tr:nth-of-type(${i})>td:nth-of-type(4)`).textContent()
            });
        }

        return products;
    }

    async getTotalPriceInShoppingCart() {
        return await this.page.locator("tfoot>tr>td.total-price").textContent();
    }

}