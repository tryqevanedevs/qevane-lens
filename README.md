![Qevane Lens — Proof Beyond the Present](assets/readme-banner.svg)

# Qevane Lens

**Proof Beyond the Present**

Qevane Lens is a historical intelligence and evidence workspace designed to explore blockchain states, compare historical observations, construct portable evidence packages, and inspect their integrity.

## Product workspace

- **Explore** — historical timeline, optical state visualization, and comparison tools
- **Capsule** — evidence package construction and export
- **Verify** — local SHA-256 content integrity checks
- **Archive** — local evidence storage and retrieval
- **Connect** — developer-facing integration interface

## Repository structure

```text
index.html       Application entry point
style.css        Visual system, layout, and motion
app.js           Application logic and data adapter
assets/          Original branding assets
docs/            Engineering and implementation notes
tests/           Static source validation
```

## Local development

No dependency installation or build step is required. From the repository root:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080`. A secure context (HTTPS or localhost) is recommended for native Web Crypto.

## Deployment

GitHub Pages can serve this static application from the root of `main`. Enable Pages in the repository settings when publication is approved. Do not publish a development branch by default.

## Implementation status

The current baseline is **V2.2**. The interface and local evidence workflow are implemented. The read-only RPC adapter attempts to retrieve network observations at runtime; live connectivity is not independently verified. Synthetic examples remain identified as such. SHA-256 checks package integrity, not blockchain proof validity. Full state-proof verification, distributed retention, settlement, and token utility remain engineering work. See [implementation notes](docs/IMPLEMENTATION.md).

Official X: [@QevaneLens](https://x.com/QevaneLens). Contract address is not configured.

## Source validation

```sh
node --check app.js
python3 tests/check_source.py
```

These checks validate static source structure, not runtime browser compatibility or RPC availability.