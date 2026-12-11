import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutGrid,
  Wallet,
  Package,
  ShoppingCart,
  Truck,
  Users,
  FolderKanban,
  Sparkles,
  Settings,
  PanelLeft,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  HelpCircle,
  Command,
  Building2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSession, Login } from "./session";
import { Brand } from "./shared";
const nav = [
  { name: "Overview", path: "/", icon: LayoutGrid },
  { name: "Accounting", path: "/accounting", icon: Wallet },
  { name: "Inventory", path: "/inventory", icon: Package },
  { name: "Sales & CRM", path: "/sales", icon: ShoppingCart },
  { name: "Purchasing", path: "/purchasing", icon: Truck },
  { name: "Human Resources", path: "/hr", icon: Users },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "AI & MCP Studio", path: "/ai-studio", icon: Sparkles },
  { name: "Settings", path: "/settings", icon: Settings },
] as const;
export function AppShell({ children }: { children: React.ReactNode }) {
  const { ready, signedIn, logout } = useSession();
  const path = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState("");
  const [profile, setProfile] = useState(false);
  if (!ready)
    return (
      <div className="grid min-h-screen place-content-center">
        <Brand />
      </div>
    );
  if (!signedIn) return <Login />;
  const current = nav.find((n) => n.path === path)?.name ?? "Overview";
  return (
    <div className={`${collapsed ? "is-collapsed" : ""} ${mobile ? "mobile-open" : ""}`}>
      {mobile && (
        <div
          className="fixed inset-0 z-20 bg-foreground/30 md:hidden"
          onClick={() => setMobile(false)}
        />
      )}
      <aside className="app-sidebar">
        <div className="flex h-[76px] items-center px-5">
          <Brand />
        </div>
        <div className="mx-4 mt-4 border-b border-border pb-5">
          <Button
            variant="outline"
            className="h-12 w-full justify-start px-2"
            onClick={() => setDialog("Company workspace")}
          >
            <span className="grid size-8 shrink-0 place-content-center rounded bg-accent text-primary">
              <Building2 className="size-4" />
            </span>
            <span className="sidebar-label text-left text-xs">
              Orbit Demo Studio
              <span className="mt-0.5 block text-[10px] font-normal text-muted-foreground">
                Colombo, Sri Lanka
              </span>
            </span>
            <ChevronDown className="sidebar-label ml-auto" />
          </Button>
        </div>
        <div className="px-4 pt-6">
          <p className="sidebar-section mb-3 px-3 text-[9px] font-medium tracking-widest text-muted-foreground">
            WORKSPACE
          </p>
          {nav.slice(0, 7).map((n) => (
            <Link
              key={n.path}
              to={n.path}
              title={n.name}
              onClick={() => setMobile(false)}
              className={`nav-item ${path === n.path ? "active" : ""}`}
            >
              <n.icon className="size-[18px] shrink-0" />
              <span className="sidebar-label">{n.name}</span>
            </Link>
          ))}
          <div className="my-5 border-t border-border" />
          <p className="sidebar-section mb-3 px-3 text-[9px] font-medium tracking-widest text-muted-foreground">
            BUILD & CUSTOMIZE
          </p>
          {nav.slice(7).map((n) =>
            n.path === "/ai-studio" ? (
              <a
                key={n.path}
                href="https://erp.orbitsolution.site/portal"
                title={n.name}
                className="nav-item"
              >
                <n.icon className="size-[18px] shrink-0" />
                <span className="sidebar-label">{n.name}</span>
              </a>
            ) : (
              <Link
                key={n.path}
                to={n.path}
                title={n.name}
                onClick={() => setMobile(false)}
                className={`nav-item ${path === n.path ? "active" : ""}`}
              >
                <n.icon className="size-[18px] shrink-0" />
                <span className="sidebar-label">{n.name}</span>
              </Link>
            ),
          )}
        </div>
        <div className="mt-auto p-4">
          <div className="sidebar-help mb-4 border-t border-border pt-5">
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="grid size-7 place-content-center rounded bg-accent text-primary">
                <Sparkles className="size-3.5" />
              </span>
              Your next idea starts here.
            </div>
            <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
              Make OrbitNext your own with AI.
            </p>
            <Button variant="link" size="sm" className="mt-1 h-7 px-0 text-[11px]" asChild>
              <a href="https://erp.orbitsolution.site/portal">
                Explore AI Studio <ArrowIcon />
              </a>
            </Button>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground"
            onClick={() => setDialog("Help & support")}
          >
            <HelpCircle />
            <span className="sidebar-label">Help & support</span>
          </Button>
          <div className="mt-3 flex items-center gap-2 border-t border-border pt-4">
            <span className="grid size-8 shrink-0 place-content-center rounded-full bg-secondary text-xs font-semibold">
              AW
            </span>
            <div className="sidebar-label text-xs font-medium">
              Akila Wijerama
              <span className="mt-0.5 block text-[10px] font-normal text-muted-foreground">
                Administrator
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="sidebar-label ml-auto"
              onClick={logout}
              title="Log out"
              aria-label="Log out"
            >
              <LogOut />
            </Button>
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
              onClick={() => {
                if (window.innerWidth < 768) setMobile(!mobile);
                else setCollapsed(!collapsed);
              }}
            >
              <PanelLeft className="text-muted-foreground" />
            </Button>
            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className="text-muted-foreground">Workspace</span>
              <ChevronRight className="size-3 text-muted-foreground" />
              <span className="font-medium">{current}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-2.5 size-3.5 text-muted-foreground" />
              <input
                className="h-9 w-60 rounded-md border border-border bg-background pl-9 pr-10 text-xs"
                placeholder="Search anything…"
                aria-label="Global search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Command className="absolute right-3 top-3 size-3 text-muted-foreground" />
              {search && (
                <div className="panel absolute right-0 top-11 z-40 w-72 p-2 shadow-lg">
                  {nav
                    .filter((n) => n.name.toLowerCase().includes(search.toLowerCase()))
                    .map((n) => (
                      <Link
                        className="nav-item"
                        key={n.path}
                        to={n.path}
                        onClick={() => setSearch("")}
                      >
                        <n.icon className="size-4" />
                        {n.name}
                      </Link>
                    ))}
                  {!nav.some((n) => n.name.toLowerCase().includes(search.toLowerCase())) && (
                    <p className="p-3 text-xs text-muted-foreground">No matching modules.</p>
                  )}
                </div>
              )}
            </div>
            <span className="hidden items-center gap-1.5 rounded border border-border px-2 py-1 text-[9px] text-muted-foreground sm:flex">
              <span className="size-1.5 rounded-full bg-warning" />
              Workspace
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              title="Notifications"
              className="relative"
              onClick={() => setDialog("Notifications")}
            >
              <Bell />
              <span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-primary" />
            </Button>
            <div className="relative border-l border-border pl-3">
              <Button
                variant="ghost"
                className="px-0"
                onClick={() => setProfile(!profile)}
                aria-label="User profile"
              >
                <span className="grid size-8 place-content-center rounded-full bg-accent text-xs text-primary">
                  AW
                </span>
                <ChevronDown className="size-3" />
              </Button>
              {profile && (
                <div className="panel absolute right-0 top-11 z-40 w-48 p-2">
                  <p className="px-2 py-2 text-xs font-medium">Akila Wijerama</p>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-xs"
                    onClick={() => {
                      navigate({ to: "/settings" });
                      setProfile(false);
                    }}
                  >
                    <Settings />
                    Profile settings
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-xs" onClick={logout}>
                    <LogOut />
                    Log out
                  </Button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="mx-4 flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-5 text-[10px] text-muted-foreground md:mx-8">
          <span>© 2026 Orbit Solution. All rights reserved.</span>
          <span>
            OrbitNext ERP <span className="mx-2 text-border">/</span> All systems operational{" "}
            <span className="ml-1 inline-block size-1.5 rounded-full bg-success" />
          </span>
        </footer>
      </div>
      <Dialog open={!!dialog} onOpenChange={() => setDialog("")}>
        <DialogContent>
          <DialogTitle>{dialog}</DialogTitle>
          <DialogDescription>OrbitNext ERP · Workspace</DialogDescription>
          {dialog === "Notifications" ? (
            <div className="space-y-5 py-3">
              {[
                "Invoice INV-0482 paid by Ceylon Tea Traders",
                "8 products are below their reorder level",
                "December payroll is scheduled for 25 December",
              ].map((t) => (
                <p key={t} className="border-b border-border pb-4 text-sm">
                  {t}
                </p>
              ))}
            </div>
          ) : dialog === "Company workspace" ? (
            <p className="py-4 leading-7">
              Orbit Demo Studio
              <br />
              Colombo, Sri Lanka
              <br />
              Currency: LKR · 64 employees
            </p>
          ) : (
            <p className="py-4 leading-7">
              Orbit Solution
              <br />
              support@orbitsolution.site
              <br />
              This workspace runs in your browser. No live services are connected.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
function ArrowIcon() {
  return <ChevronRight className="size-3" />;
}
