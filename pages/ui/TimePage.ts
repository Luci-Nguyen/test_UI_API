import { Locator, Page, expect } from '@playwright/test';

export class TimePage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly cityTitle: Locator;
  readonly currentDate: Locator;
  readonly clock: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.locator('#qbox');
    this.searchInput = page.locator('#q');
    this.cityTitle = page.locator('h1');
    this.currentDate = page.locator('#dd');
    this.clock = page.locator('#clock');
  }
  async goto() {
    // block ads
    await this.page.route('**/*', route => {
      const url = route.request().url();
      if (url.includes('doubleclick')) {
        return route.abort();
      }
      route.continue();
    });
  
    await this.page.goto('https://time.is', {
      waitUntil: 'domcontentloaded'
    });
    // wait element ready
    await this.page.locator('#clock').waitFor();
  }

  async searchCity(city: string) {
    await this.searchButton.waitFor({ state: 'visible' });
    await this.searchButton.click();
    await this.searchInput.fill(city);
    await this.searchInput.press('Enter');
  }

  async verifyCityDisplayed(city: string) {
    await expect(this.cityTitle).toContainText(city);
  }

  async verifyCurrentDateDisplayed() {
    await expect(this.currentDate).toBeVisible();
    const dateText = await this.currentDate.textContent();
    expect(dateText?.trim().length).toBeGreaterThan(0);
  }

  async verifyClockFormat() {
    const clockText = await this.clock.textContent();
    expect(clockText).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  }

  async verifyClockUpdating() {
    const firstValue = await this.clock.textContent();
    await this.page.waitForTimeout(2500);
    const secondValue = await this.clock.textContent();
    expect(firstValue).not.toBe(secondValue);
  }
}