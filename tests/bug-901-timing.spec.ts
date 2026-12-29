import { test, expect } from "@playwright/test";

test("BUG-901: cart badge appears after adding a product", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("username").fill("standard_user");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
  await expect(page.getByTestId("title")).toHaveText("Products");

  // Injected fault: simulates a cart that updates after a variable delay
  const delayMs = 500 + Math.floor(Math.random() * 1000);
  test.info().annotations.push({ type: "delay", description: `${delayMs}ms` });
  await page
    .getByTestId("add-to-cart-sauce-labs-backpack")
    .evaluate((button: HTMLElement, ms) => {
      setTimeout(() => button.click(), ms);
    }, delayMs);

  // Bug under investigation
  await page.waitForTimeout(1000);
  expect(await page.getByTestId("shopping-cart-badge").isVisible()).toBe(true);
});
