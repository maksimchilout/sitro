import { FINANCE_LEAD_BUTTON_LABEL, TEST_DRIVE_LEAD_BUTTON_LABEL } from "./contact";
import type { LeadInput } from "./lead-schema";

/** Для статического dist: вебхук попадает в сборку (см. .env.example). */
export const CLIENT_BITRIX_WEBHOOK_URL = (
  import.meta.env.VITE_BITRIX_WEBHOOK_URL?.trim() ||
  "https://electro-car.bitrix24.by/rest/3422/v5vvb6c0gtibe6bz"
).replace(/\/$/, "");

export const CLIENT_LEAD_SITE_NAME =
  import.meta.env.VITE_LEAD_SITE_NAME?.trim() || "Citroën Belarus (сайт)";

export const LEAD_FORM_TITLES: Record<LeadInput["kind"], string> = {
  "test-drive": FINANCE_LEAD_BUTTON_LABEL,
  booking: TEST_DRIVE_LEAD_BUTTON_LABEL,
};
