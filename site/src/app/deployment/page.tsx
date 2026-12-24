import type { Metadata } from "next";
import { offers } from "@/config/offers";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { ButtonLink, CtaBand, FaqList, H2, Section } from "@/components/ui/Section";

const title = "Cloud or Self-hosted deployment";
const description = "Compare DineOS Cloud (hosted by us, monthly or yearly, free trial) with Self-hosted (one-time licence, installed on your VPS by our team, 3 months support).";
export const metadata: Metadata = pageMeta(title, description, "/deployment");

const rows: [string, string, string][] = [
  ["Where it runs", offers.cloud.hosting, "Your own VPS"],
  ["Setup", "Sign up and start the free trial", offers.selfHosted.installation],
  ["Updates", "Included", offers.selfHosted.updates],
  ["Backups", offers.cloud.backups, "Managed by you, on your own server"],
  ["Support", offers.cloud.support, offers.selfHosted.support],
  ["Payment", "Monthly or yearly", offers.selfHosted.licence],
  ["Free trial", offers.cloud.freeTrial ? "Yes" : "No", "No"],
  ["Features", "All DineOS features", "All DineOS features"],
];

const steps = [
  "Talk to us about your outlets, devices and server.",
  "Receive a quote for the licence and installation.",
  "Our team sets up the hardware and installs DineOS on your VPS.",
  "Start trading, with 3 months of support included.",
];

const faq = [
  { q: "Are the features the same in both?", a: "Yes. Cloud and Self-hosted run the same DineOS app with all features." },
  { q: "Who installs the Self-hosted version?", a: `Our team. ${offers.selfHosted.installation}` },
  { q: "What happens after the 3 months of support?", a: "DineOS keeps running on your server. Updates after the support period are paid, on request." },
  { q: "Who looks after Cloud?", a: `${offers.cloud.hosting} ${offers.cloud.backups}` },
  { q: "Which option should I choose?", a: "Choose Cloud to start quickly without a server and pay monthly or yearly. Choose Self-hosted to run DineOS on your own server with a one-time payment." },
];

export default function DeploymentPage() {
  return (
    <>
      <Section theme="dark" hero>
        <Breadcrumbs dark crumbs={[{ name: "Home", path: "/" }, { name: "Deployment", path: "/deployment" }]} />
        <h1 className="max-w-[20ch] text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">Cloud or Self-hosted: two ways to run DineOS</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-400">Cloud means we host and look after DineOS for a monthly or yearly fee, with a free trial. Self-hosted means DineOS runs on your own VPS under a one-time licence, installed by our team, with 3 months of support.</p>
      </Section>

      <Section>
        <H2>Side-by-side comparison</H2>
        <div className="mt-8 overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Cloud compared with Self-hosted</caption>
            <thead className="bg-slate-50"><tr><th scope="col" className="p-4">Aspect</th><th scope="col" className="p-4">Cloud</th><th scope="col" className="p-4">Self-hosted</th></tr></thead>
            <tbody className="divide-y divide-[var(--line)]">
              {rows.map(([a, c, s]) => <tr key={a}><th scope="row" className="p-4 font-semibold">{a}</th><td className="p-4 text-muted-600">{c}</td><td className="p-4 text-muted-600">{s}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>

      <Section theme="alt">
        <H2>Who each option suits</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6 shadow-card">
            <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Choose Cloud if…</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-600"><li>You want to start quickly without a server</li><li>You prefer a monthly or yearly fee</li><li>You want us to run hosting and backups</li></ul>
            <div className="mt-6"><ButtonLink href="/pricing">See Cloud plans</ButtonLink></div>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 shadow-card">
            <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Choose Self-hosted if…</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-600"><li>You want DineOS on your own server</li><li>You prefer a one-time payment</li><li>You want our team to set it up for you</li></ul>
            <div className="mt-6"><ButtonLink href={offers.selfHosted.cta.href} variant="secondary">{offers.selfHosted.cta.label}</ButtonLink></div>
          </div>
        </div>
      </Section>

      <Section>
        <H2>How Self-hosted installation works</H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => <li key={s} className="rounded-lg border border-line p-6"><span className="mb-3 block text-sm font-semibold text-blue-600">Step {i + 1}</span>{s}</li>)}
        </ol>
      </Section>

      <Section theme="alt">
        <div className="mx-auto max-w-[800px]"><H2>Deployment questions</H2><FaqList items={faq} /></div>
      </Section>
      <CtaBand />
    </>
  );
}
