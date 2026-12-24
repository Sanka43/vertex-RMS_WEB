/** Offers config (plan §2 decisions 1, 6, 8, 9, 10). No prices until Sanka supplies them. */
export const PRICE_PLACEHOLDER = "Contact for pricing";

export type CloudPlan = {
  id: string;
  name: string;
  price: { monthly: string | null; yearly: string | null };
  cta: { label: string; href: string };
};

const cloudPlans: CloudPlan[] = [
  { id: "starter", name: "Starter", price: { monthly: null, yearly: null }, cta: { label: "Start free trial", href: "/register" } },
  { id: "professional", name: "Professional", price: { monthly: null, yearly: null }, cta: { label: "Start free trial", href: "/register" } },
  { id: "business", name: "Business", price: { monthly: null, yearly: null }, cta: { label: "Start free trial", href: "/register" } },
  { id: "enterprise", name: "Enterprise", price: { monthly: null, yearly: null }, cta: { label: "Talk to sales", href: "/contact" } },
];

/** Cloud plan comparison rows. true = included; string = text value. Only facts already in this file; limits are TBD until Sanka confirms. */
export type CompareCell = boolean | string;
export const cloudComparison: { group: string; rows: { label: string; values: Record<string, CompareCell> }[] }[] = [
  {
    group: "Billing",
    rows: [
      { label: "Monthly or yearly billing", values: { starter: true, professional: true, business: true, enterprise: true } },
      { label: "Free trial", values: { starter: true, professional: true, business: true, enterprise: "Contact us" } },
    ],
  },
  {
    group: "Hosting and support",
    rows: [
      { label: "Hosted and managed by us", values: { starter: true, professional: true, business: true, enterprise: true } },
      { label: "Automatic backups", values: { starter: true, professional: true, business: true, enterprise: true } },
      { label: "Email and phone support", values: { starter: true, professional: true, business: true, enterprise: true } },
    ],
  },
  {
    group: "Limits",
    rows: [
      { label: "Branches", values: { starter: "Contact us", professional: "Contact us", business: "Contact us", enterprise: "Contact us" } },
      { label: "Users", values: { starter: "Contact us", professional: "Contact us", business: "Contact us", enterprise: "Contact us" } },
    ],
  },
];

export const offers = {
  deployment: { cloud: true, selfHosted: true },
  /** Cloud and Self-hosted are separate purchases; migration between them is not offered. */
  switchingAllowed: false,
  cloud: {
    billing: ["monthly", "yearly"] as const,
    freeTrial: true,
    plans: cloudPlans,
    /** Middle Cloud plan (decision 8). */
    mostPopular: "professional",
    hosting: "Hosted and managed by us on a managed cloud platform.",
    backups: "Automatic backups, run by our team.",
    support: "Email and phone support on all plans; higher plans get priority support.",
  },
  selfHosted: {
    licence: "One-time licence",
    price: null as string | null,
    installation: "Our team sets up the hardware and does the full installation on your VPS.",
    support: "3 months of support included.",
    updates: "Updates after the support period are paid, on request.",
    cta: { label: "Request a quote", href: "/request-quote" },
  },
} as const;

export const priceLabel = (p: string | null) => p ?? PRICE_PLACEHOLDER;
