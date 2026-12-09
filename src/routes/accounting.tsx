import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/accounting")({
  head: () => ({
    meta: [
      { title: "Accounting | OrbitNext ERP" },
      {
        name: "description",
        content: "Invoices, payments and financial performance in OrbitNext ERP.",
      },
      { property: "og:title", content: "Accounting | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Invoices, payments and financial performance in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="accounting" />;
}
