import { useState } from "react";
import { TextoNegrito } from "@/components/TextoNegrito";
import { hojeNoBrasil } from "@/lib/conteudo-prosperando";

type Props = {
  id: string;
  itens: string[];
  icones?: string[] | undefined;
  notas?: (string | null)[] | undefined;
  desafio: { titulo: string; texto: string };
  menteViajou: string;
  /** Começa direto na tela do "Percebi!" */
  direto?: boolean;
  onFim: (vezes: number) => void;
};

/** Horários em que a pessoa tocou em "Percebi!" hoje (guardados no celular). */
export function horariosPercebi(id: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(`percebi:${id}:${hojeNoBrasil()}`) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function PassoAPasso({
  id,
  itens,
  icones,
  notas,
  desafio,
  menteViajou,
  direto,
  onFim,
}: Props) {
  const [passo, setPasso] = useState(direto ? itens.length : 0);
  const [horarios, setHorarios] = useState<string[]>(() => horariosPercebi(id));
  const [pulsou, setPulsou] = useState(false);

  function percebi() {
    const agora = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
    })
      .format(new Date())
      .replace(":", "h");
    const nova = [...horarios, agora];
    setHorarios(nova);
    try {
      localStorage.setItem(`percebi:${id}:${hojeNoBrasil()}`, JSON.stringify(nova));
    } catch {
      /* sem armazenamento: só não guarda */
    }
    setPulsou(true);
    setTimeout(() => setPulsou(false), 350);
  }

  if (passo < itens.length) {
    return (
      <div className="mt-2">
        <p className="text-center text-base font-semibold tracking-[0.15em] text-ocre">
          Passo {passo + 1} de {itens.length}
        </p>
        <div className="mt-3 flex justify-center gap-2">
          {itens.map((_, i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-full ${i === passo ? "bg-ocre" : "bg-dourado/30"}`}
            />
          ))}
        </div>
        <div className="mt-6 flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-dourado bg-card px-6 py-8 text-center shadow-suave">
          {icones?.[passo] && (
            <img
              src={icones[passo]}
              alt=""
              className="h-40 w-40 rounded-full border-4 border-[#EDE3D0] object-cover"
            />
          )}
          <p className="mt-8 whitespace-pre-line text-xl leading-relaxed">
            <TextoNegrito texto={itens[passo] ?? ""} />
          </p>
          {notas?.[passo] && (
            <p className="mt-6 text-base text-muted-foreground italic">{notas[passo]}</p>
          )}
        </div>
        <button
          onClick={() => setPasso(passo + 1)}
          className="mt-6 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
        >
          {passo + 1 < itens.length ? "Próximo passo →" : "Ir para o desafio →"}
        </button>
        {passo > 0 && (
          <button
            onClick={() => setPasso(passo - 1)}
            className="mt-3 w-full text-center text-base text-oliva"
          >
            ← Passo anterior
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mt-2 text-center">
      <p className="text-sm font-bold tracking-[0.3em] text-oliva uppercase">Desafio do dia</p>
      <h2 className="mt-2 text-3xl leading-tight font-bold text-vinho">{desafio.titulo}</h2>
      <p className="mt-4 text-lg leading-relaxed">{desafio.texto}</p>

      <button
        onClick={percebi}
        aria-label="Percebi"
        className={`mx-auto mt-8 flex h-64 w-64 flex-col items-center justify-center rounded-full border-[10px] border-[#C8A46E] bg-ocre shadow-suave transition ${
          pulsou ? "scale-95" : "scale-100"
        }`}
      >
        <span className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#F4ECDD] bg-[#C8A46E]">
          <img src="/imagens/bolinha-presenca.png" alt="" className="h-24 w-24 object-contain" />
        </span>
        <span className="mt-3 text-3xl font-bold text-white">Percebi!</span>
        <span className="mt-1 text-base text-white/90">toque cada vez</span>
      </button>

      <div className="mt-8 rounded-2xl border-2 border-dourado bg-[#EFE6D8] px-4 py-4">
        <p>
          <span className="text-5xl font-bold text-vinho">{horarios.length}</span>
          <span className="ml-2 text-xl">{horarios.length === 1 ? "vez hoje" : "vezes hoje"}</span>
        </p>
        {horarios.length > 0 && (
          <p className="mt-1 text-base text-muted-foreground">{horarios.slice(-4).join(" · ")}</p>
        )}
      </div>
      <p className="mt-4 text-base text-oliva">
        Pode fechar o aplicativo. A contagem fica guardada até o fim do dia.
      </p>

      <div className="mt-6 rounded-2xl border border-dourado bg-marfim2 p-5">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/icones/app/mente-viajou.png"
            alt=""
            className="h-24 w-24 shrink-0 rounded-full drop-shadow-sm"
          />
          <p className="shrink-0 text-left text-2xl leading-tight font-bold tracking-wide text-vinho uppercase">
            A mente
            <br />
            viajou?
          </p>
        </div>
        <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-oliva">{menteViajou}</p>
      </div>

      <button
        onClick={() => onFim(horarios.length)}
        className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
      >
        Terminei o dia, agora vamos registrar
      </button>
      <button
        onClick={() => setPasso(itens.length - 1)}
        className="mt-3 w-full text-center text-base text-oliva"
      >
        ← Rever os passos
      </button>
    </div>
  );
}
