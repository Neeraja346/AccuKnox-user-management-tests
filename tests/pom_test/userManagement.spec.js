import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pom_pages/LoginPage';
import { Adminpage } from '../../pom_pages/Adminpage'; 
test.setTimeout(60000);

let loginPage, adminPage;

test.describe('OrangeHRM User Management', () => {

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        adminPage = new Adminpage(page); 

        await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await loginPage.login('Admin', 'admin123');
    });

    test('Navigate to Admin Module', async ({ page }) => {
    await adminPage.goToAdmin();
    await adminPage.verifyUserManagementPage();
});


    test('Add New User', async ({ page }) => {
        await adminPage.goToAdmin();
        await adminPage.addUser('Admin', 'Ranga  Akunuri', 'Enabled', 'neeraja', 'Test@123');
    });

    test('search user',async({page})=>{
        await adminPage.goToAdmin();
        await adminPage.searchUser('neerajak');
    })
   test('Edit User', async ({ page }) => {
    await adminPage.goToAdmin();

    await adminPage.editUser('neerajak',  'Disabled' );
});
    test('Delete User', async ({ page }) => {
        await adminPage.goToAdmin();
        await adminPage.deleteUser('neerajak');
});


});
