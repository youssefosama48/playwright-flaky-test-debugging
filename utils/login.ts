import { type Page } from "@playwright/test";

export async function login(page: Page, username = "standard_user") {
  const response = await page.goto("/").catch((error: Error) => {
    throw new Error(`ENVIRONMENT: site unreachable. ${error.message}`);
  });
  if (!response || response.status() >= 500) {
    throw new Error(`ENVIRONMENT: HTTP ${response?.status()}`);
  }

  await page.getByTestId("username").fill(username);
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
}
