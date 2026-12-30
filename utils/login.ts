import { type Page } from "@playwright/test";

export async function login(page: Page, username = "standard_user") {
  await page.goto("/");
  await page.getByTestId("username").fill(username);
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
}
