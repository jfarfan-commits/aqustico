import { test, expect } from '@playwright/test';

const BASE_URL = 'https://aqustico.com/home';

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function clickFirstVisible(locators, description) {
  let lastError;

  for (const locator of locators) {
    try {
      await expect(locator.first()).toBeVisible({ timeout: 3000 });
      await locator.first().click();
      return;
    } catch (error) {
      lastError = error;
    }
  }

  throw new Error(`No se pudo hacer click en: ${description}\n${lastError ?? ''}`);
}

async function fillFirstVisible(locators, value, description) {
  let lastError;

  for (const locator of locators) {
    try {
      await expect(locator.first()).toBeVisible({ timeout: 3000 });
      await locator.first().fill(value);
      return;
    } catch (error) {
      lastError = error;
    }
  }

  throw new Error(`No se pudo llenar: ${description}\n${lastError ?? ''}`);
}

async function abrirMenuPrincipal(page) {
  await clickFirstVisible(
    [
      page.getByRole('button', { name: /menú|menu|perfil|usuario|cuenta/i }),
      page.locator('aq-header .mat-mdc-menu-trigger').first(),
      page.locator('.mat-icon.notranslate.mat-mdc-menu-trigger').first(),
      page.locator('.mat-mdc-menu-trigger').filter({ has: page.locator('svg') }).first(),
    ],
    'menú principal'
  );
}

async function abrirSeccionLegal(page, titulo) {
  const regex = new RegExp(`^-?\\s*${escapeRegex(titulo)}`, 'i');

  await clickFirstVisible(
    [
      page.getByRole('heading', { name: regex }).first(),
      page.locator('[role="heading"], h1, h2, h3, h4').filter({ hasText: regex }).first(),
      page.getByText(regex).first(),
    ],
    `sección "${titulo}"`
  );
}

async function iniciarSesion(page, telefono) {
  await abrirMenuPrincipal(page);

  await clickFirstVisible(
    [
      page.getByRole('menuitem', { name: /iniciar sesión/i }),
      page.getByRole('button', { name: /iniciar sesión/i }),
      page.getByText(/iniciar sesión/i).first(),
    ],
    'opción iniciar sesión'
  );

  await fillFirstVisible(
    [
      page.getByRole('textbox', { name: /ej:\s*584241233323/i }),
      page.getByPlaceholder(/584241233323/i),
      page.locator('input').first(),
    ],
    telefono,
    'campo teléfono'
  );

  await clickFirstVisible(
    [
      page.getByRole('button', { name: /^iniciar sesión$/i }),
      page.getByText(/^iniciar sesión$/i).first(),
    ],
    'botón iniciar sesión'
  );

  await page.waitForLoadState('networkidle');
}

test.describe('Términos y condiciones', () => {
  test('sin iniciar sesión', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/aqustico\.com\/home/);

    await test.step('Abrir secciones legales', async () => {
      await abrirSeccionLegal(page, 'Términos y Condiciones del');
      await abrirSeccionLegal(page, 'Políticas de Cookies');
      await abrirSeccionLegal(page, 'Políticas de Privacidad');
      await abrirSeccionLegal(page, 'Términos y Condiciones');
    });

    await test.step('Validar contenido esperado', async () => {
      await expect(
        page.getByText(/2\.\s*Una vez enviado,\s*recibirás/i).first()
      ).toBeVisible();
    });
  });

  test('con inicio de sesión', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/aqustico\.com\/home/);

    await test.step('Iniciar sesión', async () => {
      await iniciarSesion(page, '584122412536');
    });

    await test.step('Abrir secciones legales', async () => {
      await abrirSeccionLegal(page, 'Políticas de Cookies');
      await abrirSeccionLegal(page, 'Políticas de Privacidad');
      await abrirSeccionLegal(page, 'Términos y Condiciones');
      await abrirSeccionLegal(page, 'Términos y Condiciones del');
    });

    await test.step('Validar contenido esperado', async () => {
      await expect(
        page.getByText(/6\.\s*No Renovación Automática/i).first()
      ).toBeVisible();
    });
  });
});