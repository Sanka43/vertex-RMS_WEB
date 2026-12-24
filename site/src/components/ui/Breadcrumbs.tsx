import Link from "next/link";
import { brand } from "@/config/brand";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD. */
export function Breadcrumbs({ crumbs, dark = false }: { crumbs: Crumb[]; dark?: boolean }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${brand.siteUrl}${c.path}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className={`mb-8 text-sm ${dark ? "text-muted-400" : "text-muted-600"}`}>
        <ol className="flex flex-wrap gap-2">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex gap-2">
              {i < crumbs.length - 1
                ? <><Link href={c.path} className={`hover:underline ${dark ? "hover:text-white" : "text-blue-600"}`}>{c.name}</Link><span aria-hidden>/</span></>
                : <span aria-current="page" className={dark ? "text-white" : "text-[var(--ink)]"}>{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export const pageMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: `${brand.siteUrl}${path}` },
  openGraph: { title: `${title} | ${brand.full}`, description, url: `${brand.siteUrl}${path}`, type: "website" as const },
});
