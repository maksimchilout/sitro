import { useEffect, useState } from "react";
import { resolveUsdToBynRate, USD_TO_BYN_RATE } from "@/lib/currency";

/** Курс USD→BYN: сначала константа, затем актуальный НБРБ (если доступен). */
export function useUsdBynRate(): number {
  const [rate, setRate] = useState(USD_TO_BYN_RATE);

  useEffect(() => {
    const controller = new AbortController();

    void resolveUsdToBynRate(controller.signal).then((next) => {
      if (!controller.signal.aborted) setRate(next);
    });

    return () => controller.abort();
  }, []);

  return rate;
}
