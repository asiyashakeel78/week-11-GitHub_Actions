class DashBoardPage {
  constructor(page) {
    this.page = page;
    this.userFullName = page.locator(
      "h6.MuiTypography-root.MuiTypography-subtitle2",
    );

    this.userRole = page.locator("a p.MuiTypography-root.MuiTypography-body2");
    this.headerButton = page.locator("header img");
    this.logOutButton = page.getByRole("menuitem", { name: "Logout" });
  }

  async userLogOut() {
    await this.headerButton.click();
    await this.logOutButton.click();
  }
}

module.exports = DashBoardPage;
