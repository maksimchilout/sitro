import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import { CarSwitcher } from "@/components/CarSwitcher";
import { Pano360, usePano360Preload } from "@/components/Pano360";
import { useVRSalonPreload, VRSalon } from "@/components/VRSalon";
import { LeadDialog } from "@/components/LeadDialog";
import { FINANCE_LEAD_BUTTON_LABEL, LEAD_CTA_BUTTON_CLASS, TEST_DRIVE_LEAD_BUTTON_LABEL } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AboutUsSection } from "@/components/AboutUsSection";
import { CarGallery } from "@/components/CarGallery";
import { CarSpecsPanel, CarSpecsRoot, CarSpecsTabs } from "@/components/CarSpecs";
import { CarHeroFacts } from "@/components/CarHeroFacts";
import { CarHeroUtp } from "@/components/CarHeroUtp";
import { carMetaDescription, getCarBySlug, getGalleryCategories, type Car } from "@/lib/cars";
import { CAR_SEO, canonicalLink, carProductJsonLd, hasNumericPrice, jsonLdScript, priceAmount, priceLabel } from "@/lib/seo";
import { Phone, CreditCard } from "lucide-react";
import { useRef, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/car/$slug")({
  loader: ({ params }): { car: NonNullable<ReturnType<typeof getCarBySlug>> } => {
    const car = getCarBySlug(params.slug);
    if (!car) throw notFound();
    return { car };
  },
  head: ({ loaderData, params }) => {
    const car = loaderData?.car;
    const seo = CAR_SEO[params.slug];
    const title =
      seo?.title ??
      (car
        ? hasNumericPrice(car.price)
          ? `Купить ${car.name} в Минске, цена от ${priceLabel(car.price)} BYN`
          : `Купить ${car.name} в Минске — ${car.price}`
        : "Citroën");
    const description =
      seo?.description ??
      (car
        ? hasNumericPrice(car.price)
          ? `Купить ${car.name} — цена от ${car.price}. ${carMetaDescription(car)}`
          : `${car.name} — ${car.price}${car.priceNote ? `. ${car.priceNote}` : ""}. ${carMetaDescription(car)}`
        : "");
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: car?.hero ?? "" },
        ...(car && hasNumericPrice(car.price)
          ? [
              { property: "product:price:amount", content: priceAmount(car.price) },
              { property: "product:price:currency", content: "BYN" },
            ]
          : []),
      ],
      links: [
        canonicalLink(`/car/${params.slug}`),
        { rel: "preconnect", href: "https://pano.autohome.com.cn" },
        { rel: "dns-prefetch", href: "https://pano.autohome.com.cn" },
      ],
      scripts: car ? [jsonLdScript(carProductJsonLd(car))] : [],
    };
  },
  component: CarPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center text-muted-foreground">
      Автомобиль не найден
    </div>
  ),
});

