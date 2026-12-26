import { expect, test } from "@playwright/test";

test("shows the design system and its pinned states without signing in", async ({ page }) => {
  await page.goto("/design-system");
  await expect(page.getByRole("heading", { name: "Design system", level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/\/design-system$/);

  const buttons = page
    .getByRole("table", { name: "Button states" })
    .getByRole("row", { name: "default" })
    .getByText("Save draft");
  const background = await buttons
    .nth(0)
    .evaluate((element) => getComputedStyle(element).backgroundColor);

  await expect(buttons.nth(1)).not.toHaveCSS("background-color", background);
});
