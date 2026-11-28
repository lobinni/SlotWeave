import { deployment } from "@/config/contracts";
import { shorten, type WalletSession } from "@/lib/state";
import { cn } from "@/utils/cn";
import { Spinner } from "./ui";

export type SectionId = "planner" | "ledger" | "protocol";

const LINKS: { id: SectionId; label: string }[] = [
  { id: "planner", label: "Planner" },
  { id: "ledger", label: "Ledger" },
  { id: "protocol", label: "How it works" },
];

/** Two strands crossing: the mark for a schedule woven out of shared allowance. */
export function WeaveMark({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M3 8c3.2 0 3.6 8 9 8s5.8-8 9-8" />
      <path d="M3 16c3.2 0 3.6-8 9-8s5.8 8 9 8" opacity="0.55" />
    </svg>
  );
}

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={cn("sw-brand", inverted && "inverted")}>
      <span className="sw-brand-mark" aria-hidden>
        <WeaveMark />
      </span>
      <span className="sw-brand-name">
        Slot<b>Weave</b>
      </span>
      <span className="sub">GenLayer</span>
    </span>
  );
}

function walletChainLabel(wallet: WalletSession): string {
  if (!wallet.account) return "Wallet";
  if (!wallet.chainId) return "Network unknown";
  return wallet.onExpectedChain ? `Chain ${deployment.network().chainId}` : "Wrong network";
}

export function Header({
  active,
  onSelect,
  wallet,
  onOpenDeployment,
  onOpenAccount,
}: {
  active: SectionId;
  onSelect: (id: SectionId) => void;
  wallet: WalletSession;
  onOpenDeployment: () => void;
  onOpenAccount: () => void;
}) {
  const target = deployment.get().contracts[0];

  return (
    <header className="sw-header">
      <div className="sw-shell">
        <nav className="sw-nav" aria-label="SlotWeave navigation">
          <Brand />

          <div className="sw-nav-links">
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                className={cn(link.id === active && "active")}
                onClick={() => onSelect(link.id)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="sw-account-wrap">
            <div className="flex items-center gap-2">
              <button type="button" className="sw-account" onClick={onOpenDeployment}>
                <span className={cn("sw-dot", !target?.address && "warn")} aria-hidden />
                <span className="identity">
                  <strong>{target?.address ? "Contract" : "No contract"}</strong>
                  <small>{target?.address ? shorten(target.address, 6, 4) : "Set target"}</small>
                </span>
              </button>

              <button
                type="button"
                className={cn("sw-account", wallet.ready && !wallet.account && "cta")}
                onClick={onOpenAccount}
              >
                {wallet.ready ? (
                  <span className="identity">
                    <strong>{wallet.account ? shorten(wallet.account, 8, 6) : "Connect"}</strong>
                    <small>{walletChainLabel(wallet)}</small>
                  </span>
                ) : (
                  <span className="identity">
                    <strong>Connecting</strong>
                    <small>Wallet</small>
                  </span>
                )}
                {!wallet.ready ? <Spinner /> : null}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
