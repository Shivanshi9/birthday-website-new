import { createFileRoute } from "@tanstack/react-router";
import { LetterPage } from "@/components/LetterPage";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "A Letter For You — Happy Birthday RV" },
      { name: "description", content: "A heartfelt birthday letter for RV." },
      { property: "og:title", content: "A Letter For You — Happy Birthday RV" },
      { property: "og:description", content: "A heartfelt birthday letter for RV." },
    ],
  }),
  component: LetterPage,
});
