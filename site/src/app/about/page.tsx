import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { offers } from "@/config/offers";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { ButtonLink, CtaBand, H2, Section } from "@/components/ui/Section";

const description = `${brand.full}: ${brand.tagline}. Run on Cloud or on your own server.`;
export const metadata: Metadata = pageMeta(`About ${brand.name}`, description, "/about");

export default function AboutPage() {
  const c = brand.contact;
  return (
    <>
      <Section>
        <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
        <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">About {brand.name}</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-600">{brand.name} is a restaurant management system made by {brand.company}. It brings POS, orders, kitchen, tables, stock and reports into one app.</p>
      </Section>
      <Section theme="alt">
        <H2>What we offer</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6 shadow-card"><h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Cloud</h3><p className="mt-2 text-muted-600">{offers.cloud.hosting} Monthly or yearly billing, with a free trial.</p></div>
          <div className="rounded-lg border border-line bg-white p-6 shadow-card"><h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Self-hosted</h3><p className="mt-2 text-muted-600">{offers.selfHosted.licence}. {offers.selfHosted.installation} {offers.selfHosted.support}</p></div>
        </div>
        <div className="mt-8"><ButtonLink href="/deployment" variant="secondary">Compare deployment options</ButtonLink></div>
      </Section>
      <Section>
        <H2>Contact</H2>
        <dl className="mt-8 grid gap-4 text-muted-600 sm:grid-cols-3">
          <div><dt className="font-semibold text-[var(--ink)]">Email</dt><dd>{c.email}</dd></div>
          <div><dt className="font-semibold text-[var(--ink)]">Phone</dt><dd>{c.phone}</dd></div>
          <div><dt className="font-semibold text-[var(--ink)]">Address</dt><dd>{c.address}</dd></div>
        </dl>
      </Section>
      <CtaBand />
    </>
  );
}
