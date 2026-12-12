# Implementation notes — V2.2

## Runtime
Static HTML, CSS and native JavaScript with Canvas/CSS optical geometry. No package installation or build step is required. Use HTTPS or localhost for native Web Crypto. The application uses original branding assets, with the logo prepared for transparent placement.

## Configuration
- The X popup links to https://x.com/QevaneLens.
- The read-only RPC adapter checks the configured chain ID and public endpoints; live availability, CORS and historical support must be validated on the actual host.
- The timeline samples observed blocks; it does not aggregate all activity or guarantee complete historical coverage.
- Synthetic examples remain identified as such. The green indicator denotes an active local workspace, not live network connectivity.
- SHA-256 validates content integrity only. Full blockchain state and receipt proof validation, authenticated headers, distributed retention, settlement, deployed API endpoints and token utility remain planned.
- Local archive and recent actions use browser storage.

## Validation
Run `node --check app.js` and `python3 tests/check_source.py`. The approved baseline previously used deterministic RPC/test adapters for interaction checks. Actual RPC connectivity and hosted browser testing remain unverified. Validate accessibility, mobile layout, native Web Crypto and provider CORS before public launch.

## Deployment
Use GitHub Pages from main/root when publication is authorized. Keep development changes separate from the approved baseline.

## Public token identity

The official project-provided `$QEVANE` address is `0x0311ffdbbfcb1df9442f323ea6e7574b85e5a123`. The CA popup uses `CONTRACT_ADDRESS` in `app.js`; update the static fallback in `index.html` together with that configuration. The reference is not an on-chain validation.
