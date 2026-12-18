import { CARS, type Car } from "./cars";

export const SITE_ORIGIN = "https://citroen-avto.by";

export function hasNumericPrice(price: string): boolean {
  return /\d/.test(price);
}

/** Числовая цена для Schema.org Offer, напр. "69900". */
export function priceAmount(price: string): string {
  return price.replace(/\s*BYN\s*$/i, "").replace(/\s/g, "");
}

/** Цена без валюты для текста, напр. "69 900". */
export function priceLabel(price: string): string {
  return price.replace(/\s*BYN\s*$/i, "").trim();
}

export function canonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function canonicalLink(path = "/") {
  return { rel: "canonical" as const, href: canonicalUrl(path) };
}

function siteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return SITE_ORIGIN;
}

function absoluteUrl(path: string): string {
  const origin = siteOrigin();
  if (!origin) return path;
  return new URL(path, origin).href;
}

function carPriceLine(car: Car): string {
  if (!hasNumericPrice(car.price)) {
    return car.priceNote ? `${car.name}: ${car.price}. ${car.priceNote}` : `${car.name}: ${car.price}`;
  }
  return `${car.name} от ${car.price}`;
}

const PRICE_LINE = CARS.map(carPriceLine).join(", ");

export const HOME_SEO = {
  title: "Купить Citroen в Минске, цены на новые Ситроены",
  description: `Кроссоверы Citroën 2026 года: ${PRICE_LINE}. 3 года гарантии от завода (или 100 000 км). Шоурум в Минске!`,
} as const;

function carSeoDescription(car: Car): string {
  if (!hasNumericPrice(car.price)) {
    const note = car.priceNote ? ` ${car.priceNote}` : "";
    return `${car.name} 2026 года — ${car.price}.${note} 3 года гарантии от завода (или 100 000 км). Шоурум в Минске!`;
  }
  return `Купить ${car.name} 2026 года выпуска — цена от ${car.price}. 3 года гарантии от завода (или 100 000 км). Шоурум в Минске!`;
}

export const CAR_SEO: Record<string, { title: string; description: string }> = Object.fromEntries(
  CARS.map((car) => [
    car.slug,
    {
      title: hasNumericPrice(car.price)
        ? `Купить ${car.name} в Минске, цена от ${priceLabel(car.price)} BYN`
        : `Купить ${car.name} в Минске — ${car.price}`,
      description: carSeoDescription(car),
    },
  ]),
);

function carOffer(car: Car) {
  if (!hasNumericPrice(car.price)) {
    return {
      "@type": "Offer" as const,
      url: absoluteUrl(`/car/${car.slug}`),
      availability: "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
    };
  }
  return {
    "@type": "Offer" as const,
    url: absoluteUrl(`/car/${car.slug}`),
    priceCurrency: "BYN",
    price: priceAmount(car.price),
    availability: "https://schema.org/InStock",
    priceValidUntil: `${new Date().getFullYear()}-12-31`,
    itemCondition: "https://schema.org/NewCondition",
  };
}

export function carProductJsonLd(car: Car) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: car.name,
    description: carSeoDescription(car),
    image: absoluteUrl(car.hero),
    brand: { "@type": "Brand", name: "Citroën" },
    offers: carOffer(car),
  };
}

export function homeProductsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Citroën в Минске — актуальные цены",
    itemListElement: CARS.map((car, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: car.name,
        url: absoluteUrl(`/car/${car.slug}`),
        image: absoluteUrl(car.hero),
        brand: { "@type": "Brand", name: "Citroën" },
        offers: carOffer(car),
      },
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(data),
  };
}
