import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireTeacherTrack } from "@/lib/track-docente";
import { insegna, soloMieMaterie } from "@/lib/materie-docente";
import { TrendChart } from "./TrendChart";
import { EmptyState } from "@/components/EmptyState";
import { formatScore } from "@/lib/tracks";

export default async function StudentResultsPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const { materie } = await requireTeacherTrack();

  const student = await prisma.user.findUnique({ where: { id: studentId } });
  if (!student || student.role !== "STUDENT") {
    notFound();
  }

  const attempts = await prisma.attempt.findMany({
    // Tutte le prove dello studente, non solo quelle dei test creati da chi
    // guarda: vedi la nota in results/test/[testId]/page.tsx. Restano fuori
    // quelle di materie che non insegna (src/lib/materie-docente.ts).
    where: { studentId, status: "SUBMITTED", test: soloMieMaterie(materie) },
    orderBy: { submittedAt: "desc" },
    include: { test: true },
  });

  // Riepilogo per materia dalle statistiche precalcolate alla consegna, invece di
  // riesaminare tutte le risposte di ogni tentativo.
  const stats = (
    await prisma.attemptSubjectStat.findMany({
      where: { attemptId: { in: attempts.map((a) => a.id) } },
      select: { subject: true, correct: true, total: true },
    })
  ).filter((s) => insegna(materie, s.subject));

  const GENERATED_FOLDER_KEY = "__generated__";

  function percentageOf(a: (typeof attempts)[number]) {
    return a.maxScore && a.maxScore > 0 ? ((a.score ?? 0) / a.maxScore) * 100 : 0;
  }

  const avgPercentage =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + percentageOf(a), 0) / attempts.length)
      : 0;

  // Andamento per materia: percentuale di risposte corrette su tutte le domande incontrate
  const subjectStats = new Map<string, { correct: number; total: number }>();
  for (const s of stats) {
    const stat = subjectStats.get(s.subject) ?? { correct: 0, total: 0 };
    stat.total += s.total;
    stat.correct += s.correct;
    subjectStats.set(s.subject, stat);
  }
  const subjectRows = [...subjectStats.entries()].sort(
    (a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total
  );
  const weakestSubject = subjectRows[0];
  const strongestSubject = subjectRows.length > 0 ? subjectRows[subjectRows.length - 1] : undefined;

  // Cartella per test: raggruppa i tentativi per test, mantenendo l'ordine di ultima attività
  type TestFolder = {
    testId: string;
    testTitle: string;
    attempts: typeof attempts;
  };
  const folders: TestFolder[] = [];
  const folderIndex = new Map<string, TestFolder>();
  for (const attempt of attempts) {
    const key = attempt.test.isGenerated ? GENERATED_FOLDER_KEY : attempt.testId;
    let folder = folderIndex.get(key);
    if (!folder) {
      folder = {
        testId: key,
        testTitle: attempt.test.isGenerated ? "Simulazioni casuali generate" : attempt.test.title,
        attempts: [],
      };
      folderIndex.set(key, folder);
      folders.push(folder);
    }
    folder.attempts.push(attempt);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/teacher/students"
          className="text-sm font-medium text-muted hover:text-brand-strong"
        >
          &larr; Studenti
        </Link>
        <h1 className="mt-1 page-title">{student.name}</h1>
        <p className="text-sm text-muted">{student.email}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-muted">Tentativi completati</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{attempts.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Andamento medio</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{avgPercentage}%</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Test svolti</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{folders.length}</p>
        </div>
      </div>

      {attempts.length >= 2 && (
        <div className="card p-5">
          <h2 className="mb-3 text-sm font-medium text-foreground">Andamento nel tempo</h2>
          <TrendChart
            points={[...attempts]
              .filter((a) => a.submittedAt)
              .sort((a, b) => a.submittedAt!.getTime() - b.submittedAt!.getTime())
              .map((a) => ({
                date: a.submittedAt!.toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit" }),
                percentage: Math.round(percentageOf(a)),
              }))}
          />
        </div>
      )}

      {(strongestSubject || weakestSubject) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {strongestSubject && (
            <div className="rounded-[1.25rem] border border-green-200 bg-green-50 p-4 dark:border-green-900/60 dark:bg-green-950/20">
              <p className="text-xs font-medium uppercase tracking-wide text-green-700 dark:text-green-400">
                Punto di forza
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{strongestSubject[0]}</p>
              <p className="text-xs text-muted">
                {Math.round((strongestSubject[1].correct / strongestSubject[1].total) * 100)}% di risposte
                corrette
              </p>
            </div>
          )}
          {weakestSubject && (
            <div className="rounded-[1.25rem] border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
              <p className="text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
                Da rafforzare
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{weakestSubject[0]}</p>
              <p className="text-xs text-muted">
                {Math.round((weakestSubject[1].correct / weakestSubject[1].total) * 100)}% di risposte corrette
              </p>
            </div>
          )}
        </div>
      )}

      {subjectRows.length > 0 && (
        <div>
          <h2 className="section-title mb-2">Andamento per materia</h2>
          <div className="card p-4">
            <ul className="flex flex-col gap-2">
              {subjectRows.map(([subject, stat]) => {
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

      <div>
        <h2 className="section-title mb-2">Risultati per test</h2>
        <div className="flex flex-col gap-4">
          {folders.length === 0 && (
            <EmptyState icon="📊" title="Nessun tentativo ancora" description="Quando questo studente svolgerà un test, i risultati appariranno qui." />
          )}
          {folders.map((folder) => {
            const folderAvg = Math.round(
              folder.attempts.reduce((sum, a) => sum + percentageOf(a), 0) / folder.attempts.length
            );
            const folderBest = Math.round(Math.max(...folder.attempts.map(percentageOf)));
            return (
              <div
                key={folder.testId}
                className="card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3">
                  {folder.testId === GENERATED_FOLDER_KEY ? (
                    <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      🎲 {folder.testTitle}
                    </span>
                  ) : (
                    <Link
                      href={`/teacher/results/test/${folder.testId}`}
                      className="text-sm font-semibold hover:text-brand-strong"
                    >
                      {folder.testTitle}
                    </Link>
                  )}
                  <p className="text-xs text-muted">
                    {folder.attempts.length} tentativi &middot; media {folderAvg}% &middot; migliore {folderBest}%
                  </p>
                </div>
                <div className="flex flex-col">
                  {folder.attempts.map((attempt) => {
                    const percentage = Math.round(percentageOf(attempt));
                    return (
                      <Link
                        key={attempt.id}
                        href={`/teacher/results/attempt/${attempt.id}`}
                        className="flex items-center justify-between px-5 py-2.5 text-sm hover:bg-brand-tint"
                      >
                        <span className="text-muted">
                          {attempt.submittedAt?.toLocaleString("it-IT")}
                        </span>
                        <span className="font-medium text-foreground">
                          {formatScore(attempt.score)} / {formatScore(attempt.maxScore)} &middot; {percentage}%
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
