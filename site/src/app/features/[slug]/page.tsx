import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/config/brand";
import { features, getFeature } from "@/data/features";
import { ButtonLink, CtaBand, Eyebrow, FaqList, H2, Mockup, Section } from "@/components/ui/Section";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = getFeature((await params).slug);
  if (!f) return {};
  const path = `/features/${f.slug}`;
  return {
    title: f.h1,
    description: f.summary,
    alternates: { canonical: `${brand.siteUrl}${path}` },
    openGraph: { title: `${f.h1} | ${brand.full}`, description: f.summary, url: `${brand.siteUrl}${path}`, type: "website" },
  };
}

export default async function FeaturePage({ params }: Props) {
  const f = getFeature((await params).slug);
  if (!f) notFound();
  const related = features.filter((x) => x.group === f.group && x.slug !== f.slug).slice(0, 3);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Features", path: "/features" }, { name: f.name, path: `/features/${f.slug}` }];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${brand.siteUrl}${c.path}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Section theme="dark" hero>
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-400">
          <ol className="flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex gap-2">
                {i < crumbs.length - 1 ? <><Link href={c.path} className="hover:text-white hover:underline">{c.name}</Link><span aria-hidden>/</span></> : <span aria-current="page" className="text-white">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{f.group}</Eyebrow>
            <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">{f.h1}</h1>
            <p className="mt-6 max-w-[60ch] text-lg text-muted-400">{f.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/book-demo">Book a Demo</ButtonLink><ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink></div>
          </div>
          <Mockup label={`Illustrative ${brand.name} ${f.name} screen with sample data`} tiles={f.mock} />
        </div>
      </Section>

      <Section>
        <H2>What it helps you do</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {f.benefits.map(([t, d], i) => (
            <div key={t} className="rounded-lg border border-line bg-white p-6 shadow-card">
              <span aria-hidden className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-600/10 font-bold text-blue-600">{i + 1}</span>
              <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">{t}</h3>
              <p className="mt-2 text-muted-600">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section theme="alt">
        <H2>Capabilities</H2>
        <ul className="mt-8 grid list-disc gap-3 pl-5 text-muted-600 md:grid-cols-2">
          {f.capabilities.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </Section>

      <Section>
        <H2>How it works</H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {f.steps.map((s, i) => (
            <li key={s} className="rounded-lg border border-line p-6">
              <span className="mb-3 block text-sm font-semibold text-blue-600">Step {i + 1}</span>{s}
            </li>
          ))}
        </ol>
      </Section>

      <Section theme="alt">
        <H2>{f.name} questions</H2>
        <FaqList items={f.faq} />
      </Section>

      {related.length > 0 && (
        <Section>
          <H2>Related features</H2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}><Link href={`/features/${r.slug}`} className="block h-full rounded-lg border border-line p-6 hover:border-blue-600">
                <span className="font-semibold">{r.name}</span><span className="mt-2 block text-muted-600">{r.short}</span></Link></li>
            ))}
          </ul>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
