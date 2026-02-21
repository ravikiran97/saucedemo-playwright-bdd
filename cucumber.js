require('dotenv').config();

module.exports = {
  default: {
    requireModule: [
      'ts-node/register',
      'tsconfig-paths/register'
    ],
    require: [
      'src/steps/**/*.ts',
      'src/support/**/*.ts'
    ],
    paths: ['src/features/**/*.feature'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    parallel: 2,
    timeout: 60000,
    worldParameters: {
      baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
      headless: (process.env.HEADLESS ?? 'true') !== 'false',
      slowMo: Number(process.env.SLOW_MO || 0),
      defaultUser: {
        username: process.env.STANDARD_USER || 'standard_user',
        password: process.env.STANDARD_PASSWORD || 'secret_sauce'
      }
    }
  }
};
