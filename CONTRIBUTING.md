# Contributing

The approved V2.2 interface is the baseline. Changes should be purposeful, reviewable and tested.

## Workflow

1. Start from the latest development baseline and create a focused feature or fix branch.
2. Keep commits scoped to the actual change.
3. Run the validation commands before opening a pull request.
4. Describe implementation details, tests, limitations and any user-visible changes.
5. Review changes before merging into main.

## Local checks

```sh
npm run validate
```

Requires Node.js 20 or newer and Python 3. No JavaScript package dependencies are needed.

## Review checklist

- Preserve the original visual assets and responsive layout unless a design change is approved.
- Keep fixture data distinguishable from RPC observations.
- Do not present local digest checks as blockchain proof verification.
- Do not commit secrets, private keys, API credentials or unconfirmed contract addresses.
- Include a regression test for changes to evidence logic or RPC parsing.

For suspected security issues, avoid posting exploitable details publicly; contact the repository owner privately.
