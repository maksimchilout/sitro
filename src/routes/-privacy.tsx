import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import privacyPolicyHtml from "@/content/privacy-policy.html?raw";

export function PrivacyPolicyPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Header />
      <main className="relative z-10 flex-1">
        <section className="container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mb-10 text-center">
            <div className="eyebrow">— Конфиденциальность —</div>
            <h1 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              Политика об обработке <span className="italic text-gold">персональных данных</span>
            </h1>
          </div>

          <div
            className="privacy-policy glass rounded-2xl p-6 text-sm leading-relaxed text-muted-foreground md:p-10 md:text-base"
            dangerouslySetInnerHTML={{ __html: privacyPolicyHtml }}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
