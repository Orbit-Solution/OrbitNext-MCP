import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ai-studio")({
  beforeLoad: () => {
    throw redirect({ href: "https://erp.orbitsolution.site/portal" });
  },
});
