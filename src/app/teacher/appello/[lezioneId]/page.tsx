import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EmptyState } from "@/components/EmptyState";
import { requireTeacherTrack } from "@/lib/track-docente";
import { FUSO, durata } from "@/lib/lezioni";
import { STATO_INIZIALE, isStatoPresenza } from "@/lib/presenze";
import { AppelloForm, type VoceAppello } from "./AppelloForm";

/*
 * L'appello di una lezione.
 *
 * L'elenco è quello degli studenti del corso adesso, non quello di chi era
 * iscritto il giorno della lezione: un iscritto in più segnato assente per le
 * lezioni di prima si corregge in un tocco, mentre una classe che non
 * corrisponde a quella in aula non si corregge affatto.
 */
export default async function AppelloLezionePage({
  params,
}: {
  params: Promise<{ lezioneId: string }>;
}) {
  const { lezioneId } = await params;
  const { trackId, track } = await requireTeacherTrack();

  const lezione = await prisma.lezione.findUnique({
    where: { id: lezioneId },
    select: {
      id: true,
      titolo: true,
      subject: true,
      data: true,
      durataMinuti: true,
      track: true,
      presenze: {
        select: {
          studenteId: true,
          stato: true,
          nota: true,
          updatedAt: true,
          registrataDa: { select: { name: true } },
        },
      },
    },
  });

  // Una lezione dell'altro percorso qui non si apre nemmeno: il registro di un
  // corso non si tocca dall'altro.
  if (!lezione || lezione.track !== trackId) notFound();

  const studenti = await prisma.user.findMany({
    where: { role: "STUDENT", track: trackId },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  const gia = new Map(lezione.presenze.map((p) => [p.studenteId, p]));
  const voci: VoceAppello[] = studenti.map((s) => {
    const p = gia.get(s.id);
    return {
      id: s.id,
      nome: s.name,
      stato: p && isStatoPresenza(p.stato) ? p.stato : STATO_INIZIALE,
      nota: p?.nota ?? "",
    };
  });

  const fatto = lezione.presenze.length > 0;
  const ultima = lezione.presenze
    .map((p) => p.updatedAt)
    .sort((a, b) => b.getTime() - a.getTime())[0];
  const chi = lezione.presenze.find((p) => p.registrataDa?.name)?.registrataDa?.name;
  const quanto = durata(lezione.durataMinuti);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/teacher/appello" className="text-sm font-medium text-muted hover:text-brand-strong">
          &larr; Tutti gli appelli
        </Link>
        <h1 className="page-title mt-2">{lezione.titolo}</h1>
        <p className="mt-1 text-sm text-muted">
          {track.label} ·{" "}
          {lezione.data.toLocaleString("it-IT", {
            timeZone: FUSO,
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
          {quanto && ` · ${quanto}`}
          {lezione.subject && ` · ${lezione.subject}`}
        </p>
        {fatto && ultima && (
          <p className="mt-0.5 text-xs text-muted">
            Appello fatto{chi ? ` da ${chi}` : ""} il{" "}
            {ultima.toLocaleString("it-IT", {
              timeZone: FUSO,
              day: "numeric",
              month: "long",
              hour: "2-digit",
              minute: "2-digit",
            })}
            . Si può correggere: l&apos;ultimo salvataggio sostituisce il precedente.
          </p>
        )}
      </div>

      {studenti.length === 0 ? (
        <EmptyState
          icon="👥"
          title={`Nessuno studente su ${track.label}`}
          description="Gli account si creano dalla sezione Studenti: senza di loro non c'è nessuno da segnare."
        />
      ) : (
        <AppelloForm lezioneId={lezione.id} voci={voci} rifatto={fatto} />
      )}
    </div>
  );
}
