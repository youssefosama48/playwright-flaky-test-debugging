import { test, expect } from "@playwright/test";
import { login } from "../utils/login";

test.beforeEach(async ({ page }) => {
  await login(page);
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
});

test("adds a product to the cart", async ({ page }) => {
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});

test("shows the product in the cart", async ({ page }) => {
  await page.getByTestId("shopping-cart-link").click();
  await expect(page.getByTestId("inventory-item-name")).toHaveText(
    "Sauce Labs Backpack",
  );
});
