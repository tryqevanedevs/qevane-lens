# Architecture

## Runtime boundary

Qevane Lens V2.2 is a static, browser-native workspace. The browser renders the optical scene, manages timeline interactions, builds portable evidence packages, and stores local archives. It does not operate a deployed proof network or hosted API.

```mermaid
flowchart TD
  A[Explore and temporal controls] --> B[State selection]
  C[Public RPC adapter] --> D[Block normalization]
  D --> B
  E[Explicit example fixtures] --> B
  B --> F[Capsule construction]
  F --> G[Canonical JSON and SHA-256]
  G --> H[Local integrity verifier]
  G --> I[JSON export and local archive]
  J[Connect interface] --> K[Illustrative integration request]
```

## Source map

| Component | Current location | Responsibility |
| --- | --- | --- |
| Application shell | index.html | Module structure and interactive controls |
| Visual system | style.css | Layout, motion, responsive styling |
| Temporal state | app.js | Selection, comparisons and example fixtures |
| RPC adapter | app.js | Read-only requests, historical sampling and normalization |
| Optical engine | app.js | Canvas geometry, input handling and animation |
| Evidence engine | app.js | Canonical serialization, SHA-256 and package construction |
| Archive | app.js | Browser-local persistence and retrieval |
| Validation | tests/ | Static checks and isolated unit tests |

## Evidence trust model

An RPC observation is not an independently authenticated blockchain state. Example fixtures are separate from observed data. The current digest detects changes relative to a known digest; it does not establish source authenticity, correctness of the underlying observation, or completeness. A party can modify a package and recompute its digest, so independent commitments are required for authenticity.

## Engineering priorities

1. Extract the pure state and evidence helpers into independent modules without changing UI behavior.
2. Validate provider availability, historical coverage and CORS on the deployed host.
3. Add authenticated block headers and actual state/receipt witness verification.
4. Expand browser-level regression tests and accessibility checks.
5. Design distributed retention and service settlement only after the verification model is established.

See [implementation notes](IMPLEMENTATION.md) for runtime configuration and current limitations.
