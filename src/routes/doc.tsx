import { createFileRoute } from "@tanstack/react-router";
import { DocumentationPage } from "@/routes/-documentation";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/doc")({
  head: () => ({
    meta: [
      { title: "Документация — Citroën Belarus" },
      {
        name: "description",
        content:
          "Документация для автомобилей Citroën: руководства по эксплуатации и положение о гарантии.",
      },
    ],
    links: [canonicalLink("/doc")],
  }),
  component: DocumentationPage,
});

