import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://aqustico.com/home');
  await page.getByRole('img', { name: 'Aqustico', exact: true }).click();
  await page.getByText('Dale Play', { exact: true }).click();
  await page.getByText('Escucha las playlists gratis').click();
  await page.getByRole('heading', { name: 'ULTIMOS LANZAMIENTOS' }).click();
  await page.locator('.promotional-bottom-sheet-container > aq-subscription-banner > .promotional-bottom-sheet-wrapper > .promotional-bottom-sheet-container').click();
  await page.locator('.mat-icon.notranslate.close-rounded-corners > svg').click();
  await page.locator('aq-top-songs').click();
  await page.getByRole('heading', { name: 'top canciones' }).click();
  await page.getByRole('heading', { name: 'VENEZUELA EMERGENTE' }).click();
  await page.getByRole('heading', { name: 'EXPLORA ESTOS ALBUMES' }).click();
  await page.getByRole('heading', { name: 'PLAYLIST ESPECIALES' }).click();
  await page.locator('aq-subscription-banner').click();
  await page.getByRole('heading', { name: 'Para tí' }).click();
  await page.getByRole('heading', { name: 'Top géneros' }).click();
  await page.getByRole('heading', { name: 'Aqustico en la movida' }).click();
  await page.getByRole('heading', { name: 'Redes Sociales' }).click();
  await page.getByRole('heading', { name: 'Powered by' }).click();
});