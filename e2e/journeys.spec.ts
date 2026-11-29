import { expect, test } from '@playwright/test';

test.describe('Core user journeys & interactive UI parity', () => {
  test('Home: 5 full-viewport desktop bands, frosted-glass sticky navbar, and booking prefill', async ({
    page,
  }) => {
    await page.goto('/?service=Vaastu%20Shastra#booking', { waitUntil: 'networkidle' });

    const sectionRatios = await page.evaluate(() =>
      ['hero', 'about', 'readings', 'testimonials', 'booking'].map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          ratio: el ? +(el.getBoundingClientRect().height / window.innerHeight).toFixed(2) : 0,
        };
      })
    );
    for (const section of sectionRatios) {
      expect(section.ratio, `#${section.id} desktop height ratio`).toBeGreaterThanOrEqual(0.99);
      expect(section.ratio, `#${section.id} desktop height ratio`).toBeLessThanOrEqual(1.02);
    }

    await expect(page.locator('.readings__cards .service-card')).toHaveCount(4);
    await expect(page.locator('.testimonial-preview-card')).toHaveCount(3);
    await expect(page.locator('#bReading')).toHaveValue('Vaastu Shastra');

    await page.evaluate(() => window.scrollTo(0, 180));
    await expect(page.locator('.navbar')).toHaveClass(/is-scrolled/);
    const backdrop = await page
      .locator('.navbar')
      .evaluate((el) => getComputedStyle(el).backdropFilter);
    expect(backdrop).toContain('blur(10px)');
  });

  test('Numbers: 460px desktop SpotlightCard and 1 -> 4 -> 1 deduplication flow', async ({
    page,
  }) => {
    await page.goto('/numbers', { waitUntil: 'networkidle' });

    const spotlightHeight = await page
      .locator('.spotlight-card')
      .evaluate((el) => Math.round(el.getBoundingClientRect().height));
    expect(Math.abs(spotlightHeight - 460)).toBeLessThanOrEqual(2);
    await expect(page.locator('.number-card')).toHaveCount(8);

    await page.getByRole('tab', { name: /4/ }).click();
    await expect(page.locator('.number-card')).toHaveCount(9);

    await page.getByRole('tab', { name: /1/ }).click();
    await expect(page.locator('.number-card')).toHaveCount(8);
  });

  test('Services: continuous liquid-drag pillbox (95% squeeze, 0px drift, 4-region snap)', async ({
    page,
  }) => {
    await page.goto('/services', { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);

    const measure = () =>
      page.evaluate(() => {
        const tabs = [...document.querySelectorAll('.service-pill-tab')];
        const overlayItems = [...document.querySelectorAll('.service-pill-overlay__item')];
        const maxDrift = Math.max(
          ...tabs.map((tab, idx) => {
            const a = tab.getBoundingClientRect();
            const b = overlayItems[idx].getBoundingClientRect();
            return Math.max(Math.abs(a.left - b.left), Math.abs(a.width - b.width));
          })
        );
        const thumb = document.querySelector('.service-pill-thumb')!.getBoundingClientRect();
        const meanTabW =
          tabs.reduce((sum, tab) => sum + tab.getBoundingClientRect().width, 0) / tabs.length;
        const trackRect = document
          .querySelector('.service-pill-track')!
          .getBoundingClientRect();
        const selectedIdx = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
        return { maxDrift, thumbW: thumb.width, meanTabW, trackRect, selectedIdx };
      });

    const rest = await measure();
    expect(rest.maxDrift).toBeLessThanOrEqual(1.5);
    expect(rest.selectedIdx).toBe(0);

    const startX = rest.trackRect.left + rest.meanTabW * 0.5;
    const startY = rest.trackRect.top + rest.trackRect.height / 2;
    const targetX = rest.trackRect.left + rest.trackRect.width * 0.62;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    for (let step = 1; step <= 10; step += 1) {
      await page.mouse.move(startX + ((targetX - startX) * step) / 10, startY);
      await page.waitForTimeout(15);
    }
    await page.waitForTimeout(250);

    const midDrag = await measure();
    expect(midDrag.maxDrift).toBeLessThanOrEqual(1.5);
    expect(midDrag.thumbW / midDrag.meanTabW).toBeGreaterThanOrEqual(0.92);
    expect(midDrag.thumbW / midDrag.meanTabW).toBeLessThanOrEqual(0.98);

    await page.mouse.up();
    await page.waitForTimeout(420);

    const settled = await measure();
    expect(settled.selectedIdx).toBe(2);
    expect(settled.thumbW / settled.meanTabW).toBeGreaterThanOrEqual(0.98);
  });

  test('Pricing: click-only sliding currency toggle with aligned masked overlay', async ({
    page,
  }) => {
    await page.goto('/pricing', { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);

    const drift = await page.evaluate(() => {
      const btns = [...document.querySelectorAll('.currency-toggle__btn')];
      const items = [...document.querySelectorAll('.currency-toggle__overlay-item')];
      return Math.max(
        ...btns.map((btn, idx) => {
          const a = btn.getBoundingClientRect();
          const b = items[idx].getBoundingClientRect();
          return Math.max(Math.abs(a.left - b.left), Math.abs(a.width - b.width));
        })
      );
    });
    expect(drift).toBeLessThanOrEqual(1.5);

    await page.getByRole('button', { name: 'USD (US$)' }).click();
    await page.waitForTimeout(380);
    await expect(page.locator('.pricing-card__price-primary').first()).toContainText('US$');
  });

  test('Testimonials: deep-link opens <details> and live search filters 122 clients', async ({
    page,
  }) => {
    await page.goto('/testimonials#sample-chaldean-name', { waitUntil: 'networkidle' });

    const card = page.locator('#sample-chaldean-name');
    await expect(card).toHaveClass(/is-highlighted/);
    await expect(card.locator('details')).toHaveAttribute('open', '');
    await expect(page.locator('.clientele-grid__item')).toHaveCount(122);

    await page.fill('#clientSearch', 'Dubai');
    await expect(page.locator('.clientele-grid__item')).toHaveCount(6);
  });
});
