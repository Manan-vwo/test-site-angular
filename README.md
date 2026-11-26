# test-site-angular

Small Angular 19 app (Zone.js change detection) for testing VWO SmartCode on an Angular SPA.

## URLs

| URL | What it does |
|---|---|
| `/policysummary?id=<accountId>` | Loads that account's SmartCode after Zone.js has patched `MutationObserver` (default, `vwo=late`) |
| `/policydetails?id=<accountId>` | Same, second route for SPA navigation |
| `...&vwo=early` | Control: the VWO library loads before Zone.js |

The status table at the top shows whether Zone.js and the VWO library loaded, whether VWO's observers are built on
Zone's wrapper, and how many `classList` errors the page has thrown.

## Page elements to target in a campaign

- `.policy-banner` (also `.ab-test-qf21456`): banner whose text Angular updates every 2 s
- `.banner-title`, `.ad-button`: inside the banner
- "Re-render banner" button: Angular destroys and re-creates the banner

## Run locally

```bash
npm install
npx ng serve
```
