import { CAR_HERO_FACTS_COMMON, type CarHeroFacts } from "@/lib/cars";
import { WARRANTY_PDF_URL } from "@/lib/contact";
// import { FINANCE_PROGRAMS_PDF_URL } from "@/lib/contact";
import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

type Props = {
  facts: CarHeroFacts;
  manualUrl: string;
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
};

const heroLinkClass =
  "pointer-events-auto block text-gold underline decoration-gold/60 underline-offset-2 transition-colors hover:decoration-gold";

function HeroDocLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={cn(heroLinkClass, className)}
    >
      {children}
    </a>
  );
}

export function CarHeroFacts({ facts, manualUrl, className, style, compact }: Props) {
  const dimensions = { label: "Габариты", value: facts.dimensions };
  const labeledBeforeCommon = [
    { label: "Год выпуска", value: facts.modelYear },
    { label: "Коробка передач", value: facts.gearbox },
  ] as const;

  return (
    <ul
      style={style}
      className={cn(
        "space-y-2 leading-relaxed text-muted-foreground",
        compact ? "text-[0.9rem]" : "mt-6 text-[1.05rem]",
        className,
      )}
    >
      {labeledBeforeCommon.map(({ label, value }) => (
        <li key={label}>
          <span className="text-foreground/75">{label}:</span> {value}
        </li>
      ))}
      {CAR_HERO_FACTS_COMMON.map((line) => (
        <li key={line}>{line}</li>
      ))}
      <li>
        <span className="text-foreground/75">{dimensions.label}:</span> {dimensions.value}
      </li>
      <li>
        <HeroDocLink href={manualUrl} className="mt-1">
          Руководство по эксплуатации
        </HeroDocLink>
        <HeroDocLink href={WARRANTY_PDF_URL} className="mt-1">
          Положение о гарантии
        </HeroDocLink>
        {/* <HeroDocLink href={FINANCE_PROGRAMS_PDF_URL} className="mt-1">
          Финансовые программы
        </HeroDocLink> */}
      </li>
    </ul>
  );
}
