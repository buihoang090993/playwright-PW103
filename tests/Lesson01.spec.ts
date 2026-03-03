import { test, expect } from '@playwright/test';
import { RegisterPage } from '../src/pages/register-page';
import { MaterialPage } from '../src/pages/material-page';
import { ProductPage } from '../src/pages/product-page';
import { TodoPage } from '../src/pages/todo-page';

test.describe('Lesson 01', () => {
  let materialPage: MaterialPage;

  test.beforeEach(async ({ page }) => {
    materialPage = new MaterialPage(page);
    materialPage.openMaterialPage();
  })

  // test.afterEach(async({ page }) => {
  //   await page.close();
  // })

  test('Case 01', async ({ page }) => {
    const testData = {
      userName: 'Hoang25',
      email: 'hoang25@gmail.com',
      gender: 'Male',
      hobbies: ['Reading', 'Cooking'],
      interest: 'Art',
      country: 'uk',
      dob: '1999-09-09',
      fileNamePath: 'file-upload\\file-upload.jpg',
      bio: 'Playwright test automation',
      rateUs: '8',
      favoriteColor: '#00ff04'
    }

    const registerPage = new RegisterPage(page);

    await test.step('Go to Register Page', async () => {
      await registerPage.gotoRegisterPage();
    });

    await test.step('Verify Title is User Registration', async () => {
      await expect(page).toHaveTitle('User Registration');;
    });

    await test.step('Fill registration form', async () => {
      await registerPage.fillUserName(testData.userName);
      await registerPage.fillEmail(testData.email);
      await registerPage.checkGender(testData.gender);
      await registerPage.checkHobbies(testData.hobbies);
      await registerPage.selectInterest(testData.interest);
      await registerPage.selectCountry(testData.country);
      await registerPage.fillDob(testData.dob);
      await registerPage.uploadFile(testData.fileNamePath);
      await registerPage.fillBio(testData.bio);
      await registerPage.chooseFavoriteColor(testData.favoriteColor);
      await registerPage.setRateUs(testData.rateUs);
      await registerPage.checkNewsletter();
      await registerPage.clickEnableFeature();
      await registerPage.clickRegisterButton();
    });

    await test.step('Verify inputs are reset to default values', async () => {
      await expect(page.getByLabel('Username')).toHaveValue('');
      await expect(page.getByLabel('Email')).toHaveValue('');

      const genders = await page.locator("//label[@for='gender']/following-sibling::div//label").allTextContents();
      for (let i = 0; i < genders.length; i++) {
        await expect(page.getByRole('radio', { name: `${genders[i]}`, exact: true })).not.toBeChecked();
      }

      const hobbies = await page.locator("//label[@for='hobbies']/following-sibling::div//label").allTextContents();
      for (let i = 0; i < hobbies.length; i++) {
        await expect(page.getByRole('checkbox', { name: `${hobbies[i]}` })).not.toBeChecked();
      }

      await expect(page.locator('#country option:checked')).toHaveText('United States');
      await expect(page.getByLabel('Date of Birth')).toHaveValue('');
      await expect(page.getByLabel('Profile Picture')).toHaveValue('');
      await expect(page.getByLabel('Biography')).toHaveValue('');
      await expect(page.locator('#rating')).toHaveValue('5');
      await expect(page.locator("//label[text()='Enable Feature:']")).not.toBeChecked;

    });

    await test.step('Verify the result is displayed in the registration table', async () => {
      const userInfo = await registerPage.getInfoRegistered();

      // Verify Username + Email
      await expect(userInfo.userName).toBe(testData.userName);
      await expect(userInfo.email).toBe(testData.email);

      // Verify Information
      await expect(userInfo.information?.toLowerCase()).toContain(testData.gender.toLowerCase());
      for (const hobby of testData.hobbies) {
        await expect(userInfo.information?.toLowerCase()).toContain(hobby.toLowerCase());
      }

      await expect(userInfo.information).toContain(testData.country);
      await expect(userInfo.information).toContain(testData.dob);
      await expect(userInfo.information).toContain(testData.bio);
      await expect(userInfo.information).toContain(testData.rateUs);
      await expect(userInfo.information).toContain(testData.favoriteColor);
      await expect(userInfo.information).toContain("Newsletter: Yes");
      await expect(userInfo.information).toContain("Enable Feature: Yes");
    });
  });

  test('Case 02', async ({ page }) => {

    const productPage = new ProductPage(page);

    const products = [
      {
        name: 'Product 1',
        price: 10.00,
        quantity: 2
      },
      {
        name: 'Product 2',
        price: 20.00,
        quantity: 3
      },
    ]

    await test.step('Go to Product Page', async () => {
      await productPage.gotoProductPage();
    });

    await test.step('Verify Title is Simple E-commerce', async () => {
      await expect(page).toHaveTitle('Simple E-commerce');
    });

    await test.step('Add product to Cart', async () => {
      for (let i = 0; i < products.length; i++) {
        await productPage.addToProductCart(products[i].name, products[i].quantity);
      }
    });

    const actualProduct = await productPage.getProductInShoppingCart();

    await test.step('Verify product in Shopping Cart', async () => {
      // Quantity
      for (let i = 0; i < products.length; i++) {
        expect(actualProduct[i].quantity).toEqual(products[i].quantity.toString());
      }

      // Price
      for (let i = 0; i < products.length; i++) {
        const expectPrice = `$${(products[i].quantity * products[i].price).toFixed(2)}`;
        expect(actualProduct[i].total).toEqual(expectPrice);
      }

      // Total Price
      let expectTotalPrice = null;
      for (let i = 0; i < products.length; i++) {
        const expectTotal = ++products[i].quantity * products[i].price;
        expectTotalPrice = `$${expectTotal.toFixed(2)}`;
      }

      const actualTotalPrice = await productPage.getTotalPriceInShoppingCart();
      expect(actualTotalPrice).toEqual(expectTotalPrice);

    });
  });

  test('Case 03', async ({ page }) => {
    const todoPage = new TodoPage(page);

    await test.step('Go to Register Page', async () => {
      await todoPage.gotoTodoPage();
    });

    await test.step('Verify Title is To-Do List', async () => {
      await expect(page).toHaveTitle("To-Do List");
    });

    await test.step('Input 100 todo', async () => {
      for (let i = 1; i <= 100; i++) {
        await todoPage.inputTodo(`Todo-${i}`);
      }
    });

    await test.step('Verify 100 todo added', async () => {
      const actualTodoList = await todoPage.getAllTodoList();
      for (let i = 1; i <= 100; i++) {
        expect(actualTodoList[i - 1]).toEqual(`Todo-${i}`);
      };
    });

    await test.step('Delete TodoList have odd number', async () => {
      page.on('dialog', async (dialog) => {
        await dialog.accept(); // luôn bấm OK
      });

      for (let i = 1; i <= 100; i++) {
        if (i % 2 !== 0) {
          await todoPage.deleteTodoList(`Todo-${i}`);
        }
      };
    });

    await test.step('Verify Todo List have odd number deleted', async () => {
      const todoLists = await todoPage.getAllTodoList();
      for (let i = 0; i < todoLists.length; i++) {
        const index = Number(todoLists[i].split('-')[1]);
        expect(index % 2).toBe(0);
      }
    });
  });
});
