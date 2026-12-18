"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireTeacherTrack } from "@/lib/track-docente";
import { isStatoPresenza } from "@/lib/presenze";

/*
 * Il salvataggio dell'appello.
 *
 * Si salva tutta la lezione in una volta, non uno studente alla volta: un
 * appello è una fotografia della classe a quell'ora, e mezza fotografia — metà
 * studenti segnati perché la connessione è caduta a metà elenco — è peggio di
 * nessuna. Per lo stesso motivo le scritture stanno in una transazione.
 *
 * Rifarlo è normale: uno entra alle 15:40, l'insegnante riapre e corregge. Per
 * questo ogni riga si riscrive al posto della precedente invece di aggiungersi.
 */

export type StatoAppello = { errore?: string; salvato?: number };

export async function salvaAppello(
  _prec: StatoAppello,
  formData: FormData
): Promise<StatoAppello> {
  const { session, trackId } = await requireTeacherTrack();

  const lezioneId = String(formData.get("lezioneId") ?? "");
  if (!lezioneId) return { errore: "Manca la lezione." };

  // La lezione dev'essere del corso su cui si sta lavorando: senza questo
  // controllo basterebbe conoscere l'indirizzo per scrivere nel registro
  // dell'altro percorso.
  const lezione = await prisma.lezione.findUnique({
    where: { id: lezioneId },
    select: { id: true, track: true },
  });
  if (!lezione || lezione.track !== trackId) return { errore: "Lezione non trovata." };

  // Gli studenti di questo corso: l'elenco che comanda è questo, non quello
  // arrivato dal modulo. Una riga per qualcuno che non è della classe si butta.
  const studenti = await prisma.user.findMany({
    where: { role: "STUDENT", track: trackId },
    select: { id: true },
  });
  const ammessi = new Set(studenti.map((s) => s.id));

  const righe: { studenteId: string; stato: string; nota: string | null }[] = [];
  for (const [chiave, valore] of formData.entries()) {
    if (!chiave.startsWith("stato:")) continue;
    const studenteId = chiave.slice("stato:".length);
    if (!ammessi.has(studenteId)) continue;

    const stato = String(valore);
    if (!isStatoPresenza(stato)) return { errore: "Stato non valido nell'appello." };

    const nota = String(formData.get(`nota:${studenteId}`) ?? "").trim();
    righe.push({ studenteId, stato, nota: nota ? nota.slice(0, 200) : null });
  }

  if (righe.length === 0) return { errore: "Nessuno studente da segnare." };

  const segnati = new Set(righe.map((r) => r.studenteId));

  await prisma.$transaction([
    // Chi non è più nell'elenco — uno studente tolto dal corso dopo un appello
    // già fatto — esce anche dal registro di questa lezione.
    prisma.presenza.deleteMany({
      where: { lezioneId, studenteId: { notIn: [...segnati] } },
    }),
    ...righe.map((r) =>
      prisma.presenza.upsert({
        where: { lezioneId_studenteId: { lezioneId, studenteId: r.studenteId } },
        create: {
          lezioneId,
          studenteId: r.studenteId,
          stato: r.stato,
          nota: r.nota,
          registrataDaId: session.user.id,
        },
        update: { stato: r.stato, nota: r.nota, registrataDaId: session.user.id },
      })
    ),
  ]);

  revalidatePath("/teacher/appello");
  revalidatePath(`/teacher/appello/${lezioneId}`);

  return { salvato: righe.length };
}
