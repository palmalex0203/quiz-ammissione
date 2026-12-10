/**
 * Ricorregge i tentativi già consegnati di un test.
 *
 * Serve quando cambia la chiave di una domanda dopo che i ragazzi hanno
 * consegnato: la correzione di un tentativo non si rifà da sola. Alla consegna
 * il programma scrive quali risposte erano giuste (AnswerRecord.isCorrect), il
 * punteggio (Attempt.score) e il riepilogo per materia (AttemptSubjectStat), e
 * da quel momento le pagine leggono quelli — proprio perché rileggere tutte le
 * risposte a ogni apertura è ciò che aveva esaurito la quota del database.
 * Correggere l'opzione giusta senza passare da qui lascia i vecchi punteggi al
 * loro posto, e la correzione mostrerebbe un errore su una risposta esatta.
 *
 * Ricorregge con la stessa funzione che corregge all'esame (gradeAttempt) e con
 * il punteggio del percorso del test: non duplica la regola, la riusa.
 *
 * Uso:
 *   node --env-file=.env node_modules/tsx/dist/cli.mjs scripts/ricorreggi-test.ts <testId>
 *   ... --prova        mostra cosa cambierebbe senza scrivere niente
 */
import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { gradeAttempt } from "../src/lib/grading";
import { testQuestions } from "../src/lib/test-questions";
import { trackOf } from "../src/lib/tracks";

async function main() {
  const testId = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const prova = process.argv.includes("--prova");
  if (!testId) {
    console.error("Uso: ... scripts/ricorreggi-test.ts <testId> [--prova]");
    process.exit(1);
  }

  const test = await prisma.test.findUnique({
    where: { id: testId },
    select: { id: true, title: true, track: true },
  });
  if (!test) throw new Error(`Nessun test con id ${testId}.`);

  const questions = await testQuestions(test.id);
  if (questions.length === 0) throw new Error("Il test non ha domande.");

  const attempts = await prisma.attempt.findMany({
    where: { testId: test.id, status: "SUBMITTED" },
    select: { id: true, score: true, maxScore: true, student: { select: { name: true } } },
    orderBy: { submittedAt: "asc" },
  });

  console.log(`${test.title} — ${attempts.length} consegne, ${questions.length} domande`);
  console.log(prova ? "(prova: non scrivo niente)\n" : "");

  const scoring = trackOf(test.track).scoring;
  const subjectOf = new Map(questions.map((q) => [q.id, q.subject]));

  for (const attempt of attempts) {
    const date = await prisma.answerRecord.findMany({
      where: { attemptId: attempt.id },
      select: { questionId: true, selectedOptionId: true, typedAnswer: true, isCorrect: true },
    });

    const { score, maxScore, results } = gradeAttempt(
      questions.map((q) => ({ id: q.id, type: q.type, options: q.options })),
      date,
      scoring
    );

    // Solo le risposte la cui correzione cambia: le altre non si riscrivono.
    const primaPerDomanda = new Map(date.map((a) => [a.questionId, a.isCorrect]));
    const cambiate = results.filter(
      (r) => primaPerDomanda.has(r.questionId) && primaPerDomanda.get(r.questionId) !== r.isCorrect
    );

    const perSubject = new Map<string, { correct: number; answered: number; total: number }>();
    for (const r of results) {
      const subject = subjectOf.get(r.questionId);
      if (!subject) continue;
      const stat = perSubject.get(subject) ?? { correct: 0, answered: 0, total: 0 };
      stat.total += 1;
      if (r.outcome !== "OMITTED") stat.answered += 1;
      if (r.isCorrect) stat.correct += 1;
      perSubject.set(subject, stat);
    }

    const prima = attempt.score ?? 0;
    const delta = Math.round((score - prima) * 100) / 100;
    console.log(
      `  ${attempt.student.name.padEnd(22)} ${prima} → ${score} / ${maxScore}` +
        `${delta === 0 ? "" : ` (${delta > 0 ? "+" : ""}${delta})`}` +
        `${cambiate.length ? ` — ${cambiate.length} ${cambiate.length === 1 ? "correzione cambiata" : "correzioni cambiate"}` : ""}`
    );

    if (prova) continue;
    if (delta === 0 && cambiate.length === 0) continue;

    await prisma.$transaction([
      ...cambiate.map((r) =>
        prisma.answerRecord.update({
          where: { attemptId_questionId: { attemptId: attempt.id, questionId: r.questionId } },
          data: { isCorrect: r.isCorrect },
        })
      ),
      prisma.attempt.update({ where: { id: attempt.id }, data: { score, maxScore } }),
      prisma.attemptSubjectStat.deleteMany({ where: { attemptId: attempt.id } }),
      prisma.attemptSubjectStat.createMany({
        data: [...perSubject.entries()].map(([subject, s]) => ({
          attemptId: attempt.id,
          subject,
          correct: s.correct,
          answered: s.answered,
          total: s.total,
        })),
      }),
    ]);
  }

  console.log(prova ? "\nNiente scritto." : "\nFatto.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
