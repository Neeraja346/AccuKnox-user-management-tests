import { expect } from '@playwright/test';

export class Basepage {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    async click(locator) {
        await locator.waitFor({ state: 'visible', timeout: 20000 });
        await locator.click();
    }

    async fill(locator, text) {
        await locator.waitFor({ state: 'visible', timeout: 20000 });
        await locator.fill(text);
    }

    async selectOption(locator, optionText) {
        await this.click(locator);
        await this.page.getByRole('option', { name: optionText }).click();
    }

    async verifyURL(expectedURL) {
        await expect(this.page).toHaveURL(expectedURL);
    }

    async verifyTitle(expectedTitle) {
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    async waitForElementVisible(locator) {
        await expect(locator).toBeVisible();
    }
}
