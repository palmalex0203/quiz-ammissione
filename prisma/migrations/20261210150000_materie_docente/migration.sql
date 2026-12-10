-- Le materie che un insegnante insegna. Vede soltanto i test, i risultati e le
-- correzioni delle sue: Francesco fisica e matematica, Arianna biologia.
-- Vuoto = tutte, ed è il caso dell'account della segreteria, che deve vedere
-- l'intero corso. I valori sono quelli di "Question"."subject".
ALTER TABLE "User" ADD COLUMN "materie" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
