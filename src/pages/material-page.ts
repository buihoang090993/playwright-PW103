import { Page } from "@playwright/test";
import { RegisterPage } from "./register-page";

export class MaterialPage {
    readonly page: Page;

    constructor(page : Page) {
        this.page = page;
    };

    async openMaterialPage() {
        await this.page.goto("https://material.playwrightvn.com/index.html");
    };

    async goToRegisterPage() {
        await this.page.getByRole('link', {name : "Register Page"}).click();
        return new RegisterPage(this.page);
    };
};