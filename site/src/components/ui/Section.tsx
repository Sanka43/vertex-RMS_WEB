import type { ReactNode } from "react";

type Theme = "light" | "alt" | "dark";
const bg: Record<Theme, string> = { light: "bg-white", alt: "bg-slate-50", dark: "bg-navy-950 text-white" };

export function Section({ theme = "light", hero = false, className = "", children, id, home = false }: { theme?: Theme; hero?: boolean; home?: boolean; className?: string; children: ReactNode; id?: string }) {
  // Hero sections slide under the transparent header (72px). Padding = spec (home 96, inner 64) + 72.
  const heroCls = hero ? `-mt-[72px] ${home ? "pt-[168px]" : "pt-[136px]"}` : "py-16 lg:py-24";
  return (
    <section id={id} data-theme={theme === "dark" ? "dark" : "light"} className={`${bg[theme]} ${heroCls} ${hero ? "pb-16 lg:pb-24" : ""} ${className}`}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">{children}</p>;
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em] lg:text-[36px] lg:leading-[42px]">{children}</h2>;
}

export function Mockup({ label, tiles }: { label: string; tiles: string[] }) {
  return (
    <div role="img" aria-label={label} className="overflow-hidden rounded-xl border border-line-dark bg-navy-800 shadow-mockup">
      <div className="flex gap-1.5 border-b border-line-dark px-4 py-3" aria-hidden>
        <i className="h-2.5 w-2.5 rounded-full bg-muted-400/50" /><i className="h-2.5 w-2.5 rounded-full bg-muted-400/50" /><i className="h-2.5 w-2.5 rounded-full bg-muted-400/50" />
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2" aria-hidden>
        {tiles.map((t, i) => (
          <div key={t} className={`rounded-md border border-line-dark bg-navy-900 p-4 text-sm text-muted-400 ${i === 0 ? "sm:col-span-2" : ""}`}>{t}</div>
        ))}
      </div>
    </div>
  );
}

export function ButtonLink({ href, variant = "primary", children }: { href: string; variant?: "primary" | "secondary"; children: ReactNode }) {
  const cls = variant === "primary"
    ? "bg-blue-600 text-white hover:bg-blue-700"
    : "border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]";
  return <a href={href} className={`inline-flex h-11 items-center rounded-md px-5 text-sm font-semibold ${cls}`}>{children}</a>;
}

export function CtaBand() {
  return (
    <Section theme="dark">
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <H2>See DineOS on your own menu</H2>
          <p className="mt-3 max-w-[60ch] text-muted-400">Book a demo and we will walk you through Cloud and Self-hosted.</p>
        </div>
        <div className="flex flex-wrap gap-3"><ButtonLink href="/book-demo">Book a Demo</ButtonLink><ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink></div>
      </div>
    </Section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((f) => (
        <details key={f.q} className="group py-4">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-semibold">{f.q}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
          <p className="mt-2 max-w-[68ch] text-[var(--ink-2)]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
