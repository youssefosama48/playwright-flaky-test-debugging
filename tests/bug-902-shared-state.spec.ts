import { test, expect, type Page } from "@playwright/test";
import { login } from "../utils/login";

let page: Page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
  await login(page);
});

test.afterAll(async () => {
  await page.close();
});

test("adds a product to the cart", async () => {
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});

test("shows the product in the cart", async () => {
  await page.getByTestId("shopping-cart-link").click();
  await expect(page.getByTestId("inventory-item-name")).toHaveText(
    "Sauce Labs Backpack",
  );
});
