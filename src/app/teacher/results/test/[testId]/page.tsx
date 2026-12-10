import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EmptyState } from "@/components/EmptyState";
import { testQuestions, type TestQuestionRow } from "@/lib/test-questions";
import { formatScore } from "@/lib/tracks";
import { rispostaData } from "@/lib/completion";
import { requireTeacherTrack } from "@/lib/track-docente";
import { insegna, puoVedereTest } from "@/lib/materie-docente";

export default async function TestResultsPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = await params;
  const { materie } = await requireTeacherTrack();

  const [test, tutteLeDomande, visibile] = await Promise.all([
    prisma.test.findUnique({ where: { id: testId } }),
    testQuestions(testId),
    puoVedereTest(testId, materie),
  ]);

  // I risultati li vede qualunque insegnante, non solo chi ha creato il test.
  // Nella scuola gli insegnanti sono tre e guardano gli stessi ragazzi; inoltre
  // i test caricati dagli script risultano creati da un account di servizio, e
  // con il vincolo sul creatore il professore che ha fatto la lezione apriva i
  // risultati della propria esercitazione e trovava «pagina non trovata».
  //
  // Vede però soltanto i test che riguardano le sue materie: il controllo sta
  // qui e non solo negli elenchi, perché questo indirizzo si può aprire anche
  // senza passare da loro.
  if (!test || !visibile) {
    notFound();
  }

  /*
   * Il resoconto per domanda riguarda solo le proprie materie. In una
   * simulazione completa ci sono tutte e tre le prove dell'esame: a chi insegna
   * fisica le domande di biologia non servono, e non sono sue da correggere. Il
   * punteggio di ogni consegna, invece, resta quello intero del test: è il voto
   * che lo studente ha preso davvero.
   */
  const domande = tutteLeDomande.filter((q) => insegna(materie, q.subject));
  const domandeNascoste = tutteLeDomande.length - domande.length;

  const attempts = await prisma.attempt.findMany({
    where: { testId, status: "SUBMITTED" },
    orderBy: { submittedAt: "desc" },
    include: {
      student: true,
      answers: true,
    },
  });

  const avgPercentage =
    attempts.length > 0
      ? Math.round(
          attempts.reduce(
            (sum, a) => sum + (a.maxScore && a.maxScore > 0 ? ((a.score ?? 0) / a.maxScore) * 100 : 0),
            0
          ) / attempts.length
        )
      : 0;

  /*
   * Sbagliata e non data sono due cose diverse, e tenerle insieme falsa il
   * resoconto: una domanda che in dieci hanno lasciato in bianco non è una
   * domanda che in dieci hanno sbagliato — la prima non l'hanno capita, la
   * seconda l'hanno capita male, e l'insegnante le affronta in modo diverso.
   * Per distinguerle serve il tipo della domanda: a completamento non c'è
   * un'opzione selezionata nemmeno quando la risposta è scritta.
   */
  // Di tutte le domande, anche quelle di un'altra materia: i conti accanto a
  // ogni consegna riguardano il test intero, e per sapere se una risposta è
  // stata lasciata in bianco serve il tipo della domanda, qualunque sia.
  const tipoDomanda = new Map(tutteLeDomande.map((q) => [q.id, q.type]));
  const senzaRisposta = (answer: {
    questionId: string;
    selectedOptionId: string | null;
    typedAnswer: string | null;
  }) =>
    !rispostaData({
      selectedOptionId: answer.selectedOptionId,
      typedAnswer: answer.typedAnswer,
      question: { type: tipoDomanda.get(answer.questionId) ?? "MULTIPLE_CHOICE" },
    });

  type StatDomanda = {
    correct: number;
    errate: number;
    omesse: number;
    total: number;
    chiHaSbagliato: string[];
  };
  type RigaTentativo = { corrette: number; errate: number; omesse: number; total: number };

  const answersByQuestion = new Map<string, StatDomanda>();
  const answersBySubject = new Map<string, { correct: number; total: number }>();
  // Quante ne ha sbagliate ciascuno, per averlo nell'elenco delle consegne senza
  // dover aprire la correzione di tutti uno per uno.
  const perTentativo = new Map<string, RigaTentativo>();

  for (const attempt of attempts) {
    const riga: RigaTentativo = { corrette: 0, errate: 0, omesse: 0, total: 0 };
    for (const answer of attempt.answers) {
      const qStat =
        answersByQuestion.get(answer.questionId) ??
        { correct: 0, errate: 0, omesse: 0, total: 0, chiHaSbagliato: [] };
      qStat.total += 1;
      riga.total += 1;
      if (answer.isCorrect) {
        qStat.correct += 1;
        riga.corrette += 1;
      } else if (senzaRisposta(answer)) {
        qStat.omesse += 1;
        riga.omesse += 1;
      } else {
        qStat.errate += 1;
        qStat.chiHaSbagliato.push(attempt.student.name);
        riga.errate += 1;
      }
      answersByQuestion.set(answer.questionId, qStat);
    }
    perTentativo.set(attempt.id, riga);
  }

  for (const question of domande) {
    const stat = answersByQuestion.get(question.id);
    if (!stat) continue;
    const subjectStat = answersBySubject.get(question.subject) ?? { correct: 0, total: 0 };
    subjectStat.correct += stat.correct;
    subjectStat.total += stat.total;
    answersBySubject.set(question.subject, subjectStat);
  }

  // Dalla più sbagliata alla meno. A pari errori viene prima quella che in più
  // hanno saltato: anche quella è una domanda su cui tornare.
  // Il numero è la posizione nel test, non nell'elenco filtrato: è quello che
  // lo studente ha davanti, e quello di cui si parla a lezione.
  const numeroNelTest = new Map(tutteLeDomande.map((q, i) => [q.id, i + 1]));
  const questionRows = domande
    .map((q) => ({ question: q, numero: numeroNelTest.get(q.id) ?? 0, stat: answersByQuestion.get(q.id) }))
    .filter(
      (r): r is { question: TestQuestionRow; numero: number; stat: StatDomanda } =>
        r.stat != null && r.stat.total > 0
    )
    .sort(
      (a, b) =>
        b.stat.errate / b.stat.total - a.stat.errate / a.stat.total ||
        b.stat.omesse - a.stat.omesse ||
        a.numero - b.numero
    );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/teacher/results"
          className="text-sm font-medium text-muted hover:text-brand-strong"
        >
          &larr; Tutti i risultati
        </Link>
        <h1 className="mt-1 page-title">{test.title}</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <p className="text-sm text-muted">Tentativi completati</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{attempts.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Media punteggio</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{avgPercentage}%</p>
        </div>
      </div>

      {answersBySubject.size > 0 && (
        <div>
          <h2 className="section-title mb-2">Andamento per materia</h2>
          <div className="card p-4">
            <ul className="flex flex-col gap-2">
              {[...answersBySubject.entries()].map(([subject, stat]) => {
                const pct = Math.round((stat.correct / stat.total) * 100);
                return (
                  <li key={subject} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{subject}</span>
                    <span className="text-muted">
                      {stat.correct}/{stat.total} corrette ({pct}%)
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {questionRows.length > 0 && (
        <div>
          <h2 className="section-title mb-1">Domande più sbagliate</h2>
          <p className="mb-2 text-sm text-muted">
            {domandeNascoste > 0
              ? `Le domande delle tue materie, dalla più sbagliata alla meno, su ${attempts.length === 1 ? "una consegna" : `${attempts.length} consegne`}. Le altre ${domandeNascoste} sono di un'altra materia.`
              : `Tutte le domande del test, dalla più sbagliata alla meno, su ${attempts.length === 1 ? "una consegna" : `${attempts.length} consegne`}.`}
          </p>
          <div className="flex flex-col gap-2">
            {questionRows.map(({ question, numero, stat }) => {
              const pctErrate = Math.round((stat.errate / stat.total) * 100);
              return (
                <div key={question.id} className="card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-muted">
                      Domanda {numero} &middot; {question.subject}
                    </p>
                    <span
                      className={`pill ${
                        stat.errate === 0
                          ? "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-300"
                          : pctErrate >= 50
                            ? "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300"
                            : "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200"
                      }`}
                    >
                      {stat.errate === 0
                        ? "nessun errore"
                        : `sbagliata da ${stat.errate} su ${stat.total}`}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-foreground">{question.text}</p>
                  <p className="mt-1 text-xs text-muted">
                    {stat.correct} corrette &middot; {stat.errate} sbagliate
                    {stat.omesse > 0 &&
                      ` · ${stat.omesse} ${stat.omesse === 1 ? "lasciata in bianco" : "lasciate in bianco"}`}
                  </p>
                  {stat.chiHaSbagliato.length > 0 && (
                    <p className="mt-1 text-xs text-muted">
                      Hanno sbagliato: {stat.chiHaSbagliato.join(", ")}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <h2 className="section-title mb-1">Chi l&apos;ha svolto</h2>
        <p className="mb-2 text-sm text-muted">
          Apri una riga per vedere quali domande ha sbagliato, con la risposta data e quella giusta.
        </p>
        <div className="flex flex-col gap-2">
          {attempts.length === 0 && (
            <EmptyState icon="📊" title="Nessun tentativo ancora" description="Quando uno studente svolgerà questo test, apparirà qui." />
          )}
          {attempts.map((attempt) => {
            const percentage =
              attempt.maxScore && attempt.maxScore > 0
                ? Math.round(((attempt.score ?? 0) / attempt.maxScore) * 100)
                : 0;
            const riga = perTentativo.get(attempt.id);
            return (
              <Link
                key={attempt.id}
                href={`/teacher/results/attempt/${attempt.id}`}
                className="card card-link flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{attempt.student.name}</p>
                  <p className="text-xs text-muted">
                    {attempt.submittedAt?.toLocaleString("it-IT")}
                  </p>
                  {riga && riga.total > 0 && (
                    <p className="mt-0.5 text-xs text-muted">
                      {riga.errate} {riga.errate === 1 ? "sbagliata" : "sbagliate"} &middot;{" "}
                      {riga.corrette} corrette
                      {riga.omesse > 0 && ` · ${riga.omesse} in bianco`} su {riga.total}
                    </p>
                  )}
                </div>
                <p className="text-sm font-medium text-foreground">
                  {formatScore(attempt.score)} / {formatScore(attempt.maxScore)} &middot; {percentage}%
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
