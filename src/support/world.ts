import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from 'playwright';
import type { LoginPage } from '../pages/login.page';
import type { InventoryPage } from '../pages/inventory.page';

export interface UserCredentials {
  username: string;
  password: string;
}

export interface WorldParameters {
  baseURL?: string;
  headless?: boolean;
  slowMo?: number;
  defaultUser?: UserCredentials;
}

// Custom Cucumber world that carries Playwright objects and shared config
export class PlaywrightWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  baseURL: string;
  headless: boolean;
  slowMo: number;
  defaultUser: UserCredentials;
  loginPage?: LoginPage;
  inventoryPage?: InventoryPage;

  constructor(options: IWorldOptions) {
    super(options);
    const params = (options.parameters || {}) as WorldParameters;

    this.baseURL = params.baseURL ?? process.env.BASE_URL ?? 'https://www.saucedemo.com';
    this.headless = params.headless ?? (process.env.HEADLESS ?? 'true') !== 'false';
    this.slowMo = params.slowMo ?? Number(process.env.SLOW_MO || 0);
    this.defaultUser = params.defaultUser ?? {
      username: process.env.STANDARD_USER || 'standard_user',
      password: process.env.STANDARD_PASSWORD || 'secret_sauce'
    };
  }
}

setWorldConstructor(PlaywrightWorld);
