import { After, Before, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';
import { PlaywrightWorld } from './world';

const screenshotsDir = path.join('reports', 'screenshots');
setDefaultTimeout(70_000);

Before(async function (this: PlaywrightWorld) {
  this.browser = await chromium.launch({ headless: this.headless, slowMo: this.slowMo });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: PlaywrightWorld, { result }) {
  if (result?.status === Status.FAILED && this.page) {
    await fs.mkdir(screenshotsDir, { recursive: true });
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  await this.context?.close();
  await this.browser?.close();
});
