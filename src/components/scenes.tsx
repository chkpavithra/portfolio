"use client";

// The moving pictures behind each sample project. Each scene is a pure function of `step`,
// so it can be paused, stepped through, or shown finished. All names and numbers are made up.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { DemoId } from "@/data/demos";

type SceneProps = { step: number };

const cx = (...names: (string | false)[]) => names.filter(Boolean).join(" ");

/** Fades and rises into place once the scene reaches step `at`. */
function In({ at, step, className = "", delay = 0, children }: { at: number; step: number; className?: string; delay?: number; children?: ReactNode }) {
  return (
    <div className={cx("in", step >= at && "on", className)} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

function Typed({ text, on }: { text: string; on: boolean }) {
  return (
    <span className={cx("typed", on && "on")}>
      {[...text].map((ch, i) => (
        <span key={i} style={{ transitionDelay: on ? `${i * 34}ms` : "0ms" }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [shown, setShown] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = to;
      setShown(to);
      return;
    }
    const start = performance.now();
    const base = from.current;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 900, 1);
      from.current = base + (to - base) * (1 - (1 - t) ** 3);
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return (
    <>
      {Number.isInteger(to) ? Math.round(shown).toLocaleString("en-US") : shown.toFixed(1)}
      {suffix}
    </>
  );
}

const Tick = () => (
  <svg viewBox="0 0 20 20" className="tick">
    <path d="m4 10.5 4 4 8-9" pathLength="1" />
  </svg>
);

// ── SharePoint portal ────────────────────────────────────────────────────────

function PortalScene({ step }: SceneProps) {
  return (
    <div className="window portal">
      <In at={1} step={step} className="portal-head">
        <b>Northwind Hub</b>
        <span>Home</span>
        <span>Teams</span>
        <span>Policies</span>
        <div className={cx("portal-search", step >= 5 && "active")}>
          <Typed text="travel policy" on={step >= 5} />
        </div>
      </In>
      <In at={6} step={step} className="portal-found">
        <b>Travel policy.docx</b>
        <small>Policies library · Owner: HR</small>
      </In>
      <div className="portal-body">
        <In at={2} step={step} className="portal-news">
          <div className="portal-photo">
            <i />
            <i />
            <i />
          </div>
          <b>Our new office opens Monday</b>
          <small>Company news · 2 min read</small>
        </In>
        <div className="portal-links">
          {["Book leave", "IT help", "Expenses", "Directory"].map((t, i) => (
            <In at={3} step={step} delay={i * 110} key={t} className="portal-link">
              {t}
            </In>
          ))}
        </div>
        <In at={4} step={step} className="portal-stats">
          {[
            ["Open requests", 42],
            ["Closed this week", 118],
            ["Sites", 26],
          ].map(([label, n]) => (
            <div key={label}>
              <b>
                <Count to={step >= 4 ? Number(n) : 0} />
              </b>
              <small>{label}</small>
            </div>
          ))}
        </In>
      </div>
    </div>
  );
}

// ── Migration ────────────────────────────────────────────────────────────────

const FILES = ["Contracts", "HR forms", "Projects", "Finance", "Templates", "Archive"];

function MigrationScene({ step }: SceneProps) {
  const moved = step >= 4 ? 6 : step >= 3 ? 3 : 0;
  return (
    <div className="migrate">
      <div className="window migrate-side">
        <b>Old server</b>
        <small>{step >= 1 ? "1,248 files found" : "Not scanned"}</small>
        <span className={cx("scan", step === 1 && "on")} />
      </div>
      <div className={cx("window migrate-side new", step >= 2 && "ready")}>
        <b>SharePoint Online</b>
        <small>
          <Count to={moved === 6 ? 1248 : moved === 3 ? 611 : 0} /> files
        </small>
      </div>
      <svg className="migrate-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {FILES.map((f, i) => (
          <path key={f} d={`M0 ${24 + i * 10} H100`} className={cx(step >= 2 && "on")} style={{ transitionDelay: `${i * 90}ms` }} pathLength="1" />
        ))}
      </svg>
      {FILES.map((f, i) => (
        <div
          key={f}
          className={cx("migrate-file", step >= 1 && "seen", i < moved && "moved")}
          style={{ top: `${20 + i * 10}%`, "--d": `${(i % 3) * 220}ms` } as CSSProperties}
        >
          <span />
          {f}
        </div>
      ))}
      <In at={5} step={step} className="migrate-check">
        <Tick /> {step >= 6 ? "Everything matches. Ready to hand over." : "1,248 of 1,248 files, permissions match"}
      </In>
    </div>
  );
}

// ── Canvas app ───────────────────────────────────────────────────────────────

function LeaveScene({ step }: SceneProps) {
  return (
    <div className="leave">
      <div className="phone">
        <div className="phone-head">Request leave</div>
        <div className="phone-body">
          <small>Type</small>
          <div className="leave-types">
            {["Vacation", "Sick", "Other"].map((t, i) => (
              <span key={t} className={cx(i === 0 && step >= 1 && "on")}>
                {t}
              </span>
            ))}
          </div>
          <small>January</small>
          <div className="leave-days">
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} className={cx(i >= 8 && i <= 11 && step >= 2 && "on")} style={{ transitionDelay: `${Math.max(i - 8, 0) * 90}ms` }}>
                {i + 1}
              </span>
            ))}
          </div>
          <small>Reason</small>
          <div className="leave-reason">
            <Typed text="Family visit" on={step >= 3} />
          </div>
          <div className={cx("leave-submit", step === 4 && "press")}>Submit</div>
        </div>
        <div className={cx("phone-done", step >= 5 && "on")}>
          <Tick />
          <b>Request sent</b>
          <small>8 days left after this</small>
        </div>
      </div>
      <div className="window leave-list">
        <b>Leave requests</b>
        {[
          ["A. Lopez", "Approved"],
          ["J. Kim", "Approved"],
        ].map(([who, state]) => (
          <div className="leave-row" key={who}>
            <span>{who}</span>
            <em>{state}</em>
          </div>
        ))}
        <In at={6} step={step} className="leave-row fresh">
          <span>M. Rao</span>
          <em className="wait">Pending</em>
        </In>
      </div>
    </div>
  );
}

