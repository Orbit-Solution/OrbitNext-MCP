import { createFileRoute } from "@tanstack/react-router";
import { Overview } from "@/components/erp/overview";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview | OrbitNext ERP" },
      {
        name: "description",
        content: "Your business overview: financial performance, sales, stock, and activity.",
      },
      { property: "og:title", content: "Overview | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Your business overview: financial performance, sales, stock, and activity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <Overview />;
}
