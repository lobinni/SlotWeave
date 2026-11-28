# Live test payloads

These files are inputs for the live walkthrough in `docs/LIVE-TESTING.md`. They are not fixtures that a test
harness replays offline: every one of them is meant to be sealed, assessed, approved or withdrawn against a real
deployment, and each `_expected` block states the result the contract must produce on chain.

Before you use one, do two things:

1. Replace every member `address` with a wallet you actually control. The contract refuses a plan whose sealing
   wallet is not on the roster, and the wallets in these files are nobody's.
2. Keep at least two of those wallets funded, because `assess` and `approve` are separate signed transactions and
   each named member must sign with their own key.

| File | Planner button | Purpose | Expected on chain |
| --- | --- | --- | --- |
| `plan-ready.json` | **Feasible workload** | Feasible workload, three ordered batches | `READY`, last admission 3,000 ms, 2,000 points left |
| `plan-blocked.json` | **Over the window** | Second batch waits for the documented window to roll over | `BLOCKED`, 3,580,000 ms past the window |
| `plan-review.json` | **Unprovable basis** | Custom entitlement that a public document cannot prove | `REVIEW`, `PRIVATE_QUOTA_UNVERIFIABLE` |
| `plan-cancelled.json` | **Withdrawn early** | Feasible workload withdrawn before commitment | `READY` on assessment, then `CANCELLED` by any member |

Each `_expected` block is checked against the real scheduler by `npx tsx scripts/schema.ts`, which prints the outcome,
the last admission and the requested points for every payload.

Validate the shapes without spending anything:

```
npx tsx scripts/schema.ts
```

Read a plan back after the network has settled:

```
npx tsx scripts/live.ts -- <wallet>:<reference>
```
