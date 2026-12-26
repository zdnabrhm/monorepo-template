import { expect, test } from "@playwright/test";

test("shows and hides the password, and hides it again when switching forms", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Sign in to Monorepo" })).toBeVisible();
  await expect(page.getByLabel("Email")).toBeFocused();

  const password = page.getByLabel("Password", { exact: true });
  await password.fill("correct-horse");
  await expect(password).toHaveAttribute("type", "password");

  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).toHaveValue("correct-horse");
  await expect(page).toHaveURL(/\/login$/);

  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(password).toHaveAttribute("type", "password");
  await expect(password).toHaveValue("");
  await expect(password).toHaveAccessibleDescription("At least 8 characters");

  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(password).toHaveAccessibleDescription("Password must be at least 8 characters.");
});
