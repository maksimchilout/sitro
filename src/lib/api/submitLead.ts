import type { LeadInput } from "@/lib/lead-schema";
import {
  CLIENT_BITRIX_WEBHOOK_URL,
  CLIENT_LEAD_SITE_NAME,
  LEAD_FORM_TITLES,
} from "@/lib/lead-config";

type BitrixResponse = {
  result?: number;
  error?: string;
  error_description?: string;
};

function buildBitrixFields(data: LeadInput) {
  const formTitle = LEAD_FORM_TITLES[data.kind];
  return {
    TITLE: `${formTitle} — ${data.name}`,
    NAME: data.name,
    PHONE: [{ VALUE: data.phone, VALUE_TYPE: "MOBILE" }],
    SOURCE_DESCRIPTION: CLIENT_LEAD_SITE_NAME,
    COMMENTS: [
      `Сайт: ${CLIENT_LEAD_SITE_NAME}`,
      `Тип заявки: ${formTitle}`,
      `Модель: ${data.carName}`,
      "Согласие на обработку персональных данных: да",
    ].join("\n"),
  };
}

async function submitToBitrixDirect(data: LeadInput): Promise<void> {
  const response = await fetch(`${CLIENT_BITRIX_WEBHOOK_URL}/crm.lead.add.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: buildBitrixFields(data) }),
  });

  const payload = (await response.json().catch(() => ({}))) as BitrixResponse;

  if (!response.ok || payload.error) {
    throw new Error(payload.error_description ?? payload.error ?? "Не удалось отправить заявку");
  }
}

/** PHP на Apache; не бросаем наружу — при любой проблеме уходим на Bitrix. */
async function submitToApi(data: LeadInput): Promise<boolean> {
  try {
    const response = await fetch("/api/lead.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };

    return Boolean(response.ok && payload.ok);
  } catch {
    return false;
  }
}

/**
 * Для обычного static dist:
 * 1) сразу Bitrix из браузера (CORS у webhook есть),
 * 2) если не вышло — PHP /api/lead.php на том же хостинге.
 */
export async function submitLead(data: LeadInput): Promise<void> {
  try {
    await submitToBitrixDirect(data);
    return;
  } catch {
    // adblock / сеть — пробуем серверный PHP
  }

  const viaApi = await submitToApi(data);
  if (!viaApi) {
    throw new Error("Не удалось отправить заявку");
  }
}
