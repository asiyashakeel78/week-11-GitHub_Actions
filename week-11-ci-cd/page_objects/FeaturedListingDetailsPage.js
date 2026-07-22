class FeaturedListingDetailsPage {
  constructor(page) {
    this.page = page;

    this.title = page.locator(".MuiTypography-h3");
    this.priceLabel = page.getByText("Asking Price:");
    this.sqftLabel = page.getByText("Square Feet:");
    this.bedroomslabel = page.getByText("Bedrooms:");
    this.garageLable = page.getByText("Garage:");
    this.bathRoomLable = page.getByText("Bathrooms:");
  }

  async getTitle() {
    return await this.title.textContent();
  }

  async getPrice() {
    let price = await this.priceLabel.textContent();
    price = await price.split("$").at(1).trim().replaceAll(",", "");
    return parseInt(price);
  }

  async getGarageCount() {
    let garage = await this.garageLable.textContent();
    garage = garage.split(":").at(1).trim();
    return parseInt(garage);
  }

  async getBathRoomCount() {
    let bathroom = await this.bathRoomLable.textContent();
    bathroom = bathroom.split(":").at(1).trim();
    return parseInt(bathroom);
  }
  async getBedRoomCount() {
    let bedroom = await this.bedroomslabel.textContent();
    bedroom = bedroom.split(":").at(1).trim();
    return parseInt(bedroom);
  }
  async getSqft() {
    let sqft = await this.sqftLabel.textContent();
    sqft = sqft.split(":").at(1).trim();
    return parseInt(sqft);
  }
}

module.exports = FeaturedListingDetailsPage;
