import { Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import { CARS } from "@/lib/cars";
import { WARRANTY_PDF_URL, FINANCE_LEAD_BUTTON_LABEL, LEAD_CTA_BUTTON_CLASS, TEST_DRIVE_LEAD_BUTTON_LABEL } from "@/lib/contact";
import { cn } from "@/lib/utils";
// import { FINANCE_PROGRAMS_PDF_URL } from "@/lib/contact";
import { LeadDialog } from "@/components/LeadDialog";
import { Button } from "@/components/ui/button";
import { CreditCard, Phone } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const docLinkClass =
  "block text-gold underline decoration-gold/60 underline-offset-2 transition-colors hover:decoration-gold";

function DocLinks({ manualUrl }: { manualUrl: string }) {
  return (
    <div className="mt-6 space-y-2 text-sm">
      <a href={manualUrl} target="_blank" rel="noopener noreferrer" className={docLinkClass}>
        Руководство по эксплуатации
      </a>
      <a href={WARRANTY_PDF_URL} target="_blank" rel="noopener noreferrer" className={docLinkClass}>
        Положение о гарантии
      </a>
      {/* <a
        href={FINANCE_PROGRAMS_PDF_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={docLinkClass}
      >
        Финансовые программы
      </a> */}
    </div>
  );
}

export function DocumentationPage() {
  useReveal();

  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Header />
      <main className="relative z-10 flex-1">
        <section className="container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="reveal mb-12 text-center">
            <div className="eyebrow">— Документация —</div>
            <h1 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              Руководства и <span className="italic text-gold">документы</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Выберите автомобиль: откройте руководство по эксплуатации и положение о гарантии.
            </p>
          </div>

          <div className="space-y-20">
            {CARS.map((car, i) => (
              <section
                key={car.slug}
                className="container mx-auto grid gap-16 px-0 md:grid-cols-12"
              >
                <div className="reveal relative md:col-span-7" style={{ transitionDelay: `${i * 120}ms` }}>
                  <div className="glass overflow-hidden rounded-2xl bg-black">
                    <img src={car.hero} alt={car.name} className="aspect-[4/3] h-full w-full object-cover" />
                  </div>
                </div>

                <div className="reveal flex flex-col justify-center md:col-span-5" style={{ transitionDelay: `${i * 120 + 80}ms` }}>
                  <div className="eyebrow">{car.subtitle}</div>
                  <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
                    <Link to="/car/$slug" params={{ slug: car.slug }} className="transition-colors hover:text-gold">
                      {car.name}
                    </Link>
                  </h2>

                  <DocLinks manualUrl={car.manualUrl} />

                  <div className="mt-10 flex items-baseline gap-4 border-t border-border pt-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-[1.1rem] tracking-[0.25em] text-muted-foreground">Цена:</span>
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

                  <div className="mt-8 flex min-w-0 flex-wrap gap-3">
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
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

