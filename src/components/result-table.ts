import { expect, Locator } from "@playwright/test";

export class ResultTable {
    readonly rows: Locator;

    constructor(readonly locator: Locator) {
        this.rows = locator.locator("tbody>tr");
    }

    private async getRowCount() {
        return this.rows.count();
    }

    async verifyRowAtIndex(index: number, userName: string, email: string, gender: string, hobbies: string[]) {
    const row = this.rows.nth(index);

    await expect(row).toContainText(userName);
    await expect(row).toContainText(email);
    await expect(row).toContainText(gender.toLowerCase());

    for (const hobby of hobbies) {
      await expect(row).toContainText(hobby.toLowerCase());
    }
  }
}