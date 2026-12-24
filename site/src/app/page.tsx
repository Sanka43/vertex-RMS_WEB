import { brand } from "@/config/brand";

export default function Home() {
  return (
    <section data-theme="dark" className="bg-navy-950 text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-8 lg:py-32">
        <h1 className="max-w-[22ch] text-[40px] font-bold leading-[44px] tracking-[-0.025em] lg:text-[64px] lg:leading-[68px]">
          {brand.name}: restaurant management for POS, orders, kitchen and tables
        </h1>
        <p className="mt-6 max-w-[68ch] text-lg text-muted-400">Placeholder homepage. Sections arrive in Phase 3.</p>
      </div>
    </section>
  );
}