// ── Approval flow ────────────────────────────────────────────────────────────

function ApprovalScene({ step }: SceneProps) {
  const nodes = [
    ["SharePoint", "Item created", 1],
    ["Office 365 Users", "Get manager", 2],
    ["Approvals", "Wait for approval", 3],
    ["SharePoint", "Update item", 5],
    ["Outlook", "Send an email", 6],
  ] as const;
  return (
    <div className="approval">
      <ol>
        {nodes.map(([app, label, at]) => (
          <li key={label} className={cx(step >= at && "on", step === at && "now")}>
            <span className="node-dot">{step > at || (at === 6 && step === 6) ? <Tick /> : null}</span>
            <div>
              <b>{label}</b>
              <small>{app}</small>
            </div>
          </li>
        ))}
      </ol>
      <In at={3} step={step} className="window teams-card">
        <small>Approvals · Teams</small>
        <b>New laptop for design team</b>
        <dl>
          <div>
            <dt>Requested by</dt>
            <dd>J. Kim</dd>
          </div>
          <div>
            <dt>Amount</dt>
            <dd>$1,850</dd>
          </div>
        </dl>
        {step >= 4 ? (
          <div className="teams-approved">
            <Tick /> Approved
          </div>
        ) : (
          <div className="teams-actions">
            <span className="yes">Approve</span>
            <span>Reject</span>
          </div>
        )}
      </In>
    </div>
  );
}

// ── Model-driven app ─────────────────────────────────────────────────────────

function CasesScene({ step }: SceneProps) {
  const stage = step >= 6 ? 3 : step >= 5 ? 2 : step >= 3 ? 1 : 0;
  return (
    <div className="window cases">
      <div className="cases-head">
        <div>
          <small>Case</small>
          <b>Badge reader not working</b>
        </div>
        <em className={cx(step >= 6 && "closed")}>{step >= 6 ? "Resolved" : "Active"}</em>
      </div>
      <div className="stages">
        {["Identify", "Research", "Resolve"].map((s, i) => (
          <span key={s} className={cx(i < stage && "done", i === stage && step >= 1 && "now")}>
            {s}
          </span>
        ))}
      </div>
      <div className="model">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M50 50 L20 18" className={cx(step >= 2 && "on")} pathLength="1" />
          <path d="M50 50 L80 18" className={cx(step >= 2 && "on")} pathLength="1" />
          <path d="M50 50 L20 84" className={cx(step >= 4 && "on")} pathLength="1" />
          <path d="M50 50 L80 84" className={cx(step >= 4 && "on")} pathLength="1" />
        </svg>
        <div className={cx("table main", step >= 1 && "on")}>
          <b>Case</b>
          <small>CAS-1042 · High</small>
        </div>
        <div className={cx("table tl", step >= 2 && "on")}>
          <b>Account</b>
          <small>Contoso Ltd</small>
        </div>
        <div className={cx("table tr", step >= 2 && "on")}>
          <b>Contact</b>
          <small>S. Patel</small>
        </div>
        <div className={cx("table bl", step >= 4 && "on")}>
          <b>Phone call</b>
          <small>Logged 10:20</small>
        </div>
        <div className={cx("table br", step >= 4 && "on")}>
          <b>Email</b>
          <small>Fix sent 11:05</small>
        </div>
      </div>
    </div>
  );
}

