# SlotWeave

**Summary.** Source-grounded scheduling for shared API workloads on GenLayer: SlotWeave reads one public
rate-limit document under independent consensus, computes the earliest feasible first-in-first-out slot for every
batch of a two-to-four member plan, and commits the schedule only after each named member signs the exact same
fingerprint with their own wallet. Release `slotweave-1` runs on GenLayer Studionet, chain `61999`.

- Contract: [`0x57E4CE3093fEF773062250D7FF21ed2037f6a28C`](https://explorer-studio.genlayer.com/address/0x57E4CE3093fEF773062250D7FF21ed2037f6a28C)
- Release: `slotweave-1`, reported by the contract itself from `protocol()`
- Source digest: `9fd45c6f6bca2befec4ee76da4c616afdb31420e4c64eaa72aeb238fd5771b7d`
- Interface: one static, self-contained bundle in `dist/`

## How it works

1. **Seal.** Two to four wallets, one requester class, one allowance basis, one maximum window and a strictly
   ordered list of batches are frozen under a plan reference. Only a wallet on the roster may seal.
2. **Assess.** The network reads one fixed public document, extracts the documented allowance for the chosen
   requester class, and validators check it independently before the contract computes the schedule.
3. **Approve.** A feasible assessment produces a schedule and a binding fingerprint. Every member approves that
   exact fingerprint with their own wallet; the final distinct approval commits the plan.
4. **Commit.** The committed record is public. Anyone can read the allowance it was built on, the admission time of
   every batch and the residual credit it left behind.

Three outcomes are possible: `READY` (feasible), `BLOCKED` (does not fit the window) and `REVIEW` (the allowance
basis cannot be proven from a public document). A plan can also be `CANCELLED` before commitment. Full details live
in [docs/PROTOCOL.md](docs/PROTOCOL.md).

## What the steward should see after following the instructions

After `npm ci && npm run build && npx serve dist` and the walkthrough in
[docs/LIVE-TESTING.md](docs/LIVE-TESTING.md):

- The top bar shows a green **Contract** chip reading `0x57E4…a28C`, and a wallet chip reading
  `Chain 61999` once you connect a funded Studionet account.
- The **Where you are** stepper lights up wallet, chain, contract and roster as you fill them in, and its progress
  bar moves past the seal, assess and commit steps.
- Loading `samples/plan-ready.json` and pressing **Seal** produces a `SEALED` pill, then **Assess** returns
  `READY` with the feasibility timeline drawing three admitted batches and a green notice that every batch lands
  inside the window.
- Each named member wallet shows its own **Approve** button; the approvals counter climbs from `1 of 2` to `2 of 2`
  and the plan state changes to `COMMITTED`.
- The ledger section finds the plan by sealing wallet and reference, and repeats the same numbers: allowance,
  admission times, approvals and the plan fingerprint.
- `samples/plan-blocked.json` reports `BLOCKED` with the exact excess, and `samples/plan-review.json` returns
  `REVIEW` without spending anything beyond the assessment.

## Quick start

```sh
npm ci
npx tsc --noEmit
npm run build
npx serve dist
```

The bundle already targets the deployed contract above. To point it somewhere else, see
[docs/CONTRACT-ADDRESSES.md](docs/CONTRACT-ADDRESSES.md).

## Tests

```sh
python3 -m unittest discover -s tests    # contract guards, policy validator, scheduler
npx tsx --test tests/sdk.test.ts         # shared scheduler mirror and SDK helpers
npx tsx scripts/schema.ts                # validates every sample payload against the contract guards
```

The Python suite loads `contracts/slotweave.py` through a stub runtime and proves the pure logic without a node:
input guards, policy grounding, conservation of credit, FIFO ordering and the exact excess of a blocked plan.

## Configuration

No file hard-codes an address by accident: one registry resolves it for every read, write, script and test, in this
order — explicit argument, `SLOTWEAVE_ADDRESS`, `CONTRACT_ADDRESS`, `VITE_SLOTWEAVE_ADDRESS`, `deployment.json`, then
the value typed into the in-app deployment panel. Network, fees and address casing are covered in
[docs/CONTRACT-ADDRESSES.md](docs/CONTRACT-ADDRESSES.md) and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentation

| Document | Contents |
| --- | --- |
| [docs/PROTOCOL.md](docs/PROTOCOL.md) | The on-chain model, outcomes and consensus rules |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Release identity, redeploying and fees |
| [docs/MANUAL-TESTING.md](docs/MANUAL-TESTING.md) | Interface test checklist with expected results |
| [docs/LIVE-TESTING.md](docs/LIVE-TESTING.md) | Walkthrough against the live contract |
| [docs/CONTRACT-ADDRESSES.md](docs/CONTRACT-ADDRESSES.md) | Address precedence and casing rules |
| [docs/PUBLISH.md](docs/PUBLISH.md) | Publishing to GitHub and Vercel |

## License

ISC
