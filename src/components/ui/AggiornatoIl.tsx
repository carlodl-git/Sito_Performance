import { aggiornataIl } from "@/data/aggiornamenti";

const formato = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * "Prezzi e orari aggiornati al 28 dicembre 2026". La data è la stessa
 * della sitemap: si cambia solo in data/aggiornamenti.ts.
 */
export function AggiornatoIl({
  percorso,
  cosa,
  className = "",
}: {
  percorso: string;
  cosa: string;
  className?: string;
}) {
  const data = aggiornataIl(percorso);
  return (
    <p className={`text-sm text-muted ${className}`}>
      {cosa} al <time dateTime={data}>{formato.format(new Date(data))}</time>.
    </p>
  );
}
