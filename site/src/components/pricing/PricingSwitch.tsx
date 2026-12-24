"use client";
import { useState, type ReactNode } from "react";

type Opt<T extends string> = { value: T; label: string };

function Seg<T extends string>({ label, options, value, onChange }: { label: string; options: Opt<T>[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-md border border-line bg-slate-50 p-1">
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}
          className={`min-h-10 rounded px-5 text-sm font-semibold ${value === o.value ? "bg-white text-[var(--ink)] shadow-card" : "text-muted-600 hover:text-[var(--ink)]"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Both panels are server-rendered; the inactive one is hidden. Billing labels swap via data-billing. */
export function PricingSwitch({ cloud, selfHosted, showSelf }: { cloud: ReactNode; selfHosted: ReactNode; showSelf: boolean }) {
  const [mode, setMode] = useState<"cloud" | "self">("cloud");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  return (
    <div data-billing={billing}>
      <div className="flex flex-col items-center gap-3">
        {showSelf && <Seg label="Deployment" value={mode} onChange={setMode} options={[{ value: "cloud", label: "Cloud" }, { value: "self", label: "Self-hosted" }]} />}
        <div hidden={mode !== "cloud"}>
          <Seg label="Billing period" value={billing} onChange={setBilling} options={[{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }]} />
        </div>
      </div>
      <div hidden={mode !== "cloud"} className="mt-10">{cloud}</div>
      <div hidden={mode !== "self"} className="mt-10">{selfHosted}</div>
    </div>
  );
}
