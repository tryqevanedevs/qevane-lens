![Qevane Lens — Proof Beyond the Present](assets/readme-banner.svg)

# Qevane Lens

**Proof Beyond the Present**

Qevane Lens is a historical intelligence and evidence workspace designed to explore blockchain states, compare historical observations, construct portable evidence packages, and inspect their integrity.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black) ![CSS](https://img.shields.io/badge/CSS-Responsive-563D7C) ![Web%20Crypto](https://img.shields.io/badge/Web%20Crypto-SHA--256-30363D) ![Version](https://img.shields.io/badge/Version-2.2.0-30363D)

## $QEVA — Official contract address

- **Token:** Qevane ($QEVA)
- **Contract address:** `0x6d3fa6042b8124144cacb47c7cf87931d999b643`
- **Official website:** [qevane.com](https://qevane.com)

Address supplied by the project owner. This reference does not establish active token utility or validate the contract on-chain.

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

## Engineering documentation

- [Architecture and trust boundaries](docs/ARCHITECTURE.md)
- [Implementation notes](docs/IMPLEMENTATION.md)
- [Changelog](docs/CHANGELOG.md)
- [Contribution workflow](CONTRIBUTING.md)

## Local development

No dependency installation or build step is required. From the repository root:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080`. A secure context (HTTPS or localhost) is recommended for native Web Crypto.

## Deployment

The project owner has confirmed publication of the Lens V2.2 website at [qevane.com](https://qevane.com). GitHub Pages serves the approved static frontend from `main`; the production backend integration remains separate.

[Developer portal source](https://github.com/tryqevanedevs/Qevane-docs) · Intended hostname: `docs.qevane.com` (activation pending).

## Implementation status

The current baseline is **V2.2**. The interface and local evidence workflow are implemented. The read-only RPC adapter attempts to retrieve network observations at runtime; live connectivity is not independently verified. Synthetic examples remain identified as such. SHA-256 checks package integrity, not blockchain proof validity. Full state-proof verification, distributed retention, settlement, and token utility remain engineering work. See [implementation notes](docs/IMPLEMENTATION.md).

Official X: [@QevaneLens](https://x.com/QevaneLens). Official contract address: `0x6d3fa6042b8124144cacb47c7cf87931d999b643`.

## Source validation

```sh
npm run validate
```

Validation includes JavaScript syntax, local asset checks, canonical JSON serialization, SHA-256 comparison against Node crypto, tamper detection and RPC response normalization. Node.js 20+ and Python 3 are required. These are local/static and isolated unit checks, not browser end-to-end tests or live RPC verification.

## Qevane ecosystem

The companion repositories provide initial local engineering implementations and a shared State Capsule wire format. The Lens V2.2 frontend is not yet connected to a deployed backend.

- [Qevane core](https://github.com/tryqevanedevs/Qevane-core)
- [Qevane protocol](https://github.com/tryqevanedevs/Qevane-protocol)
- [Qevane verifier](https://github.com/tryqevanedevs/Qevane-verifier)
- [Qevane indexer](https://github.com/tryqevanedevs/Qevane-indexer)
- [Qevane sdk](https://github.com/tryqevanedevs/Qevane-sdk)
- [Qevane archive](https://github.com/tryqevanedevs/Qevane-archive)
- [Qevane contracts](https://github.com/tryqevanedevs/Qevane-contracts)
- [Qevane docs](https://github.com/tryqevanedevs/Qevane-docs)

Official project domain: [qevane.com](https://qevane.com).
