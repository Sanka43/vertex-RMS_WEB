import type { Metadata } from "next";
import { Fragment } from "react";
import { Check } from "lucide-react";
import { cloudComparison, offers, priceLabel, type CompareCell } from "@/config/offers";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { ButtonLink, CtaBand, FaqList, H2, Section } from "@/components/ui/Section";
import { PricingSwitch } from "@/components/pricing/PricingSwitch";

const title = "Pricing";
const description = "DineOS pricing: Cloud plans billed monthly or yearly with a free trial, or a one-time Self-hosted licence installed by our team. Contact us for prices.";
export const metadata: Metadata = pageMeta(title, description, "/pricing");

const audience: Record<string, string> = {
  starter: "Single outlet", professional: "Growing restaurant", business: "Several branches", enterprise: "Chains and custom needs",
};

const faq = [
  { q: "How much does DineOS cost?", a: "Prices depend on the plan and your setup. Contact us and we will send a quote for Cloud or Self-hosted." },
  { q: "Is there a free trial?", a: "Yes. Cloud plans include a free trial." },
  { q: "Can I pay monthly or yearly?", a: "Yes. Cloud plans can be billed monthly or yearly." },
  { q: "How does the Self-hosted licence work?", a: `You pay once for a licence. ${offers.selfHosted.installation} ${offers.selfHosted.support}` },
  { q: "What happens after the 3 months of Self-hosted support?", a: "DineOS keeps running. New updates are available as a paid service when you ask for them." },
  { q: "Who hosts and backs up Cloud?", a: `${offers.cloud.hosting} ${offers.cloud.backups}` },
  { q: "What support do I get?", a: offers.cloud.support },
];

function CloudPlans() {
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {offers.cloud.plans.map((p) => {
          const popular = p.id === offers.cloud.mostPopular;
          return (
            <li key={p.id} className={`relative flex flex-col rounded-lg border bg-white p-6 shadow-card ${popular ? "border-2 border-blue-600" : "border-line"}`}>
              {popular && <span className="absolute -top-3 left-6 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
              <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">{p.name}</h3>
              <p className="mt-1 text-muted-600">{audience[p.id]}</p>
              <p className="mt-6 text-2xl font-bold">
                <span className="billing-monthly">{priceLabel(p.price.monthly)}</span>
                <span className="billing-yearly">{priceLabel(p.price.yearly)}</span>
              </p>
              <p className="mt-1 text-sm text-muted-600"><span className="billing-monthly">Billed monthly</span><span className="billing-yearly">Billed yearly</span>{offers.cloud.freeTrial && " · Free trial"}</p>
              <div className="mt-auto pt-8"><ButtonLink href={p.cta.href} variant={popular ? "primary" : "secondary"}>{p.cta.label}</ButtonLink></div>
            </li>
          );
        })}
      </ul>
      <ul className="mt-8 grid gap-4 text-sm text-muted-600 md:grid-cols-3">
        <li><strong className="text-[var(--ink)]">Hosting:</strong> {offers.cloud.hosting}</li>
        <li><strong className="text-[var(--ink)]">Backups:</strong> {offers.cloud.backups}</li>
        <li><strong className="text-[var(--ink)]">Support:</strong> {offers.cloud.support}</li>
      </ul>
    </>
  );
}

function SelfHostedCard() {
  const s = offers.selfHosted;
  return (
    <div className="mx-auto max-w-[560px] rounded-lg border-2 border-blue-600 bg-white p-8 shadow-card">
      <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Self-hosted licence</h3>
      <p className="mt-1 text-muted-600">DineOS on your own VPS, set up for you.</p>
      <p className="mt-6 text-2xl font-bold">{priceLabel(s.price)}</p>
      <ul className="mt-6 list-disc space-y-2 pl-5 text-muted-600">
        <li>{s.licence}</li><li>{s.installation}</li><li>{s.support}</li><li>{s.updates}</li>
      </ul>
      <div className="mt-8"><ButtonLink href={s.cta.href}>{s.cta.label}</ButtonLink></div>
    </div>
  );
}

function CompareTable() {
  const plans = offers.cloud.plans;
  const cell = (v: CompareCell) =>
    v === true ? <><Check size={18} aria-hidden className="mx-auto text-[var(--accent)]" /><span className="sr-only">Included</span></>
    : v === false ? <span className="text-muted-600">Not included</span> : <span className="text-muted-600">{v}</span>;
  return (
    <div className="relative mt-8 overflow-x-auto rounded-lg border border-line shadow-card">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">Cloud plan comparison</caption>
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="sticky left-0 bg-slate-50 p-4 font-semibold">Feature</th>
            {plans.map((p) => <th key={p.id} scope="col" className="p-4 text-center font-semibold">{p.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {cloudComparison.map((g) => (
            <Fragment key={g.group}>
              <tr className="border-t border-line bg-slate-50/60"><th scope="colgroup" colSpan={plans.length + 1} className="p-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">{g.group}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="border-t border-line">
                  <th scope="row" className="sticky left-0 bg-white p-4 font-medium">{r.label}</th>
                  {plans.map((p) => <td key={p.id} className="p-4 text-center">{cell(r.values[p.id] ?? false)}</td>)}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <Section>
        <div className="text-center">
          <div className="flex justify-center"><Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} /></div>
          <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">Pricing</h1>
          <p className="mx-auto mt-4 max-w-[60ch] text-lg text-muted-600">Choose Cloud with monthly or yearly billing and a free trial, or a one-time licence to run DineOS on your own server. Contact us for prices.</p>
        </div>
        <div className="mt-10">
          <PricingSwitch showSelf={offers.deployment.selfHosted} cloud={<CloudPlans />} selfHosted={<SelfHostedCard />} />
        </div>
      </Section>
      <Section>
        <H2>Compare Cloud plans</H2>
        <CompareTable />
      </Section>
      <Section theme="alt">
        <div className="mx-auto max-w-[800px]"><H2>Pricing questions</H2><FaqList items={faq} /></div>
      </Section>
      <Section>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <H2>Not sure which option fits?</H2>
          <div className="flex flex-wrap gap-3"><ButtonLink href="/book-demo">Book a Demo</ButtonLink><ButtonLink href="/deployment" variant="secondary">Compare deployment options</ButtonLink></div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
