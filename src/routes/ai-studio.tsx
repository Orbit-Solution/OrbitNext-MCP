import { createFileRoute } from "@tanstack/react-router";
import { AIStudio } from "@/components/erp/ai-studio";
export const Route = createFileRoute("/ai-studio")({
  head: () => ({
    meta: [
      { title: "AI Studio | OrbitNext ERP" },
      {
        name: "description",
        content:
          "Explore simulated AI agents, MCP configuration and business development in OrbitNext AI Studio.",
      },
      { property: "og:title", content: "AI Studio | OrbitNext ERP" },
      {
        property: "og:description",
        content:
          "Explore simulated AI agents, MCP configuration and business development in OrbitNext AI Studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <AIStudio />;
}
