import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { signUp } from "./helpers/sign-up";
import { resetTestDatabase, resolveTestDatabaseUrl } from "./helpers/test-db";

const testDatabaseUrl = resolveTestDatabaseUrl();

function measureSidebar(page: Page) {
  return page.evaluate(() => {
    const rows = [...document.querySelectorAll('[data-sidebar="menu-button"]')].map((row) => {
      const box = row.getBoundingClientRect();
      const [icon, label] = [...row.children].map((child) => child.getBoundingClientRect());

      if (!icon || !label) {
        throw new Error("Sidebar row is missing an icon or label");
      }

      return {
        iconCenter: icon.x + icon.width / 2,
        labelStart: label.x,
        middle: box.y + box.height / 2,
        width: box.width,
        height: box.height,
      };
    });
    const trigger = document.querySelector('[data-sidebar="trigger"]')?.getBoundingClientRect();

    if (!trigger) {
      throw new Error("Sidebar trigger is missing");
    }

    return { rows, topBarMiddle: trigger.y + trigger.height / 2 };
  });
}

test.beforeEach(async () => {
  await resetTestDatabase(testDatabaseUrl);
});

test("keeps sidebar icons in place when it collapses", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });
  await expect(page.getByRole("button", { name: "Alice" })).toBeVisible();

  const open = await measureSidebar(page);

  expect(open.rows).toHaveLength(5);
  expect(open.rows.map((row) => row.iconCenter)).toEqual([24, 24, 24, 24, 24]);
  expect(open.rows.map((row) => row.labelStart)).toEqual([40, 40, 40, 40, 40]);
  expect(open.rows[0]?.middle).toBe(open.topBarMiddle);

  await page.getByRole("main").getByRole("button", { name: "Toggle Sidebar" }).click();
  await expect(page.locator('[data-slot="sidebar"][data-state="collapsed"]')).toBeVisible();

  const collapsed = await measureSidebar(page);

  expect(collapsed.rows.map((row) => row.iconCenter)).toEqual([24, 24, 24, 24, 24]);
  expect(collapsed.rows.map((row) => row.middle)).toEqual(open.rows.map((row) => row.middle));
  expect(collapsed.rows.map(({ width, height }) => [width, height])).toEqual(
    open.rows.map(() => [32, 32]),
  );
});

test("opens the design system from the sidebar and returns to the app", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.getByRole("link", { name: "Design system" }).click();
  await expect(page.getByRole("heading", { name: "Design system", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Back to app" }).click();
  await expect(page.getByRole("heading", { name: "Welcome, Alice", level: 1 })).toBeVisible();
});
