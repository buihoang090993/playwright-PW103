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

    async goToPage(pageName : string) {
        await this.page.getByRole('link', {name : `${pageName}`}).click();
    };
};