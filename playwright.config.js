// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    headless: false,          // 👈 Modo NO headless (abre ventana)
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    launchOptions: {
      slowMo: 200,            // 👈 Ralentiza los pasos para verlos mejor
    },
  },

  reporter: [['list']],       // Opcional: reporter simple en consola
});