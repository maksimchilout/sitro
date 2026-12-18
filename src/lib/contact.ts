export const PHONES = [
  { display: "+375 (29) 649-99-43", tel: "+375296499943" },
  { display: "+375 (33) 649-99-93", tel: "+375336499993" },
] as const;

export const CONTACT_EMAIL = "info@electro-car.by";

export const COMPANY_UNP = "692210762";

/** Текст кнопки заявки на консультацию по финансовым программам. */
export const FINANCE_LEAD_BUTTON_LABEL = "Рассчитать кредит от 3,99%";

/** Текст кнопки заявки на тест-драйв. */
export const TEST_DRIVE_LEAD_BUTTON_LABEL = "Записаться на тестдрайв на Свердлова, 23";

/** Общие классы для длинных CTA-кнопок заявок (перенос текста на узких экранах). */
export const LEAD_CTA_BUTTON_CLASS =
  "!h-auto min-h-10 min-w-0 max-w-full whitespace-normal px-4 py-2.5 text-center leading-snug sm:max-w-none [&_span]:min-w-0";

export const ELECTRO_CAR_URL = "https://electro-car.by/";

/** Страница политики обработки персональных данных на сайте. */
export const PRIVACY_POLICY_PATH = "/h";

/** HTML-обёртка с заголовком вкладки «Положение о гарантии». */
export const WARRANTY_PDF_URL = "/polozenie-o-garantii.html";

// /** HTML-обёртка с заголовком вкладки «Финансовые программы». */
// export const FINANCE_PROGRAMS_PDF_URL = "/finansovye-programmy.html";

export const YANDEX_ROUTE_URL =
  "https://yandex.by/maps/157/minsk/house/Zk4YcwFiSEYBQFtpfXR5eHVnZw==/?ll=27.562137%2C53.889943&z=17";

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "https://www.youtube.com/@citroenavto" },
  { label: "Instagram", href: "https://www.instagram.com/citroen.avto.belarus" },
  { label: "TikTok", href: "https://www.tiktok.com/@citroenavto" },
] as const;
