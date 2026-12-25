const { test, expect } = require('@playwright/test');
const { button, openShelves } = require('./helpers');

test('open a CD, and its album starts playing', async ({ page }) => {
  await openShelves(page);
  await button(page, 'Gipsy Kings, Allegria').click();
  const card = page.getByRole('dialog', { name: 'Allegria' });
  await expect(card.getByText('World music · 1982 · 10 tracks · 35 min')).toBeVisible();
  await expect(card.getByText('Player for spotify:album:7HyFsfldvhFh1RjN2D5Ocq')).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.played)).toEqual(['spotify:album:7HyFsfldvhFh1RjN2D5Ocq']);
  await expect(card.getByRole('link', { name: 'Open in Spotify' })).toHaveAttribute('href', 'https://open.spotify.com/album/7HyFsfldvhFh1RjN2D5Ocq');
  await card.getByLabel('Start playing when a CD is opened').uncheck();
  await button(card, 'Close').click();
  await expect(card).toBeHidden();

  await button(page, 'Bob Marley & The Wailers, Natural Mystic: The Legend Lives On').click();
  await expect(page.getByRole('dialog').getByText(/^Player for/)).toBeVisible();
  expect(await page.evaluate(() => window.played)).toHaveLength(1); // it waits to be started now
  await page.keyboard.press('Escape');
  await button(page, 'Piotr Ziętara, Sax Melody').click();
  await expect(page.getByText('This disc wasn’t found on Spotify.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search on Spotify' })).toBeVisible();
});
