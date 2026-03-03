import { Locator, expect, Page } from "@playwright/test";
import { MaterialPage } from "./material-page";

export class TodoPage extends MaterialPage {

    constructor(page: Page) {
        super(page);
    }

    async gotoTodoPage() {
        await await this.goToPage("Bài học 3: Todo page");
    };

    async inputTodo(todoList: string) {
        await this.page.getByRole('textbox').fill(todoList);
        await this.page.getByRole('button', { name: 'Add Task' }).click();
    }

    async getAllTodoList() {
        return await this.page.locator('ul#task-list>li>span').allTextContents();
    }

    async deleteTodoList(todoList: string) {
        await this.page.locator(`//ul[@id='task-list']/li/span[text()='${todoList}']/following-sibling::div/button[@id='${todoList.toLowerCase()}-delete']`).click();
    }


}