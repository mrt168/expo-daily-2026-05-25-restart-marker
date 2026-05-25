// Playwright スモークテスト (Expo Web)
// 実行: npx playwright test e2e/playwright.smoke.ts
import { test, expect } from "@playwright/test";

test("home が表示される", async ({ page }) => {
  await page.goto("http://localhost:8081");
  await expect(page.getByTestId("stats-header")).toBeVisible({ timeout: 15000 });
  await expect(page.getByText("今日扱うタスク")).toBeVisible();
});

test("追加ダイアログを開いて新規タスクを作成", async ({ page }) => {
  await page.goto("http://localhost:8081");
  await page.getByTestId("add-task-fab").click();
  await expect(page.getByText("新しいタスク")).toBeVisible();
  await page.getByPlaceholder("タスク名").fill("E2E テストタスク");
  await page.getByText("追加").click();
  await expect(page.getByText("E2E テストタスク")).toBeVisible();
});
