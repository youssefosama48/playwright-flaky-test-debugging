import { test, expect } from "@playwright/test";
import { login } from "../utils/login";

const sortOptions = [
  { value: "az", firstItem: "Sauce Labs Backpack" },
  { value: "za", firstItem: "Test.allTheThings() T-Shirt (Red)" },
  { value: "lohi", firstItem: "Sauce Labs Onesie" },
  { value: "hilo", firstItem: "Sauce Labs Fleece Jacket" },
];

for (const { value, firstItem } of sortOptions) {
  test(`adds the Backpack when sorted by ${value}`, async ({ page }) => {
    await login(page);
    await page.getByTestId("product-sort-container").selectOption(value);
    await expect(page.getByTestId("inventory-item-name").first()).toHaveText(
      firstItem,
    );

    await page
      .getByTestId("inventory-item")
      .filter({ has: page.getByText("Sauce Labs Backpack", { exact: true }) })
      .getByRole("button", { name: "Add to cart" })
      .click();

    await page.getByTestId("shopping-cart-link").click();
    await expect(page.getByTestId("title")).toHaveText("Your Cart");
    await expect(page.getByTestId("inventory-item-name")).toHaveText(
      "Sauce Labs Backpack",
    );
  });
}
