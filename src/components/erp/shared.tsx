import { useState } from "react";
import logo from "@/assets/orbit-logo.png.asset.json";
import {
  ArrowUpRight,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Package,
  FileText,
  Users,
  MoreHorizontal,
  X,
  Search,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { kpis, statusTone } from "@/lib/demo";
import { toast } from "sonner";
export function Brand() {
  return (
    <div className="brand">
      <img src={logo.url} alt="Orbit Solution" className="size-[34px] shrink-0 object-contain" />
      <span className="sidebar-brand-text">
        OrbitNext <em>ERP</em>
      </span>
    </div>
  );
}
export function PageHeading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}
const icons = [DollarSign, TrendingUp, ShoppingBag, Package, FileText, Users];
export function KPIGrid({
  items = kpis,
}: {
  items?: { label: string; value: string; change: string; note?: string }[];
}) {
  return (
    <div className={items.length === 6 ? "kpi-grid" : "grid grid-cols-2 gap-4 xl:grid-cols-4"}>
      {items.map((k, i) => {
        const Icon = icons[i % icons.length] ?? DollarSign;
        return (
          <div className="panel kpi" key={k.label}>
            <div className="flex items-center justify-between gap-1">
              <span className="kpi-label">{k.label}</span>
              <Icon className="kpi-icon size-7" />
            </div>
            <div className="kpi-value">{k.value}</div>
            <div className="flex flex-wrap items-center gap-1 text-[10px]">
              <span
                className={
                  k.change.startsWith("+")
                    ? "flex items-center gap-0.5 font-medium text-success"
                    : "font-medium text-muted-foreground"
                }
              >
                {k.change.startsWith("+") && <ArrowUpRight className="size-3" />}
                {k.change}
              </span>
              <span className="text-muted-foreground">{k.note ?? ""}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function Status({ value }: { value: string }) {
  return <span className={`status ${statusTone(value)}`}>{value}</span>;
}
export function DataTable({
  columns,
  rows,
  onSelect,
}: {
  columns: string[];
  rows: string[][];
  onSelect?: (row: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[] | null>(null);
  return (
    <>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={i}
                onClick={() => (onSelect ? onSelect(r) : setSelected(r))}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSelected(r);
                }}
                aria-label={`View ${r[0]}`}
              >
                {r.map((c, j) => (
                  <td key={j}>
                    {/^(Paid|Pending|Overdue|In stock|Low stock|Out of stock|Won|Proposal|Negotiation|Lead|In transit|Delivered|Approved|Present|On leave|Available|Annual leave|On track|At risk)$/.test(
                      c,
                    ) ? (
                      <Status value={c} />
                    ) : c.endsWith("%") ? (
                      <div className="flex items-center gap-3">
                        <progress
                          className="h-1.5 w-20 accent-primary"
                          value={parseInt(c)}
                          max="100"
                        />
                        {c}
                      </div>
                    ) : (
                      <span
                        className={j === 0 ? "font-medium" : j === 3 ? "" : "text-muted-foreground"}
                      >
                        {c}
                      </span>
                    )}
                  </td>
                ))}
                <td>
                  <MoreHorizontal className="size-4 text-muted-foreground" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="py-14 text-center text-sm text-muted-foreground">
            No matching records found.
          </div>
        )}
      </div>
      <Dialog open={selected !== null} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogTitle>{selected?.[0]}</DialogTitle>
          <DialogDescription>Record details · Demo Environment</DialogDescription>
          <div className="divide-y divide-border">
            {selected?.map((v, i) => (
              <div key={i} className="flex justify-between gap-4 py-3 text-sm">
                <span className="text-muted-foreground">{columns[i]}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function ExportButton({
  rows,
  filename = "orbitnext-report",
}: {
  rows: string[][];
  filename?: string;
}) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const blob = new Blob(
          [rows.map((r) => r.map((v) => '"' + v.replaceAll('"', '""') + '"').join(",")).join("\n")],
          { type: "text/csv" },
        );
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename + ".csv";
        a.click();
        URL.revokeObjectURL(a.href);
        toast.success("Report exported");
      }}
    >
      <Download />
      Export report
    </Button>
  );
}
export function SearchField({
  value,
  onChange,
  placeholder = "Search records…",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
      <input
        className="field h-9 pl-9 text-xs"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X />
        </Button>
      )}
    </div>
  );
}
