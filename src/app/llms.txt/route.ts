import { allAreas } from "@/data/areas";
import { contatti, indirizzoBreve } from "@/data/contatti";
import { faqPalestra, faqPilates } from "@/data/faq";
import { euro, listinoReformer } from "@/data/prezzi";
import { services } from "@/data/services";
import { team } from "@/data/team";
import { aggiornataIl } from "@/data/aggiornamenti";

/* Il riassunto del centro per i motori AI. Si genera dagli stessi dati
   delle pagine, così prezzi e orari non possono divergere. */

export const dynamic = "force-static";

const BASE = "https://www.montecchiaperformancecenter.it";

export function GET() {
  const domande = [...faqPilates, ...faqPalestra].filter(
    (q, i, tutte) => tutte.indexOf(q) === i,
  );

  const testo = `# ${contatti.nome}

> Palestra con corsi di gruppo, Pilates Studio Reformer, Salute e Benessere e Golf Indoor al Golf Club della Montecchia, a Selvazzano Dentro, tra Padova e Abano Terme. Palestra, corsi e Studio Pilates sono aperti a tutti: non serve essere soci del golf.

- Indirizzo: ${indirizzoBreve}
- Telefono e WhatsApp: ${contatti.telefonoLeggibile}
- Email: ${contatti.email}
- Orari della palestra: ${contatti.orari.palestra.map((o) => `${o.giorni} ${o.ore}`).join("; ")}
- Società: ${contatti.ragioneSociale}

## Le aree

${allAreas.map((a) => `- [${a.label}](${BASE}${a.href}): ${a.blurb}`).join("\n")}

## Prezzi del Pilates Reformer

Stagione 2026/2027, IVA inclusa, aggiornati al ${aggiornataIl("/pilates")}. La lezione individuale è su richiesta.

${listinoReformer
  .map(
    (l) =>
      `- ${l.nome} (${l.chi.toLowerCase()}): ${l.pacchetti
        .map((p) => `${p.lezioni === 1 ? "lezione singola" : `${p.lezioni} lezioni`} ${euro(p.prezzo)}`)
        .join(", ")}`,
  )
  .join("\n")}

## Attività e servizi

${services.map((s) => `- [${s.title}](${BASE}/servizi/${s.slug}): ${s.shortDescription}`).join("\n")}

## Domande frequenti

${domande.map((q) => `- **${q.d}** ${q.r}`).join("\n")}

## Il team

${team.map((m) => `- [${m.name}](${BASE}/team/${m.slug}): ${m.role}`).join("\n")}

## Altre pagine

- [Chi siamo](${BASE}/chi-siamo)
- [Contatti e mappa](${BASE}/contatti)
`;

  return new Response(testo, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
