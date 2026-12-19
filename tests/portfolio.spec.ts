import { test, expect } from '@playwright/test';

test.describe('Portfolio navigation and accessibility', () => {
  test.use({ reducedMotion: 'reduce' });

  test('respects reduced motion and displays the complete static name', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Animations' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('[data-intro-screen]')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Aydin Gursoy');

    const visibleName = page.getByText('Aydin Gursoy.', { exact: true }).filter({ visible: true });
    await expect(visibleName.first()).toBeVisible();
    const bounds = await visibleName.first().boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  });

  test('supports keyboard navigation and the skip link', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);

    await page.getByRole('button', { name: 'Open navigation' }).click();
    const menu = page.getByRole('dialog');
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).not.toBeVisible();
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  });

  test('navigates to the journal and expands and collapses an entry', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Journal' }).click();
    await expect(page).toHaveURL(/#journal$/);
    await expect(page.getByRole('dialog')).not.toBeVisible();
    const entry = page.locator('#journal button[aria-expanded]').first();
    await expect(entry).toHaveAttribute('aria-expanded', 'false');
    await entry.click();
    await expect(entry).toHaveAttribute('aria-expanded', 'true');
    const panelId = await entry.getAttribute('aria-controls');
    const panel = page.locator(`[id="${panelId}"]`);
    await expect(panel).toHaveAttribute('aria-hidden', 'false');
    await entry.click();
    await expect(entry).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toHaveAttribute('aria-hidden', 'true');
  });

  test('loads project images with correct intrinsic dimensions', async ({ page }) => {
    await page.goto('/#projects');
    const images = page.locator('#projects img');
    await expect(images).toHaveCount(2);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
        element.complete && element.naturalWidth > 0,
      )).toBe(true);
      const dimensions = await image.evaluate((element: HTMLImageElement) => ({
        width: Number(element.getAttribute('width')),
        height: Number(element.getAttribute('height')),
        naturalWidth: element.naturalWidth,
        naturalHeight: element.naturalHeight,
      }));
      expect(dimensions.width).toBe(dimensions.naturalWidth);
      expect(dimensions.height).toBe(dimensions.naturalHeight);
    }
  });
});

test.describe('Motion preferences', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('can skip the intro and does not repeat it on reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-intro-screen]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-intro-screen]')).toHaveCount(0);
    await page.reload();
    await expect(page.locator('[data-intro-screen]')).toHaveCount(0);
  });

  test('opens and closes the animated navigation', async ({ page }) => {
    await page.goto('/#about');
    const open = page.getByRole('button', { name: 'Open navigation' });
    const menu = page.getByRole('dialog');
    await open.click();
    await expect(menu).toBeVisible();
    await menu.getByRole('button', { name: 'Close navigation' }).click();
    await expect(menu).not.toBeVisible();
    await open.click();
    await menu.getByRole('link', { name: 'Journal' }).click();
    await expect(menu).not.toBeVisible();
    await expect(page).toHaveURL(/#journal$/);
  });

  test('persists the animation toggle across reloads', async ({ page }) => {
    await page.goto('/#about');
    const toggle = page.getByRole('button', { name: 'Animations' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await page.reload();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  });

  test('suggests reduced motion for simulated slow frames and remembers dismissal', async ({ page }) => {
    // Simulate slow frame delivery, without depending on the test machine's speed.
    await page.addInitScript(() => {
      window.requestAnimationFrame = (callback) =>
        window.setTimeout(() => callback(performance.now()), 75);
      window.cancelAnimationFrame = window.clearTimeout;
    });
    await page.goto('/#about');
    const hint = page.locator('#performance-hint');
    await expect(hint).toHaveCount(0);

    async function scroll() {
      await page.evaluate(async () => {
        for (let i = 0; i < 72; i++) {
          window.scrollBy({ top: i < 36 ? 35 : -35, behavior: 'instant' });
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
      });
    }

    await scroll();
    await expect(hint).toBeVisible();
    const toggle = page.getByRole('button', { name: 'Animations' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Dismiss performance hint' }).click();
    await expect(hint).toHaveCount(0);
    await page.reload();
    await scroll();
    await expect(hint).toHaveCount(0);
  });
});
