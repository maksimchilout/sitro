import { Link } from "@tanstack/react-router";
import { MapPin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CitroenLogo } from "@/components/CitroenLogo";
import { PhoneLinks } from "@/components/PhoneLinks";
import { WARRANTY_PDF_URL, YANDEX_ROUTE_URL } from "@/lib/contact";
import { ThemeToggle } from "@/components/ThemeToggle";

function AddressBlock({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`flex flex-col gap-0.5 ${className}`}>
      <span className="flex items-center gap-2 tracking-wider text-muted-foreground">
        <MapPin className={`shrink-0 text-gold ${compact ? "h-4 w-4" : "h-3.5 w-3.5"}`} />
        ул. Свердлова, 23/4-1
      </span>
      <a
        href={YANDEX_ROUTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-gold ${
          compact ? "text-xs" : "pl-5 text-[0.65rem]"
        }`}
      >
        Построить маршрут
      </a>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/90 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 dark:bg-background/95 dark:supports-[backdrop-filter]:bg-background/88"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-20 items-center gap-6 px-6">
        <div className="flex shrink-0 items-center">
          <Link to="/" className="flex items-center gap-2">
            <CitroenLogo />
            <span className="font-serif text-2xl tracking-[0.18em] text-foreground -mr-[0.18em]">
              CITROËN
            </span>
          </Link>
        </div>

        <nav className="hidden flex-1 items-center justify-center gap-8 xl:gap-10 lg:flex">
          <Link
            to="/car/$slug"
            params={{ slug: "c3-xr" }}
            className="eyebrow whitespace-nowrap text-muted-foreground transition-colors hover:text-gold"
            activeProps={{ className: "eyebrow whitespace-nowrap text-gold" }}
          >
            Citroën C3-XR
          </Link>
          <Link
            to="/v-nalichii"
            className="eyebrow whitespace-nowrap text-muted-foreground transition-colors hover:text-gold"
            activeProps={{ className: "eyebrow whitespace-nowrap text-gold" }}
          >
            В наличии
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center justify-end gap-3">
          <PhoneLinks className="hidden shrink-0 text-xs text-muted-foreground min-[450px]:flex" />
          <div className="hidden items-center gap-6 text-xs text-muted-foreground min-[1540px]:flex">
            <AddressBlock />
          </div>
          <ThemeToggle />
          <button
            aria-label="Меню"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground min-[1540px]:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl min-[1540px]:hidden dark:bg-background/92">
          <div className="container mx-auto flex flex-col gap-4 px-6 py-6">
            <div className="flex flex-col gap-4 lg:hidden">
              <Link
                to="/car/$slug"
                params={{ slug: "c3-xr" }}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl tracking-wide hover:text-gold"
              >
                Citroën C3-XR
              </Link>
              <Link
                to="/v-nalichii"
                onClick={() => setOpen(false)}
                className="font-serif text-2xl tracking-wide hover:text-gold"
              >
                В наличии
              </Link>
            </div>
            <a
              href={WARRANTY_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-gold"
            >
              Положение о гарантии
            </a>
            <PhoneLinks compact className="min-[450px]:hidden" iconClassName="h-4 w-4 shrink-0 text-gold" />
            <AddressBlock compact />
          </div>
        </div>
      )}
    </header>
  );
}
