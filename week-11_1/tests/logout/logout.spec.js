const test = require("../fixtures/fixtures");
const { expect } = require("@playwright/test");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.describe("Logout", () => {
  test("Verify Logout by API login", async ({ authenticatedPage }) => {
    const dashboard = new DashBoardPage(authenticatedPage);

    await authenticatedPage.goto("/dashboard/user/profile");

    await expect(dashboard.userFullName).toHaveText("Admin Adminuk");
    await expect(dashboard.userRole).toHaveText("role: admin");

    await dashboard.userLogOut();

    await expect(authenticatedPage).toHaveURL(/auth\/login/);
  });
});
