import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import { LeadDialog } from "@/components/LeadDialog";
import { Button } from "@/components/ui/button";
import { STOCK_CARS, STOCK_PRICE_NOTE, type StockCar } from "@/lib/stock";
import { formatBynFromUsd } from "@/lib/currency";
import { LEAD_CTA_BUTTON_CLASS } from "@/lib/contact";

const STOCK_CALL_BUTTON_LABEL = "Заказать звонок";
const STOCK_CREDIT_BUTTON_LABEL = "Рассчитать кредит";
import { canonicalLink } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";
import { useUsdBynRate } from "@/hooks/use-usd-byn-rate";
import { ChevronLeft, ChevronRight, CreditCard, FileText, Phone, X } from "lucide-react";

/** Высота блока цен под 4 строки — линия-разделитель на одной высоте у обеих карточек. */
const PRICE_BLOCK_MIN_CLASS = "min-h-[12.5rem]";

export const Route = createFileRoute("/v-nalichii")({
  head: () => ({
    meta: [
      { title: "В наличии — Citroën Belarus" },
      {
        name: "description",
        content:
          "Автомобили Citroën в наличии: C5 Aircross и C5 X. Кредит под сделку, оцинкованный кузов, контроль Stellantis.",
      },
    ],
    links: [canonicalLink("/v-nalichii")],
  }),
  component: InStockPage,
});

