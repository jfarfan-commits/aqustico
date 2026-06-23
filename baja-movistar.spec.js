const { test, expect } = require('@playwright/test');

test('Alta y baja de suscripción Movistar', async ({ page }) => {

  // === Navegar y abrir formulario ===
  await page.goto('https://prepro.conectium.com/aqustico-qa/home');

  // FIX: botón exacto
  await page.getByRole('button', { name: 'Prueba Gratis ¡Disfruta por 7' }).click();

  // Botón de Movistar
  await page.locator('#suscripcion-movistar').click();

  // === Llenar formulario ===
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Jesika');
  await page.getByRole('textbox', { name: 'Apellido' }).fill('Farfan');

  // === Selección del prefijo (0414 → 0424) ===
  await page.getByRole('combobox', { name: '0414' }).click();

  // Esperar apertura del panel MDC
  await page.locator('.mat-mdc-select-panel').waitFor({ state: 'visible' });

  // Seleccionar la opción 0424
  await page
    .locator('.mdc-list-item__primary-text', { hasText: '0424' })
    .click();

  // Esperar cierre del panel
  await page.locator('.mat-mdc-select-panel').waitFor({ state: 'hidden' });

  // Número de teléfono
  await page.getByRole('textbox', { name: 'Ej.' }).fill('1730613');

  // Email
  await page.getByRole('textbox', { name: 'Email' }).fill('jfarfan@androvent.com');

  // Aceptar
  await page.getByRole('button', { name: 'Aceptar' }).click();

  // Volver al home
  await page.getByRole('button', { name: 'Ir al Inicio' }).click();

  // === Baja de suscripción ===
  await page.getByText('more_vert').click();
  await page.getByRole('menuitem', { name: 'Manejar suscripción' }).click();
  await page.getByRole('button', { name: 'Cancelar Suscripción' }).click();
  await page.getByRole('button', { name: 'Cancelar Suscripción' }).click();

  // Confirmación de baja
  await expect(page.getByText('Tu suscripción ha sido')).toBeVisible();

  // Volver
  await page.getByText('Dale Play', { exact: true }).click();
});