class FeaturedListingPage {
  constructor(page) {
    this.page = page;

    this.title = page.locator(".MuiTypography-h5").first();
    this.priceLabel = page.locator("//div[starts-with(text(),'$')]").first();
    this.cityLabel = page.getByText("City:").first();
    this.bedroomslabel = page.getByText("Bedrooms:").first();
    this.sqftLabel = page.getByText("Sqft:").first();
    this.garageLable = page.getByText("Garage:").first();
    this.bathRoomLable = page.getByText("Bathrooms:").first();

    this.moreInfoButton = page.getByRole("link", { name: "More Info" }).first();
  }

  async extractValue(locator) {
    const text = await locator.textContent();
    return text.split(":").at(1).trim();
  }

  async getTitle() {
    await this.title.waitFor({ state: "visible" });
    return await this.title.textContent();
  }

  async openDetailsofFirstListing() {
    return await this.moreInfoButton.click();
  }

  async getPrice() {
    let price = await this.priceLabel.textContent();
    price = await price.split("$").at(1).trim().replaceAll(",", "");
    return parseInt(price);
  }
  async getBedRoomCount() {
    return parseInt(await this.extractValue(this.bedroomslabel));
  }
  async getSqft() {
    return parseInt(await this.extractValue(this.sqftLabel));
  }
  async getBathRoomCount() {
    return parseInt(await this.extractValue(this.bathRoomLable));
  }
  async getGarageCount() {
    return parseInt(await this.extractValue(this.garageLable));
  }
  async getCity() {
    return await this.extractValue(this.cityLabel);
  }
}
module.exports = FeaturedListingPage;