function StockCardCarousel({
  images,
  labels,
  alt,
  imagePosition,
}: {
  images: string[];
  labels?: string[];
  alt: string;
  imagePosition?: string;
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const hasCarousel = count > 1;

  const go = (delta: number) => {
    setIndex((i) => (i + delta + count) % count);
  };

  return (
    <div className="relative aspect-[100/86] shrink-0 overflow-hidden bg-black">
      <img
        src={images[index]}
        alt={labels?.[index] ? `${alt} — ${labels[index]}` : alt}
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
        className="h-full w-full object-cover opacity-90 transition-all duration-[1200ms] group-hover:scale-110 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />

      {hasCarousel && (
        <>
          <button
            type="button"
            aria-label="Предыдущее фото"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 hover:text-gold"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Следующее фото"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 hover:text-gold"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-0 right-0 z-10 flex flex-col items-center gap-2">
            {labels?.[index] && (
              <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {labels[index]}
              </span>
            )}
            <div className="flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Фото ${i + 1}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-5 bg-gold" : "w-1.5 bg-white/45 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StockCarCard({
  car,
  index,
  onOpenKp,
  kpOpen,
  usdBynRate,
}: {
  car: StockCar;
  index: number;
  onOpenKp?: (car: StockCar) => void;
  kpOpen?: boolean;
  usdBynRate: number;
}) {
  const openKp = () => {
    if (car.kpPages?.length || car.kpUrl) onOpenKp?.(car);
  };

  return (
    <div
      className="reveal group glass glass-hover relative flex h-full flex-col overflow-hidden rounded-2xl"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <StockCardCarousel
        images={car.images}
        labels={car.imageLabels}
        alt={car.name}
        imagePosition={car.imagePosition}
      />

      <div
        onClick={openKp}
        className={cn(
          "relative z-[1] flex min-h-0 flex-1 flex-col px-4 py-6 sm:px-5",
          (car.kpPages?.length || car.kpUrl) && "cursor-pointer",
        )}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1">
            <div className="eyebrow whitespace-nowrap opacity-70">{car.subtitle}</div>
            <h3 className="mt-2 font-serif text-xl tracking-tight sm:text-2xl">{car.name}</h3>

            <ul className="mt-4 list-none space-y-2 text-[0.9rem] leading-relaxed text-muted-foreground">
              {car.utp.map((item, i) => (
                <li
                  key={item}
                  className={cn(
                    i < 2 && "rounded px-1.5 py-0.5 text-[var(--selection-fg)] bg-[var(--selection-bg)]",
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>

            <ul className="mt-3 space-y-2 text-[0.9rem] leading-relaxed text-muted-foreground">
              {car.facts.map((fact) => (
                <li key={`${fact.label ?? ""}-${fact.value}`}>
                  {fact.label ? (
                    <>
                      <span className="text-foreground/75">{fact.label}:</span> {fact.value}
                    </>
                  ) : (
                    fact.value
                  )}
                </li>
              ))}
            </ul>

            {(car.kpPages?.length || car.kpUrl) && (
              <Button
                type="button"
                variant="outline"
                aria-expanded={kpOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  openKp();
                }}
                className={cn(
                  "!h-auto min-h-10 w-full gap-2 whitespace-normal rounded-xl border-2 border-gold/45 bg-gold/10 px-3 py-2.5 text-center text-xs font-bold uppercase leading-snug tracking-[0.06em] text-gold hover:border-gold hover:bg-gold/20 hover:text-gold sm:min-h-11 sm:px-4 sm:text-sm sm:tracking-[0.1em]",
                  kpOpen && "border-gold bg-gold/20",
                )}
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span className="min-w-0 text-balance">Коммерческое предложение (PDF)</span>
              </Button>
            )}
          </div>

          {car.prices && car.prices.length > 0 && (
            <div className={cn("mt-6 space-y-2 border-t border-border pt-4", PRICE_BLOCK_MIN_CLASS)}>
              {car.prices.map((row, i) => {
                const showGroup = Boolean(row.group && row.group !== car.prices?.[i - 1]?.group);
                return (
                  <div key={`${row.group ?? ""}-${row.label}`} className="space-y-1">
                    {showGroup && (
                      <div className="pt-1 text-xs font-bold uppercase tracking-[0.12em] text-foreground/70 first:pt-0">
                        {row.group}
                      </div>
                    )}
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-semibold tracking-normal text-foreground/80 sm:text-[0.95rem]">
                        {row.label}:
                      </span>
                      <span className="font-serif text-lg font-medium leading-snug text-gold sm:text-xl">
                        {formatBynFromUsd(row.usd, usdBynRate)}*
                      </span>
                    </div>
                  </div>
                );
              })}
              <p className="pt-2 text-[0.7rem] leading-snug text-muted-foreground">{STOCK_PRICE_NOTE}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StockKpPanel({
  car,
  onClose,
}: {
  car: StockCar;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [car.id]);

  if (!car.kpPages?.length && !car.kpUrl) return null;

  return (
    <div
      ref={panelRef}
      className="reveal mx-auto mt-10 max-w-7xl overflow-hidden rounded-2xl border border-border bg-background/80 shadow-lg backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300 sm:mt-12"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow opacity-70">Коммерческое предложение</div>
          <p className="truncate font-serif text-lg tracking-tight sm:text-xl">{car.name}</p>
        </div>
        {car.kpUrl && (
          <a
            href={car.kpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-sm text-muted-foreground underline underline-offset-2 transition-colors hover:text-gold"
          >
            Скачать PDF
          </a>
        )}
      </div>

      <div className="space-y-2 bg-muted/30 p-2 sm:space-y-3 sm:p-3">
        {(car.kpPages ?? []).map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Коммерческое предложение — ${car.name}, страница ${index + 1}`}
            className="block h-auto w-full rounded-lg border border-border bg-white shadow-sm"
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="border-t border-border p-4 sm:p-5">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onClose}
          className="min-h-12 w-full gap-2 rounded-2xl border-2 border-border text-sm font-bold uppercase tracking-[0.1em] hover:bg-accent sm:min-h-14 sm:text-base"
        >
          <X className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          Закрыть коммерческое предложение
        </Button>
      </div>
    </div>
  );
}

function InStockPage() {
  useReveal();
  const usdBynRate = useUsdBynRate();
  const [openKpCar, setOpenKpCar] = useState<StockCar | null>(null);

  const handleOpenKp = (car: StockCar) => {
    setOpenKpCar(car);
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Header />
      <main className="relative z-10 flex-1">
        <section className="container mx-auto px-6 pt-12 pb-32 md:pt-16 md:pb-40">
          <div className="mb-10 text-center md:mb-14">
            <div className="eyebrow">— Каталог —</div>
            <h1 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              В <span className="italic text-gold">наличии</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Автомобили, доступные к покупке. Склад в Китае — доставка и оформление под ключ.
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl items-stretch gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
            {STOCK_CARS.map((car, i) => (
              <StockCarCard
                key={car.id}
                car={car}
                index={i}
                onOpenKp={handleOpenKp}
                kpOpen={openKpCar?.id === car.id}
                usdBynRate={usdBynRate}
              />
            ))}
          </div>

          {openKpCar && <StockKpPanel car={openKpCar} onClose={() => setOpenKpCar(null)} />}

          <div className="reveal mx-auto mt-16 grid max-w-7xl gap-4 sm:mt-20 sm:grid-cols-2 sm:gap-6 md:gap-14">
            <LeadDialog
              kind="booking"
              carName="Citroën"
              title={STOCK_CALL_BUTTON_LABEL}
              trigger={
                <Button
                  size="lg"
                  className={cn(
                    LEAD_CTA_BUTTON_CLASS,
                    "min-h-16 w-full gap-3 rounded-2xl bg-primary text-base font-bold uppercase tracking-[0.12em] text-primary-foreground hover:bg-primary/90 sm:min-h-20 sm:px-6 sm:py-5 sm:text-lg",
                  )}
                >
                  <Phone className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
                  <span className="text-balance">{STOCK_CALL_BUTTON_LABEL}</span>
                </Button>
              }
            />
            <LeadDialog
              kind="test-drive"
              carName="Citroën"
              title={STOCK_CREDIT_BUTTON_LABEL}
              trigger={
                <Button
                  size="lg"
                  variant="outline"
                  className={cn(
                    LEAD_CTA_BUTTON_CLASS,
                    "min-h-16 w-full gap-3 rounded-2xl border-2 border-border bg-transparent text-base font-bold uppercase tracking-[0.08em] text-foreground hover:bg-accent sm:min-h-20 sm:px-6 sm:py-5 sm:text-lg",
                  )}
                >
                  <CreditCard className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
                  <span className="text-balance leading-tight">{STOCK_CREDIT_BUTTON_LABEL}</span>
                </Button>
              }
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
