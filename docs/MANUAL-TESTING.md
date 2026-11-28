# Manual interface testing

A checklist for the browser interface. Nothing here writes to the chain until step 6, so run it in any order you
like. Expected results are what a correct build must show.

Prerequisites: `npm ci && npm run build && npx serve dist`, a browser wallet with a few GEN on Studionet
(chain `61999`), and two funded wallets you control (member one is the sealing wallet).

## 1. Shell and chrome

| Step | Action | Expected |
| --- | --- | --- |
| 1.1 | Open the bundle | The pill navigation renders with the SlotWeave mark, three links and two chips: **Contract** and **Connect**. |
| 1.2 | Resize to 390 px | The navigation stacks into three rows, nothing overflows horizontally, no text is clipped. |
| 1.3 | Click each nav link | The page scrolls to Planner, Ledger and How it works; the active link is highlighted. |
| 1.4 | Reload | The Contract chip is green and reads `0x57E4…a28C`. |

## 2. Planner validation (no wallet needed)

| Step | Action | Expected |
| --- | --- | --- |
| 2.1 | Open Planner | The **Where you are** stepper shows seven steps; the wallet step is current, contract step is done. |
| 2.2 | Load sample **Feasible workload** | Title, reference, requester class, window, members and three batches fill in. The pill reads *Addresses left blank*. |
| 2.3 | Type an uppercase letter into **Plan reference** | A *Needs a fix · plan reference* pill appears and **Seal** stays disabled. |
| 2.4 | Fix the reference | The pill returns to *Contract ready*. |
| 2.5 | Move the **Maximum window** slider | The feasibility preview recomputes; the timeline redraws with admitted slots. |
| 2.6 | Load sample **Over the window** | The timeline shows a hatched wait bar and a red notice naming the exact excess. |
| 2.7 | Load sample **Unprovable basis** | The preview warns that a custom entitlement cannot be proven from a public document. |
| 2.8 | Add and remove a batch | Batch count pill updates; the contract guard stays satisfied up to eight batches and refuses a ninth. |
| 2.9 | Add a fifth member | The roster refuses it: four is the contract maximum. |

## 3. Wallet and network

| Step | Action | Expected |
| --- | --- | --- |
| 3.1 | Open the wallet chip | The modal explains that connecting never asks for custodial access. |
| 3.2 | Connect | The header shows a shortened address and `Chain 61999`. |
| 3.3 | Switch the wallet to another chain | The chip reads *Wrong network* and the account panel offers **Switch to GenLayer Studio Testnet**; switching back restores `Chain 61999`. |
| 3.4 | Disconnect | **Forget this session** clears the account; reads keep working without a wallet. |

## 4. Deployment panel

| Step | Action | Expected |
| --- | --- | --- |
| 4.1 | Open the Contract chip | The modal lists the SlotWeave address, endpoint `https://studio.genlayer.com/api` and network name. |
| 4.2 | Paste an invalid address and apply | The input turns red and nothing is applied. |
| 4.3 | Paste a valid address, apply, then **Reset registry** | Every panel follows the new target immediately; reset returns to the build default `0x57E4…a28C`. |

## 5. Ledger and protocol

| Step | Action | Expected |
| --- | --- | --- |
| 5.1 | Open Ledger without a wallet | Public lookup works; *Plans this wallet sealed* reports *No wallet connected*. |
| 5.2 | Look up an unknown wallet:reference | A clear “nothing stored” result, no crash. |
| 5.3 | Scroll to How it works | Four step cards, the model list and the honest-boundaries list all render inside their panels. |

## 6. Live writes

Follow [LIVE-TESTING.md](LIVE-TESTING.md) for the full on-chain walkthrough: seal, assess, approve from every member
wallet, then replay the receipts with `npx tsx scripts/verify.ts`.

## 7. Failure states

| Step | Action | Expected |
| --- | --- | --- |
| 7.1 | Seal with a wallet that is not on the roster | The transaction is refused and the reason is surfaced in a notice. |
| 7.2 | Approve from the same wallet twice | The second approval is refused: one approval per named member. |
| 7.3 | Approve with a stale revision | The write is refused with a revision mismatch rather than corrupting the plan. |
| 7.4 | Disconnect the network during an assessment | The plan keeps its submission hash; reopening it from the ledger continues from the same revision. |
