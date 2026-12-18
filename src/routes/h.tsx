import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyPage } from "@/routes/-privacy";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/h")({
  head: () => ({
    meta: [
      { title: "Политика об обработке персональных данных — Citroën Belarus" },
      {
        name: "description",
        content:
          "Политика обработки персональных данных ООО «ЯАР Групп» — официальный дилер Citroën в Беларуси.",
      },
    ],
    links: [canonicalLink("/h")],
  }),
  component: PrivacyPolicyPage,
});
