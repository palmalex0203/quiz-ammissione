-- L'appello delle lezioni: una riga per studente, scritte tutte insieme quando
-- l'insegnante salva. Nessuna riga = appello non fatto, che è diverso da tutti
-- assenti. Gli stati ammessi stanno in src/lib/presenze.ts.
-- CreateTable
CREATE TABLE "Presenza" (
    "id" TEXT NOT NULL,
    "lezioneId" TEXT NOT NULL,
    "studenteId" TEXT NOT NULL,
    "stato" TEXT NOT NULL,
    "nota" TEXT,
    "registrataDaId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Presenza_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Presenza_studenteId_idx" ON "Presenza"("studenteId");

-- CreateIndex
CREATE UNIQUE INDEX "Presenza_lezioneId_studenteId_key" ON "Presenza"("lezioneId", "studenteId");

-- AddForeignKey
ALTER TABLE "Presenza" ADD CONSTRAINT "Presenza_lezioneId_fkey" FOREIGN KEY ("lezioneId") REFERENCES "Lezione"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presenza" ADD CONSTRAINT "Presenza_studenteId_fkey" FOREIGN KEY ("studenteId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presenza" ADD CONSTRAINT "Presenza_registrataDaId_fkey" FOREIGN KEY ("registrataDaId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

