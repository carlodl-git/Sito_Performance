import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { areaMeta, type Area } from "@/data/areas";

/**
 * Il contatto sempre a portata di pollice, solo su telefono. Le pagine
 * delle aree sono lunghe e il pulsante WhatsApp stava solo in cima e in
 * fondo: chi si convince a metà pagina doveva tornare su a cercarlo.
 *
 * Nel colore dell'area e non nel rosso: il rosso è della consulenza
 * gratuita, e su schermo ce n'è già al più uno.
 *
 * z-30: sotto il menu mobile (z-40), che quando è aperto la copre.
 */
export function BarraContatto({ area }: { area: Area }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
      <WhatsAppButton
        message={areaMeta[area].whatsapp}
        variant="area"
        className="w-full"
      >
        Scrivici su WhatsApp
      </WhatsAppButton>
    </div>
  );
}
