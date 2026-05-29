import { createFileRoute } from "@tanstack/react-router";
import { WelcomePage } from "@/components/WelcomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday RV ❤️" },
      { name: "description", content: "A heartfelt birthday surprise for RV — open your gift." },
      { property: "og:title", content: "Happy Birthday RV ❤️" },
      { property: "og:description", content: "A heartfelt birthday surprise for RV — open your gift." },
    ],
  }),
  component: WelcomePage,
});
