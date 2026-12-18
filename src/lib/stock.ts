export type StockCarFact = {
  label?: string;
  value: string;
};

export type StockPrice = {
  label: string;
  /** Цена в USD (источник); на сайте показывается в BYN по курсу НБРБ */
  usd: number;
  /** Группа комплектации (Pro / Max) — заголовок над блоком цен */
  group?: string;
};

export const STOCK_PRICE_NOTE =
  "*Ориентировочная цена под заказ; зависит от курса валют, комплектации и условий поставки.";

export type StockCar = {
  id: string;
  name: string;
  subtitle: string;
  /** Одно фото или несколько для карусели цветов */
  images: string[];
  /** Подписи к слайдам карусели (например, цвет) */
  imageLabels?: string[];
  /** object-position для выравнивания авто в кадре */
  imagePosition?: string;
  utp: string[];
  facts: StockCarFact[];
  prices?: StockPrice[];
  /** Ссылка на PDF коммерческого предложения */
  kpUrl?: string;
  /** Страницы КП как изображения (для показа в потоке страницы) */
  kpPages?: string[];
};

export const STOCK_CARS: StockCar[] = [
  {
    id: "c5-aircross",
    name: "Citroën C5 Aircross",
    subtitle: "Компактный кроссовер",
    images: ["/cars/Vnalichii/c5aircross/2.jpg"],
    imagePosition: "center 44%",
    utp: [
      "Доступен кредит под сделку",
      "Авто в наличии на нашем складе в Китае",
      "Авто выпущены под контролем Stellantis (в прошлом PCA)",
      "Полностью оцинкованный кузов",
    ],
    facts: [
      { label: "Год выпуска", value: "2026" },
      { label: "Комплектация", value: "MAX" },
      { label: "Цвет кузова", value: "белый" },
      { label: "Коробка передач", value: "8-ступенчатый автомат Aisin AT8" },
      { label: "Габариты", value: "4510×1860×1705 мм" },
    ],
    prices: [
      { label: "Цена", usd: 33730 },
      { label: "Цена с льготой", usd: 28795 },
    ],
    kpUrl: "/cars/Vnalichii/c5aircross/kp-c5-aircross.pdf",
    kpPages: [
      "/cars/Vnalichii/c5aircross/kp/page-1.jpg",
      "/cars/Vnalichii/c5aircross/kp/page-2.jpg",
      "/cars/Vnalichii/c5aircross/kp/page-3.jpg",
      "/cars/Vnalichii/c5aircross/kp/page-4.jpg",
      "/cars/Vnalichii/c5aircross/kp/page-5.jpg",
    ],
  },
  {
    id: "c5-x",
    name: "Citroën C5 X",
    subtitle: "Кроссбэк · Pro и Max",
    images: [
      "/cars/Vnalichii/c5x/2.png",
      "/cars/Vnalichii/c5x/3.png",
      "/cars/Vnalichii/c5x/1.png",
      "/cars/Vnalichii/c5x/4.png",
    ],
    imageLabels: ["белый", "серебристый", "серый", "зелёный"],
    imagePosition: "center 62%",
    utp: [
      "Доступен кредит под сделку",
      "Авто в наличии на нашем складе в Китае",
      "Авто выпущены под контролем Stellantis (в прошлом PCA)",
      "Полностью оцинкованный кузов",
    ],
    facts: [
      { label: "Год выпуска", value: "2025" },
      { label: "Комплектация", value: "Pro / Max" },
      { label: "Цвет кузова", value: "белый, серебристый, серый, зелёный" },
      { label: "Коробка передач", value: "8-ступенчатый автомат Aisin AT8" },
      { label: "Габариты", value: "4805×1865×1505 мм" },
    ],
    prices: [
      { group: "Pro", label: "Цена", usd: 29220 },
      { group: "Pro", label: "Цена с льготой", usd: 25025 },
      { group: "Max", label: "Цена", usd: 31420 },
      { group: "Max", label: "Цена с льготой", usd: 26730 },
    ],
    kpUrl: "/cars/Vnalichii/c5x/kp-c5x.pdf",
    kpPages: [
      "/cars/Vnalichii/c5x/kp/page-1.jpg",
      "/cars/Vnalichii/c5x/kp/page-2.jpg",
      "/cars/Vnalichii/c5x/kp/page-3.jpg",
      "/cars/Vnalichii/c5x/kp/page-4.jpg",
    ],
  },
];
