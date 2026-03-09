import { Locator, expect, Page } from "@playwright/test";
import { RegisterForm } from "../components/register-form";
import { ResultTable } from "src/components/result-table";

export class RegisterPage {
    readonly page: Page;
    readonly registerForm: RegisterForm;
    readonly resultTable: ResultTable;

    constructor(page: Page) {
        this.page = page;
        this.registerForm = new RegisterForm(page.locator("form#registrationForm"));
        this.resultTable = new ResultTable(page.locator("table#userTable"))
    };

    async fillRegisterForm(userName: string, email: string, gender: string, hobbies: string[]) {
        await this.registerForm.fillRegisterForm(userName, email, gender, hobbies);
    }

    async verifyFormReset() {
        await this.registerForm.verifyResetToDefault();
    }

    async verifyDataInResultTable(index: number, userName: string, email: string, gender: string, hobbies: string[]) {
        await this.resultTable.verifyRowAtIndex(index, userName, email, gender, hobbies);
    }
};