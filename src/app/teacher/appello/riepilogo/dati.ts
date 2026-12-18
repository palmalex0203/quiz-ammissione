import { prisma } from "@/lib/prisma";
import { FUSO } from "@/lib/lezioni";
import { conta, percentuale } from "@/lib/presenze";

/*
 * I numeri del riepilogo annuale, in un posto solo.
 *
 * Li usano due cose — la pagina e il file CSV — e devono dire la stessa cosa:
 * un riepilogo che sullo schermo conta ventidue presenze e nel foglio
 * scaricato ventuno è peggio che non averlo, perché quello stampato finisce in
 * una segreteria e non lo ricontrolla più nessuno.
 *
 * L'anno è quello formativo, da settembre ad agosto: un corso che comincia a
 * dicembre e finisce a luglio sta dentro un anno solare solo per sbaglio, e
 * spezzarlo al 31 dicembre taglierebbe in due proprio il corso in corso.
 */

/** L'anno formativo a cui appartiene una data: «2026/27». */
export function annoFormativo(d: Date): string {
  const [anno, mese] = d
    .toLocaleDateString("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit" })
    .split("-")
    .map(Number);
  const inizio = mese >= 9 ? anno : anno - 1;
  return `${inizio}/${String((inizio + 1) % 100).padStart(2, "0")}`;
}

/** Il mese di una data, come chiave ordinabile «2026-12» ed etichetta. */
function mesePezzi(d: Date): { chiave: string; etichetta: string } {
  return {
    chiave: d.toLocaleDateString("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit" }).slice(0, 7),
    etichetta: d.toLocaleDateString("it-IT", { timeZone: FUSO, month: "long", year: "numeric" }),
  };
}

export type RigaStudente = {
  id: string;
  nome: string;
  /** Per ogni mese: presenti su quante lezioni di quel mese ha l'appello. */
  perMese: Record<string, { presenti: number; su: number }>;
  presenti: number;
  ritardi: number;
  assenti: number;
  su: number;
  frequenza: number | null;
};

export type Riepilogo = {
  anno: string;
  /** Gli anni formativi che hanno almeno una lezione con l'appello fatto. */
  anni: string[];
  mesi: { chiave: string; etichetta: string; lezioni: number }[];
  /** Lezioni dell'anno di cui l'appello è stato fatto, e quelle in tutto. */
  conAppello: number;
  lezioniTotali: number;
  studenti: RigaStudente[];
};

export async function riepilogoAnnuale(trackId: string, annoChiesto?: string): Promise<Riepilogo> {
  const [lezioni, studenti] = await Promise.all([
    prisma.lezione.findMany({
      where: { track: trackId },
      orderBy: { data: "asc" },
      select: { id: true, data: true, presenze: { select: { studenteId: true, stato: true } } },
    }),
    prisma.user.findMany({
      where: { role: "STUDENT", track: trackId },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  // Gli anni fra cui scegliere: solo quelli che hanno qualcosa da mostrare.
  const anni = [...new Set(lezioni.filter((l) => l.presenze.length > 0).map((l) => annoFormativo(l.data)))].sort();
  const anno = annoChiesto && anni.includes(annoChiesto) ? annoChiesto : (anni.at(-1) ?? annoFormativo(new Date()));

  const dellAnno = lezioni.filter((l) => annoFormativo(l.data) === anno);
  const conAppello = dellAnno.filter((l) => l.presenze.length > 0);

  // I mesi che hanno almeno una lezione con l'appello: un mese vuoto in mezzo
  // alla tabella è una colonna di trattini che allarga e non dice niente.
  const mesi: { chiave: string; etichetta: string; lezioni: number }[] = [];
  for (const l of conAppello) {
    const m = mesePezzi(l.data);
    const trovato = mesi.find((x) => x.chiave === m.chiave);
    if (trovato) trovato.lezioni++;
    else mesi.push({ ...m, lezioni: 1 });
  }
  mesi.sort((a, b) => a.chiave.localeCompare(b.chiave));

  const righe: RigaStudente[] = studenti.map((s) => {
    const perMese: Record<string, { presenti: number; su: number }> = {};
    const sue: { stato: string }[] = [];

    for (const l of conAppello) {
      const p = l.presenze.find((x) => x.studenteId === s.id);
      if (!p) continue; // studente iscritto dopo quella lezione: non lo si conta
      sue.push(p);

      const chiave = mesePezzi(l.data).chiave;
      const m = (perMese[chiave] ??= { presenti: 0, su: 0 });
      m.su++;
      if (p.stato !== "ASSENTE") m.presenti++;
    }

    const c = conta(sue);
    return {
      id: s.id,
      nome: s.name,
      perMese,
      presenti: c.presenti,
      ritardi: c.ritardi,
      assenti: c.assenti,
      su: sue.length,
      frequenza: percentuale(c.presenti, sue.length),
    };
  });

  return {
    anno,
    anni: anni.length > 0 ? anni : [anno],
    mesi,
    conAppello: conAppello.length,
    lezioniTotali: dellAnno.length,
    studenti: righe,
  };
}
