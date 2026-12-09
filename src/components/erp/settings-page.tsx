import { useEffect, useState } from "react";
import { Save, Building2, User, Coins, SlidersHorizontal, Plug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "./shared";
import { toast } from "sonner";
const defaults = {
  company: "Serendib Trading (Pvt) Ltd",
  email: "hello@serendibtrading.lk",
  address: "42 Park Street, Colombo 02, Sri Lanka",
  name: "Akila Wijerama",
  profileEmail: "admin@orbitsolution.site",
  currency: "LKR",
  density: "Comfortable",
  notifications: true,
};
export function SettingsPage() {
  const [settings, setSettings] = useState(defaults);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("orbitnext-settings");
      if (saved) setSettings({ ...defaults, ...JSON.parse(saved) });
    } catch {
      localStorage.removeItem("orbitnext-settings");
    }
  }, []);
  function field(key: "company" | "email" | "address" | "name" | "profileEmail", label: string) {
    return (
      <label>
        <span className="field-label">{label}</span>
        <input
          className="field"
          value={settings[key]}
          type={key.toLowerCase().includes("email") ? "email" : "text"}
          required
          onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
        />
      </label>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        localStorage.setItem("orbitnext-settings", JSON.stringify(settings));
        document.documentElement.dataset["density"] = settings.density;
        toast.success("Settings saved to this demo workspace");
      }}
    >
      <PageHeading title="Settings" subtitle="A workspace that works the way you do.">
        <Button>
          <Save />
          Save changes
        </Button>
      </PageHeading>
      <div className="max-w-4xl divide-y divide-border">
        {[
          {
            title: "Company information",
            icon: Building2,
            description: "Your business identity in OrbitNext.",
            content: (
              <div className="grid gap-5 sm:grid-cols-2">
                {field("company", "Company name")}
                {field("email", "Company email")}
                <div className="sm:col-span-2">{field("address", "Business address")}</div>
              </div>
            ),
          },
          {
            title: "User profile",
            icon: User,
            description: "Your account in this demo workspace.",
            content: (
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Full name")}
                {field("profileEmail", "Email address")}
                <p className="text-xs text-muted-foreground sm:col-span-2">
                  Role: Administrator · Demo sign-in credentials remain unchanged.
                </p>
              </div>
            ),
          },
          {
            title: "Currency & region",
            icon: Coins,
            description: "Financial and regional preferences.",
            content: (
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Currency</span>
                  <select
                    className="field"
                    value={settings.currency}
                    onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  >
                    <option value="LKR">LKR — Sri Lankan Rupee</option>
                  </select>
                </label>
                <label>
                  <span className="field-label">Time zone</span>
                  <input className="field" readOnly value="Asia/Colombo (UTC +05:30)" />
                </label>
              </div>
            ),
          },
          {
            title: "Appearance preferences",
            icon: SlidersHorizontal,
            description: "Small adjustments, a more personal workspace.",
            content: (
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="field-label">Table density</span>
                  <select
                    className="field"
                    value={settings.density}
                    onChange={(e) => {
                      setSettings({ ...settings, density: e.target.value });
                      document.documentElement.dataset["density"] = e.target.value;
                    }}
                  >
                    <option>Comfortable</option>
                    <option>Compact</option>
                  </select>
                </label>
                <label className="flex items-center gap-3 text-xs">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={settings.notifications}
                    onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                  />
                  Demo email notification preference
                </label>
              </div>
            ),
          },
          {
            title: "MCP testing information",
            icon: Plug,
            description: "A preview of what’s coming next.",
            content: (
              <div>
                <span className="status warning">MCP – Testing Stage</span>
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  All AI agent connections, connection tests, and generated previews are simulated.
                  No external AI services or live MCP server are connected.
                </p>
              </div>
            ),
          },
        ].map((s) => (
          <section key={s.title} className="grid gap-6 py-8 first:pt-2 md:grid-cols-[240px_1fr]">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <s.icon className="size-4 text-muted-foreground" />
                {s.title}
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{s.description}</p>
            </div>
            <div>{s.content}</div>
          </section>
        ))}
      </div>
    </form>
  );
}
