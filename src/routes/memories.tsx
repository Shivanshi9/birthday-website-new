import { createFileRoute } from "@tanstack/react-router";
import { MemoriesPage } from "@/components/MemoriesPage";

export const Route = createFileRoute("/memories")({
  head: () => ({
    meta: [
      { title: "Our Friendship Journey — Happy Birthday RV" },
      { name: "description", content: "A timeline of memories that made our friendship special." },
      { property: "og:title", content: "Our Friendship Journey — Happy Birthday RV" },
      { property: "og:description", content: "A timeline of memories that made our friendship special." },
    ],
  }),
  component: MemoriesPage,
});
