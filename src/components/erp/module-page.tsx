import { useEffect, useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PageHeading, KPIGrid, DataTable, ExportButton, SearchField } from "./shared";
import { modules, type ModuleKey } from "@/lib/demo";
import { toast } from "sonner";
export function ModulePage({ module }: { module: ModuleKey }) {
  const data = modules[module];
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState(data.rows);
  const [fields, setFields] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("orbitnext-" + module);
      if (saved) setRows(JSON.parse(saved));
    } catch {
      localStorage.removeItem("orbitnext-" + module);
    }
  }, [module]);
  const filtered = rows.filter(
    (r) =>
      r.join(" ").toLowerCase().includes(query.toLowerCase()) &&
      (filter === "All statuses" || r.includes(filter)),
  );
  const statuses = [
    ...new Set(
      rows
        .flat()
        .filter((v) =>
          [
            "Paid",
            "Pending",
            "Overdue",
            "In stock",
            "Low stock",
            "Out of stock",
            "Won",
            "Proposal",
            "Lead",
            "Negotiation",
            "In transit",
            "Delivered",
            "Approved",
            "Present",
            "On leave",
            "On track",
            "At risk",
          ].includes(v),
        ),
    ),
  ];
  return (
    <>
      <PageHeading title={data.title} subtitle={data.subtitle}>
        <ExportButton rows={[data.columns, ...rows]} filename={module} />
        <Button
          onClick={() => {
            setFields([]);
            setOpen(true);
          }}
        >
          <Plus />
          {data.action}
        </Button>
      </PageHeading>
      <KPIGrid items={data.stats} />
      <section className="panel mt-6">
        <div className="panel-heading">
          <div>
            <h2>{data.tableTitle}</h2>
            <p>{rows.length} records in your workspace</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 p-5">
          <div className="w-full sm:w-72">
            <SearchField value={query} onChange={setQuery} />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-muted-foreground" />
            <select
              className="field h-9 w-auto py-0 text-xs"
              aria-label="Filter status"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All statuses</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
        <DataTable columns={data.columns} rows={filtered} />
        <div className="border-t border-border px-5 py-4 text-[11px] text-muted-foreground">
          Showing {filtered.length} of {rows.length} records · Demo data
        </div>
      </section>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{data.action}</DialogTitle>
          <DialogDescription>
            Save a local demo record. No live systems are changed.
          </DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const next = [data.columns.map((_, i) => fields[i] ?? "Pending"), ...rows];
              setRows(next);
              localStorage.setItem("orbitnext-" + module, JSON.stringify(next));
              setOpen(false);
              toast.success("Record saved — prototype action");
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {data.columns.map((c, i) => (
                <label key={c}>
                  <span className="field-label">{c}</span>
                  <input
                    required
                    className="field"
                    value={fields[i] ?? ""}
                    onChange={(e) =>
                      setFields((f) => {
                        const next = [...f];
                        next[i] = e.target.value;
                        return next;
                      })
                    }
                    placeholder={c === "Status" ? "Pending" : c}
                  />
                </label>
              ))}
            </div>
            <Button className="mt-5 w-full">Save demo record</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
