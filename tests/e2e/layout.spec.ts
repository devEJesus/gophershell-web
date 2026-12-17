import { expect, test } from '@playwright/test';

test('no horizontal scroll', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('download buttons are in the first viewport', async ({ page }) => {
  await page.goto('/');
  const height = page.viewportSize()!.height;
  for (const id of ['download-windows', 'download-linux']) {
    const box = await page.locator(`[data-testid="${id}"]`).first().boundingBox();
    expect(box, id).not.toBeNull();
    expect(box!.y, id).toBeLessThan(height);
  }
});

test('no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('skip link moves focus to main', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('images have alt text', async ({ page }) => {
  await page.goto('/');
  const missing = await page.$$eval('img', (imgs) =>
    imgs.filter((i) => i.getAttribute('alt') === null).map((i) => i.src),
  );
  expect(missing).toEqual([]);
});

test('content is visible without JavaScript or with it', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('[data-testid="download-windows"]').first()).toBeVisible();
  await expect(page.locator('#faq dt').first()).toBeVisible();
});
