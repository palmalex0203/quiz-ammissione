-- Account di prova: entra come gli altri ma sta fuori dai conti della classe,
-- a cominciare dall'appello. Chi c'è già non è di prova, da cui il default.
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "accountDiProva" BOOLEAN NOT NULL DEFAULT false;
