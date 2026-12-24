import Link from "next/link";
import { brand } from "@/config/brand";
import { features, getFeature } from "@/data/features";
import { solutions } from "@/data/nav";
import { ButtonLink, CtaBand, Eyebrow, FaqList, H2, Mockup, Section } from "@/components/ui/Section";

const highlight = ["restaurant-pos", "order-management", "kitchen-display", "qr-ordering", "table-management", "multi-branch"];
const spotlights = ["restaurant-pos", "kitchen-display", "qr-ordering"];
const faq = [
  { q: `What is ${brand.name}?`, a: `${brand.name} is a restaurant management system that brings POS, orders, tables, kitchen display, QR ordering, inventory and reports into one app.` },
  { q: "Cloud or Self-hosted: what is the difference?", a: "On Cloud we host and run DineOS for you on a monthly or yearly plan with a free trial. Self-hosted is a one-time licence: our team sets up the hardware and installs DineOS on your server, with 3 months of support." },
  { q: "Can I try it first?", a: "Yes. Cloud plans start with a free trial, and you can book a demo for either offer." },
];

export default function Home() {
  return (
    <>
      <Section theme="dark" hero home>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Restaurant management system</Eyebrow>
            <h1 className="text-[40px] font-bold leading-[1.08] tracking-[-0.025em] lg:text-[64px]">Your Restaurant. One Intelligent System.</h1>
            <p className="mt-6 max-w-[56ch] text-lg text-muted-400">POS, orders, tables, kitchen display, QR ordering and reports in one platform. Run it in our cloud or on your own server.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/book-demo">Book a Demo</ButtonLink><ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink></div>
          </div>
          <Mockup label="Illustrative DineOS dashboard with floor plan and open orders, sample data" tiles={["Floor 1 · Tables T1–T12 (sample)", "Open orders · sample list", "Kitchen queue · sample tickets", "Bill · Chicken kottu ×2 · Iced coffee ×1"]} />
        </div>
      </Section>

      <Section>
        <Eyebrow>Why {brand.name}</Eyebrow>
        <H2>Front of house, kitchen and back office in one place</H2>
        <p className="mt-4 max-w-[68ch] text-lg text-muted-600">{brand.name} connects the till, the kitchen and the office. An order taken at the POS or a table QR code reaches the right kitchen station, updates stock when it is paid and shows up in your reports.</p>
      </Section>

      <Section theme="alt">
        <Eyebrow>Features</Eyebrow>
        <H2>Everything a restaurant runs on</H2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlight.map((s) => getFeature(s)!).map((f) => (
            <li key={f.slug} className="relative rounded-lg border border-line bg-white p-6 shadow-card">
              <h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">{f.name}</h3>
              <p className="mt-2 text-muted-600">{f.short}.</p>
              <Link href={`/features/${f.slug}`} className="mt-4 inline-block font-semibold text-blue-600 after:absolute after:inset-0 hover:underline">Explore {f.name}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href="/features" className="font-semibold text-blue-600 hover:underline">See all {features.length} features →</Link></p>
      </Section>

      {spotlights.map((s, i) => {
        const f = getFeature(s)!;
        const dark = i % 2 === 0;
        return (
          <Section key={s} theme={dark ? "dark" : "light"}>
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Eyebrow>{f.name}</Eyebrow>
                <H2>{f.h1}</H2>
                <p className={`mt-4 max-w-[56ch] text-lg ${dark ? "text-muted-400" : "text-muted-600"}`}>{f.summary}</p>
                <Link href={`/features/${f.slug}`} className="mt-6 inline-block font-semibold text-[var(--accent)] hover:underline">Explore {f.name} →</Link>
              </div>
              <Mockup label={`Illustrative ${brand.name} ${f.name} screen with sample data`} tiles={f.mock} />
            </div>
          </Section>
        );
      })}

      <Section theme="alt">
        <Eyebrow>How it works</Eyebrow>
        <H2>From setup to first order in four steps</H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["Book a demo", "Choose Cloud or Self-hosted", "Set up menu and tables", "Start taking orders"].map((t, i) => (
            <li key={t} className="rounded-lg border border-line bg-white p-6"><span className="mb-3 block text-sm font-semibold text-blue-600">Step {i + 1}</span><span className="font-semibold">{t}</span></li>
          ))}
        </ol>
      </Section>

      <Section>
        <Eyebrow>Deployment</Eyebrow>
        <H2>Cloud or Self-hosted, same features</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line p-6"><h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Cloud</h3><p className="mt-2 text-muted-600">We host and run it. Monthly or yearly plans with a free trial.</p></div>
          <div className="rounded-lg border border-line p-6"><h3 className="text-xl font-bold leading-7 lg:text-2xl lg:leading-8">Self-hosted</h3><p className="mt-2 text-muted-600">One-time licence. Our team sets up the hardware and installs it on your server, with 3 months of support.</p></div>
        </div>
        <p className="mt-6"><Link href="/deployment" className="font-semibold text-blue-600 hover:underline">Compare deployment options →</Link></p>
      </Section>

      <Section theme="alt">
        <Eyebrow>Solutions</Eyebrow>
        <H2>Built for how you serve</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => <li key={s.href}><Link href={s.href} className="block rounded-lg border border-line bg-white p-5 font-semibold hover:border-blue-600">{s.name}</Link></li>)}
        </ul>
      </Section>

      <Section>
        <H2>Frequently asked questions</H2>
        <FaqList items={faq} />
      </Section>
      <CtaBand />
    </>
  );
}
