import { deployment, explorerUrlFor } from "@/config/contracts";
import { shorten, type WalletSession } from "@/lib/state";
import { Brand } from "./Header";
import { Notice, Pill } from "./ui";

export function AccountPanel({
  open,
  onClose,
  wallet,
}: {
  open: boolean;
  onClose: () => void;
  wallet: WalletSession;
}) {
  const state = deployment.get();
  const target = state.contracts[0];

  return (
    <Modalish open={open} onClose={onClose} kicker="Member session" title="Your wallet">
      {wallet.account ? (
        <>
          <div className="rounded-2xl border border-[var(--sw-line)] bg-[var(--sw-bg)] p-5">
            <p className="stat-label">Connected account</p>
            <p className="mt-2 text-[18px] font-semibold tracking-[-0.02em]">{shorten(wallet.account, 12, 8)}</p>
          </div>
          <dl className="mt-4 grid-2 band">
            <div className="p-5">
              <dt className="stat-label">Network</dt>
              <dd className="mt-2 text-[15px] font-semibold">
                {wallet.onExpectedChain ? state.network.chainName : "Wallet is on another network"}
              </dd>
            </div>
            <div className="p-5">
              <dt className="stat-label">Target contract</dt>
              <dd className="mt-2 text-[15px] font-semibold">
                {target?.address ? (
                  <a href={explorerUrlFor(target.address)} target="_blank" rel="noreferrer" className="hover:text-[var(--sw-accent-dark)]">
                    {shorten(target.address, 8, 6)}
                  </a>
                ) : (
                  "Not set"
                )}
              </dd>
            </div>
          </dl>
          <Notice
            tone={wallet.onExpectedChain ? "good" : "warn"}
            title={wallet.onExpectedChain ? "Session active" : `Switch to ${state.network.chainName}`}
          >
            {wallet.onExpectedChain
              ? "Only wallets listed in a roster may seal, assess, approve or withdraw that plan."
              : `The wallet reports chain ${wallet.chainId ?? "unknown"} but this release targets chain ${state.network.chainId}. Writes stay blocked until it matches.`}
          </Notice>
          {!wallet.onExpectedChain ? (
            <div className="mt-4">
              <button type="button" className="sw-btn primary" onClick={() => void wallet.switchChain()}>
                Switch to {state.network.chainName}
              </button>
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="sw-btn" onClick={wallet.release}>
              Forget this session
            </button>
            <button type="button" className="sw-btn primary" onClick={onClose}>
              Done
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-[13px] leading-[1.75] text-[var(--sw-muted)]">
            Connecting lets you seal a roster, request an assessment and approve a schedule with your own key. Nothing
            here needs custodial access, and no credentials are ever requested.
          </p>
          {wallet.error ? (
            <div className="mt-5">
              <Notice tone="bad" title="Connection failed">
                {wallet.error}
              </Notice>
            </div>
          ) : null}
          {!wallet.available ? (
            <div className="mt-5">
              <Notice tone="warn" title="No injected wallet">
                Install a browser wallet that speaks the standard provider interface, then reload this page.
              </Notice>
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="sw-btn primary" onClick={() => void wallet.connect()} disabled={!wallet.available}>
              Connect wallet
            </button>
            <button type="button" className="sw-btn" onClick={onClose}>
              Not now
            </button>
          </div>
        </>
      )}
    </Modalish>
  );
}

function Modalish({
  open,
  onClose,
  kicker,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="sw-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel fade-up">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="sw-kicker">{kicker}</p>
            <h2 className="mt-2 text-[28px] tracking-[-0.04em]">{title}</h2>
          </div>
          <Pill tone="brand">SlotWeave</Pill>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export function Footer() {
  const network = deployment.get().network;
  return (
    <footer className="sw-footer">
      <div className="sw-shell">
        <div className="foot-top">
          <div>
            <Brand inverted />
            <p className="foot-tag">
              Weave your API workload into one shared allowance, then let every teammate sign the same schedule.
            </p>
          </div>
          <nav className="foot-links" aria-label="Footer">
            <a href="#planner">Planner</a>
            <a href="#ledger">Ledger</a>
            <a href="#protocol">How it works</a>
          </nav>
        </div>
        <div className="foot-bottom">
          <span>© 2026 SlotWeave</span>
          <span>
            {network.chainName} · chain {network.chainId}
          </span>
          <span>Integer exact · consensus checked · member approved</span>
        </div>
      </div>
    </footer>
  );
}
