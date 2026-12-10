import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";

/*
 * Le materie di un insegnante.
 *
 * Qui i professori sono due più la segreteria: Francesco insegna fisica e
 * matematica, Arianna biologia. Mostrare a ognuno i test, i risultati e le
 * correzioni dell'altro non è una comodità in più: è un elenco in cui si cerca
 * la propria esercitazione fra quelle di qualcun altro, e in cui si può
 * cambiare per sbaglio una domanda che non è la propria.
 *
 * `User.materie` porta i nomi esatti delle materie, quelli di Question.subject
 * (vedi src/lib/tracks.ts): un insegnante può averne più di una, e le materie
 * dei due percorsi hanno nomi diversi — «Fisica» nel semestre filtro, «Fisica e
 * Matematica» a professioni sanitarie — quindi chi insegna la stessa cosa nei
 * due corsi le elenca entrambe.
 *
 * Elenco vuoto = vede tutto. È il caso della segreteria, che segue l'intero
 * corso, ed è anche il comportamento di prima: così nessun account resta
 * tagliato fuori per una colonna aggiunta e non riempita.
 */

// cache(): la pagina e la sua struttura lo chiedono nella stessa richiesta.
export const materieDocente = cache(async (userId: string): Promise<string[]> => {
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { materie: true } });
  return u?.materie ?? [];
});

/** Se questo insegnante vede questa materia. */
export function insegna(materie: string[], subject: string): boolean {
  return materie.length === 0 || materie.includes(subject);
}

/**
 * Il filtro da aggiungere a una query sui test: solo quelli che hanno almeno
 * una domanda di una materia sua.
 *
 * Perché «almeno una» e non «solo»: le esercitazioni e le simulazioni di una
 * materia sola passano il filtro come si aspetta chiunque, e una simulazione
 * completa — che contiene tutte e tre le materie dell'esame — resta visibile a
 * entrambi, perché è la prova che i loro studenti hanno svolto davvero. Dentro
 * quella prova, però, il resoconto mostra a ciascuno soltanto le sue domande.
 *
 * Le due forme vanno chieste entrambe: un test può possedere le proprie domande
 * o prenderle in prestito dalla banca dati (vedi src/lib/test-questions.ts).
 */
export function soloMieMaterie(materie: string[]): Prisma.TestWhereInput {
  if (materie.length === 0) return {};
  return {
    OR: [
      { questions: { some: { subject: { in: materie } } } },
      { pescate: { some: { question: { subject: { in: materie } } } } },
    ],
  };
}

/**
 * Se un insegnante può aprire un certo test. Serve alle pagine che ne ricevono
 * l'identificativo dall'indirizzo: senza il controllo, basterebbe conoscere il
 * link per leggere i risultati di una materia che non si insegna.
 */
export async function puoVedereTest(testId: string, materie: string[]): Promise<boolean> {
  if (materie.length === 0) return true;
  const n = await prisma.test.count({ where: { id: testId, ...soloMieMaterie(materie) } });
  return n > 0;
}
