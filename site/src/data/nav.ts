export type NavItem = { name: string; href: string; description?: string };
export type NavGroup = { title: string; items: NavItem[] };

import { featureGroupOrder, features } from "./features";

export const featureGroups: NavGroup[] = featureGroupOrder.map((title) => ({
  title,
  items: features.filter((x) => x.group === title).map((x) => ({ name: x.name, href: `/features/${x.slug}`, description: x.short })),
}));

const s = (slug: string, name: string): NavItem => ({ name, href: `/solutions/${slug}` });
export const solutions: NavItem[] = [
  s("restaurants", "Restaurants"), s("cafes", "Cafés"), s("hotels", "Hotels"),
  s("food-chains", "Food chains"), s("cloud-kitchens", "Cloud kitchens"), s("fast-food", "Fast food"),
];

export const resources: NavItem[] = [
  { name: "Blog", href: "/blog" }, { name: "Help center", href: "/help-center" },
  { name: "FAQs", href: "/faqs" }, { name: "Documentation", href: "/documentation" }, { name: "Status", href: "/status" },
];

export const company: NavItem[] = [
  { name: "About", href: "/about" }, { name: "Contact", href: "/contact" },
  { name: "Book a demo", href: "/book-demo" }, { name: "Deployment", href: "/deployment" },
];

export const legal: NavItem[] = [
  { name: "Privacy", href: "/privacy-policy" }, { name: "Terms", href: "/terms" },
  { name: "Cookies", href: "/cookie-policy" }, { name: "Refund", href: "/refund-policy" },
];
