import { test, expect } from '@playwright/test';

test.describe('AI Enable UI Automation Test', () => {
  test('Navigate to practice site, login through dropdown menu and validate secure area', async ({ page }) => {
    // Step 1: Navigate to the practice site
    await page.goto('https://practice.expandtesting.com/');
    
    // Step 2: Click on Demos dropdown and select examples
    await page.click('text=Demos');
    await page.click('text=Examples');
    
    // Step 3: Click on 'Test Login Page' hyperlink
    await page.click('text=Test Login Page');
    
    // Step 4: Validate the page title
    await expect(page).toHaveTitle('Test Login page for Automation Testing Practice');
    
    // Step 5: Fill in login credentials and click login
    await page.fill('input[name="username"]', 'practice');
    await page.fill('input[name="password"]', 'SuperSecretPassword!');
    await page.click('button:has-text("Login")');
    
    // Step 6: Validate successful login and redirect to secure area
    await expect(page).toHaveTitle('Secure Area page for Automation Testing Practice');
    await expect(page.locator('text=Hi, practice!')).toBeVisible();
    await expect(page.locator('text=Welcome to the Secure Area')).toBeVisible();
    await expect(page.locator('text=When you are done click logout below')).toBeVisible();
  });
});
