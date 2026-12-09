import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/erp/module-page";
export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | OrbitNext ERP" },
      { name: "description", content: "Teams, timelines and project progress in OrbitNext ERP." },
      { property: "og:title", content: "Projects | OrbitNext ERP" },
      {
        property: "og:description",
        content: "Teams, timelines and project progress in OrbitNext ERP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <ModulePage module="projects" />;
}
