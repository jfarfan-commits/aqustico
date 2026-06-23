const { test, expect } = require('@playwright/test');
test('Mi primera prueba con Playwright', async ({ page }) => {
await page.goto('https://playwright.dev/');
const title = await page.title();
console.log('Título de la página:', title);
await expect(title).toContain('Playwright');
});