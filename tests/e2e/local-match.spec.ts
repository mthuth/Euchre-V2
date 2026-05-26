import { expect, test } from "@playwright/test";

test("starts and completes an unranked local autoplay match", async ({ page }) => {
  await page.goto("/?autoplay=1");

  await expect(page.getByRole("heading", { name: "Local Euchre Table" })).toBeVisible();
  await expect(page.getByText("AI-controlled")).toHaveCount(3);
  await expect(page.getByTestId("match-result")).toContainText("unranked", { timeout: 20_000 });
  await expect(page.getByRole("button", { name: "Restart Local Game" })).toBeVisible();
});
