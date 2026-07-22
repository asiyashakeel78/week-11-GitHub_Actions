const { faker } = require("@faker-js/faker");
const fs = require("fs");

class ListingApi {
  constructor(request, accessToken) {
    this.request = request;
    this.accessToken = accessToken;
  }

  async createListing() {
    const data = {
      images: fs.createReadStream("./testData/castle.jpg"),
      lotSize: 4000,
      sqft: 3000,
      garage: 2,
      bathrooms: 3,
      bedrooms: 4,
      price: faker.number.int({ min: 500000, max: 1000000 }),
      zipCode: 92252,
      state: "NY",
      city: "New York",
      address: "4571 W142",
      description: "House",
      title: `${faker.location.street()} House`,
      isPublished: true,
    };

    const response = await this.request.post("/api/estate-objects", {
      multipart: data,
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    return await response.json();
  }

  async deleteListing(listingId) {
    const response = await this.request.delete(
      `/api/estate-objects/${listingId}`,
      {
        Authorization: `Bearer ${this.accessToken}`,
      },
    );

    return await response.json();
  }
}
module.exports = ListingApi;
