/**
 * Запасной курс USD → BYN, если живой курс НБРБ недоступен.
 * Официальный курс без надбавки 1%.
 */
export const USD_TO_BYN_RATE = 3.05;

const NBRB_USD_URL = "https://api.nbrb.by/exrates/rates/USD?parammode=2";

/** Конвертация USD → BYN по официальному курсу НБРБ (без надбавки), округление до 100 руб. */
export function usdToBynRounded(usd: number, rate = USD_TO_BYN_RATE): number {
  return Math.round((usd * rate) / 100) * 100;
}

/** Формат: «от 92 200 BYN» */
export function formatBynFromUsd(usd: number, rate = USD_TO_BYN_RATE): string {
  const byn = usdToBynRounded(usd, rate);
  return `от ${byn.toLocaleString("ru-RU")} BYN`;
}

function normalizeRate(value: unknown): number | null {
  const rate = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(rate) || rate <= 0) return null;
  return rate;
}

/** Актуальный курс НБРБ; при ошибке — `null`. */
export async function fetchLiveUsdToBynRate(signal?: AbortSignal): Promise<number | null> {
  try {
    const response = await fetch(NBRB_USD_URL, {
      signal,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { Cur_OfficialRate?: number; Cur_Scale?: number };
    const official = normalizeRate(data.Cur_OfficialRate);
    const scale = normalizeRate(data.Cur_Scale) ?? 1;
    if (!official) return null;
    return official / scale;
  } catch {
    return null;
  }
}

/** Живой курс или запасная константа. */
export async function resolveUsdToBynRate(signal?: AbortSignal): Promise<number> {
  const live = await fetchLiveUsdToBynRate(signal);
  return live ?? USD_TO_BYN_RATE;
}
