import { expect, test } from '@playwright/test';

const ALL_ROUTES = [
  '/',
  '/numbers',
  '/services',
  '/testimonials',
  '/pricing',
  '/privacy',
  '/terms',
  '/contact',
  '/nonexistent-404',
];

test.describe('Cross-route smoke & responsive layout integrity', () => {
  test('renders every route with zero console/page errors and zero horizontal overflow', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    for (const route of ALL_ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth, `Horizontal overflow detected on ${route}`).toBeLessThanOrEqual(
        clientWidth + 1
      );
    }

    expect(errors).toEqual([]);
  });
});
