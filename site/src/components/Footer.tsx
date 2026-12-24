import Link from "next/link";
import { brand } from "@/config/brand";
import { company, featureGroups, legal, resources, solutions, type NavItem } from "@/data/nav";

function Col({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-white hover:underline">{i.name}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = brand.copyrightYear;
  return (
    <footer data-theme="dark" className="bg-navy-950 text-muted-400">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="text-lg font-bold text-white">{brand.full}</p>
            <p className="mt-2 text-sm">{brand.tagline}</p>
            <address className="mt-4 text-sm not-italic">
              Email: {brand.contact.email}<br />Phone: {brand.contact.phone}
            </address>
          </div>
          <Col title="Product" items={featureGroups.flatMap((g) => g.items)} />
          <Col title="Solutions" items={solutions} />
          <Col title="Resources" items={resources} />
          <Col title="Company" items={company} />
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark pt-6 text-sm sm:flex-row sm:justify-between">
          <p>© {year} {brand.company}</p>
          <ul className="flex flex-wrap gap-4">
            {legal.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-white hover:underline">{i.name}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
