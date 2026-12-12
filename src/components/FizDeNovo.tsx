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
}: {
  vezes: number;
  registrado: boolean;
  registrar: () => void;
}) {
  return (
    <div className="mt-10">
      <p className="font-serif text-[32px] leading-tight font-bold text-vinho">
        Parabéns, você fez
        <br />o exercício!
      </p>
      <div className="mt-4 rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5 text-center">
        <CabecalhoPlantinha>
          Quer fazer
          <br />
          mais uma vez?
        </CabecalhoPlantinha>
        <p className="mt-4 text-lg leading-relaxed">
          Cada vez que repete,
          <br />
          com presença, você fortalece
          <br />
          os novos caminhos neurais.
        </p>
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