function FlatGallery({ images, carName }: { images: string[]; carName: string }) {
  const [activeImg, setActiveImg] = useState(0);
  return (
    <>
      <div className="glass overflow-hidden rounded-2xl bg-black">
        <img src={images[activeImg]} alt={carName} className="aspect-video w-full object-cover" />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {images.map((g, i) => (
          <button
            key={g}
            type="button"
            onClick={() => setActiveImg(i)}
            className={`aspect-[4/3] overflow-hidden rounded-md border transition-all duration-500 ${
              activeImg === i
                ? "border-primary opacity-100"
                : "border-border opacity-50 hover:opacity-90"
            }`}
          >
            <img src={g} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </>
  );
}

function CarPage() {
  const { car } = Route.useLoaderData() as { car: Car };
  const galleryCategories = getGalleryCategories(car.galleryAlbums);
  const specsSectionRef = useRef<HTMLElement>(null);
  useVRSalonPreload(car.panoId, car.vrSalonSrc);
  usePano360Preload(car.pano360, car.pano360Colors);
  useReveal();

  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Header />
      <CarSwitcher active={car.slug} />

      <main className="relative z-10 flex-1">
        {/* HERO */}
        <section className="container mx-auto grid gap-16 px-6 py-24 md:grid-cols-12 md:py-32">
          <div
            className="relative md:col-span-7"
            style={{ animation: "fade-up 1.3s cubic-bezier(0.22,1,0.36,1) both" }}
          >
            <div className="glass overflow-hidden rounded-2xl bg-black">
              <img src={car.hero} alt={car.name} className="aspect-[100/96] h-full w-full object-cover" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center md:col-span-5">
            <div className="eyebrow" style={{ animation: "fade-up 1.2s 0.1s both" }}>
              {car.subtitle}
            </div>
            <h1
              className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl"
              style={{ animation: "fade-up 1.2s 0.2s both" }}
            >
              {car.name}
            </h1>
            <CarHeroUtp style={{ animation: "fade-up 1.2s 0.28s both" }} extras={car.extraUtp} />
            <CarHeroFacts
              facts={car.heroFacts}
              manualUrl={car.manualUrl}
              style={{ animation: "fade-up 1.2s 0.35s both" }}
            />
            <div
              className="mt-10 flex items-baseline gap-4 border-t border-border pt-6"
              style={{ animation: "fade-up 1.2s 0.65s both" }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[1.3rem] tracking-[0.25em] text-muted-foreground">Цена:</span>
                  <span className="font-serif text-xl leading-snug text-gold sm:text-2xl">{car.price}</span>
                </div>
                {car.priceNote &&
                  (car.priceNoteHref ? (
                    <Link
                      to={car.priceNoteHref}
                      className="mt-2 block text-base font-semibold uppercase tracking-[0.1em] text-gold underline decoration-gold/60 underline-offset-2 transition-colors hover:decoration-gold sm:text-lg"
                    >
                      {car.priceNote}
                    </Link>
                  ) : (
                    <p className="mt-2 text-sm uppercase tracking-[0.14em] text-muted-foreground">
                      {car.priceNote}
                    </p>
                  ))}
              </div>
            </div>
            <div
              className="mt-8 flex min-w-0 flex-wrap gap-3"
              style={{ animation: "fade-up 1.2s 0.8s both" }}
            >
              <LeadDialog
                kind="test-drive"
                carName={car.name}
                title="Обратный звонок финансового специалиста"
                trigger={
                  <Button
                    size="lg"
                    className={cn(
                      LEAD_CTA_BUTTON_CLASS,
                      "min-w-0 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto sm:flex-none",
                    )}
                  >
                    <CreditCard className="h-4 w-4 shrink-0" />
                    <span className="text-balance">{FINANCE_LEAD_BUTTON_LABEL}</span>
                  </Button>
                }
              />
              <LeadDialog
                kind="booking"
                carName={car.name}
                title={TEST_DRIVE_LEAD_BUTTON_LABEL}
                trigger={
                  <Button
                    size="lg"
                    variant="outline"
                    className={cn(
                      LEAD_CTA_BUTTON_CLASS,
                      "min-w-0 w-full gap-2 border-border bg-transparent text-foreground hover:bg-accent sm:w-auto sm:flex-none",
                    )}
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span className="text-balance">{TEST_DRIVE_LEAD_BUTTON_LABEL}</span>
                  </Button>
                }
              />
            </div>
          </div>
        </section>

        <div className="divider-thin container mx-auto" />

        {/* 360 */}
        <section className="container mx-auto px-6 py-32">
          <div className="reveal mb-12 text-center">
            <div className="eyebrow">— Обзор 360° —</div>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              Обзор <span className="italic text-gold">360°</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Перетащите изображение для вращения
            </p>
          </div>
          <div className="reveal glass overflow-hidden rounded-2xl">
            <div className="aspect-video w-full">
              <Pano360 key={car.slug} frames={car.pano360} colors={car.pano360Colors} />
            </div>
          </div>
        </section>

        <div className="divider-thin container mx-auto" />

        {/* VR SALON */}
        <section className="container mx-auto px-6 py-32">
          <div className="reveal mb-12 text-center">
            <div className="eyebrow">— Салон VR —</div>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              Салон <span className="italic text-gold">VR</span>
            </h2>
          </div>
          <div className="reveal glass overflow-hidden rounded-2xl">
            <div className="aspect-video w-full">
              <VRSalon key={car.slug} panoId={car.panoId} src={car.vrSalonSrc} />
            </div>
          </div>
        </section>

        <div className="divider-thin container mx-auto" />

        {/* SPECS */}
        <section
          ref={specsSectionRef}
          className="container mx-auto scroll-mt-28 px-6 py-32"
        >
          <div className="reveal mb-12 text-center">
            <div className="eyebrow">— Спецификация —</div>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              Технические <span className="italic text-gold">характеристики</span>
            </h2>
            <p className="mx-auto mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {car.name} · {new Date().getFullYear()}
            </p>
          </div>
          <CarSpecsRoot specGroups={car.specGroups} sectionRef={specsSectionRef}>
            <div className="reveal mb-8">
              <CarSpecsTabs />
            </div>
            <div className="reveal glass rounded-2xl p-6 md:p-10">
              <CarSpecsPanel />
            </div>
          </CarSpecsRoot>
        </section>

        <div className="divider-thin container mx-auto" />

        {/* GALLERY */}
        <section className="container mx-auto px-6 py-32">
          <div className="reveal mb-12 text-center">
            <div className="eyebrow">— Галерея —</div>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              {car.name} <span className="italic text-gold">в деталях</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Выберите категорию и рассмотрите автомобиль с разных ракурсов.
            </p>
          </div>
          <div className="reveal">
            {galleryCategories ? (
              <CarGallery carName={car.name} categories={galleryCategories} />
            ) : (
              <FlatGallery images={car.gallery} carName={car.name} />
            )}
          </div>
        </section>

        {car.slug === "c3-xr" && (
          <>
            <div className="divider-thin container mx-auto" />

            <section className="container mx-auto px-6 py-32">
              <div className="reveal mb-12 text-center">
                <div className="eyebrow">— Видео —</div>
                <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
                  Обзор <span className="italic text-gold">Citroën C3-XR</span>
                </h2>
              </div>

              <div className="reveal mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card/40 shadow-sm">
                <div className="relative aspect-video">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/QSsREhFy5Sk"
                    title="Обзор Citroën C3-XR"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
          </>
        )}

        <div className="divider-thin container mx-auto" />

        {/* WHY CHOOSE */}
        <section className="container mx-auto px-6 py-32">
          <div className="reveal mb-16 text-center">
            <div className="eyebrow">— Почему Citroën —</div>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              {car.name} — <span className="italic text-gold">ваш лучший выбор</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {car.reasons.map((r, i) => (
              <div
                key={r.title}
                className="reveal glass glass-hover rounded-2xl p-10"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-gold font-serif text-xl">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl tracking-wide">{r.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 pb-32">
          <div className="reveal glass relative overflow-hidden rounded-3xl px-8 py-20 text-center md:px-16 md:py-28">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.25), transparent 60%)",
              }}
            />
            <div className="relative">
              <div className="eyebrow">— Ваш следующий шаг —</div>
              <h2 className="mx-auto mt-6 max-w-2xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
                Готовы испытать <span className="italic text-gold">{car.name}</span>?
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-sm text-muted-foreground">
                Запишитесь на персональный тест-драйв — мы перезвоним и
                подготовим всё для встречи в нашем салоне.
              </p>
              <div className="mt-10 flex min-w-0 flex-wrap justify-center gap-3">
                <LeadDialog
                  kind="test-drive"
                  carName={car.name}
                  title="Обратный звонок финансового специалиста"
                  trigger={
                    <Button
                      size="lg"
                      className={cn(
                        LEAD_CTA_BUTTON_CLASS,
                        "min-w-0 max-w-full bg-primary text-primary-foreground hover:bg-primary/90",
                      )}
                    >
                      <span className="text-balance">{FINANCE_LEAD_BUTTON_LABEL}</span>
                    </Button>
                  }
                />
                <LeadDialog
                  kind="booking"
                  carName={car.name}
                  title={TEST_DRIVE_LEAD_BUTTON_LABEL}
                  trigger={
                    <Button
                      size="lg"
                      variant="outline"
                      className={cn(
                        LEAD_CTA_BUTTON_CLASS,
                        "min-w-0 max-w-full border-border bg-transparent hover:bg-accent",
                      )}
                    >
                      <span className="text-balance">{TEST_DRIVE_LEAD_BUTTON_LABEL}</span>
                    </Button>
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <div className="divider-thin container mx-auto" />
        <AboutUsSection />
      </main>
      <Footer />
    </div>
  );
}
