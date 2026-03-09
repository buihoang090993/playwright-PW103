import { test, expect } from '@playwright/test';
import { MaterialPage } from '../src/pages/material-page';
import { getConfig } from '@utils/config';
import { RegisterPage } from '@pages/register-page';

test.describe('Lesson 03', () => {
  let materialPage: MaterialPage;

  test.beforeEach(async ({ page }) => {
    materialPage = new MaterialPage(page);
    await materialPage.openMaterialPage();

  })

  test.afterEach(async({ page }) => {
    await page.close();
  })

  test('Case 1', async ({ page }) => {
    let registerPage: RegisterPage;

    await test.step('Go to Register Page', async () => {
      registerPage = await materialPage.goToRegisterPage();
    });

    await test.step('Verify Title is User Registration', async () => {
      await expect(page).toHaveTitle('User Registration');;
    });

    await test.step('Fill and verify Data', async () => {
      const testDataJson = getConfig("data");
      console.log(testDataJson);
      for (let i = 0; i < testDataJson.length; i++) {
        await registerPage.fillRegisterForm(testDataJson[i].userName, testDataJson[i].email, testDataJson[i].gender, testDataJson[i].hobbies);
        await registerPage.verifyFormReset();
        await registerPage.verifyDataInResultTable(i, testDataJson[i].userName, testDataJson[i].email, testDataJson[i].gender, testDataJson[i].hobbies)
      }
    });
  })
})
