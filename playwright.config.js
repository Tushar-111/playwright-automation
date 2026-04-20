// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */

// config holding all the basic details/configuration to run the test cases.

const config = ()=> ({
  testDir: './tests',
    timeout: 30 * 1000,
    
    expect: {
      timeout: 5000
    },

    reporter:[['html'],['line'],['allure-playwright']],

  use: {

    browserName: 'chromium',
    screenshot:'on',
    headless: false,
    trace: 'on',
    ignoreHTTPSErrors: true,    
   
  },

  projects:[
    {
      name:'chromium',
      use:{...devices['Desktop Chrome']},
    },
  ],

});

module.exports = config();

