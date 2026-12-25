const { test, expect } = require('@playwright/test');
const { button, openShelves, shelf } = require('./helpers');

test('give a shelf your own name', async ({ page }) => {
  await openShelves(page);
  await button(page, 'Upper left').click();
  await page.getByLabel('Shelf name').fill('For dancing');
  await page.keyboard.press('Enter');
  await expect(button(page, 'For dancing')).toBeVisible();
  // Straight from one name to the next: the first is saved, and the second can be typed.
  await button(page, 'For dancing').click();
  await page.getByLabel('Shelf name').fill('For parties');
  await button(page, 'Middle left').click();
  await expect(button(page, 'For parties')).toBeVisible();
  await page.getByLabel('Shelf name').fill('Never mind');
  await page.keyboard.press('Escape');
  await expect(shelf(page, 'Middle left')).toBeVisible();
  await page.reload();
  await expect(shelf(page, 'For parties')).toBeVisible();
  await button(page, 'For parties').click();
  await page.getByLabel('Shelf name').fill('');
  await page.keyboard.press('Enter');
  await expect(shelf(page, 'Upper left')).toBeVisible(); // left empty, the old name comes back
});
