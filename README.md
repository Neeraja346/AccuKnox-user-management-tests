# AccuKnox-user-management-tests

User Management Automation for OrangeHRM using Playwright (JavaScript).

---

## Application Under Test
URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  
Username: Admin  
Password: admin123  

---

## Tech Stack
- Playwright
- JavaScript
- Page Object Model (POM)

---

## Project Structure
pom_pages/
- Basepage.js       → Common reusable methods
- LoginPage.js      → Login page actions
- Adminpage.js      → Admin/User Management actions

tests/
- pom_test/
  - userManagement.spec.js → All User Management test cases

playwright.config.js  
package.json  

---

## Playwright Version
- @playwright/test: 1.52.0

---

## Project Setup
1. Install Node.js (LTS version).
2. Clone the repository:
   git clone https://github.com/Neeraja346/AccuKnox-user-management-tests.git
3. Navigate to the project folder:
   cd PROJECT-PLAYWRIGHT
4. Install dependencies:
   npm install
5. Install Playwright browsers:
   npx playwright install

---

## How to Run Tests
- Run all tests:
  npx playwright test

- Run in headed mode:
  npx playwright test --headed

- Run only User Management tests:
  npx playwright test tests/pom_test/userManagement.spec.js

---

## Test Scenarios Automated
- Login to OrangeHRM
- Navigate to Admin Module
- Add New User
- Search User
- Edit User Details
- Validate Updated User
- Delete User

---

## Framework Design
- Page Object Model (POM) implemented
- Centralized reusable actions in Basepage
- Stable locators and explicit waits used
- Each scenario written in a separate test block

---

## Notes
- Reports are generated automatically after execution
- Screenshots, videos, and traces are available on failure
