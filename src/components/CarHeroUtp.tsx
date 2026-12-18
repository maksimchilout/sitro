import { CAR_HERO_UTP } from "@/lib/cars";
import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

type Props = {
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
  /** Доп. пункты сразу после строки про финансовые инструменты */
  extras?: string[];
};

const emphasisClass = "font-bold text-foreground";

function buildUtpItems(extras?: string[]): string[] {
  const items = [...CAR_HERO_UTP];
  if (extras?.length) {
    items.splice(2, 0, ...extras);
  }
  return items;
}

function renderUtpItem(text: string): ReactNode {
  if (text.includes("гарантии")) {
    return (
      <>
        <span className={emphasisClass}>3 года</span> гарантии или{" "}
        <span className={emphasisClass}>100.000 км</span>
      </>
    );
  }
  if (text.includes("финансовые инструменты")) {
    return (
      <>
        Доступны финансовые инструменты <span className={emphasisClass}>от 3,99%</span>
      </>
    );
  }
  if (text.includes("в наличии")) {
    return (
      <>
        Авто <span className={emphasisClass}>в наличии</span> в Минске
      </>
    );
  }
  return text;
}

export function CarHeroUtp({ className, style, compact, extras }: Props) {
  const items = buildUtpItems(extras);
  const highlightCount = extras?.length ? 3 + extras.length : 3;

  return (
    <ul
      style={style}
      className={cn(
        "list-none space-y-2 leading-relaxed text-muted-foreground",
        compact ? "text-[0.9rem]" : "mt-5 text-[1.05rem]",
        className,
      )}
    >
      {items.map((item, index) => (
        <li
          key={item}
          className={cn(
            index < highlightCount &&
              "rounded px-1.5 py-0.5 text-[var(--selection-fg)] bg-[var(--selection-bg)]",
          )}
        >
          {renderUtpItem(item)}
        </li>
      ))}
    </ul>
  );
}
