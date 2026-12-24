import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { features, featureGroupOrder } from "@/data/features";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { CtaBand, H2, Section } from "@/components/ui/Section";

const description = `All ${features.length} ${brand.name} features for front of house, kitchen and stock, and business: POS, orders, kitchen display, inventory, reports and more.`;
export const metadata: Metadata = pageMeta("All features", description, "/features");

export default function FeaturesIndex() {
  return (
    <>
      <Section theme="dark" hero>
        <Breadcrumbs dark crumbs={[{ name: "Home", path: "/" }, { name: "Features", path: "/features" }]} />
        <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">All {brand.name} features</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-400">{brand.name} covers the whole restaurant in one app: {features.length} features across front of house, kitchen and stock, and the business side. Every feature is included on both Cloud and Self-hosted.</p>
      </Section>
      {featureGroupOrder.map((g, gi) => (
        <Section key={g} theme={gi % 2 ? "alt" : "light"}>
          <H2>{g}</H2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.filter((f) => f.group === g).map((f) => (
              <li key={f.slug}>
                <Link href={`/features/${f.slug}`} className="block h-full rounded-lg border border-line bg-white p-6 shadow-card hover:border-blue-600">
                  <span className="text-lg font-semibold">{f.name}</span>
                  <span className="mt-2 block text-muted-600">{f.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <CtaBand />
    </>
  );
}
