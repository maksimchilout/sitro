import { CARS } from "./cars";
import { priceLabel } from "./seo";

export type PressArticle = {
  title: string;
  excerpt: string;
  href: string;
  image: string;
  source: string;
};

const bySlug = Object.fromEntries(CARS.map((c) => [c.slug, c]));
const c3xr = priceLabel(bySlug["c3-xr"]!.price);

export const PRESS_ARTICLES: {
  featured: PressArticle;
  side: PressArticle[];
} = {
  featured: {
    title: "Расход меньше 6 литров и кредит без аванса: сколько осталось новых Citroën C3-XR",
    excerpt:
      "В компании citroen-avto.by рассказали, почему машины первой партии быстро разобрали, на каких условиях можно забрать оставшиеся C3-XR и когда ждать новых поставок.",
    href: "https://av.by/news/rn_citroen-avto-by_c3-xr_pochti_raskupili",
    image: "/media/press/av-c3-xr-pochti-raskupili.jpg",
    source: "AV.BY",
  },
  side: [
    {
      title: "Новые CITROËN белорусской сборки уже можно взять в кредит. Первоначальный взнос от 3,99%",
      excerpt: `В Беларуси стартовали продажи CITROËN 2026 года белорусской сборки — C3-XR, C5 Aircross и C5 X. Актуальные цены: C3-XR от ${c3xr} рублей; C5 Aircross и C5 X — проданы, доступны под заказ с завода. Доступен кредит с первоначальным взносом от 3,99%, заводская гарантия 3 года или 100 000 км.`,
      href: "https://av.by/news/rn_novuye_citroeny_v_kredit",
      image: "/media/press/av-citroen-credit.jpg",
      source: "AV.BY",
    },
    {
      title: `В Беларуси представили три модели бензинового Citroën. Цены от ${c3xr} рублей`,
      excerpt:
        "48 автомобилей из Китая — в Беларуси представили три модели CITROËN белорусской сборки: C3-XR, C5 Aircross и C5 X.",
      href: "https://av.by/news/rn_tri_modeli_citroen_electro_car_by",
      image: "/media/press/av-tri-modeli.jpg",
      source: "AV.BY",
    },
    {
      title: "В Беларуси начали собирать Citroën. Сколько стоят новые кроссоверы в кредит?",
      excerpt:
        "На заводе «Юнисон» началась сборка Citroën — C3-XR, C5 Aircross и C5 X. Рассказываем о ценах, сервисе и ежемесячных платежах по кредиту.",
      href: "https://myfin.by/article/avto/v-belarusi-nacali-sobirat-citroen-skolko-stoat-novye-krossovery-v-kredit-46309",
      image: "/media/press/myfin-citroen.jpg",
      source: "Myfin.by",
    },
    {
      title: "В Беларуси начали собирать Citroen. Узнали, откуда машинокомплекты и что с гарантией",
      excerpt:
        "«ЯАР Групп» начала продажу первой партии Citroën белорусской сборки — 48 автомобилей с завода «Юнисон». Машинокомплекты поставляет DPCA, действует заводская гарантия 3 года или 100 000 км.",
      href: "https://officelife.by/news/72532-v-belarusi-nachali-sobirat-citroen-uznali-otkuda-mashinokomplekty-i-chto-s-garantiey/",
      image: "/media/press/officelife-citroen.jpg",
      source: "OfficeLife",
    },
  ],
};
