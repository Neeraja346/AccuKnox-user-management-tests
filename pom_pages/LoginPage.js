import { Basepage } from './Basepage';

export class LoginPage extends Basepage {
    constructor(page) {
        super(page);
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginBtn = page.locator('button[type="submit"]');
    }

    async login(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginBtn);

    await this.page.locator('.oxd-userdropdown').waitFor({ timeout: 30000 });
}
}
