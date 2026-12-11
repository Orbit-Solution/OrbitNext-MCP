import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronDown,
  Plus,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Package,
  Users,
  Sparkles,
  ArrowRight,
  CircleCheck,
  Truck,
  AlertTriangle,
  MoreHorizontal,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { PageHeading, KPIGrid, DataTable, ExportButton } from "./shared";
import { transactions } from "@/lib/demo";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
const revenue = [
  { month: "Jul", revenue: 2.1, expenses: 1.4 },
  { month: "Aug", revenue: 2.65, expenses: 1.7 },
  { month: "Sep", revenue: 2.35, expenses: 1.65 },
  { month: "Oct", revenue: 3.25, expenses: 2.1 },
  { month: "Nov", revenue: 3.05, expenses: 2.05 },
  { month: "Dec", revenue: 4.2, expenses: 2.96 },
];
const sales = [
  { month: "Jul", sales: 640 },
  { month: "Aug", sales: 820 },
  { month: "Sep", sales: 720 },
  { month: "Oct", sales: 1080 },
  { month: "Nov", sales: 940 },
  { month: "Dec", sales: 1284 },
];
const categories = [
  { name: "Retail & wholesale", value: 42, color: "var(--chart-blue)" },
  { name: "Tea & beverages", value: 28, color: "var(--chart-light)" },
  { name: "Food & groceries", value: 18, color: "var(--chart-teal)" },
  { name: "Other", value: 12, color: "var(--border)" },
];
export function Overview() {
  const [period, setPeriod] = useState("This month");
  const [action, setAction] = useState("");
  const [customer, setCustomer] = useState("");
  return (
    <>
      <PageHeading
        title="Business overview"
        subtitle="Good morning, Akila. Here’s how your business is doing today."
      >
        <div className="relative">
          <CalendarDays className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <select
            aria-label="Dashboard period"
            className="h-9 rounded-md border border-border bg-card pl-9 pr-3 text-xs"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>This month</option>
            <option>Last month</option>
            <option>This quarter</option>
          </select>
        </div>
        <ExportButton rows={transactions} />
      </PageHeading>
      <div className="mb-5 flex items-center gap-2 text-[11px] text-muted-foreground">
        <span className="size-1.5 rounded-full bg-success" /> Last updated just now
        <span className="mx-1 text-border">|</span>
        {period === "This month"
          ? "December 1 – 31, 2026"
          : period === "Last month"
            ? "November 1 – 30, 2026"
            : "October – December 2026"}
        <span className="ml-auto hidden sm:block">All amounts in LKR</span>
      </div>
      <KPIGrid />
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="panel min-w-0">
          <div className="panel-heading">
            <div>
              <h2>Revenue & expenses</h2>
              <p>Your financial performance over the last 6 months</p>
            </div>
            <div className="flex gap-4 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-chart-blue" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-chart-teal" />
                Expenses
              </span>
            </div>
          </div>
          <div className="px-2 pb-3 pt-8">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={period === "Last month" ? revenue.slice(0, 5) : revenue}
                margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
              >
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                  tickFormatter={(v) => `${v}M`}
                  domain={[0, 5]}
                  ticks={[0, 1, 2, 3, 4, 5]}
                />
                <Tooltip formatter={(v) => `LKR ${v}M`} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--chart-blue)"
                  fill="var(--accent)"
                  strokeWidth={2.5}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="var(--chart-teal)"
                  fill="transparent"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel min-w-0">
          <div className="panel-heading">
            <div>
              <h2>Monthly sales</h2>
              <p>Orders completed each month</p>
            </div>
            <span className="flex items-center gap-1 text-[10px] text-success">
              <ArrowUpRight className="size-3" />
              +6.4%
            </span>
          </div>
          <div className="px-2 pb-3 pt-8">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={sales} margin={{ right: 15, left: -5 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                  ticks={[0, 400, 800, 1200, 1600]}
                />
                <Tooltip cursor={{ fill: "var(--accent)" }} />
                <Bar dataKey="sales" radius={[4, 4, 0, 0]} barSize={28}>
                  {sales.map((d, i) => (
                    <Cell
                      key={d.month}
                      fill={i === 5 ? "var(--chart-blue)" : "var(--chart-light)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="panel min-w-0">
          <div className="panel-heading mb-5">
            <div>
              <h2>Recent transactions</h2>
              <p>The latest movement across your business</p>
            </div>
            <Button variant="link" size="sm" asChild>
              <Link to="/accounting">
                View all
                <ArrowUpRight className="size-3" />
              </Link>
            </Button>
          </div>
          <DataTable
            columns={["Transaction", "Customer / Supplier", "Type", "Amount", "Status"]}
            rows={transactions.map((r) => r.slice(0, 5))}
          />
          <div className="flex justify-between border-t border-border px-5 py-3 text-[10px] text-muted-foreground">
            <span>Showing 5 of 128 transactions</span>
            <span>December 2026</span>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Revenue by category</h2>
              <p>A breakdown of what drives your growth</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              title="Category details"
              aria-label="Category details"
              onClick={() => setAction("Revenue breakdown")}
            >
              <MoreHorizontal />
            </Button>
          </div>
          <div className="relative mx-auto h-[185px] w-[185px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  innerRadius={61}
                  outerRadius={78}
                  paddingAngle={3}
                  stroke="none"
                >
                  {categories.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
              <span className="text-[10px] text-muted-foreground">Total revenue</span>
              <span className="mt-1 text-xl font-semibold">LKR 4.2M</span>
            </div>
          </div>
          <div className="space-y-3 px-6 pb-6">
            {categories.map((c, i) => (
              <div key={c.name} className="flex items-center text-[11px]">
                <span
                  className={`mr-2 size-2 rounded-sm ${["bg-chart-blue", "bg-chart-light", "bg-chart-teal", "bg-border"][i]}`}
                />
                <span className="text-muted-foreground">{c.name}</span>
                <span className="ml-auto font-medium">{c.value}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <section className="panel">
          <div className="panel-heading">
            <h2>Recent activity</h2>
            <span className="text-[10px] text-muted-foreground">Today</span>
          </div>
          <div className="space-y-5 p-5">
            {[
              {
                icon: CircleCheck,
                title: "Payment received",
                detail: "Ceylon Tea Traders · LKR 125,000",
                time: "12 min ago",
              },
              {
                icon: Truck,
                title: "Stock transfer completed",
                detail: "Colombo → Kandy warehouse",
                time: "48 min ago",
              },
              {
                icon: Users,
                title: "Payroll processed",
                detail: "64 employees · December 2026",
                time: "1 hr ago",
              },
            ].map((a) => (
              <div className="flex gap-3" key={a.title}>
                <span className="grid size-8 shrink-0 place-content-center rounded-full bg-muted text-muted-foreground">
                  <a.icon className="size-3.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium">{a.title}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">{a.detail}</p>
                  <p className="mt-1.5 text-[9px] text-muted-foreground">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>Low-stock alerts</h2>
            <span className="status warning">8 products</span>
          </div>
          <div className="p-5">
            {[
              ["Organic Coconut Oil", "OIL-012 · Kandy", "12"],
              ["Cinnamon Sticks", "SPC-008 · Galle", "8"],
              ["Arabica Coffee", "COF-003 · Colombo", "0"],
            ].map(([name, sku, stock]) => (
              <div
                key={name}
                className="flex items-center gap-3 border-b border-border py-3 first:pt-0"
              >
                <span className="grid size-8 place-content-center rounded bg-warning-soft text-warning">
                  <Package className="size-3.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium">{name}</p>
                  <p className="mt-1 text-[9px] text-muted-foreground">{sku}</p>
                </div>
                <span className="ml-auto text-right text-xs font-medium text-warning">
                  {stock}
                  <span className="block text-[9px] font-normal text-muted-foreground">
                    units left
                  </span>
                </span>
              </div>
            ))}
            <Button asChild variant="link" size="sm" className="mt-2 h-6 px-0 text-[10px]">
              <Link to="/inventory">
                View inventory
                <ArrowRight className="size-3" />
              </Link>
            </Button>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>Quick actions</h2>
            <Sparkles className="size-4 text-muted-foreground" />
          </div>
          <div className="grid grid-cols-2 gap-3 p-5">
            {[
              { title: "Create invoice", icon: FileText },
              { title: "Add product", icon: Package },
              { title: "Add employee", icon: Users },
              { title: "New project", icon: Plus },
            ].map((a) => (
              <Button
                key={a.title}
                variant="outline"
                className="h-16 flex-col gap-2 text-[10px] shadow-none"
                onClick={() => setAction(a.title)}
              >
                <a.icon className="text-primary" />
                {a.title}
              </Button>
            ))}
          </div>
          <a
            href="https://erp.orbitsolution.site/portal"
            className="mx-5 mb-5 flex items-center justify-between rounded-md bg-accent p-3 text-[10px] font-medium text-primary"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="size-3.5" />
              Build something with AI
            </span>
            <ArrowRight className="size-3.5" />
          </a>
        </section>
      </div>
      <Dialog open={!!action} onOpenChange={() => setAction("")}>
        <DialogContent>
          <DialogTitle>{action}</DialogTitle>
          <DialogDescription>This action does not create a record.</DialogDescription>
          {action === "Revenue breakdown" ? (
            categories.map((c) => (
              <p key={c.name} className="flex justify-between py-2">
                {c.name}
                <span>{c.value}%</span>
              </p>
            ))
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`${action} submitted — no record was created`);
                setAction("");
                setCustomer("");
              }}
            >
              <label className="field-label">
                {action === "Add employee"
                  ? "Employee name"
                  : action === "Add product"
                    ? "Product name"
                    : action === "New project"
                      ? "Project name"
                      : "Customer name"}
              </label>
              <input
                required
                className="field"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />
              <Button className="mt-5 w-full">Submit</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
