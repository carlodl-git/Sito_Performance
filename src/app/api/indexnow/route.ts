import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";

/* ============================================================
   AVVISO A BING (IndexNow)
   Un cron di Vercel (vercel.json) chiama questa pagina una volta al
   giorno. Se nella sitemap ci sono pagine con data di ieri o di oggi,
   le segnala; altrimenti non fa niente. Quindi basta tenere aggiornato
   data/aggiornamenti.ts.

   La chiave è pubblica per come è fatto IndexNow: dimostra solo che chi
   scrive controlla il sito. Chi aprisse questo indirizzo a mano può al
   massimo segnalare a Bing pagine nostre.
   ============================================================ */

export const dynamic = "force-dynamic";

const HOST = "www.montecchiaperformancecenter.it";
const CHIAVE = "30f1888921c192aa4fab5edbae14e30c";

export async function GET() {
  const ieri = new Date(Date.now() - 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  const pagine = sitemap()
    .filter(
      (p) =>
        p.lastModified &&
        new Date(p.lastModified).toISOString().slice(0, 10) >= ieri,
    )
    .map((p) => p.url);

  if (pagine.length === 0) {
    return NextResponse.json({ segnalate: 0 });
  }

  const risposta = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: CHIAVE,
      keyLocation: `https://${HOST}/${CHIAVE}.txt`,
      urlList: pagine,
    }),
  });

  return NextResponse.json(
    { segnalate: pagine.length, esito: risposta.status },
    { status: risposta.ok ? 200 : 502 },
  );
}
