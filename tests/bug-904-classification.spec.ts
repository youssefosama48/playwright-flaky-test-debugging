import { test, expect } from "@playwright/test";
import { login } from "../utils/login";

const fault = process.env.FAULT;

test("BUG-904: catalog is available and correct", async ({ page }) => {
  test.skip(!fault, "Set FAULT to 503, network, test or app");

  if (fault === "503") {
    await page.route("**/*", (route) =>
      route.fulfill({ status: 503, body: "Unavailable" }),
    );
  }
  if (fault === "network") {
    await page.route("**/*", (route) => route.abort("connectionrefused"));
  }

  await login(page, fault === "app" ? "problem_user" : "standard_user");

  const title = fault === "test" ? "page-heading" : "title";
  await expect(page.getByTestId(title)).toHaveText("Products");

  const images = page.getByTestId("inventory-item").locator("img");
  await expect(images).toHaveCount(6);
  const sources = await images.evaluateAll((all) =>
    all.map((img) => img.getAttribute("src")),
  );
  expect(new Set(sources).size, "Each product should have its own image").toBe(
    6,
  );
});
