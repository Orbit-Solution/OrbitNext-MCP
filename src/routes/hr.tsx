import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/hr")({
  head: () => ({
    meta: [
      { title: "Human Resources | OrbitNext ERP" },
      { name: "description", content: "Your people, attendance and leave in OrbitNext ERP." },
      { property: "og:title", content: "Human Resources | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Your people, attendance and leave in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="hr" />;
}
