# Browser tests that last

**Read when** you write or review a Playwright, Selenium or Cypress test.

```ts
// Before
test('checkout', async ({ page }) => {
  await page.goto('/login');                        // logs in through the UI again
  await page.fill('#user', 'test1');                // shared account
  await page.click('.btn.btn-primary:nth-child(2)');
  await page.waitForTimeout(3000);
  const t = await page.textContent('.total');       // reads once
  expect(t).toContain('18');                        // also matches 180 and 118
});

// After
test('member sees the discounted total before paying', async ({ page, member }) => {   // fixture: own user, own cart
  await page.goto('/cart');
  await page.getByRole('button', { name: 'Check out' }).click();
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
  await expect(page.getByTestId('order-total')).toHaveText('€18.00');
});
```

## Checklist

1. Own user and own data, created in the test through an API.
2. Runs alone, in parallel, and in any order.
3. Every `expect` on a page is awaited. Turn on the lint rule for floating promises.
4. Fixed clock when the screen shows dates; fixed locale and time zone.
5. Third parties stubbed at the network edge; your own backend real in journeys, stubbed in state tests.
6. One behaviour for each test; the name tells the story.
7. Trace kept on failure.
8. Retries follow DT1 in `../../determinism/SKILL.md`: a pass on retry is **reported as flaky**, counted and owned.

## Which browsers

Run journeys on the engines your users use: usually Chromium, WebKit and Firefox. Run the rest on one. Playwright's WebKit
is not Safari on an iPhone; check payment and camera flows on a real device before a release.

## Page objects

Good: where things are, and actions named as a user would: `cart.remove('Mug')`. Bad: assertions hidden inside, a
hundred one-line getters, branches for different tests.

## Selenium

Same rules. Use explicit waits for a condition (`WebDriverWait` with an expected condition), never mixed with implicit
waits, which can add up in surprising ways.

**Deeper:** `repairing-tests.md`, `../../../wiki/ui.md`.
