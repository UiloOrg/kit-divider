import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('divider：方向、文本、线型、对齐与间距', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-divider')).toHaveCount(1);
  await expect(basic.locator('.u-divider')).not.toHaveClass(/has-text/);

  const features = page.locator('#features');
  const dividers = features.locator('.u-divider');
  await expect(dividers).toHaveCount(8);
  await expect(features.locator('.is-dashed')).toHaveCount(2);
  await expect(features.locator('.is-dotted')).toHaveCount(1);
  await expect(features.locator('.u-divider--align-start')).toHaveCount(1);
  await expect(features.locator('.u-divider--align-end')).toHaveCount(1);
  await expect(features.locator('.u-divider--sm')).toHaveCount(2);
  await expect(features.locator('.u-divider--vertical')).toHaveCount(2);
  await captureStep(page, testInfo, '01-features');
  expect(errors).toEqual([]);
});
