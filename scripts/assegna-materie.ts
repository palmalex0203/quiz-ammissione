/**
 * Dice quali materie insegna un docente: da quel momento vede soltanto i test,
 * i risultati e le correzioni di quelle (vedi src/lib/materie-docente.ts).
 *
 * I nomi delle materie sono quelli esatti del percorso, come stanno su
 * Question.subject (src/lib/tracks.ts) — e sono diversi fra i due corsi: nel
 * semestre filtro la materia è «Fisica», a professioni sanitarie «Fisica e
 * Matematica». Chi insegna in entrambi i corsi le elenca tutte.
 *
 * Senza argomenti elenca gli insegnanti e le materie che hanno adesso.
 *
 * Uso:
 *   node --env-file=.env node_modules/tsx/dist/cli.mjs scripts/assegna-materie.ts
 *   ... --docente francesco@profor.it --materie "Fisica,Fisica e Matematica"
 *   ... --docente segreteria@profor.it --materie ""      (vuoto = vede tutto)
 */
import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { ALL_TRACKS } from "../src/lib/tracks";

const arg = (nome: string): string | null => {
  const i = process.argv.indexOf(nome);
  return i !== -1 ? (process.argv[i + 1] ?? null) : null;
};

async function elenca() {
  const docenti = await prisma.user.findMany({
    where: { role: "TEACHER" },
    orderBy: { name: "asc" },
    select: { name: true, email: true, materie: true },
  });
  console.log("\nInsegnanti:\n");
  for (const d of docenti) {
    const cosa = d.materie.length === 0 ? "tutte le materie" : d.materie.join(", ");
    console.log(`  ${d.name.padEnd(14)} ${d.email.padEnd(40)} ${cosa}`);
  }
  console.log("\nMaterie per percorso:\n");
  for (const t of ALL_TRACKS) {
    console.log(`  ${t.label}: ${t.subjects.map((s) => s.name).join(" · ")}`);
  }
}

async function main() {
  const email = arg("--docente");
  const materieRaw = arg("--materie");

  if (!email) return elenca();

  const docente = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!docente) throw new Error(`Nessun account con l'indirizzo ${email}.`);
  if (docente.role !== "TEACHER") throw new Error(`${docente.name} non è un insegnante.`);
  if (materieRaw == null) throw new Error("Indicare le materie con --materie (stringa vuota = tutte).");

  const materie = materieRaw
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);

  // Un nome sbagliato non darebbe un errore, darebbe una pagina vuota: nessun
  // test ha quella materia, quindi l'insegnante non vedrebbe più niente.
  const ammesse = new Set(ALL_TRACKS.flatMap((t) => t.subjects.map((s) => s.name)));
  for (const m of materie) {
    if (!ammesse.has(m)) {
      throw new Error(`Materia sconosciuta: «${m}». Ammesse: ${[...ammesse].join(" · ")}`);
    }
  }

  await prisma.user.update({ where: { id: docente.id }, data: { materie } });
  console.log(
    `${docente.name}: ${materie.length === 0 ? "tutte le materie" : materie.join(", ")}`
  );
  await elenca();
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(String(err));
    await prisma.$disconnect();
    process.exit(1);
  });
