import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory | OrbitNext ERP" },
      { name: "description", content: "Products, warehouses and stock levels in OrbitNext ERP." },
      { property: "og:title", content: "Inventory | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Products, warehouses and stock levels in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="inventory" />;
}
