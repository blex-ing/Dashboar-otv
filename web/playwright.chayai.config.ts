import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir:'./chayai-qa',timeout:30000,reporter:'list',
  use:{baseURL:'http://127.0.0.1:4173',browserName:'chromium',trace:'retain-on-failure',
    ...(process.env.PLAYWRIGHT_CHROMIUM_PATH?{launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_PATH}}:{})},
  webServer:{command:'npm run dev',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI,timeout:60000}
});
