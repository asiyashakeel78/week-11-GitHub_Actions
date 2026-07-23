const test = require("../fixtures/fixtures");
const { expect } = require("@playwright/test");
const SearchComponent = require("../../page_objects/SearchComponent");

const FeaturedListingPage = require("../../page_objects/FeaturedListingPage");
const FeaturedListingDetailsPage = require("../../page_objects/FeaturedListingDetailsPage");

const helpers = require("../../utils/helpers");
test.describe("Search for feature Listing page", () => {
  let featuredListingPage;
  let searchComponent;
  let featuredListingDetailsPage;

  test.beforeEach(async ({ authenticatedPage }, testInfo) => {
    featuredListingPage = new FeaturedListingPage(authenticatedPage);
    featuredListingDetailsPage = new FeaturedListingDetailsPage(
      authenticatedPage,
    );
    searchComponent = new SearchComponent(authenticatedPage);

    await authenticatedPage.goto("/");

    await searchComponent.toggleDarkMode();
  });

  test("Successful search with title", async ({ createdListing }) => {
    await searchComponent.searchByTitle(createdListing.title);
    const actualTitle = await featuredListingPage.getTitle();

    expect(actualTitle).toBe(createdListing.title);
  });

  test("Successful search with Bedrooms", async ({ createdListing }) => {
    const bedrooms = createdListing.bedrooms;

    console.log(bedrooms);

    await searchComponent.searchByBedrooms(bedrooms);

    const actualRooms = await featuredListingPage.getBedRoomCount();

    expect(actualRooms).toBeGreaterThanOrEqual(Number(bedrooms));
  });

  test("Successful search with price", async ({ createdListing }) => {
    const { lowRange, highRange } = helpers.getPriceRange(createdListing.price);

    await searchComponent.searchByPrice(lowRange, highRange);

    const actualPrice = await featuredListingPage.getPrice();

    expect(actualPrice).toBeGreaterThanOrEqual(lowRange);
    expect(actualPrice).toBeLessThanOrEqual(highRange);
  });

  test("Successful search with city and matches details page", async ({
    createdListing,
  }) => {
    await searchComponent.searchByCity(createdListing.city);

    const expectedTitle = await featuredListingPage.getTitle();
    const expectedPrice = await featuredListingPage.getPrice();
    const expectedSqft = await featuredListingPage.getSqft();
    const expectedBedrooms = await featuredListingPage.getBedRoomCount();
    const expectedGarage = await featuredListingPage.getGarageCount();
    const expectedBathrooms = await featuredListingPage.getBathRoomCount();

    await featuredListingPage.openDetailsofFirstListing();

    expect(await featuredListingDetailsPage.getTitle()).toBe(expectedTitle);
    expect(await featuredListingDetailsPage.getPrice()).toBe(expectedPrice);
    expect(await featuredListingDetailsPage.getSqft()).toBe(expectedSqft);
    expect(await featuredListingDetailsPage.getBedRoomCount()).toBe(
      expectedBedrooms,
    );
    expect(await featuredListingDetailsPage.getGarageCount()).toBe(
      expectedGarage,
    );
    expect(await featuredListingDetailsPage.getBathRoomCount()).toBe(
      expectedBathrooms,
    );
  });
});
