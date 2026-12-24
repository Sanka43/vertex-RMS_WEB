import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { Breadcrumbs, pageMeta } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { LeadForm, type Field } from "@/components/forms/LeadForm";

const description = `Contact ${brand.full} about the restaurant management system, Cloud or Self-hosted.`;
export const metadata: Metadata = pageMeta(`Contact ${brand.name}`, description, "/contact");

const fields: Field[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "subject", label: "Subject", required: true },
  { name: "message", label: "Message", type: "textarea", required: true },
];

export default function ContactPage() {
  const c = brand.contact;
  return (
    <Section>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <h1 className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] lg:text-[48px] lg:leading-[54px]">Contact {brand.name}</h1>
      <p className="mt-6 max-w-[64ch] text-lg text-muted-600">Ask about features, Cloud or Self-hosted, or pricing. To see the app, book a demo instead.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <LeadForm kind="contact" fields={fields} />
        <dl className="space-y-4 text-muted-600">
          <div><dt className="font-semibold text-[var(--ink)]">Email</dt><dd>{c.email}</dd></div>
          <div><dt className="font-semibold text-[var(--ink)]">Phone</dt><dd>{c.phone}</dd></div>
          <div><dt className="font-semibold text-[var(--ink)]">Address</dt><dd>{c.address}</dd></div>
        </dl>
      </div>
    </Section>
  );
}
