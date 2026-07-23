const { test } = require("@playwright/test");
const UserApi = require("../../api/user.api");
const ListingApi = require("../../api/listing.api");
require("dotenv").config();

async function getAccessToken(request) {
  const userApi = new UserApi(request);

  return await userApi.login(
    process.env.ADMIN_EMAIL,
    process.env.ADMIN_PASSWORD,
  );
}

const extended = test.extend({
  authenticatedPage: async ({ page, request }, use) => {
    const accessToken = await getAccessToken(request);

    await page.addInitScript((token) => {
      window.localStorage.setItem("accessToken", token);
    }, accessToken);

    await use(page);
  },

  createdListing: async ({ request }, use) => {
    const accessToken = await getAccessToken(request);

    const listingApi = new ListingApi(request, accessToken);
    const listing = await listingApi.createListing();

    await use(listing);

    console.log(`Deleting listing ${listing.id}`);
    await listingApi.deleteListing(listing.id);
  },
});

module.exports = extended;
