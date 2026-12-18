import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { requireTeacherTrack } from "@/lib/track-docente";
import { riepilogoAnnuale } from "./dati";

/*
 * Il riepilogo dell'anno: una riga per studente, una colonna per mese.
 *
 * È il foglio che serve alla segreteria — chi ha frequentato e quanto — e per
 * questo si può scaricare in CSV: una volta stampato nessuno lo ricontrolla,
 * quindi i due devono venire dagli stessi conti (vedi dati.ts).
 *
 * Il denominatore sono le lezioni di cui l'appello è stato fatto: una lezione
 * senza appello non dice niente su chi c'era, e contarla come assenza
 * abbasserebbe la frequenza di tutti per una dimenticanza di un insegnante.
 */
export default async function RiepilogoPage({
  searchParams,
}: {
  searchParams: Promise<{ anno?: string }>;
}) {
  const { anno: annoChiesto } = await searchParams;
  const { trackId, track } = await requireTeacherTrack();
  const r = await riepilogoAnnuale(trackId, annoChiesto);

  const mancano = r.lezioniTotali - r.conAppello;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/teacher/appello" className="text-sm font-medium text-muted hover:text-brand-strong">
          &larr; Appello
        </Link>
        <h1 className="page-title mt-2">Riepilogo {r.anno}</h1>
        <p className="mt-1 text-sm text-muted">
          {track.label} · {r.studenti.length} {r.studenti.length === 1 ? "studente" : "studenti"} ·{" "}
          {r.conAppello} {r.conAppello === 1 ? "lezione con l'appello" : "lezioni con l'appello"}
          {mancano > 0 && ` · ${mancano} ancora senza`}.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {r.anni.length > 1 ? (
          <div className="flex flex-wrap gap-2">
            {r.anni.map((a) => (
              <Link
                key={a}
                href={`/teacher/appello/riepilogo?anno=${encodeURIComponent(a)}`}
                className={`btn btn-sm ${a === r.anno ? "btn-brand" : "btn-soft"}`}
              >
                {a}
              </Link>
            ))}
          </div>
        ) : (
          <span />
        )}

        {r.conAppello > 0 && (
          <a
            href={`/teacher/appello/riepilogo/csv?anno=${encodeURIComponent(r.anno)}`}
            className="btn btn-sm btn-soft"
          >
            Scarica in CSV
          </a>
        )}
      </div>

      {r.conAppello === 0 ? (
        <EmptyState
          icon="📋"
          title="Ancora nessun appello"
          description="Il riepilogo si riempie da solo appena viene fatto il primo appello di una lezione."
        />
      ) : (
        <section className="card p-5 sm:p-7">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-sm">
              <thead className="text-left text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="py-2 pr-4 font-medium">Studente</th>
                  {r.mesi.map((m) => (
                    <th key={m.chiave} className="py-2 pr-4 font-medium whitespace-nowrap">
                      {/* Il mese senza l'anno: l'anno è nel titolo, e dodici
                          colonne che lo ripetono si leggono peggio. */}
                      {m.etichetta.replace(/ \d{4}$/, "")}{" "}
                      <span className="normal-case text-muted">({m.lezioni})</span>
                    </th>
                  ))}
                  <th className="py-2 pr-4 font-medium">Presenze</th>
                  <th className="py-2 pr-4 font-medium">Ritardi</th>
                  <th className="py-2 pr-4 font-medium">Assenze</th>
                  <th className="py-2 font-medium">Frequenza</th>
                </tr>
              </thead>
              <tbody>
                {r.studenti.map((s) => (
                  <tr key={s.id} className="border-t border-line">
                    <td className="py-2 pr-4 whitespace-nowrap">{s.nome}</td>
                    {r.mesi.map((m) => {
                      const v = s.perMese[m.chiave];
                      return (
                        <td key={m.chiave} className="py-2 pr-4 tabular-nums">
                          {v ? `${v.presenti}/${v.su}` : "—"}
                        </td>
                      );
                    })}
                    <td className="py-2 pr-4 tabular-nums">
                      {s.presenti}/{s.su}
                    </td>
                    <td className="py-2 pr-4 tabular-nums">{s.ritardi || "—"}</td>
                    <td className="py-2 pr-4 tabular-nums">{s.assenti || "—"}</td>
                    <td className="py-2 tabular-nums font-semibold">
                      {s.frequenza === null ? "—" : `${s.frequenza}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-muted">
            Fra parentesi, accanto al mese, quante lezioni di quel mese hanno l&apos;appello. Chi è
            entrato in ritardo conta fra i presenti: il numero dei ritardi è lì accanto per
            leggerlo a parte.
          </p>
        </section>
      )}
    </div>
  );
}
