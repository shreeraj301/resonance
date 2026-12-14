import { createFileRoute, redirect } from "@tanstack/react-router";
import { Studio } from "@/components/studio";

export const Route = createFileRoute("/")({
  beforeLoad: ({ location }) => {
    const search = new URLSearchParams(location.searchStr);
    if (search.get("classic") === "true" || search.has("install")) return;
    throw redirect({ href: "./resonance-2.0.html", reloadDocument: true, statusCode: 302 });
  },
  component: Studio,
});
