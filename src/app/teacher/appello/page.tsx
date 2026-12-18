import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EmptyState } from "@/components/EmptyState";
import { requireTeacherTrack } from "@/lib/track-docente";
import { FUSO } from "@/lib/lezioni";
import { conta, percentuale } from "@/lib/presenze";

/*
 * L'appello, lezione per lezione.
 *
 * In cima le lezioni più recenti, perché l'appello si fa il giorno stesso o il
 * giorno dopo: chi apre questa pagina quasi sempre cerca la lezione di oggi.
 *
 * Accanto a ogni lezione c'è il conto, non solo «fatto / da fare»: il numero di
 * presenti è l'informazione che si cerca davvero, e averla qui evita di aprire
 * dodici pagine per sapere com'è andata la settimana.
 */
export default async function AppelloPage() {
  const { trackId, track } = await requireTeacherTrack();

  const [lezioni, studenti] = await Promise.all([
    prisma.lezione.findMany({
      where: { track: trackId },
      orderBy: { data: "desc" },
      select: {
        id: true,
        titolo: true,
        subject: true,
        data: true,
        isPublished: true,
        presenze: { select: { studenteId: true, stato: true } },
      },
    }),
    prisma.user.findMany({
      where: { role: "STUDENT", track: trackId },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  const fatti = lezioni.filter((l) => l.presenze.length > 0);

  // Il riepilogo per studente: presenze sulle lezioni di cui l'appello c'è.
  // Una lezione senza appello non entra nel conto di nessuno (vedi
  // src/lib/presenze.ts).
  const riepilogo = studenti
    .map((s) => {
      const sue = fatti
        .map((l) => l.presenze.find((p) => p.studenteId === s.id))
        .filter((p) => p !== undefined);
      const c = conta(sue);
      return { ...s, su: sue.length, presenti: c.presenti, ritardi: c.ritardi, assenti: c.assenti };
    })
    .sort((a, b) => b.assenti - a.assenti || a.name.localeCompare(b.name, "it"));

  const oggi = new Date().toLocaleDateString("it-IT", { timeZone: FUSO });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="page-title">Appello</h1>
        <p className="mt-1 text-sm text-muted">
          {track.label} · {studenti.length} {studenti.length === 1 ? "studente" : "studenti"} ·{" "}
          {lezioni.length === 0
            ? "ancora nessuna lezione."
            : `${fatti.length} ${fatti.length === 1 ? "appello fatto" : "appelli fatti"} su ${lezioni.length} ${lezioni.length === 1 ? "lezione" : "lezioni"}.`}
        </p>
      </div>

      {lezioni.length === 0 ? (
        <EmptyState
          icon="📋"
          title={`Nessuna lezione su ${track.label}`}
          description="L'appello si fa su una lezione: aggiungine una dalla sezione Lezioni e torna qui."
        />
      ) : studenti.length === 0 ? (
        <EmptyState
          icon="👥"
          title={`Nessuno studente su ${track.label}`}
          description="Gli account degli studenti si creano dalla sezione Studenti: senza di loro non c'è nessuno da segnare."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {lezioni.map((l) => {
            const c = conta(l.presenze);
            const fatto = l.presenze.length > 0;
            const diOggi = l.data.toLocaleDateString("it-IT", { timeZone: FUSO }) === oggi;

            return (
              <li key={l.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{l.titolo}</span>
                    {diOggi && <span className="pill bg-brand-tint text-brand-strong">Oggi</span>}
                    {!l.isPublished && <span className="pill bg-line text-foreground">Bozza</span>}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {l.data.toLocaleString("it-IT", {
                      timeZone: FUSO,
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {l.subject && ` · ${l.subject}`}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {fatto ? (
                      <>
                        {c.presenti} {c.presenti === 1 ? "presente" : "presenti"} su {c.segnati}
                        {c.ritardi > 0 && `, di cui ${c.ritardi} in ritardo`}
                        {c.assenti > 0 && ` · ${c.assenti} ${c.assenti === 1 ? "assente" : "assenti"}`}
                      </>
                    ) : (
                      "Appello non ancora fatto."
                    )}
                  </p>
                </div>

                <Link
                  href={`/teacher/appello/${l.id}`}
                  className={`btn btn-sm ${fatto ? "btn-soft" : "btn-brand"}`}
                >
                  {fatto ? "Rivedi" : "Fai l'appello"}
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {fatti.length > 0 && studenti.length > 0 && (
        <section className="card p-5 sm:p-7">
          <h2 className="text-base font-semibold">Riepilogo per studente</h2>
          <p className="mt-1 text-sm text-muted">
            Su {fatti.length} {fatti.length === 1 ? "lezione" : "lezioni"} di cui l&apos;appello è
            stato fatto. In cima chi ha più assenze.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="py-2 pr-4 font-medium">Studente</th>
                  <th className="py-2 pr-4 font-medium">Presenze</th>
                  <th className="py-2 pr-4 font-medium">Ritardi</th>
                  <th className="py-2 pr-4 font-medium">Assenze</th>
                  <th className="py-2 font-medium">Frequenza</th>
                </tr>
              </thead>
              <tbody>
                {riepilogo.map((s) => {
                  const pct = percentuale(s.presenti, s.su);
                  return (
                    <tr key={s.id} className="border-t border-line">
                      <td className="py-2 pr-4">{s.name}</td>
                      <td className="py-2 pr-4 tabular-nums">
                        {s.presenti}/{s.su}
                      </td>
                      <td className="py-2 pr-4 tabular-nums">{s.ritardi || "—"}</td>
                      <td className="py-2 pr-4 tabular-nums">{s.assenti || "—"}</td>
                      <td className="py-2 tabular-nums">{pct === null ? "—" : `${pct}%`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
