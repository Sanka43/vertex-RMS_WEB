/**
 * Solution page content (plan §5, §7). Claims limited to Shipped/Partial rows in docs/FEATURE_STATUS.md.
 * No stats, prices, testimonials, customer names or AI claims. Benefits carry no numbers.
 */
import type { Faq } from "./features";

export type Solution = {
  slug: string;
  name: string;
  h1: string;
  summary: string; // answer-first
  challenges: string[];
  helps: [string, string][];
  modules: string[]; // feature slugs, shipped/partial only
  benefits: string[];
  faq: Faq[];
};

const deployFaq: Faq = {
  q: "Can we run it on Cloud or on our own server?",
  a: "Both. Cloud is a monthly or yearly subscription with a free trial. Self-hosted is a one-time licence installed on your own VPS, with three months of support included.",
};

export const solutions: Solution[] = [
  {
    slug: "restaurants", name: "Restaurants",
    h1: "Restaurant management software for dine-in service",
    summary: "DineOS gives full-service restaurants one app for the POS, table floor plan, kitchen display and stock, so orders move from table to kitchen to bill without paper.",
    challenges: ["Paper tickets get lost between floor and kitchen", "Hosts cannot see which tables are free", "Splitting bills at busy times slows the till", "Stock levels are guessed at closing"],
    helps: [["Floor plan and tables", "Seat guests on a visual plan, assign waiters and move or merge tables."], ["Orders straight to the kitchen", "Tickets reach the right station on the kitchen display."], ["Bills that fit the table", "Split bills and split payments at the POS."]],
    modules: ["restaurant-pos", "table-management", "kitchen-display", "order-management", "inventory-management", "qr-ordering"],
    benefits: ["Less shouting between floor and kitchen", "Waiters know their tables", "Cleaner cash-up at the end of each shift"],
    faq: [{ q: "Can guests order from the table?", a: "Yes. Each table can have a QR code that opens the menu, and orders appear with POS orders." }, { q: "Does it handle more than one floor?", a: "Yes. Create several floors, each with its own tables." }, deployFaq],
  },
  {
    slug: "cafes", name: "Cafés",
    h1: "Café POS for fast counter and table service",
    summary: "DineOS helps cafés take counter, takeaway and table orders on one POS, send drinks and food to the right station and keep stock of key items.",
    challenges: ["Queues at the counter at peak times", "Drinks and food made at different stations", "Running out of milk or beans mid-shift", "Internet drops during service"],
    helps: [["Quick counter orders", "Dine-in, takeaway and pickup orders from one screen."], ["Station tickets", "The kitchen display can split tickets by station, such as bar and kitchen."], ["Keep selling offline", "Cash sales keep going when the internet drops, then sync."]],
    modules: ["restaurant-pos", "kitchen-display", "offline-pos", "inventory-management", "qr-ordering"],
    benefits: ["Shorter waits at the counter", "Baristas see only their drinks", "Low-stock flags before items run out"],
    faq: [{ q: "Does offline mode take card payments?", a: "No. Offline mode keeps cash sales going and syncs them when the connection returns." }, { q: "Can customers order from their seat?", a: "Yes, with table QR ordering." }, deployFaq],
  },
  {
    slug: "hotels", name: "Hotels",
    h1: "Restaurant POS for hotel restaurants and bars",
    summary: "DineOS runs the restaurant and bar side of a hotel: POS, tables, kitchen display and stock. Links to hotel room systems are not available yet.",
    challenges: ["Several outlets such as restaurant, bar and café", "Different menus and prices per outlet", "Staff who should only see their outlet"],
    helps: [["One business, several outlets", "Set up each outlet as a branch with its own menu and prices."], ["Permissions by branch", "Staff accounts can be limited to the outlets they work in."], ["Kitchen and bar tickets", "Each station sees its own tickets."]],
    modules: ["restaurant-pos", "multi-branch", "table-management", "kitchen-display", "employee-management"],
    benefits: ["Each outlet runs on its own menu", "Staff see only what they need", "One system for all food and drink outlets"],
    faq: [{ q: "Can bills be charged to a guest room?", a: "Not yet. Hotel system integration is coming soon." }, { q: "Can each outlet have its own prices?", a: "Yes. Branch-level menus and prices are supported." }, deployFaq],
  },
  {
    slug: "food-chains", name: "Food chains",
    h1: "Restaurant software for food chains with several branches",
    summary: "DineOS lets a food chain run several branches under one business, with branch menus, prices and staff permissions, on the same POS and kitchen setup.",
    challenges: ["Each branch set up differently", "Menu and price changes are hard to roll out", "Head office access mixed with branch staff"],
    helps: [["Branches under one business", "Add branches and manage them from one account."], ["Branch menus and prices", "Keep a shared setup and change prices where a branch needs it."], ["Roles and branch scope", "Give managers and staff access only to their branches."]],
    modules: ["multi-branch", "restaurant-pos", "kitchen-display", "employee-management", "analytics"],
    benefits: ["The same way of working in every branch", "Clear access for head office and branch staff", "Sales reports per branch with CSV export"],
    faq: [{ q: "Is there a combined report for all branches?", a: "Consolidated multi-branch reports are coming soon. Sales reports are available today." }, { q: "Can a manager cover two branches?", a: "Yes. Permissions can include more than one branch." }, deployFaq],
  },
  {
    slug: "cloud-kitchens", name: "Cloud kitchens",
    h1: "Kitchen display and order software for cloud kitchens",
    summary: "DineOS helps cloud kitchens run pickup orders through a live kitchen display with stations, priorities and prep-time tracking.",
    challenges: ["Many orders and no dining room", "Tickets need clear priority", "Knowing which orders are running late"],
    helps: [["Live kitchen display", "Tickets by station, with hold, recall and priority."], ["Prep-time tracking", "See prep times and get alerts when orders are delayed."], ["Pickup orders", "Take pickup orders at the POS and mark them ready."]],
    modules: ["kitchen-display", "order-management", "restaurant-pos", "inventory-management"],
    benefits: ["A calmer kitchen at peak times", "Late orders are visible early", "Stock deducted as orders are paid"],
    faq: [{ q: "Does it connect to delivery apps?", a: "Not yet. Delivery management and delivery app links are coming soon." }, { q: "Can tickets be split by station?", a: "Yes. Each station sees its own tickets." }, deployFaq],
  },
  {
    slug: "fast-food", name: "Fast food",
    h1: "Fast food POS for quick service",
    summary: "DineOS gives quick-service outlets a fast POS for takeaway and pickup orders, a kitchen display with ready notices and offline cash sales.",
    challenges: ["Long queues at the till", "Customers asking if their order is ready", "Promotions entered by hand", "Sales lost when the internet drops"],
    helps: [["Fast order entry", "Takeaway and pickup orders with promotions at the POS."], ["Ready notices", "The kitchen marks orders ready and front of house is told."], ["Offline cash sales", "Keep selling for cash when the connection drops."]],
    modules: ["restaurant-pos", "kitchen-display", "order-management", "offline-pos"],
    benefits: ["Quicker service at the counter", "Fewer questions about order status", "Shift cash-up for every cashier"],
    faq: [{ q: "Is there a self-service kiosk?", a: "Not yet. A self-service kiosk is coming soon." }, { q: "Can we run promotions?", a: "Yes. Promotions can be applied at the POS." }, deployFaq],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
