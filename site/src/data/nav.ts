export type NavItem = { name: string; href: string; description?: string };
export type NavGroup = { title: string; items: NavItem[] };

const f = (slug: string, name: string, description: string): NavItem => ({ name, href: `/features/${slug}`, description });

export const featureGroups: NavGroup[] = [
  {
    title: "Front of house",
    items: [
      f("restaurant-pos", "Restaurant POS", "Fast billing for dine-in and takeaway"),
      f("order-management", "Order management", "Every order in one place"),
      f("table-management", "Table management", "Floor plan and table status"),
      f("qr-ordering", "QR ordering", "Guests order from their table"),
      f("self-service-kiosk", "Self-service kiosk", "Order and pay at a kiosk"),
      f("offline-pos", "Offline POS", "Keep selling without internet"),
    ],
  },
  {
    title: "Kitchen & stock",
    items: [
      f("kitchen-display", "Kitchen display", "Tickets on screen in the kitchen"),
      f("inventory-management", "Inventory", "Track stock and ingredients"),
      f("expense-management", "Expenses", "Record and review costs"),
      f("delivery-management", "Delivery", "Manage delivery orders"),
    ],
  },
  {
    title: "Business",
    items: [
      f("multi-branch", "Multi-branch", "Run every branch from one account"),
      f("employee-management", "Employees", "Staff roles and access"),
      f("customer-management", "Customers", "Guest profiles and history"),
      f("loyalty-rewards", "Loyalty & rewards", "Reward returning guests"),
      f("analytics", "Analytics", "Sales and operations reports"),
      f("ai-analytics", "AI analytics", "Insights from your data"),
      f("accounting-integration", "Accounting", "Connect your accounting"),
      f("hotel-integration", "Hotel integration", "Link restaurant and rooms"),
    ],
  },
];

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
