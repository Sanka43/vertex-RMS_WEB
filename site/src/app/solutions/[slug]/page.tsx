import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/config/brand";
import { getFeature } from "@/data/features";
import { getSolution, solutions } from "@/data/solutions";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { ButtonLink, CtaBand, Eyebrow, FaqList, H2, Section } from "@/components/ui/Section";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? pageMeta(s.h1, s.summary, `/solutions/${s.slug}`) : {};
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const modules = s.modules.flatMap((m) => { const f = getFeature(m); return f ? [f] : []; });

  return (
    <>
      <Section theme="dark" hero>
        <Breadcrumbs dark crumbs={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: s.name, path: `/solutions/${s.slug}` }]} />
        <Eyebrow>{s.name}</Eyebrow>
        <h1 className="max-w-[24ch] text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">{s.h1}</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-400">{s.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/book-demo">Book a Demo</ButtonLink><ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink></div>
      </Section>

      <Section>
        <H2>Common challenges</H2>
        <ul className="mt-8 grid list-disc gap-3 pl-5 text-muted-600 md:grid-cols-2">{s.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
      </Section>

      <Section theme="alt">
        <H2>How {brand.name} helps</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {s.helps.map(([t, d]) => (
            <div key={t} className="rounded-lg border border-line bg-white p-6 shadow-card"><h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">{t}</h3><p className="mt-2 text-muted-600">{d}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <H2>Modules used</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((f) => (
            <li key={f.slug}><Link href={`/features/${f.slug}`} className="block h-full rounded-lg border border-line p-5 hover:border-blue-600"><span className="font-semibold">{f.name}</span><span className="mt-1 block text-sm text-muted-600">{f.short}</span></Link></li>
          ))}
        </ul>
      </Section>

      <Section theme="alt">
        <H2>Benefits</H2>
        <ul className="mt-8 grid list-disc gap-3 pl-5 text-muted-600 md:grid-cols-3">{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
      </Section>

      <Section>
        <H2>{s.name} questions</H2>
        <FaqList items={s.faq} />
      </Section>

      <CtaBand />
    </>
  );
}
