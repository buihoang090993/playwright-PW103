import { Locator, expect, Page } from "@playwright/test";
import { MaterialPage } from "./material-page";

export class RegisterPage extends MaterialPage{

    constructor(page: Page) {
        super(page);
    };

    async gotoRegisterPage() {
        await await this.goToPage("Bài học 1: Register Page (có đủ các element)");
    };

    async fillUserName(userName: string) {
        await this.page.getByLabel('Username').fill(userName);
    };

    async fillEmail(email: string) {
        await this.page.getByLabel('Email').fill(email);
    };

    async checkGender(gender: string) {
        await this.page.getByRole('radio', { name: `${gender}`, exact: true }).check();
    };

    async checkHobbies(hobbies: string[]) {
        for (let i = 0; i < hobbies.length; i++) {
            await this.page.getByRole('checkbox', { name: `${hobbies[i]}` }).check();
        };
    };

    async selectInterest(interest: string) {
        await this.page.getByLabel('Interests').selectOption(interest);
    }

    async selectCountry(country: string) {
        await this.page.getByLabel('Country').selectOption(country);
    }

    async fillDob(dob: string) {
        await this.page.getByLabel('Date of Birth').fill(dob);
    }

    async uploadFile(filePath: string) {
        await this.page.getByLabel('Profile Picture').setInputFiles(filePath);
    }

    async fillBio(bio: string) {
        await this.page.getByLabel('Biography').fill(bio);
    }


    async setRateUs(rateUs: string) {
        await this.page.getByLabel('Rate Us').fill(rateUs);
    }

    async chooseFavoriteColor(favoriteColor: string) {
        await this.page.locator('input[type="color"]').fill(favoriteColor);
    }


    async checkNewsletter() {
        await this.page.getByRole('checkbox', { name: 'Subscribe' }).check();
    }


    async clickEnableFeature() {
        await this.page.locator("//label[text()='Enable Feature:']").click();

    }

    async clickRegisterButton() {
        await this.page.getByRole('button', { name: 'Register' }).click();
    }

    async getInfoRegistered() {
        return {
            userName: await this.page.locator(`tbody>tr>td:nth-of-type(2)`).textContent(),
            email: await this.page.locator(`tbody>tr>td:nth-of-type(3)`).textContent(),
            information: await this.page.locator(`tbody>tr>td:nth-of-type(4)`).textContent()
        };
    };
};