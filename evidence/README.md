# Evidence

Everything in this directory was produced by running the walkthrough in `docs/LIVE-TESTING.md` against the live
contract. Nothing here is a fixture and nothing is hand-written: each file is a record of a real read or a real
receipt.

| Path | Produced by | Contents |
| --- | --- | --- |
| `contract-tests.txt` | `python3 -m unittest discover -s tests` | The contract suite output for this release. |
| `source-verification.json` | local sha256 of `contracts/slotweave.py` | Source digest and the address it was published to. |
| `genvm-check.json` | the deployment SDK | Runtime identity of the published contract. |
| `live.json` | `npx tsx scripts/live.ts` | Read operations performed against the live contract. |
| `receipts/` | your browser wallet during the walkthrough | One file per operation. |
| `history/` | a previous release | Kept separately so a redeploy never overwrites the last record. |

## Current state

`live.json` starts with the deployment identity and an empty operation list, which is deliberate: the list is filled by
actually running the walkthrough, and a fabricated entry would make `scripts/verify.ts` worthless. Re-run
`npx tsx scripts/live.ts` after each walkthrough to refresh it.

Fill it, then replay:

```sh
export SLOTWEAVE_ADDRESS=0x57E4CE3093fEF773062250D7FF21ed2037f6a28C
npx tsx scripts/live.ts
npx tsx scripts/verify.ts
```

## Recording a receipt

Copy `templates/evidence-operation.template.json` to `receipts/<step>.json` and replace every placeholder with the
values your wallet showed. The verifier checks the plan identity, the revision it expected, and that the transaction
reached finality with the state the file claims.
