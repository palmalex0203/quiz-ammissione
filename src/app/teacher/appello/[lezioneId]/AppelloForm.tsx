"use client";

import { useActionState, useState } from "react";
import { SubmitButton } from "@/components/SubmitButton";
import {
  COLORE,
  ETICHETTA,
  SIGLA,
  STATI,
  conta,
  type StatoPresenza,
} from "@/lib/presenze";
import { salvaAppello, type StatoAppello } from "../actions";

export type VoceAppello = {
  id: string;
  nome: string;
  stato: StatoPresenza;
  nota: string;
};

/*
 * L'elenco della classe con i tre bottoni per studente.
 *
 * Tre bottoni sempre visibili invece di un menu a tendina: l'appello si fa in
 * piedi, spesso dal telefono, mentre la lezione comincia. Un menu vuol dire due
 * tocchi per studente e un elenco che si apre sopra la riga sbagliata.
 *
 * Si parte da tutti presenti perché è quasi sempre così: si tocca solo chi
 * manca. Il contatore in cima dice in ogni momento quanti sono, così prima di
 * salvare si può confrontare con la classe che si ha davanti.
 *
 * La nota compare solo dove serve, cioè su chi non è presente: su dodici righe,
 * dodici caselle di testo sempre aperte sono dodici occasioni di scrivere nella
 * riga di un altro.
 */
export function AppelloForm({
  lezioneId,
  voci,
  rifatto,
}: {
  lezioneId: string;
  voci: VoceAppello[];
  rifatto: boolean;
}) {
  const [stato, azione] = useActionState<StatoAppello, FormData>(salvaAppello, {});
  const [righe, setRighe] = useState<VoceAppello[]>(voci);

  const c = conta(righe);

  const cambia = (id: string, patch: Partial<VoceAppello>) =>
    setRighe((r) => r.map((v) => (v.id === id ? { ...v, ...patch } : v)));

  const tutti = (s: StatoPresenza) => setRighe((r) => r.map((v) => ({ ...v, stato: s })));

  return (
    <form action={azione} className="flex flex-col gap-4">
      <input type="hidden" name="lezioneId" value={lezioneId} />

      <div className="card flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <p className="text-sm">
          <strong className="text-base">{c.presenti}</strong> su {righe.length} presenti
          {c.ritardi > 0 && <span className="text-muted"> · {c.ritardi} in ritardo</span>}
          {c.assenti > 0 && <span className="text-muted"> · {c.assenti} assenti</span>}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => tutti("PRESENTE")} className="btn btn-sm btn-soft">
            Tutti presenti
          </button>
          <button type="button" onClick={() => tutti("ASSENTE")} className="btn btn-sm btn-soft">
            Tutti assenti
          </button>
        </div>
      </div>

      {stato.errore && (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-300">
          {stato.errore}
        </p>
      )}
      {stato.salvato !== undefined && (
        <p className="rounded-2xl bg-brand-tint px-4 py-3 text-sm">
          Appello salvato: {stato.salvato} {stato.salvato === 1 ? "studente segnato" : "studenti segnati"}.
          Puoi ancora correggerlo da qui.
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {righe.map((v) => (
          <li key={v.id} className="card flex flex-col gap-2 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="min-w-0 font-medium">{v.nome}</span>

              <div className="flex shrink-0 gap-1.5" role="group" aria-label={`Presenza di ${v.nome}`}>
                {STATI.map((s) => {
                  const scelto = v.stato === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={scelto}
                      onClick={() => cambia(v.id, { stato: s })}
                      title={ETICHETTA[s]}
                      className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
                        scelto ? COLORE[s] : "bg-line/60 text-muted hover:bg-line"
                      }`}
                    >
                      <span aria-hidden>{SIGLA[s]}</span>
                      <span className="sr-only">{ETICHETTA[s]}</span>
                    </button>
                  );
                })}
              </div>

              <input type="hidden" name={`stato:${v.id}`} value={v.stato} />
            </div>

            {v.stato !== "PRESENTE" && (
              <input
                type="text"
                name={`nota:${v.id}`}
                value={v.nota}
                onChange={(e) => cambia(v.id, { nota: e.target.value })}
                maxLength={200}
                placeholder={v.stato === "RITARDO" ? "Entrato alle…" : "Giustificata, malattia…"}
                className="field field-sm"
                aria-label={`Nota su ${v.nome}`}
              />
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-end gap-3">
        <SubmitButton className="btn btn-brand" pendingText="Salvo…">
          {rifatto ? "Salva le correzioni" : "Salva l'appello"}
        </SubmitButton>
      </div>
    </form>
  );
}
