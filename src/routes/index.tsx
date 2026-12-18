import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import { AboutUsSection } from "@/components/AboutUsSection";
import { MediaAboutUsSection } from "@/components/MediaAboutUsSection";
import { CarHeroFacts } from "@/components/CarHeroFacts";
import { CarHeroUtp } from "@/components/CarHeroUtp";
import { LeadDialog } from "@/components/LeadDialog";
import { Button } from "@/components/ui/button";
import { HOME_SEO, canonicalLink, homeProductsJsonLd, jsonLdScript } from "@/lib/seo";
import { CARS } from "@/lib/cars";
import { FINANCE_LEAD_BUTTON_LABEL, LEAD_CTA_BUTTON_CLASS, TEST_DRIVE_LEAD_BUTTON_LABEL } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { ArrowRight, CreditCard, Phone } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_SEO.title },
      { name: "description", content: HOME_SEO.description },
      { property: "og:title", content: HOME_SEO.title },
      { property: "og:description", content: HOME_SEO.description },
    ],
    scripts: [jsonLdScript(homeProductsJsonLd())],
    links: [canonicalLink("/")],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Header />
      <main className="relative z-10 flex-1">
        {/* COLLECTION */}
        <section className="container mx-auto px-6 pt-12 pb-32 md:pt-16 md:pb-40">
          <div className="reveal relative overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
            {/* desktop/tablet: IMG_7592, mobile: IMG_7591 */}
            <img
              src="/cars/Vnalichii/IMG_7592.JPEG"
              alt="Citroën в наличии на складе — C5 Aircross и C5 X"
              className="hidden h-auto w-full md:block"
            />
            <img
              src="/cars/Vnalichii/IMG_7591.JPEG"
              alt="Citroën в наличии на складе — C5 Aircross и C5 X"
              className="h-auto w-full md:hidden"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-black/55 to-transparent sm:block md:h-32" />
            <div className="home-banner-cta">
              <Button
                asChild
                size="lg"
                className={cn(
                  LEAD_CTA_BUTTON_CLASS,
                  "min-h-9 gap-1.5 rounded-xl bg-primary px-4 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground shadow-lg hover:bg-primary/90 sm:min-h-10 sm:gap-2 sm:rounded-2xl sm:px-6 sm:text-sm md:min-h-12 md:px-8 md:text-base md:tracking-[0.14em]",
                )}
              >
                <Link to="/v-nalichii">
                  Подробнее
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="reveal mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6">
            <LeadDialog
              kind="booking"
              carName="Citroën"
              title={TEST_DRIVE_LEAD_BUTTON_LABEL}
              trigger={
                <Button
                  size="lg"
                  className={cn(
                    LEAD_CTA_BUTTON_CLASS,
                    "min-h-16 w-full gap-3 rounded-2xl bg-primary text-base font-bold uppercase tracking-[0.12em] text-primary-foreground hover:bg-primary/90 sm:min-h-20 sm:px-6 sm:py-5 sm:text-lg",
                  )}
                >
                  <Phone className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
                  <span className="text-balance">{TEST_DRIVE_LEAD_BUTTON_LABEL}</span>
                </Button>
              }
            />
            <LeadDialog
              kind="test-drive"
              carName="Citroën"
              title="Обратный звонок финансового специалиста"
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
                  <span className="text-balance leading-tight">{FINANCE_LEAD_BUTTON_LABEL}</span>
                </Button>
              }
            />
          </div>

          <div className="mt-12 grid items-stretch gap-6 md:mt-16 md:grid-cols-3">
            {CARS.map((c, i) => (
              <div
                key={c.slug}
                className="reveal group glass glass-hover relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <Link
                  to="/car/$slug"
                  params={{ slug: c.slug }}
                  className="absolute inset-0 z-0 rounded-2xl"
                  aria-label={`Открыть ${c.name}`}
                />
                <div className="pointer-events-none relative aspect-[100/96] shrink-0 overflow-hidden bg-black">
                  <img
                    src={c.thumbnail}
                    alt={c.name}
                    className="h-full w-full object-cover opacity-90 transition-all duration-[1200ms] group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
                </div>
                <div className="pointer-events-none relative z-[1] flex min-h-0 flex-1 flex-col px-3 py-6 sm:px-4">
                  <div className="flex min-h-0 flex-1 flex-col">
                    <div className="eyebrow whitespace-nowrap opacity-70">{c.subtitle}</div>
                    <h3 className="mt-2 font-serif text-xl tracking-tight whitespace-nowrap">{c.name}</h3>
                    <CarHeroUtp compact className="min-h-0 flex-1" extras={c.extraUtp} />
                    <CarHeroFacts
                      facts={c.heroFacts}
                      manualUrl={c.manualUrl}
                      compact
                      className="mt-3"
                    />
                    <div className="mt-auto flex items-end justify-between gap-2 border-t border-border pt-4">
                      <div className="min-w-0">
                        <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
                          <span className="text-[0.65rem] tracking-[0.2em] text-muted-foreground">Цена:</span>
                          <span className="font-serif text-lg leading-snug text-gold">{c.price}</span>
                        </div>
                        {c.priceNote &&
                          (c.priceNoteHref ? (
                            <Link
                              to={c.priceNoteHref}
                              onClick={(e) => e.stopPropagation()}
                              className="pointer-events-auto mt-1.5 block text-sm font-semibold uppercase leading-snug tracking-[0.08em] text-gold underline decoration-gold/60 underline-offset-2 transition-colors hover:decoration-gold sm:text-base"
                            >
                              {c.priceNote}
                            </Link>
                          ) : (
                            <p className="mt-1 text-[0.65rem] uppercase leading-snug tracking-[0.12em] text-muted-foreground">
                              {c.priceNote}
                            </p>
                          ))}
                      </div>
                      <span className="hidden min-[1100px]:flex shrink-0 items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-foreground transition-colors group-hover:text-gold">
                        Открыть <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REVIEW */}
        <section className="container mx-auto px-6 pb-24 md:pb-28">
          <div className="reveal mx-auto max-w-5xl text-center">
            <div className="eyebrow">— Видео —</div>
            <h2 className="mt-4 font-serif text-3xl tracking-tight md:text-4xl">
              Обзор <span className="italic text-gold">Citroën</span>
            </h2>
          </div>

          <div className="reveal mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-border bg-card/40 shadow-sm">
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/Qdj1uHx1lA4"
                title="Обзор Citroën"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <div className="divider-thin container mx-auto" />
        <MediaAboutUsSection />

        <div className="divider-thin container mx-auto" />
        <AboutUsSection />
      </main>
      <Footer />
    </div>
  );
}
