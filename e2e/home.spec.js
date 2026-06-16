import { test, expect } from '@playwright/test';

test.describe('Home Page and Navigation', () => {
  test('has title and renders AppNavbar and AppFooter', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/Vistas Learning/);

    // Navbar checks
    await expect(page.locator('header img[alt="Vistas Learning"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Get Started' })).toBeVisible();

    // Footer checks
    await expect(page.getByText('Terms & Conditions')).toBeVisible();
    await expect(page.getByText(/Vista's Learning. All rights reserved./)).toBeVisible();
  });

  test('opens mobile modal and plan selection logic', async ({ page }) => {
    await page.goto('/');

    // Scroll to plans and click one
    await page.getByRole('button', { name: 'SUBSCRIBE NOW' }).first().click();

    // Wait for the modal (assuming Comparison Modal or Mobile Verification modal opens)
    // The "Get Started" or selecting a plan should open the comparison modal since it is 3months or 6months
    const comparisonHeader = page.getByText('Wait! Check This Out');
    const mobileHeader = page.getByText('Verify Mobile');
    
    // Either of the modals should be visible
    await expect(comparisonHeader.or(mobileHeader).first()).toBeVisible();
  });
});
