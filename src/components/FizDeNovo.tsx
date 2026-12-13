/**
 * "Registrar de novo" (modelo aprovado por Silvana em 12/12/2026).
 * - Não há mais cartão na abertura: a prática abre como sempre e o convite fica só no final.
 * - Plantinha maior à esquerda e o título ao lado, para o cartão ficar mais curto.
 */
import type { ReactNode } from "react";

const vezesTexto = (n: number) => `${n} ${n === 1 ? "vez" : "vezes"}`;

export function CabecalhoPlantinha({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-left">
      <img
        src="/icones/app/fiz-de-novo.png"
        alt=""
        className="h-28 w-28 shrink-0 rounded-full"
        loading="lazy"
      />
      <p className="text-xl leading-snug font-semibold text-vinho">{children}</p>
    </div>
  );
}

export function CartaoFizDeNovoFinal({
  vezes,
  registrado,
  registrar,
  titulo,
  texto,
}: {
  vezes: number;
  registrado: boolean;
  registrar: () => void;
  /** Título próprio (ex.: "Quer olhar para outro erro?"); \n quebra a linha */
  titulo?: string | undefined;
  /** Texto próprio no lugar de "Cada vez que repete..." */
  texto?: string | undefined;
}) {
  return (
    <div>
      <div className="rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5 text-center">
        <CabecalhoPlantinha>
          {titulo ? (
            <span className="whitespace-pre-line">{titulo}</span>
          ) : (
            <>
              Quer fazer
              <br />
              mais uma vez?
            </>
          )}
        </CabecalhoPlantinha>
        {texto ? (
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed">{texto}</p>
        ) : (
          <p className="mt-4 text-lg leading-relaxed">
            Cada vez que repete,
            <br />
            com presença, você fortalece
            <br />
            os novos caminhos neurais.
          </p>
        )}
        <p className="mt-3 text-lg leading-relaxed">
          Quando fizer de novo,
          <br />
          registre aqui:
        </p>
        <button
          onClick={registrar}
          disabled={registrado}
          className="mt-4 w-full rounded-full bg-verde px-6 py-3.5 text-lg font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60"
        >
          {registrado ? "Registrado!" : "Registrar de novo"}
        </button>
        <p className="mt-3 text-lg leading-relaxed">
          Você já fez este exercício
          <br />
          <span className="font-semibold text-vinho">{vezesTexto(vezes)}</span>.
        </p>
      </div>
    </div>
  );
}
