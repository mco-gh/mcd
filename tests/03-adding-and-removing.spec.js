const { test, expect } = require('@playwright/test');
const { button, openShelves, cds, names } = require('./helpers');

test('add a CD from its Spotify link, remove one, and put it back', async ({ page }) => {
  await openShelves(page);
  await page.route('https://open.spotify.com/oembed?**', (route) => route.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { title: 'Harbor' } }));
  await button(page, 'Add a CD').click();
  const form = page.getByRole('dialog', { name: 'Add a CD' });
  await form.getByLabel('Spotify album link').fill('https://open.spotify.com/track/1234567890123456789012');
  await button(form, 'Add').click();
  await expect(form.getByText('That isn’t a Spotify album link (open.spotify.com/album/…).')).toBeVisible();
  await form.getByLabel('Spotify album link').fill('https://open.spotify.com/album/1234567890123456789012');
  await expect(form.getByText('Album found: Harbor')).toBeVisible();
  await form.getByLabel('Artist').fill('Ana Lima');
  await form.getByLabel('Shelf').selectOption('Lower right');
  await button(form, 'Add').click();
  await expect(cds(page, 'Lower right').last()).toHaveAccessibleName('Ana Lima, Harbor');

  await page.reload();
  await expect(cds(page, 'Lower right').last()).toHaveAccessibleName('Ana Lima, Harbor');

  const before = await names(page, 'Upper left');
  await cds(page, 'Upper left').first().click();
  await button(page, 'Remove this CD').click();
  await expect(cds(page, 'Upper left')).toHaveCount(before.length - 1);
  await button(page, 'Undo').click();
  await expect.poll(() => names(page, 'Upper left')).toEqual(before);
  await cds(page, 'Upper left').first().click();
  await button(page, 'Remove this CD').click();
  await page.reload();
  await expect(cds(page, 'Upper left')).toHaveCount(before.length - 1);
  await expect(cds(page, 'Lower right').last()).toHaveAccessibleName('Ana Lima, Harbor');
  await button(page, 'Add a CD').click();
  await expect(form.getByText(before[0])).toBeVisible();
  await button(form, 'Put back').click();
  await expect(cds(page, 'Upper left')).toHaveCount(before.length);
});
