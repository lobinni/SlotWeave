import type { CSSProperties } from "react";
import { WeaveMark } from "./Header";

interface Bar {
  left: number;
  width: number;
  tone?: "coral" | "sun";
  wait?: [number, number];
  delay: number;
}

interface Lane {
  name: string;
  role: string;
  bars: Bar[];
}

/** A small, fixed illustration of one feasible plan: who runs what, and when the allowance admits it. */
const LANES: Lane[] = [
  { name: "Reporting service", role: "2 batches", bars: [{ left: 0, width: 20, delay: 0.1 }, { left: 52, width: 22, delay: 0.7 }] },
  { name: "Analytics worker", role: "1 batch", bars: [{ left: 14, width: 30, tone: "coral", wait: [8, 6], delay: 0.35 }] },
  { name: "Archive writer", role: "2 batches", bars: [{ left: 34, width: 14, tone: "sun", delay: 0.5 }, { left: 78, width: 16, delay: 0.95 }] },
  { name: "Index builder", role: "1 batch", bars: [{ left: 58, width: 26, tone: "coral", wait: [48, 10], delay: 0.85 }] },
];

const AXIS = ["0:00", "15:00", "30:00", "45:00"];

function WeaveCard() {
  return (
    <div className="weave" aria-hidden>
      <div className="weave-card">
        <div className="weave-top">
          <div>
            <p className="weave-title">Weekly reporting sweep</p>
            <span className="weave-sub">5,000 points · one hour · first in, first out</span>
          </div>
          <span className="weave-ok">Ready</span>
        </div>

        <div className="weave-axis">
          <span />
          {AXIS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        {LANES.map((lane) => (
          <div className="weave-lane" key={lane.name}>
            <div>
              <b>{lane.name}</b>
              <small>{lane.role}</small>
            </div>
            <div className="weave-track">
              {lane.bars.map((bar, index) => (
                <span key={index}>
                  {bar.wait ? (
                    <span
                      className="weave-wait"
                      style={{ "--l": `${bar.wait[0]}%`, "--w": `${bar.wait[1]}%` } as CSSProperties}
                    />
                  ) : null}
                  <span
                    className={`weave-bar ${bar.tone ?? ""}`}
                    style={{ "--l": `${bar.left}%`, "--w": `${bar.width}%`, "--d": `${bar.delay}s` } as CSSProperties}
                  />
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="weave-foot">
          <div>
            <span>Allowance</span>
            <strong>5,000</strong>
          </div>
          <div>
            <span>Last slot</span>
            <strong>52:10</strong>
          </div>
          <div>
            <span>Residual</span>
            <strong>1,240</strong>
          </div>
        </div>
      </div>

      <div className="weave-float one">
        <i className="good">✓</i>
        <span>
          <b>2 of 2 approved</b>
          <small>separate wallets</small>
        </span>
      </div>
      <div className="weave-float two">
        <i>#</i>
        <span>
          <b>Fingerprint bound</b>
          <small>9f3a…c21e</small>
        </span>
      </div>
    </div>
  );
}

export function Hero({
  onPrimary,
  onSecondary,
  stats,
}: {
  onPrimary: () => void;
  onSecondary: () => void;
  stats: string[];
}) {
  return (
    <section className="sw-shell sw-hero">
      <div className="hero-copy">
        <p className="hero-eyebrow">
          <i aria-hidden>
            <WeaveMark size={14} />
          </i>
          Source-grounded slot scheduling
        </p>

        <h1>
          Weave your API workload into <span>one shared allowance</span>
        </h1>

        <p className="lede">
          SlotWeave reads a single public rate-limit document, finds the earliest first-in-first-out slot for every
          batch, and asks each teammate to sign the exact same schedule.
        </p>

        <div className="hero-actions">
          <button type="button" className="sw-btn primary" onClick={onPrimary}>
            Draft a plan
          </button>
          <button type="button" className="sw-btn" onClick={onSecondary}>
            Browse the ledger
          </button>
        </div>

        <ul className="hero-proof">
          {stats.map((stat) => (
            <li key={stat}>
              <i aria-hidden />
              {stat}
            </li>
          ))}
        </ul>
      </div>

      <WeaveCard />
    </section>
  );
}
