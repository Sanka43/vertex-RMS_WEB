import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { solutions } from "@/data/solutions";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { CtaBand, Section } from "@/components/ui/Section";

const description = `${brand.name} solutions for restaurants, cafés, hotels, food chains, cloud kitchens and fast food.`;
export const metadata: Metadata = pageMeta("Solutions by business type", description, "/solutions");

export default function SolutionsPage() {
  return (
    <>
      <Section>
        <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }]} />
        <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">{brand.name} for every kind of food business</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-600">{brand.name} is one restaurant management app. Each business type uses a different mix of its POS, tables, kitchen display and stock modules.</p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className="block h-full rounded-lg border border-line bg-white p-6 shadow-card hover:border-blue-600">
                <h2 className="text-xl font-semibold">{s.name}</h2>
                <p className="mt-2 text-muted-600">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
