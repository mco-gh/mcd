const { test, expect } = require('@playwright/test');
const { button, openShelves, shelf } = require('./helpers');

test('it opens in French, and stays in English once you choose it', async ({ page }) => {
  await openShelves(page, { language: 'Français' });
  await expect(page.getByRole('heading', { name: 'La musique de Migal' })).toBeVisible();
  await expect(shelf(page, 'En haut à gauche')).toBeVisible();
  await button(page, 'English').click();
  await expect(page.getByRole('heading', { name: 'Migal’s Music' })).toBeVisible();
  await expect(shelf(page, 'Upper left')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Migal’s Music' })).toBeVisible();
  await expect(button(page, 'English')).toHaveAttribute('aria-pressed', 'true');
});
