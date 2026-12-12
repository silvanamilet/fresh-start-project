/**
 * "Fiz de novo" nas práticas dos dias (modelo aprovado por Silvana em 11/12/2026).
 * - CartaoJaFez: aparece na abertura quando a pessoa volta a uma prática já feita.
 * - CartaoFizDeNovoFinal: aparece no final, depois da Gratidão do dia, para registrar a repetição.
 */
const vezesTexto = (n: number) => `${n} ${n === 1 ? "vez" : "vezes"}`;

export function CartaoJaFez({ vezes }: { vezes: number }) {
  return (
    <div className="mt-5 rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5 text-center">
      <img
        src="/icones/app/fiz-de-novo.png"
        alt=""
        className="mx-auto h-24 w-24 rounded-full"
        loading="lazy"
      />
      <p className="mt-3 text-xl leading-snug font-semibold text-vinho">
        Você já fez este
        <br />
        exercício {vezesTexto(vezes)}.
      </p>
      <p className="mt-2 text-lg leading-relaxed font-bold">
        Parabéns por se interessar em fazer de novo!
      </p>
      <p className="mt-2 text-lg leading-relaxed">
        Faça o exercício com calma e, no final, toque no botão para registrar que você fez
        <br />
        <b>mais uma vez.</b>
      </p>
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
    <div className="mt-8 rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5 text-center">
      <img
        src="/icones/app/fiz-de-novo.png"
        alt=""
        className="mx-auto h-24 w-24 rounded-full"
        loading="lazy"
      />
      <p className="mt-3 text-xl leading-snug font-semibold text-vinho">
        Fez este exercício
        <br />
        mais uma vez?
      </p>
      <p className="mt-2 text-lg leading-relaxed">
        Parabéns, você fez o exercício mais uma vez. Cada vez que repete com presença, você
        fortalece os novos
        <br />
        caminhos neurais.
      </p>
      <p className="mt-2 text-lg leading-relaxed">
        Agora registre que você
        <br />
        fez mais uma vez.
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
  );
}
