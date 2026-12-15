import { test, expect } from '@playwright/test';

test('Flujo E2E completo: compra exitosa de dos productos en SauceDemo', async ({ page }) => {
  await test.step('1. Iniciar sesión con usuario estándar', async () => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  await test.step('2. Seleccionar y agregar dos productos al carrito', async () => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
  });

  await test.step('3. Validar productos incorporados en el carrito', async () => {
    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
  });

  await test.step('4. Completar información de envío en el checkout', async () => {
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);

    await page.getByPlaceholder('First Name').fill('Emanuel');
    await page.getByPlaceholder('Last Name').fill('Gomez');
    await page.getByPlaceholder('Zip/Postal Code').fill('5500');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });

  await test.step('5. Finalizar compra y verificar confirmación', async () => {
    await page.getByRole('button', { name: 'Finish' }).click();

    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});