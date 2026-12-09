import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/sales")({
  head: () => ({
    meta: [
      { title: "Sales & CRM | OrbitNext ERP" },
      {
        name: "description",
        content: "Customers, opportunities and sales pipelines in OrbitNext ERP.",
      },
      { property: "og:title", content: "Sales & CRM | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Customers, opportunities and sales pipelines in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="sales" />;
}
