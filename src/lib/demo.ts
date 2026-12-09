export const SESSION_KEY = "orbitnext-demo-session";
export function validateDemoCredentials(email: string, password: string): boolean {
  const expected = [65, 107, 105, 108, 97, 36, 49, 51].map((n) => String.fromCharCode(n)).join("");
  return email === "admin@orbitsolution.site" && password === expected;
}
export const kpis = [
  {
    label: "Total revenue",
    value: "LKR 4.2M",
    change: "+12.8%",
    note: "vs. last month",
    icon: "revenue",
  },
  {
    label: "Net profit",
    value: "LKR 1.24M",
    change: "+8.2%",
    note: "vs. last month",
    icon: "profit",
  },
  {
    label: "Total orders",
    value: "1,284",
    change: "+6.4%",
    note: "vs. last month",
    icon: "orders",
  },
  {
    label: "Inventory value",
    value: "LKR 9.6M",
    change: "+3.1%",
    note: "vs. last month",
    icon: "inventory",
  },
  {
    label: "Outstanding invoices",
    value: "LKR 840K",
    change: "24 invoices",
    note: "awaiting payment",
    icon: "invoices",
  },
  {
    label: "Active employees",
    value: "64",
    change: "+4 new",
    note: "this month",
    icon: "employees",
  },
];
export const transactions = [
  ["INV-0482", "Ceylon Tea Traders", "Sales invoice", "LKR 125,000", "Paid", "09 Dec 2026"],
  ["INV-0481", "Lanka Retail Holdings", "Sales invoice", "LKR 86,500", "Pending", "09 Dec 2026"],
  ["PAY-0214", "Dialog Axiata PLC", "Operating expense", "LKR 24,800", "Paid", "08 Dec 2026"],
  ["INV-0480", "Colombo Fresh Mart", "Sales invoice", "LKR 142,000", "Paid", "08 Dec 2026"],
  ["INV-0479", "Southern Distributors", "Sales invoice", "LKR 68,250", "Overdue", "07 Dec 2026"],
];
export type ModuleKey = "accounting" | "inventory" | "sales" | "purchasing" | "hr" | "projects";
export type ModuleData = {
  title: string;
  subtitle: string;
  action: string;
  stats: { label: string; value: string; change: string }[];
  columns: string[];
  rows: string[][];
  tableTitle: string;
};
export const modules: Record<ModuleKey, ModuleData> = {
  accounting: {
    title: "Accounting",
    subtitle: "A clear picture of your finances, down to the last rupee.",
    action: "New invoice",
    stats: [
      { label: "Total revenue", value: "LKR 4.2M", change: "+12.8%" },
      { label: "Total expenses", value: "LKR 2.96M", change: "This month" },
      { label: "Net profit", value: "LKR 1.24M", change: "+8.2%" },
      { label: "Accounts receivable", value: "LKR 840K", change: "24 invoices" },
    ],
    tableTitle: "Invoices & payments",
    columns: ["Invoice", "Customer", "Type", "Amount", "Status", "Date"],
    rows: transactions,
  },
  inventory: {
    title: "Inventory",
    subtitle: "The right stock, in the right place, at the right time.",
    action: "Add product",
    stats: [
      { label: "Inventory value", value: "LKR 9.6M", change: "+3.1%" },
      { label: "Products", value: "486", change: "Across 12 categories" },
      { label: "Warehouses", value: "3", change: "Colombo · Kandy · Galle" },
      { label: "Low-stock products", value: "8", change: "Needs attention" },
    ],
    tableTitle: "Products & stock",
    columns: ["Product", "SKU", "Available stock", "Warehouse", "Status"],
    rows: [
      ["Ceylon Premium Tea · 250g", "TEA-001", "248 units", "Colombo", "In stock"],
      ["Organic Coconut Oil · 1L", "OIL-012", "12 units", "Kandy", "Low stock"],
      ["Basmati Rice · 5kg", "RIC-005", "186 units", "Colombo", "In stock"],
      ["Cinnamon Sticks · 100g", "SPC-008", "8 units", "Galle", "Low stock"],
      ["Arabica Coffee · 200g", "COF-003", "0 units", "Colombo", "Out of stock"],
      ["Kithul Treacle · 500ml", "KTL-002", "94 units", "Kandy", "In stock"],
    ],
  },
  sales: {
    title: "Sales & CRM",
    subtitle: "Build stronger relationships. Turn opportunities into growth.",
    action: "New sales order",
    stats: [
      { label: "Monthly sales", value: "LKR 4.2M", change: "+12.8%" },
      { label: "Active customers", value: "248", change: "+18 this month" },
      { label: "Open opportunities", value: "42", change: "LKR 2.8M pipeline" },
      { label: "Conversion rate", value: "32.4%", change: "+4.2%" },
    ],
    tableTitle: "Customers & sales pipeline",
    columns: ["Customer", "Contact", "Order value", "Stage", "Owner"],
    rows: [
      ["Ceylon Tea Traders", "Nimal Perera", "LKR 425,000", "Won", "Dilini Silva"],
      ["Lanka Retail Holdings", "Kamal Fernando", "LKR 280,000", "Proposal", "Amal Jayasinghe"],
      ["Colombo Fresh Mart", "Shanika De Silva", "LKR 142,000", "Won", "Dilini Silva"],
      ["Southern Distributors", "Ruwan Gamage", "LKR 360,000", "Negotiation", "Kasun Perera"],
      ["Kandy Organic Market", "Nadeesha Wijesinghe", "LKR 195,000", "Lead", "Amal Jayasinghe"],
    ],
  },
  purchasing: {
    title: "Purchasing",
    subtitle: "Keep your supply chain moving with confidence.",
    action: "New purchase order",
    stats: [
      { label: "Purchase orders", value: "86", change: "This month" },
      { label: "Total purchases", value: "LKR 2.1M", change: "Within budget" },
      { label: "Active suppliers", value: "32", change: "Verified partners" },
      { label: "Awaiting delivery", value: "12", change: "4 due this week" },
    ],
    tableTitle: "Purchase orders",
    columns: ["Purchase order", "Supplier", "Order value", "Expected delivery", "Status"],
    rows: [
      ["PO-0186", "Dilmah Ceylon Tea Company", "LKR 320,000", "12 Dec 2026", "In transit"],
      ["PO-0185", "Ceylon Agro Industries", "LKR 185,000", "10 Dec 2026", "Pending"],
      ["PO-0184", "Lanka Packaging Solutions", "LKR 92,500", "08 Dec 2026", "Delivered"],
      ["PO-0183", "Southern Spice Exports", "LKR 248,000", "14 Dec 2026", "Approved"],
      ["PO-0182", "Serendib Mills", "LKR 460,000", "07 Dec 2026", "Delivered"],
    ],
  },
  hr: {
    title: "Human Resources",
    subtitle: "Your people, connected and supported.",
    action: "Add employee",
    stats: [
      { label: "Active employees", value: "64", change: "+4 this month" },
      { label: "Attendance today", value: "93.8%", change: "60 present" },
      { label: "On leave", value: "4", change: "Approved leave" },
      { label: "Monthly payroll", value: "LKR 3.2M", change: "Next run: 25 Dec" },
    ],
    tableTitle: "Employee directory",
    columns: ["Employee", "Employee ID", "Department", "Attendance", "Leave status"],
    rows: [
      ["Dilini Silva", "EMP-001", "Sales & Marketing", "Present", "Available"],
      ["Kasun Perera", "EMP-002", "Operations", "Present", "Available"],
      ["Nadeesha Fernando", "EMP-003", "Finance", "Present", "Available"],
      ["Amal Jayasinghe", "EMP-004", "Sales & Marketing", "On leave", "Annual leave"],
      ["Tharushi Wickramasinghe", "EMP-005", "Human Resources", "Present", "Available"],
      ["Dinesh Gunawardena", "EMP-006", "Warehouse", "Present", "Available"],
    ],
  },
  projects: {
    title: "Projects",
    subtitle: "From the first task to the final milestone.",
    action: "New project",
    stats: [
      { label: "Active projects", value: "12", change: "Across 4 teams" },
      { label: "Completed", value: "28", change: "This year" },
      { label: "Tasks completed", value: "86%", change: "+12% this month" },
      { label: "Project budget", value: "LKR 8.4M", change: "LKR 6.2M utilized" },
    ],
    tableTitle: "Project portfolio",
    columns: ["Project", "Assigned team", "Progress", "Deadline", "Status"],
    rows: [
      ["Colombo Warehouse Expansion", "Operations · 8 members", "72%", "20 Dec 2026", "On track"],
      ["Retail POS Rollout", "Technology · 5 members", "45%", "15 Jan 2027", "On track"],
      ["Q4 Financial Audit", "Finance · 4 members", "90%", "18 Dec 2026", "On track"],
      ["Supplier Portal Launch", "Purchasing · 3 members", "32%", "28 Dec 2026", "At risk"],
      ["Brand Refresh 2027", "Marketing · 6 members", "60%", "10 Jan 2027", "On track"],
    ],
  },
};
export function statusTone(value: string) {
  return [
    "Paid",
    "In stock",
    "Won",
    "Delivered",
    "Approved",
    "Present",
    "Available",
    "On track",
  ].includes(value)
    ? "success"
    : [
          "Pending",
          "Overdue",
          "Low stock",
          "Out of stock",
          "At risk",
          "On leave",
          "Annual leave",
        ].includes(value)
      ? "warning"
      : "";
}
