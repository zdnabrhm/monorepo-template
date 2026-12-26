import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export async function signUp(page: Page, user: { name: string; email: string; password: string }) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByRole("heading", { name: "Create an account" })).toBeVisible();

  await page.getByLabel("Name").fill(user.name);
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password", { exact: true }).fill(user.password);
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page).not.toHaveURL(/\/login$/);
}
