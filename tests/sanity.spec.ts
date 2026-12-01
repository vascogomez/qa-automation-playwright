import {test, expect} from '@playwright/test';
test('La pagina de SauceDemo se carga correctamente', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    });