import { test, expect } from '@playwright/test';

test.describe('Suite funcional - SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Test 1 - Smoke Test: carga inicial y visibilidad de elementos de login', async ({ page }) => {
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  });

  test('Test 2 - Interacción exitosa: login válido y agregado de producto al carrito', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();

    // Agregar el primer producto al carrito y verificar cambio de estado
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test('Test 3 - Validación negativa: error al iniciar sesión con credenciales inválidas', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('usuario_invalido');
    await page.getByPlaceholder('Password').fill('clave_incorrecta');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });
});