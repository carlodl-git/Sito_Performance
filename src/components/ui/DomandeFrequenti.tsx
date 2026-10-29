import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Domanda } from "@/data/faq";

/**
 * Le domande di chi non è mai venuto. `<details>` e non uno stato
 * React: si apre senza JavaScript e il testo resta nella pagina per
 * Google anche da chiuso.
 */
export function DomandeFrequenti({
  domande,
  className = "",
}: {
  domande: Domanda[];
  className?: string;
}) {
  return (
    <section id="domande" className={`section-padding scroll-mt-24 ${className}`}>
      <div className="container-narrow">
        <SectionHeading eyebrow="Prima volta?" title="Le domande di chi inizia" />
        <div className="mt-12 border-b border-line">
          {domande.map((q) => (
            <details key={q.d} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="heading-sub">{q.d}</h3>
                <span
                  className="shrink-0 text-xl text-area transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-ink-soft">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
