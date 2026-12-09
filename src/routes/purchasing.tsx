import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/purchasing")({
  head: () => ({
    meta: [
      { title: "Purchasing | OrbitNext ERP" },
      {
        name: "description",
        content: "Suppliers, purchase orders and deliveries in OrbitNext ERP.",
      },
      { property: "og:title", content: "Purchasing | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Suppliers, purchase orders and deliveries in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="purchasing" />;
}
