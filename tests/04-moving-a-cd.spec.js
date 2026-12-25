const { test, expect } = require('@playwright/test');
const { button, openShelves, cds, names } = require('./helpers');

test('drag a CD, or move it with the keyboard, and restore the order', async ({ page }) => {
  await openShelves(page);
  const before = await names(page, 'Upper left');
  const [first, , third] = await cds(page, 'Upper left').all();
  const from = await first.boundingBox(), to = await third.boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width * 0.9, to.y + to.height / 2, { steps: 8 });
  await page.mouse.up();
  const dragged = [before[1], before[2], before[0], ...before.slice(3)];
  await expect.poll(() => names(page, 'Upper left')).toEqual(dragged);
  // Lifted and put back where it was: that is not a click, so it doesn't open.
  const at = await cds(page, 'Upper left').first().boundingBox();
  await page.mouse.move(at.x + at.width / 2, at.y + 40);
  await page.mouse.down();
  await page.mouse.move(at.x + at.width / 2, at.y + 60, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.reload();
  await expect.poll(() => names(page, 'Upper left')).toEqual(dragged);

  await cds(page, 'Upper left').first().focus();
  await page.keyboard.press('Alt+ArrowRight');
  await expect.poll(() => names(page, 'Upper left')).toEqual([dragged[1], dragged[0], ...dragged.slice(2)]);
  await page.keyboard.press('Alt+ArrowDown');
  await expect.poll(() => names(page, 'Middle left')).toContain(dragged[0]);

  await button(page, 'Restore original order').click();
  await expect.poll(() => names(page, 'Upper left')).toEqual(before);
  await expect(page.getByText('Original order restored')).toBeVisible();
  await expect(button(page, 'Restore original order')).toBeHidden();
});
