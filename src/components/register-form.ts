import { expect, Locator } from "@playwright/test";

export class RegisterForm {
    readonly userNameLoc: Locator;
    readonly emailLoc: Locator;
    readonly registerButton: Locator;

    constructor(readonly locator: Locator) {
        this.userNameLoc = locator.getByLabel('Username');
        this.emailLoc = locator.getByLabel('Email');
        this.registerButton = locator.getByRole('button', { name: 'Register' });
    }

    private getGenderLoc(gender: string): Locator {
        return this.locator.getByRole('radio', { name: `${gender}`, exact: true });
    }

    private getHobbiesLoc(hobbies: string): Locator {
        return this.locator.getByRole('checkbox', { name: `${hobbies}` });
    }

    private async selectHobbies(hobbies: string[]) {
        for (const hobby of hobbies) {
            await this.getHobbiesLoc(hobby).check();
        }
    }

    async fillRegisterForm(userName: string, email: string, gender: string, hobbies: string[]) {
        await this.userNameLoc.fill(userName);
        await this.emailLoc.fill(email);
        await this.getGenderLoc(gender).check();
        await this.selectHobbies(hobbies);
        await this.registerButton.click();
    }

    private async verifyGenderReset() {
        await expect(this.getGenderLoc('Male')).not.toBeChecked();
        await expect(this.getGenderLoc('Female')).not.toBeChecked();
    }

    private async verifyHobbiesReset() {
        await expect(this.getHobbiesLoc('Reading')).not.toBeChecked();
        await expect(this.getHobbiesLoc('Traveling')).not.toBeChecked();
        await expect(this.getHobbiesLoc('Cooking')).not.toBeChecked();
    }

    async verifyResetToDefault() {
        await expect(this.userNameLoc).toHaveValue("");
        await expect(this.emailLoc).toHaveValue("");
        await this.verifyGenderReset();
        await this.verifyHobbiesReset();;
    }
}

