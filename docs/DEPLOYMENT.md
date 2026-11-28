# Deploying SlotWeave

## Build and publish the interface

```sh
npm ci
npx tsc --noEmit
npm run build
```

The build produces a single self-contained bundle in `dist/`. Publish it to any static host. Set
`VITE_SLOTWEAVE_ADDRESS` at build time when the bundle belongs to one specific release, otherwise leave it unset and
let the deployment panel carry the address.

## Publish the contract

```sh
npx tsx scripts/deploy.ts
```

The script reads `contracts/slotweave.py`, hashes it, tries to publish through the deployment SDK, and writes the
resulting identity back into `deployment.json`. If the SDK is not installed in your checkout it does not fail: it
records the digest and tells you which environment variable to set instead.

Two equivalent ways to record the address by hand:

```sh
export SLOTWEAVE_ADDRESS=0x57E4CE3093fEF773062250D7FF21ed2037f6a28C
```

or fill `contracts.slotWeave.address` in `deployment.json`. Both are picked up by the interface, the SDK, the
scripts and the tests, because none of them reads an address from anywhere else.

## Fees on every write

Writes are not free on this network. Both the interface and `sdk/client.ts` call
`estimateTransactionFeesForWrite` first and pass `{distribution, feeValue}` into `writeContract`. Any new write path must
do the same, or the SDK refuses the transaction with a fee error.

## Release slotweave-1

The release recorded in `deployment.json` is live on chain:

| Field | Value |
| --- | --- |
| Address | `0x57E4CE3093fEF773062250D7FF21ed2037f6a28C` |
| Chain | `61999` (GenLayer Studio Testnet) |
| RPC | `https://studio.genlayer.com/api` |
| Reported version | `slotweave-1`, returned by `protocol()` |
| Source digest | `9fd45c6f6bca2befec4ee76da4c616afdb31420e4c64eaa72aeb238fd5771b7d` (`sha256sum contracts/slotweave.py`) |
| Source document | the published GraphQL rate-limits page quoted by the contract |
| Explorer | <https://explorer-studio.genlayer.com/address/0x57E4CE3093fEF773062250D7FF21ed2037f6a28C> |

Confirm it yourself at any time:

```sh
npx tsx scripts/live.ts      # prints release, endpoint and contract, then plan progress
```

The interface, the SDK, the scripts and the tests all read this address from `deployment.json`, so the record above
is the single source of truth. Record a redeploy by starting a fresh manifest from
`templates/deployment.template.json` rather than overwriting it.

slotweave-1 carries two safeguards in the evidence step:

1. **Evidence grounding tolerates decoration.** A quote is normalised on both sides before the containment test, so a
   span copied faithfully from a Markdown document with template markers still grounds, while a paraphrase is still
   refused (`UNGROUNDED_QUOTE`).
2. **Each anchor proves what it is named after.** The requester-class quote must name a class such as *per user* or
   *per installation*, rather than an unrelated phrase (`CLASS_ANCHOR`).

## Verify what you published

```sh
npx tsx scripts/verify.ts
```

The verifier is read-only. It checks that the local source digest matches the release record, that the contract
identifies itself, that every recorded operation reached finality, and that each recorded plan still reads back with
the state and approvals it claimed.

## Evidence layout

| Path | Contents |
| --- | --- |
| `deployment.json` | Release identity, address slot, source digest, filled plan references. |
| `evidence/live.json` | Operations performed against the live contract, written by `scripts/live.ts`. |
| `evidence/receipts/` | One file per operation, using `templates/evidence-operation.template.json`. |
| `evidence/source-verification.json` | Source digest of the contract and the document it reads. |

Keep evidence for each release separate. If you redeploy, start a new manifest from
`templates/deployment.template.json` rather than overwriting the previous record.

## Checklist

1. Contract published and the address recorded.
2. Source digest recorded and matching `npx tsx scripts/verify.ts`.
3. Four walkthroughs completed from `docs/LIVE-TESTING.md`: ready, blocked, review, cancelled.
4. `fills` entries in `deployment.json` point at real plan references.
5. Evidence recorded in `evidence/live.json` and replayed successfully.
