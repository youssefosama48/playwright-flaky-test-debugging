# Week 9 - Debugging and Flaky Test Prevention

```bash
npm ci
npx playwright install chromium
npx playwright test
```

## BUG-901 - Timing failure

Injects a random delay before the cart updates. Analysis: `docs/BUG-901.md`.

```bash
npx playwright test tests/bug-901-timing.spec.ts --repeat-each=10 --workers=1
```

## BUG-902 - Shared state
See docs/BUG-902.md. Run: npx playwright test tests/bug-902 --workers=4
