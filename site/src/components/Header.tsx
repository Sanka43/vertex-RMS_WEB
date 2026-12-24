"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import { featureGroups, resources, solutions, type NavItem } from "@/data/nav";

type PanelId = "product" | "solutions" | "resources";

function PanelLink({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <li>
      <Link href={item.href} onClick={onNavigate} className="block rounded-md p-2 hover:bg-slate-50">
        <span className="block text-sm font-semibold text-navy-950">{item.name}</span>
        {item.description && <span className="block text-sm text-muted-600">{item.description}</span>}
      </Link>
    </li>
  );
}

export default function Header() {
  const [open, setOpen] = useState<PanelId | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef<Partial<Record<PanelId, HTMLButtonElement | null>>>({});
  const headerRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const darkHero = pathname === "/" || pathname.startsWith("/features/");
  const transparent = darkHero && !scrolled && !open && !mobile;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hover = (id: PanelId | null) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(id), 150);
  };
  useEffect(() => () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); }, []);

  // Focus trap while the mobile sheet is open.
  useEffect(() => {
    if (!mobile) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !headerRef.current) return;
      const els = Array.from(headerRef.current.querySelectorAll<HTMLElement>("a[href], button, summary"))
        .filter((el) => el.offsetParent !== null);
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) { triggers.current[open]?.focus(); setOpen(null); }
      setMobile(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const close = () => { setOpen(null); setMobile(false); };
  const trigger = (id: PanelId, label: string) => (
    <button
      ref={(el) => { triggers.current[id] = el; }}
      onMouseEnter={() => hover(id)}
      type="button"
      aria-expanded={open === id}
      aria-controls={`panel-${id}`}
      onClick={() => setOpen(open === id ? null : id)}
      className="inline-flex h-11 items-center gap-1 px-3 text-sm font-medium hover:text-blue-600"
    >
      {label}
      <ChevronDown size={16} aria-hidden className={`transition-transform duration-150 ${open === id ? "rotate-180" : ""}`} />
    </button>
  );
  const panelCls = (id: PanelId) =>
    `absolute left-0 right-0 top-full mt-2 rounded-lg border border-line bg-white p-6 shadow-raised ${open === id ? "" : "hidden"}`;

  return (
    <header ref={headerRef} className={`sticky top-0 z-50 border-b transition-colors duration-200 ${transparent ? "border-transparent bg-transparent text-white" : "border-line bg-white/95 text-navy-950 backdrop-blur"}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8 lg:h-[72px]">
        <Link href="/" aria-label={`${brand.name} home`} className="text-lg font-bold tracking-tight">
          {brand.full}
        </Link>

        <nav ref={navRef} aria-label="Main" onMouseLeave={() => hover(null)} className="relative hidden flex-1 justify-center text-navy-950 lg:flex">
          <ul className={`flex items-center ${transparent ? "text-white" : ""}`}>
            <li>{trigger("product", "Product")}</li>
            <li>{trigger("solutions", "Solutions")}</li>
            <li onMouseEnter={() => hover(null)}><Link href="/pricing" className="inline-flex h-11 items-center px-3 text-sm font-medium hover:text-blue-600">Pricing</Link></li>
            <li>{trigger("resources", "Resources")}</li>
            <li><Link href="/about" className="inline-flex h-11 items-center px-3 text-sm font-medium hover:text-blue-600">About</Link></li>
          </ul>

          <div id="panel-product" onMouseEnter={() => hover("product")} className={`${panelCls("product")} w-[min(1100px,calc(100vw-64px))] -translate-x-1/2 left-1/2 right-auto`}>
            <div className="grid grid-cols-[1fr_1fr_1fr_200px] gap-6">
              {featureGroups.map((g) => (
                <div key={g.title}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">{g.title}</p>
                  <ul>{g.items.map((i) => <PanelLink key={i.href} item={i} onNavigate={close} />)}</ul>
                </div>
              ))}
              <aside className="rounded-md bg-slate-50 p-4 text-sm">
                <Link href="/features" onClick={close} className="block font-semibold text-blue-600 hover:underline">All features →</Link>
                <Link href="/deployment" onClick={close} className="mt-3 block font-semibold text-blue-600 hover:underline">Deployment: Cloud or Self-hosted →</Link>
              </aside>
            </div>
          </div>
          <div id="panel-solutions" onMouseEnter={() => hover("solutions")} className={`${panelCls("solutions")} mx-auto max-w-md`}>
            <ul className="grid grid-cols-2 gap-1">{solutions.map((i) => <PanelLink key={i.href} item={i} onNavigate={close} />)}</ul>
          </div>
          <div id="panel-resources" onMouseEnter={() => hover("resources")} className={`${panelCls("resources")} mx-auto max-w-xs`}>
            <ul>{resources.map((i) => <PanelLink key={i.href} item={i} onNavigate={close} />)}</ul>
          </div>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="px-3 text-sm font-medium hover:underline">Login</Link>
          <Link href="/book-demo" className="inline-flex h-9 items-center rounded-md bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700">Book a Demo</Link>
        </div>

        <button type="button" className="inline-flex h-11 w-11 items-center justify-center lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)}>
          {mobile ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </div>

      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-16 flex flex-col bg-white lg:hidden ${mobile ? "" : "hidden"}`}>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <details className="border-b border-line py-2">
            <summary className="flex h-11 cursor-pointer items-center font-semibold">Product</summary>
            {featureGroups.map((g) => (
              <div key={g.title} className="mt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">{g.title}</p>
                <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href} onClick={close} className="flex min-h-11 items-center">{i.name}</Link></li>)}</ul>
              </div>
            ))}
            <Link href="/features" onClick={close} className="flex min-h-11 items-center font-semibold text-blue-600">All features →</Link>
          </details>
          <details className="border-b border-line py-2">
            <summary className="flex h-11 cursor-pointer items-center font-semibold">Solutions</summary>
            <ul>{solutions.map((i) => <li key={i.href}><Link href={i.href} onClick={close} className="flex min-h-11 items-center">{i.name}</Link></li>)}</ul>
          </details>
          <Link href="/pricing" onClick={close} className="flex h-14 items-center border-b border-line font-semibold">Pricing</Link>
          <details className="border-b border-line py-2">
            <summary className="flex h-11 cursor-pointer items-center font-semibold">Resources</summary>
            <ul>{resources.map((i) => <li key={i.href}><Link href={i.href} onClick={close} className="flex min-h-11 items-center">{i.name}</Link></li>)}</ul>
          </details>
          <Link href="/about" onClick={close} className="flex h-14 items-center border-b border-line font-semibold">About</Link>
        </nav>
        <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
          <Link href="/login" onClick={close} className="inline-flex h-11 items-center justify-center rounded-md border border-line font-semibold">Login</Link>
          <Link href="/book-demo" onClick={close} className="inline-flex h-11 items-center justify-center rounded-md bg-blue-600 font-semibold text-white">Book a Demo</Link>
        </div>
      </div>
    </header>
  );
}
