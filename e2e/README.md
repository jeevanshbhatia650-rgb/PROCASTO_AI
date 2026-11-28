# End-to-End Tests

This directory is reserved for Playwright end-to-end tests.

## Status

E2E tests are planned but not yet implemented for the initial hackathon release.

## Running (once implemented)

```bash
# Install Playwright
npx playwright install

# Run with both servers running (see docs/LOCAL_DEV.md)
npx playwright test
```

## Planned coverage

- Landing page loads and CTA visible
- Demo home connects and shows device grid
- Voice/text query returns an answer card
- Fault injection updates device state
- Three-agent diagnosis completes
- Auth flow: sign up → email confirm → sign in → dashboard
