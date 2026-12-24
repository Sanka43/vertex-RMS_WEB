/**
 * Feature page content. Site is written as if RMS is finalised (plan decision 2026-12-24).
 * Every claim must be re-checked against final RMS before launch (docs/FEATURE_STATUS.md).
 * No stats, prices, testimonials, country or currency.
 */
export type FeatureGroup = "Front of house" | "Kitchen & stock" | "Business";
export type Faq = { q: string; a: string };
export type Feature = {
  slug: string;
  name: string;
  group: FeatureGroup;
  short: string; // nav + cards
  h1: string;
  summary: string; // answer-first hero line
  benefits: [string, string][];
  capabilities: string[];
  steps: string[];
  mock: string[]; // illustrative tiles, sample data only
  faq: Faq[];
};

const deployFaq: Faq = {
  q: "Is it available on Cloud and Self-hosted?",
  a: "Yes. Every feature is part of the same app on both offers. On Cloud we run it for you; on Self-hosted our team installs it on your server.",
};

export const features: Feature[] = [
  {
    slug: "restaurant-pos", name: "Restaurant POS", group: "Front of house", short: "Fast billing for dine-in and takeaway",
    h1: "Restaurant POS for dine-in, takeaway and pickup",
    summary: "The DineOS POS lets cashiers and waiters take orders, split bills and accept payments for dine-in, takeaway and pickup from one screen.",
    benefits: [["Bill faster", "Menu grid, modifiers and bill panel on one screen."], ["Handle every payment", "Split a bill across people or payment methods and issue refunds."], ["Close the day cleanly", "Cashier shifts with cash in, cash out and cash-up."]],
    capabilities: ["Dine-in, takeaway and pickup orders", "Split bills and split payments", "Refunds and printed receipts", "Hold and resume orders", "Cashier shifts and cash-up", "Promotions applied at checkout"],
    steps: ["Open a table or new order", "Add items and modifiers", "Send to the kitchen", "Take payment and print the receipt"],
    mock: ["Menu grid · sample items", "Bill · Chicken kottu ×2 · Iced coffee ×1", "Pay · Split · Hold"],
    faq: [{ q: "Can one bill be paid in several ways?", a: "Yes. A bill can be split by item or amount and paid with more than one payment method." }, { q: "Does the POS handle refunds?", a: "Yes. Authorised staff can refund a paid bill, and the refund is recorded in reports." }, deployFaq],
  },
  {
    slug: "order-management", name: "Order management", group: "Front of house", short: "Every order in one place",
    h1: "Order management for every channel",
    summary: "DineOS keeps every order from the POS and QR tables in one list, so staff can track, move and finish orders without paper.",
    benefits: [["One order list", "POS and QR orders appear together with their status."], ["Fix mistakes fast", "Transfer, merge or move items between orders."], ["Know when food is ready", "Front of house sees a ready list from the kitchen."]],
    capabilities: ["Create, hold and resume orders", "Transfer orders between tables", "Merge orders and move items", "Live order status", "Ready notifications to front of house", "Delivery orders in the same list"],
    steps: ["Order placed at POS or QR", "Kitchen prepares it", "Ready notice reaches staff", "Order served and closed"],
    mock: ["Open orders · sample list", "T4 · Preparing", "T7 · Ready"],
    faq: [{ q: "Can I move items from one order to another?", a: "Yes. Staff can move items, transfer an order to another table or merge orders." }, { q: "Do QR orders appear with POS orders?", a: "Yes. Orders from table QR codes appear in the same list as POS orders." }, deployFaq],
  },
  {
    slug: "table-management", name: "Table management", group: "Front of house", short: "Floor plan and table status",
    h1: "Table management with a visual floor plan",
    summary: "DineOS shows each floor and table on a visual plan so hosts and waiters see which tables are free, seated or waiting.",
    benefits: [["See the room", "A floor plan editor that matches your layout."], ["Share the work", "Assign tables to waiters."], ["Respond to guests", "Waiter calls and bill requests reach staff."]],
    capabilities: ["Floors and tables", "Visual floor plan editor", "Table status", "Waiter assignment", "Table transfer and merge", "Waiter call and bill request"],
    steps: ["Draw your floors and tables", "Assign waiters", "Seat guests and open orders", "Clear the table after payment"],
    mock: ["Floor 1 · Tables T1–T12 (sample)", "T3 · Seated", "T8 · Bill requested"],
    faq: [{ q: "Can I set up more than one floor?", a: "Yes. Create several floors, each with its own tables on the plan." }, { q: "Can tables be merged for a large group?", a: "Yes. Tables can be merged and orders transferred between them." }, deployFaq],
  },
  {
    slug: "qr-ordering", name: "QR ordering", group: "Front of house", short: "Guests order from their table",
    h1: "QR ordering from the table",
    summary: "Guests scan a secure QR code at their table, browse the menu and place an order without an app or login.",
    benefits: [["No app to install", "The menu opens in the phone's browser."], ["Stay in control", "Choose whether staff approve QR orders first."], ["Guests can follow along", "Order tracking shows progress after ordering."]],
    capabilities: ["Secure per-table QR codes", "Public menu and cart", "Optional staff approval", "Order tracking for guests", "Call waiter and request bill", "Rate limiting against misuse"],
    steps: ["Guest scans the table QR", "Browses the menu and orders", "Kitchen receives the ticket", "Guest pays at the counter or table"],
    mock: ["Menu · sample items", "Cart · 2 items", "Order status · Preparing"],
    faq: [{ q: "Do guests need an app?", a: "No. The QR code opens the menu in the phone's browser." }, { q: "Can staff check an order before it goes to the kitchen?", a: "Yes. You can turn on staff approval for QR orders." }, deployFaq],
  },
  {
    slug: "self-service-kiosk", name: "Self-service kiosk", group: "Front of house", short: "Order and pay at a kiosk",
    h1: "Self-service kiosk ordering",
    summary: "The DineOS kiosk lets guests build their order on a touch screen and send it straight to the kitchen.",
    benefits: [["Less waiting at the counter", "Guests can order on their own while staff serve others."], ["One menu to manage", "The kiosk menu is managed in DineOS."], ["Orders go straight through", "Kiosk orders reach the kitchen display like any other order."]],
    capabilities: ["Touch-screen ordering", "Browse, customise and cart", "Orders routed to the kitchen display", "Menu and availability set for the kiosk"],
    steps: ["Guest taps to start", "Chooses items", "Confirms the order", "Collects when ready"],
    mock: ["Kiosk · Tap to order", "Menu · sample categories", "Order summary"],
    faq: [{ q: "Does the kiosk use the same menu as the POS?", a: "The kiosk menu is managed in DineOS. Availability can be set for the kiosk separately." }, deployFaq],
  },
  {
    slug: "offline-pos", name: "Offline POS", group: "Front of house", short: "Keep selling without internet",
    h1: "Offline POS that keeps cash sales going",
    summary: "When the internet drops, DineOS keeps taking cash sales on the device and syncs them when the connection returns.",
    benefits: [["Keep the counter open", "Cash sales continue during an outage."], ["Nothing lost", "Sales queue on the device until they sync."], ["Clear conflicts", "Anything that clashes is listed for review."]],
    capabilities: ["Cash sales while offline", "Local queue on the device", "Automatic sync on reconnect", "Conflict review after sync"],
    steps: ["Connection drops", "Cashier keeps taking cash sales", "Connection returns", "Sales sync and conflicts are reviewed"],
    mock: ["Offline · cash sales only", "Queued sales · sample", "Sync · Review conflicts"],
    faq: [{ q: "Which sales work offline?", a: "Cash sales. Card and online payments need a connection." }, { q: "What happens when the connection returns?", a: "Queued sales sync automatically and any conflicts are shown for review." }, deployFaq],
  },
  {
    slug: "kitchen-display", name: "Kitchen display", group: "Kitchen & stock", short: "Tickets on screen in the kitchen",
    h1: "Kitchen display system",
    summary: "The DineOS kitchen display shows live tickets by station, so cooks see new orders the moment they are placed and mark them ready.",
    benefits: [["Live tickets", "Orders reach each station in real time."], ["Control the queue", "Hold, recall and prioritise tickets."], ["Spot delays", "Prep-time tracking flags late tickets."]],
    capabilities: ["Tickets by kitchen station", "Hold, recall and prioritise", "Prep-time tracking and delay alerts", "Order-ready notices to front of house", "Kitchen order ticket printing"],
    steps: ["Order sent from POS", "Ticket at station", "Cook marks ready", "Waiter notified"],
    mock: ["Hot station · T4 · sample ticket", "Bar · T7 · sample ticket", "Hold · Recall · Mark ready"],
    faq: [{ q: "Can each station see only its own items?", a: "Yes. Tickets are split by kitchen station." }, { q: "Can I still print tickets?", a: "Yes. Kitchen order tickets can be printed alongside the display." }, deployFaq],
  },
  {
    slug: "inventory-management", name: "Inventory", group: "Kitchen & stock", short: "Track stock and ingredients",
    h1: "Inventory management for restaurants",
    summary: "DineOS tracks stock levels and deducts ingredients automatically when an order is paid.",
    benefits: [["Stock that updates itself", "Sales deduct stock automatically."], ["Know what is low", "Low-stock flags before you run out."], ["Buy with a plan", "Suppliers and purchase orders in one place."]],
    capabilities: ["Stock levels per item", "Auto-deduction on sale and restock on refund", "Stock adjustments", "Low-stock flags", "Recipes, suppliers and purchase orders", "Stock take and wastage"],
    steps: ["Add items and recipes", "Sell as usual", "Stock deducts automatically", "Reorder what runs low"],
    mock: ["Stock · sample items", "Low stock · 2 items", "Purchase order · draft"],
    faq: [{ q: "Is stock deducted automatically?", a: "Yes. Stock is deducted when an order is paid and returned when it is refunded." }, deployFaq],
  },
  {
    slug: "expense-management", name: "Expenses", group: "Kitchen & stock", short: "Record and review costs",
    h1: "Expense management",
    summary: "DineOS lets you record restaurant expenses and petty cash so costs are tracked in the same system as your orders.",
    benefits: [["Costs recorded", "Log expenses as they happen."], ["Petty cash under control", "Track small cash spends."], ["Cash movements visible", "See where money went out."]],
    capabilities: ["Expense entries", "Petty cash and cash movements"],
    steps: ["Record an expense", "Add petty cash movements", "Review the entries"],
    mock: ["Expenses · sample entries", "Petty cash"],
    faq: [{ q: "Can I track petty cash?", a: "Petty cash and cash movements can be recorded." }, deployFaq],
  },
  {
    slug: "delivery-management", name: "Delivery", group: "Kitchen & stock", short: "Manage delivery orders",
    h1: "Delivery management",
    summary: "DineOS manages delivery orders next to dine-in and pickup, through accept, prepare, dispatch and complete.",
    benefits: [["One workflow", "Accept, prepare, dispatch and complete each order."], ["Delivery details on the order", "Customer contact and delivery instructions."], ["Track every order", "See the status of each delivery order."]],
    capabilities: ["Delivery order type", "Customer contact and delivery instructions", "Accept, prepare, dispatch and complete workflow"],
    steps: ["Accept the delivery order", "Prepare it", "Dispatch it", "Mark it complete"],
    mock: ["Delivery · sample order", "Ready to dispatch", "Out for delivery"],
    faq: [{ q: "Which order types does DineOS support?", a: "Dine-in, takeaway, pickup and delivery." }, deployFaq],
  },
  {
    slug: "multi-branch", name: "Multi-branch", group: "Business", short: "Run every branch from one account",
    h1: "Multi-branch restaurant management",
    summary: "DineOS runs several branches under one business, each with its own menus, prices and staff permissions.",
    benefits: [["One account", "Every branch under one business."], ["Local control", "Branch-level menus and prices."], ["Right access", "Staff see only their branches."]],
    capabilities: ["Several branches per business", "Branch-level menus and prices", "Branch-scoped permissions", "Reports across branches"],
    steps: ["Add your branches", "Set menus and prices", "Give staff branch access", "Review each branch"],
    mock: ["Branches · Branch A, Branch B (sample)", "Branch prices", "Branch access"],
    faq: [{ q: "Can each branch have its own prices?", a: "Yes. Menus and prices can be set per branch." }, deployFaq],
  },
  {
    slug: "employee-management", name: "Employees", group: "Business", short: "Staff roles and access",
    h1: "Employee management and permissions",
    summary: "DineOS gives every staff member their own login with a role, branch access and a login history.",
    benefits: [["Right access", "Roles and permissions per staff member."], ["Accountability", "Login history for every account."], ["Shift control", "Cashier shifts with cash-up."]],
    capabilities: ["Staff accounts", "Roles and permissions", "Branch scope", "Login history", "Cashier shifts"],
    steps: ["Add staff", "Pick a role", "Set branch access", "Staff sign in"],
    mock: ["Staff · sample names", "Role · Cashier", "Login history"],
    faq: [{ q: "Can I limit what a cashier can do?", a: "Yes. Roles and permissions control what each account can access." }, { q: "Does DineOS run payroll?", a: "No. DineOS manages staff access and shifts, not payroll." }, deployFaq],
  },
  {
    slug: "customer-management", name: "Customers", group: "Business", short: "Guest profiles and history",
    h1: "Customer management",
    summary: "DineOS keeps guest profiles with their order history and lets you erase personal data on request.",
    benefits: [["Know your guests", "Profiles with order history."], ["Respect privacy", "Anonymise a guest on request."], ["Serve regulars better", "See what a guest ordered before."]],
    capabilities: ["Customer profiles", "Order history", "Privacy anonymise", "Link orders to customers"],
    steps: ["Add or find a guest", "Attach the order", "Review history", "Anonymise on request"],
    mock: ["Customer · sample guest", "Order history", "Anonymise"],
    faq: [{ q: "Can a guest ask to be removed?", a: "Yes. Staff can anonymise a customer's personal data." }, deployFaq],
  },
  {
    slug: "loyalty-rewards", name: "Loyalty & rewards", group: "Business", short: "Reward returning guests",
    h1: "Loyalty and rewards",
    summary: "DineOS loyalty lets guests earn points on orders and redeem rewards, linked to their customer profile.",
    benefits: [["Reward returning guests", "Points on orders."], ["Reward tiers", "Recognise your regulars with tiers."], ["Built in", "Uses your customer profiles."]],
    capabilities: ["Points on orders", "Reward tiers", "Rewards and redemption rules"],
    steps: ["Guest has a customer profile", "Earns points", "Reaches a tier", "Redeems a reward"],
    mock: ["Points · sample guest", "Tier", "Redeem reward"],
    faq: [{ q: "Is loyalty linked to customer profiles?", a: "Yes. Points and rewards belong to the guest's profile." }, deployFaq],
  },
  {
    slug: "analytics", name: "Analytics", group: "Business", short: "Sales and operations reports",
    h1: "Restaurant analytics and reports",
    summary: "DineOS reports show sales, voids and refunds on a dashboard, with CSV export for your own analysis.",
    benefits: [["See the day", "A dashboard with sales at a glance."], ["Catch problems", "Voids and refunds reports."], ["Use your data", "Export reports to CSV."]],
    capabilities: ["Sales summary", "Dashboard", "Voids and refunds report", "CSV export"],
    steps: ["Pick a report", "Choose a date range", "Review the figures", "Export to CSV"],
    mock: ["Dashboard · sample chart", "Voids & refunds", "Export CSV"],
    faq: [{ q: "Can I export reports?", a: "Yes. Reports can be exported as CSV." }, deployFaq],
  },
  {
    slug: "ai-analytics", name: "AI analytics", group: "Business", short: "Summaries from your data",
    h1: "AI summaries and forecasts",
    summary: "DineOS summarises your report data in plain language and shows forecasts, all labelled as estimates.",
    benefits: [["Plain-language summaries", "Trends and unusual figures, explained in words."], ["Plan ahead", "Forecasts labelled as estimates."], ["Your own data", "Built from your DineOS reports."]],
    capabilities: ["Summaries, trends and flags, labelled as estimates", "Forecasts labelled as estimates"],
    steps: ["Open a report", "Read the summary", "Review the estimate"],
    mock: ["Summary · sample text", "Forecast · estimate"],
    faq: [{ q: "Are forecasts guaranteed?", a: "No. Forecasts are estimates and are labelled that way." }, deployFaq],
  },
  {
    slug: "accounting-integration", name: "Accounting", group: "Business", short: "Connect your accounting",
    h1: "Accounting integration",
    summary: "DineOS exports sales data for your accounting software, so you can bring figures into your accounting software.",
    benefits: [["Less retyping", "Export instead of copying figures."], ["Account mapping", "Map your sales to your accounts."], ["Works with your accountant", "Standard CSV files."]],
    capabilities: ["Accounting CSV export", "Account mapping", "Connectors for accounting platforms"],
    steps: ["Choose a period", "Export", "Import into your accounting software"],
    mock: ["Export · sample period", "CSV file"],
    faq: [{ q: "What format is the export?", a: "CSV, which most accounting software can import." }, deployFaq],
  },
  {
    slug: "hotel-integration", name: "Hotel integration", group: "Business", short: "Link restaurant and rooms",
    h1: "Hotel restaurant integration",
    summary: "DineOS links your hotel restaurant to rooms, so restaurant charges can be posted to the guest folio.",
    benefits: [["Charge to room", "Post restaurant charges to the guest folio."], ["Room and guest checks", "Validate room and guest status."], ["Room service", "A room-service order type with a room reference."]],
    capabilities: ["Room-service order type", "Charges posted to the guest folio via a hotel system connector", "Room and guest status validation"],
    steps: ["Guest orders", "Staff enters the room", "Room and guest are validated", "Charge posted to the folio"],
    mock: ["Room charge · Room 204 (sample)", "Guest check"],
    faq: [{ q: "Can guests charge meals to their room?", a: "Charges are posted to the guest folio through a connector to the hotel's property management system." }, deployFaq],
  },
];

export const featureGroupOrder: FeatureGroup[] = ["Front of house", "Kitchen & stock", "Business"];
export const getFeature = (slug: string) => features.find((f) => f.slug === slug);
