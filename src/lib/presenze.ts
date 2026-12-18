/*
 * L'appello: gli stati di una presenza e i conti che se ne ricavano.
 *
 * Tre stati e non due. «In ritardo» sembra un dettaglio, ma è la risposta alla
 * domanda che un insegnante si fa davvero davanti all'elenco — c'era o non
 * c'era? — quando lo studente è entrato alle 15:40: segnarlo assente è falso,
 * segnarlo presente nasconde l'unica cosa che poi si vuole sapere. Nei conteggi
 * il ritardo vale presente, perché a lezione c'era: la differenza si legge
 * nella riga, non nel totale.
 *
 * Gli stati sono stringhe e non un enum del database (vedi il modello Presenza
 * in prisma/schema.prisma): aggiungerne uno non deve costare una migrazione.
 * Qui c'è l'elenco di quelli ammessi, ed è l'unico posto dove si scrivono le
 * etichette che legge chi usa il sito.
 */

export const STATI = ["PRESENTE", "RITARDO", "ASSENTE"] as const;

export type StatoPresenza = (typeof STATI)[number];

export const ETICHETTA: Record<StatoPresenza, string> = {
  PRESENTE: "Presente",
  RITARDO: "In ritardo",
  ASSENTE: "Assente",
};

/** La sigla che sta in un bottone stretto, sul telefono. */
export const SIGLA: Record<StatoPresenza, string> = {
  PRESENTE: "P",
  RITARDO: "R",
  ASSENTE: "A",
};

export function isStatoPresenza(v: unknown): v is StatoPresenza {
  return typeof v === "string" && (STATI as readonly string[]).includes(v);
}

/** Lo stato con cui si apre l'appello di una lezione mai fatta. */
export const STATO_INIZIALE: StatoPresenza = "PRESENTE";

export type ContoPresenze = {
  /** Quante righe sono state scritte, cioè quanti studenti sono stati segnati. */
  segnati: number;
  /** Chi c'era: presenti più ritardatari. */
  presenti: number;
  ritardi: number;
  assenti: number;
};

export function conta(righe: readonly { stato: string }[]): ContoPresenze {
  const ritardi = righe.filter((r) => r.stato === "RITARDO").length;
  const assenti = righe.filter((r) => r.stato === "ASSENTE").length;
  return { segnati: righe.length, presenti: righe.length - assenti, ritardi, assenti };
}

/**
 * La percentuale di presenza, arrotondata all'intero.
 *
 * Il denominatore sono le lezioni di cui l'appello è stato fatto, non tutte
 * quelle del corso: una lezione senza appello non dice niente su chi c'era, e
 * contarla come assenza farebbe crollare la percentuale di tutta la classe il
 * giorno in cui qualcuno dimentica di salvare.
 */
export function percentuale(presenti: number, suQuante: number): number | null {
  if (suQuante <= 0) return null;
  return Math.round((presenti / suQuante) * 100);
}

/** Il colore della pillola di uno stato, nelle due modalità del sito. */
export const COLORE: Record<StatoPresenza, string> = {
  PRESENTE: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  RITARDO: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  ASSENTE: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300",
};

/**
 * Chi fa parte della classe quando si fa l'appello.
 *
 * Sta qui, in una funzione sola, perché lo stesso elenco lo chiedono quattro
 * punti diversi — la pagina degli appelli, quella della singola lezione, il
 * salvataggio e il riepilogo — e se uno dei quattro contasse una persona in
 * più o in meno i numeri smetterebbero di tornare proprio fra loro.
 *
 * Gli account di prova restano fuori: entrano e funzionano come gli altri, ma
 * un finto studente da segnare a ogni lezione è una riga che l'insegnante
 * impara a saltare, ed è così che poi si salta quella giusta.
 */
export function classeDi(trackId: string) {
  return { role: "STUDENT" as const, track: trackId, accountDiProva: false };
}
