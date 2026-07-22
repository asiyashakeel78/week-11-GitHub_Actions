class SearchComponent {
  constructor(page) {
    this.page = page;

    this.darkModeCheckbox = page.getByRole("checkbox");
    this.searchField = page.getByRole("textbox", { name: "Search" });
    this.cityField = page.getByRole("textbox", { name: "City" });
    this.bedroomDropdownButton = page.getByRole("button", { name: "Bedrooms" });
    this.searchButton = page.getByRole("button", { name: "Start Search" });

    this.minPriceThumb = page.locator('input[type="range"][data-index="0"]');
    this.maxPriceThumb = page.locator('input[type="range"][data-index="1"]');
  }

  async toggleDarkMode() {
    await this.darkModeCheckbox.click();
  }

  async searchByTitle(title = "") {
    await this.searchField.fill(title);
    await this.searchButton.click();
  }

  async searchByBedrooms(bedroomsCount = 1) {
    await this.bedroomDropdownButton.click();
    await this.page.getByRole("option", { name: bedroomsCount + "+" }).click();
    await this.searchButton.click();
  }

  async searchByCity(city = "Los Angeles") {
    await this.cityField.fill(city);
    await this.searchButton.click();
  }

  async searchByPrice(lowPrice = 100000, highPrice = 10000000) {
    await this.minPriceThumb.fill("" + lowPrice);
    await this.maxPriceThumb.fill("" + highPrice);
    await this.searchButton.click();

    await this.page.waitForTimeout(3000);
  }
}

module.exports = SearchComponent;
