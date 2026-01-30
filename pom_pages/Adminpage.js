import {expect} from '@playwright/test';
import { Basepage } from './Basepage';

export class Adminpage extends Basepage {  
    constructor(page){
        super(page);
        this.adminLink = page.getByRole('link', { name: 'Admin' });
        this.addBtn = page.getByRole('button', { name: ' Add' });
        this.userRoleDropdown = page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
        this.employeeName = page.getByRole('textbox', { name: 'Type for hints...' });
        this.statusDropdown = page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon');
        this.usernameField = page.getByRole('textbox').nth(2);
        this.passwordField = page.getByRole('textbox').nth(3);
        this.confirmPasswordField = page.getByRole('textbox').nth(4);
        this.saveBtn = page.getByRole('button', { name: 'Save' });

        //search
        this.searchUsername = page.getByRole('textbox').nth(1);
        this.searchBtn = page.getByRole('button', { name: 'Search' });
        this.userRow = page.locator('.oxd-table-body');

    // Table
        this.resultRow = page.locator('.oxd-table-body .oxd-table-card').first();
        this.editButton = this.resultRow.getByRole('button').first(); // Pencil icon

    // Edit fields
        this.editStatusDropdown = page.locator('.oxd-select-text').nth(1);
        this.saveBtn = page.getByRole('button', { name: 'Save' });

    // Delete
        this.deleteIcon = page.locator('i.bi-trash');
        this.confirmDeleteBtn = page.locator('button.oxd-button--label-danger:has-text("Yes, Delete")');


    }

  async goToAdmin() {
    await this.click(this.adminLink);
    await this.page.locator('h6:has-text("Admin")').waitFor({ timeout: 50000 });
}

 async verifyUserManagementPage() {
        await expect(
            this.page.getByRole('heading', { name: 'User Management' })
        ).toBeVisible();
    }

    async addUser(userRole, employeeName, status, username, password) {
        await this.click(this.addBtn);
        await this.selectOption(this.userRoleDropdown, userRole);
        await this.fill(this.employeeName, employeeName);
        await this.page.getByRole('option', { name: employeeName }).click();
        await this.selectOption(this.statusDropdown, status);
        await this.fill(this.usernameField, username);
        await this.fill(this.passwordField, password);
        await this.fill(this.confirmPasswordField, password);
        await this.click(this.saveBtn);
        await this.page.waitForTimeout(2000);
    }
    async searchUser(username) {
        await this.fill(this.searchUsername, username);
        await this.click(this.searchBtn);  
        await expect(this.userRow).toBeVisible();
}

async editUser(username, newStatus) {

  // Search user
  await this.fill(this.searchUsername, username);
  await this.click(this.searchBtn);

  // Wait for result row
  const row = this.page.locator('.oxd-table-card').first();
  await row.waitFor({ state: 'visible', timeout: 20000 });

  // Click edit icon
  await row.locator('i.bi-pencil-fill').first().click();

  // Change status
  const statusDropdown = this.page.locator('.oxd-select-text').nth(1);
  await this.click(statusDropdown);
  await this.page.getByRole('option', { name: newStatus }).click();

  // Save
  await this.saveBtn.waitFor({ state: 'visible', timeout: 20000 });
  await this.saveBtn.click();
}

async deleteUser(username) {

  // Search user
  await this.fill(this.searchUsername, username);
  await this.click(this.searchBtn);

  // Wait for row
  const row = this.page.locator('.oxd-table-card').first();
  await row.waitFor({ state: 'visible', timeout: 20000 });

  // Click delete icon 
  await row.locator('i.bi-trash').first().click();

  
  const dialog = this.page.getByRole('dialog');
  await dialog.waitFor({ state: 'visible', timeout: 20000 });
  const confirmDeleteBtn = dialog.getByRole('button', { name: 'Yes, Delete' });

  await confirmDeleteBtn.waitFor({ state: 'visible', timeout: 20000 });
  await confirmDeleteBtn.click();
  await expect(row).toBeHidden({ timeout: 20000 });
}


}
