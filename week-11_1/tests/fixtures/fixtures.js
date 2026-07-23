const { test, request } = require("@playwright/test");
const UserApi = require("../../api/user.api");
const ListingApi = require("../../api/listing.api");
require("dotenv").config();

async function createApiContext() {
  return await request.newContext({
    baseURL: process.env.BASE_URL,
  });
}

async function getAccessToken() {
  const apiContext = await createApiContext();

  const userApi = new UserApi(apiContext);

  const token = await userApi.login(
    process.env.ADMIN_EMAIL,
    process.env.ADMIN_PASSWORD,
  );

  await apiContext.dispose();

  return token;
}

const extended = test.extend({
  authenticatedPage: async ({ page }, use) => {
    const accessToken = await getAccessToken();

    await page.addInitScript((token) => {
      window.localStorage.setItem("accessToken", token);
    }, accessToken);

    await use(page);
  },

  createdListing: async ({}, use) => {
    const apiContext = await createApiContext();
    const accessToken = await getAccessToken();

    const listingApi = new ListingApi(apiContext, accessToken);
    const listing = await listingApi.createListing();

    await use(listing);

    console.log(`Deleting listing ${listing.id}`);
    await listingApi.deleteListing(listing.id);
    await apiContext.dispose();
  },
});

module.exports = extended;
