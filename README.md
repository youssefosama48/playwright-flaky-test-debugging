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

## BUG-904 - Failure classification
See docs/BUG-904-RCA.md. PowerShell: $env:FAULT='503'; npx playwright test tests/bug-904

## Known limitations
Faults are injected. The site is public and outside our control.

## Mentor review notes
Pending.
