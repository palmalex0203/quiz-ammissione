import { requireTeacherTrack } from "@/lib/track-docente";
import { riepilogoAnnuale } from "../dati";

/*
 * Il riepilogo dell'anno in CSV, per la segreteria: un foglio di calcolo, una
 * stampa da allegare, un archivio.
 *
 * I conti sono gli stessi della pagina — vengono dalla stessa funzione — e
 * l'indirizzo è protetto come le pagine dell'insegnante: sono nomi di studenti
 * con le loro assenze, non una tabella qualsiasi.
 */

/** Una cella di CSV. Le virgolette raddoppiate, perché è così che si scappano. */
function cella(v: unknown): string {
  if (v === null || v === undefined) return "";
  const t = String(v);
  return /[";\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

export async function GET(request: Request) {
  const { trackId, track } = await requireTeacherTrack();
  const anno = new URL(request.url).searchParams.get("anno") ?? undefined;
  const r = await riepilogoAnnuale(trackId, anno);

  const intestazione = [
    "Studente",
    ...r.mesi.map((m) => `${m.etichetta} (${m.lezioni} lezioni)`),
    "Presenze",
    "Lezioni",
    "Ritardi",
    "Assenze",
    "Frequenza %",
  ];

  const righe = r.studenti.map((s) =>
    [
      s.nome,
      ...r.mesi.map((m) => {
        const v = s.perMese[m.chiave];
        return v ? `${v.presenti}/${v.su}` : "";
      }),
      s.presenti,
      s.su,
      s.ritardi,
      s.assenti,
      s.frequenza ?? "",
    ]
      .map(cella)
      .join(";")
  );

  // Una riga di titolo prima della tabella: stampata, deve dirsi da sola di che
  // corso e di che anno è.
  const titolo = cella(`${track.label} — riepilogo presenze ${r.anno}`);

  // Punto e virgola come separatore e BOM in testa: è quello che serve perché
  // Excel in italiano apra il file nelle colonne giuste e non rompa le accentate.
  const csv = "\ufeff" + [titolo, intestazione.join(";"), ...righe].join("\r\n");
  const nome = `presenze-${track.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${r.anno.replace("/", "-")}.csv`;

  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${nome}"`,
      // Dati personali: non devono restare in nessuna cache lungo la strada.
      "cache-control": "no-store",
    },
  });
}
