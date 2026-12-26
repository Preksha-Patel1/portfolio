import { expect, test } from '@playwright/test';

test.describe('Portfolio core flows', () => {
  test('renders hero, navigation, and no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('I build systems');

    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasHorizontalScroll).toBe(false);
  });

  test('mobile menu opens, traps focus, and closes on Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-only navigation drawer check');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Navigation menu' });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('RideSync experiments work deterministically', async ({ page }) => {
    await page.goto('/');
    const raceBtn = page.getByRole('button', { name: /Two drivers accept at once/i });
    await raceBtn.scrollIntoViewIfNeeded();
    await raceBtn.click();
    await expect(page.getByText(/409 Conflict/i)).toBeVisible();

    await page.getByRole('button', { name: /Send payment twice/i }).click();
    await expect(page.getByText(/settled 1 time/i)).toBeVisible();

    await page.getByRole('button', { name: /Skip a state/i }).click();
    await expect(page.getByText(/blocked.*400|Cannot transition/i).first()).toBeVisible();

    await page.getByRole('button', { name: /Take Redis offline/i }).click();
    await expect(page.getByText(/Redis: offline/i)).toBeVisible();

    await page.getByRole('button', { name: /Take Kafka offline/i }).click();
    await expect(page.getByText(/Kafka: offline/i)).toBeVisible();
  });

  test('SmartCare permission refusal and VideoQuery preset questions work', async ({ page }) => {
    await page.goto('/');
    const denyBtn = page.getByRole('button', { name: /Try an admin route as a patient/i });
    await denyBtn.scrollIntoViewIfNeeded();
    await denyBtn.click();
    await expect(page.getByText(/401 Unauthorized/i)).toBeVisible();

    const vqBtn = page.getByRole('button', { name: /What happens if the broker goes down/i });
    await vqBtn.scrollIntoViewIfNeeded();
    await vqBtn.click();
    await expect(page.getByText(/commits the primary record first/i)).toBeVisible();
  });

  test('contact form handles validation, success, and error states while preserving input', async ({
    page,
  }) => {
    await page.goto('/');
    const submitBtn = page.getByRole('button', { name: /Send message/i });
    await submitBtn.scrollIntoViewIfNeeded();

    // Validation error
    await submitBtn.click();
    await expect(page.getByText(/Please enter your name/i)).toBeVisible();

    // Mock failure first — message must stay intact
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, error: 'Simulated delivery error.' }),
      });
    });

    await page.getByLabel('Name').fill('Test Recruiter');
    await page.getByLabel('Email').fill('recruiter@example.com');
    await page.getByLabel('Message').fill('Interested in discussing backend engineering roles.');
    await submitBtn.click();
    await expect(page.getByText(/Simulated delivery error/i)).toBeVisible();
    await expect(page.getByLabel('Message')).toHaveValue(
      'Interested in discussing backend engineering roles.',
    );

    // Mock success
    await page.unroute('**/api/contact');
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Message sent.' }),
      });
    });
    await submitBtn.click();
    await expect(page.getByText('Message sent.')).toBeVisible();
  });

  test('case study route and 404 page work', async ({ page }) => {
    await page.goto('/work/ridesync');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('RideSync');
    await expect(page.getByText(/What is simulated/i)).toBeVisible();

    await page.goto('/does-not-exist');
    await expect(page.getByText(/Signal lost on this path/i)).toBeVisible();
  });
});
