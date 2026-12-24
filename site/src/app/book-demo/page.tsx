import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { solutions } from "@/data/solutions";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { LeadForm, type Field } from "@/components/forms/LeadForm";

const description = `Book a demo of ${brand.full}: POS, orders, kitchen display, tables and stock, on Cloud or Self-hosted.`;
export const metadata: Metadata = pageMeta(`Book a ${brand.name} demo`, description, "/book-demo");

const fields: Field[] = [
  { name: "restaurant", label: "Restaurant name", required: true, autoComplete: "organization" },
  { name: "contact", label: "Contact person", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
  { name: "type", label: "Business type", type: "select", required: true, options: [...solutions.map((s) => s.name), "Other"] },
  { name: "branches", label: "Number of branches", type: "number", required: true },
  { name: "date", label: "Preferred date", type: "date" },
  { name: "message", label: "Message", type: "textarea" },
];

export default function DemoPage() {
  return (
    <Section>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Book a demo", path: "/book-demo" }]} />
      <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">Book a {brand.name} demo</h1>
      <p className="mt-6 max-w-[64ch] text-lg text-muted-600">Tell us about your business and we will show you {brand.name} for your setup, on Cloud or Self-hosted.</p>
      <div className="mt-10 max-w-3xl"><LeadForm kind="demo" fields={fields} /></div>
    </Section>
  );
}
