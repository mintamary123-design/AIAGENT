import { test, expect } from '@playwright/test';

test('forgot password shows Save new password button', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  // Click the "Forgot" link/button (case-insensitive)
  const forgot = page.getByText(/forgot/i).first();
  await forgot.click();

  // Look for a button that contains the text "Save new password"
  const saveBtn = page.locator('button:has-text("Save new password")');

  // Wait a short time for the UI to appear and then check visibility
  await page.waitForTimeout(1000);
  const isVisible = await saveBtn.isVisible();

  if (isVisible) console.log('yes it is successful');
  else console.log('Save new password button not found');

  expect(isVisible).toBe(true);
});
