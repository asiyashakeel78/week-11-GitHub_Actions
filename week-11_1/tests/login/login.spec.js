const { test, expect } = require("@playwright/test");
const HomePage = require("../../page_objects/HomePage");
const LoginPage = require("../../page_objects/LoginPage");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.describe("Login", () => {
  test("Successful login with valid credentials", async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const dashboard = new DashBoardPage(page);

    await page.goto("/");

    await home.clickLoginLink();
    await login.userLogin("admin@gmail.com", "DontTestMe");

    await expect(dashboard.userFullName).toHaveText("Admin Adminuk");
    await expect(dashboard.userRole).toHaveText("role: admin");
  });
});
