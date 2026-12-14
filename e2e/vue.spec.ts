import { test, expect } from '@playwright/test'

test('home page shows the headline and lets you add to the bag', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Biggest')
  await expect(page.locator('h1')).toContainText('Lagos')

  await page.getByRole('button', { name: 'Add Grilled Tilapia to bag' }).click()
  await expect(page.getByRole('button', { name: /Open bag, 1 items/ }).first()).toBeVisible()
})