// ── Power BI ─────────────────────────────────────────────────────────────────

const ALL = { bars: [44, 58, 52, 70, 64, 86, 78, 96], line: [30, 34, 28, 40, 46, 52, 60, 68], kpi: [1284, 4.2, 93], open: 0.24 };
const EAST = { bars: [30, 34, 48, 42, 60, 52, 66, 58], line: [40, 38, 46, 50, 58, 62, 74, 80], kpi: [412, 3.1, 97], open: 0.12 };

function ReportScene({ step }: SceneProps) {
  const east = step >= 5;
  // Step 5 presses the filter; the visuals follow on step 6.
  const d = step >= 6 ? EAST : ALL;
  const x = (i: number) => 6 + i * 12.6;
  return (
    <div className="window report">
      <div className="report-filter">
        <span className={cx(!east && "on")}>All regions</span>
        <span className={cx(east && "on")}>East</span>
      </div>
      <In at={1} step={step} className="report-kpis">
        {["Requests", "Avg. days", "On time"].map((label, i) => (
          <div key={label}>
            <b>
              <Count to={step >= 1 ? d.kpi[i] : 0} suffix={i === 2 ? "%" : ""} />
            </b>
            <small>{label}</small>
          </div>
        ))}
      </In>
      <div className="report-main">
        <div className="report-chart">
          <small>Requests by month</small>
          <div className="report-plot">
            {d.bars.map((h, i) => (
              <i key={i} style={{ height: `${step >= 2 ? h : 0}%`, transitionDelay: `${i * 60}ms` }} />
            ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cx(step >= 3 && "on")}>
              <polyline pathLength="1" points={d.line.map((v, i) => `${x(i)},${100 - v}`).join(" ")} />
            </svg>
          </div>
        </div>
        <div className="report-chart">
          <small>Status</small>
          <svg viewBox="0 0 100 100" className="report-ring">
            <circle cx="50" cy="50" r="36" pathLength="1" />
            <circle cx="50" cy="50" r="36" pathLength="1" className="closed" style={{ strokeDashoffset: step >= 4 ? d.open : 1 }} />
          </svg>
          <p>
            <Count to={step >= 4 ? Math.round((1 - d.open) * 100) : 0} suffix="%" /> closed
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Copilot Studio agent ─────────────────────────────────────────────────────

function AgentScene({ step }: SceneProps) {
  return (
    <div className="agent">
      <div className="window agent-chat">
        <div className="agent-head">
          <span />
          HR help agent
        </div>
        <In at={1} step={step} className="say me">
          How many vacation days can I carry over?
        </In>
        {step === 2 ? (
          <div className="say thinking">
            <i />
            <i />
            <i />
          </div>
        ) : null}
        <In at={3} step={step} className="say">
          Up to 5 days, if you use them by March 31.
          <small>Source: Leave policy.pdf, page 4</small>
        </In>
        <In at={4} step={step} className="say me">
          Please book March 9 and 10.
        </In>
        <In at={6} step={step} className="say done">
          <Tick /> Booked. Your manager has been told.
        </In>
      </div>
      <div className="window agent-side">
        <b>What it used</b>
        <div className={cx("agent-tool", step >= 2 && "on", step === 2 && "now")}>
          SharePoint
          <small>HR policies library</small>
        </div>
        <div className={cx("agent-tool", step >= 5 && "on", step === 5 && "now")}>
          Power Automate
          <small>Create leave request</small>
        </div>
      </div>
    </div>
  );
}

export const scenes: Record<DemoId, (props: SceneProps) => ReactNode> = {
  portal: PortalScene,
  migration: MigrationScene,
  "leave-app": LeaveScene,
  approval: ApprovalScene,
  cases: CasesScene,
  report: ReportScene,
  agent: AgentScene,
};
