import { ArrowUpRight } from "lucide-react";
import { PRESS_ARTICLES, type PressArticle } from "@/lib/press";

function PressCard({
  article,
  variant,
}: {
  article: PressArticle;
  variant: "featured" | "compact";
}) {
  const isFeatured = variant === "featured";

  return (
    <a
      href={article.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl transition-colors"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-2xl bg-black">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          {article.source}
        </span>
      </div>

      <div className={isFeatured ? "pt-5 md:pt-6" : "pt-4 md:pt-5"}>
        <h3
          className={`font-serif tracking-tight text-foreground transition-colors group-hover:text-gold ${
            isFeatured ? "text-2xl leading-tight md:text-3xl" : "text-sm leading-snug md:text-base"
          }`}
        >
          {article.title}
        </h3>
        <p
          className={`mt-3 text-sm leading-relaxed text-muted-foreground ${
            isFeatured ? "md:text-base" : ""
          }`}
        >
          {article.excerpt}
        </p>
        <span
          className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold ${
            isFeatured ? "mt-3" : "mt-4"
          }`}
        >
          Читать на {article.source}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}

export function MediaAboutUsSection() {
  const { featured, side } = PRESS_ARTICLES;

  return (
    <section className="container mx-auto px-6 py-24 md:py-32">
      <div className="reveal mb-12 text-center">
        <div className="eyebrow">— Пресса —</div>
        <h2 className="mt-4 font-serif text-3xl tracking-tight md:text-4xl">
          СМИ <span className="italic text-gold">о нас</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[8fr_2fr] lg:items-stretch">
        <div className="reveal min-w-0">
          <PressCard article={featured} variant="featured" />
        </div>

        <div className="grid min-w-0 gap-6">
          {side.map((article, i) => (
            <div key={article.href} className="reveal" style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
              <PressCard article={article} variant="compact" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
