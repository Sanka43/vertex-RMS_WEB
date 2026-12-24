import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";

export type LegalSection = { h: string; p: string[] };

/** Legal page shell. Draft text only; details needing Sanka's input are tracked in docs/LEGAL_TODO.md. */
export function LegalPage({ title, path, intro, sections }: { title: string; path: string; intro: string; sections: LegalSection[] }) {
  return (
    <Section>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: title, path }]} />
      <article className="max-w-[72ch]">
        <h1 className="text-[36px] font-bold leading-[1.1] tracking-[-0.025em] lg:text-[48px]">{title}</h1>
        <p className="mt-6 text-lg text-muted-600">{intro}</p>
        {sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-2xl font-semibold">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-3 text-muted-600">{t}</p>)}
          </section>
        ))}
      </article>
    </Section>
  );
}
