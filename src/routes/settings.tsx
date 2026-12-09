import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/erp/settings-page";
export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings | OrbitNext ERP" },
      {
        name: "description",
        content: "Manage company, profile and workspace preferences in OrbitNext ERP.",
      },
      { property: "og:title", content: "Settings | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Manage company, profile and workspace preferences in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <SettingsPage />;
}
