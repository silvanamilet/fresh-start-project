import { useState } from "react";
import { TextoViagem } from "@/components/TextoViagem";
import { TextoNegrito } from "@/components/TextoNegrito";
import { hojeNoBrasil } from "@/lib/conteudo-prosperando";

type Props = {
  id: string;
  itens: string[];
  icones?: string[] | undefined;
  notas?: (string | null)[] | undefined;
  desafio: { titulo: string; texto: string };
  menteViajou: string;
  /** Passos agrupados por tela (índices de itens). Sem isso, um passo por tela. */
  grupos?: number[][] | undefined;
  /** Passo mostrado em cima do botão "Percebi!", na tela do desafio */
  passoNoDesafio?: number | undefined;
  /** Cada passo do grupo numa caixinha própria, com o ícone ao lado */
  caixas?: boolean | undefined;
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
  grupos,
  passoNoDesafio,
  caixas,
  desafio,
  menteViajou,
  direto,
  onFim,
}: Props) {
  const telas = grupos ?? itens.map((_, i) => [i]).filter((g) => g[0] !== passoNoDesafio);
  const [passo, setPasso] = useState(direto ? telas.length : 0);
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

  if (passo < telas.length) {
    const grupo = telas[passo] ?? [];
    const k0 = grupo[0] ?? -1;
    return (
      <div className="mt-2">
        <p className="text-center text-base font-semibold tracking-[0.15em] text-ocre">
          Passo {passo + 1} de {telas.length}
        </p>
        <div className="mt-3 flex justify-center gap-2">
          {telas.map((_, i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-full ${i === passo ? "bg-ocre" : "bg-dourado/30"}`}
            />
          ))}
        </div>
        {grupo.length > 1 && caixas ? (
          <ul className="mt-6 space-y-5">
            {grupo.map((k) => (
              <li key={k} className="relative flex min-h-[124px] items-center">
                {icones?.[k] && (
                  <img
                    src={icones[k]}
                    alt=""
                    className="absolute top-1/2 left-0 z-10 h-[120px] w-[120px] -translate-y-1/2 rounded-full drop-shadow-sm"
                  />
                )}
                <div className="ml-[60px] flex min-h-[108px] flex-1 items-center rounded-2xl border border-[#C6B3A2] bg-card py-3 pr-4 pl-[72px] text-lg leading-snug">
                  <div className="w-full whitespace-pre-line">
                    <TextoNegrito texto={itens[k] ?? ""} />
                    {notas?.[k] && (
                      <p className="mt-1 text-sm text-muted-foreground italic">{notas[k]}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : grupo.length > 1 ? (
          <div className="mt-6 space-y-4 rounded-3xl border border-dourado bg-card px-4 py-5 shadow-suave">
            {grupo.map((k) => (
              <div key={k} className="flex items-center gap-4">
                {icones?.[k] && (
                  <img
                    src={icones[k]}
                    alt=""
                    className="h-32 w-32 shrink-0 rounded-full border-4 border-[#EDE3D0] object-cover"
                  />
                )}
                <div>
                  <p className="whitespace-pre-line text-lg leading-snug">
                    <TextoNegrito texto={itens[k] ?? ""} />
                  </p>
                  {notas?.[k] && (
                    <p className="mt-1 text-sm text-muted-foreground italic">{notas[k]}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-dourado bg-card px-6 py-8 text-center shadow-suave">
            {icones?.[k0] && (
              <img
                src={icones[k0]}
                alt=""
                className="h-40 w-40 rounded-full border-4 border-[#EDE3D0] object-cover"
              />
            )}
            <p className="mt-8 whitespace-pre-line text-xl leading-relaxed">
              <TextoNegrito texto={itens[k0] ?? ""} />
            </p>
            {notas?.[k0] && (
              <p className="mt-6 text-base text-muted-foreground italic">{notas[k0]}</p>
            )}
          </div>
        )}
        <button
          onClick={() => setPasso(passo + 1)}
          className="mt-6 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
        >
          {passo + 1 < telas.length ? "Próximo passo →" : "Ir para o desafio →"}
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
      <h2 className="mt-2 whitespace-pre-line text-3xl leading-tight font-bold text-vinho">
        {desafio.titulo}
      </h2>
      <p className="mt-4 text-lg leading-relaxed">{desafio.texto}</p>
      {passoNoDesafio !== undefined && (
        <div className="mt-6 flex items-center gap-4 rounded-3xl border border-dourado bg-card px-4 py-4 text-left shadow-suave">
          {icones?.[passoNoDesafio] && (
            <img
              src={icones[passoNoDesafio]}
              alt=""
              className="h-32 w-32 shrink-0 rounded-full border-4 border-[#EDE3D0] object-cover"
            />
          )}
          <p className="whitespace-pre-line text-lg leading-snug">
            <TextoNegrito texto={itens[passoNoDesafio] ?? ""} />
          </p>
        </div>
      )}

      <button
        onClick={percebi}
        aria-label="Percebi"
        className={`mx-auto mt-8 flex h-64 w-64 flex-col items-center justify-center rounded-full border-[10px] border-[#C8A46E] bg-ocre shadow-suave transition ${
          pulsou ? "scale-95" : "scale-100"
        }`}
      >
        <span className="flex h-32 w-32 items-center justify-center rounded-full">
          <img
            src="/icones/app/bolinha-percebi.png"
            alt=""
            className="h-full w-full rounded-full object-cover"
          />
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
            className="h-32 w-32 shrink-0 rounded-full drop-shadow-sm"
          />
          <p className="shrink-0 text-left text-xl leading-tight font-bold text-vinho">
            A mente
            <br />
            viajou?
          </p>
        </div>
        <TextoViagem texto={menteViajou} />
      </div>

      <button
        onClick={() => onFim(horarios.length)}
        className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
      >
        Terminei o dia, agora
        <br />
        vamos registrar
      </button>
      <button
        onClick={() => setPasso(telas.length - 1)}
        className="mt-3 w-full text-center text-base text-oliva"
      >
        ← Rever os passos
      </button>
    </div>
  );
}

/**
 * Desafio do dia dentro da própria tela da prática: a bolinha grande para tocar
 * cada vez que perceber. A contagem fica guardada no celular até o fim do dia.
 */
export function DesafioBolinha({
  id,
  titulo,
  texto,
  onMudar,
}: {
  id: string;
  titulo: string;
  texto: string;
  onMudar?: (vezes: number) => void;
}) {
  const [horarios, setHorarios] = useState<string[]>(() => horariosPercebi(id));
  const [pulsou, setPulsou] = useState(false);

  function tocar() {
    const agora = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
    })
      .format(new Date())
      .replace(":", "h");
    const nova = [...horarios, agora];
    setHorarios(nova);
    onMudar?.(nova.length);
    try {
      localStorage.setItem(`percebi:${id}:${hojeNoBrasil()}`, JSON.stringify(nova));
    } catch {
      /* sem armazenamento: só não guarda */
    }
    setPulsou(true);
    setTimeout(() => setPulsou(false), 350);
  }

  const n = horarios.length;
  const bolinhas = Math.max(7, n);
  return (
    <div className="mt-6 rounded-3xl border-2 border-ocre bg-[#FBF3E3] px-5 py-6 text-center shadow-suave">
      <p className="text-sm font-bold tracking-[0.25em] text-oliva uppercase">Desafio do dia</p>
      <h2 className="mt-2 text-2xl leading-tight font-bold text-vinho">{titulo}</h2>
      <button
        type="button"
        onClick={tocar}
        aria-label="Percebi! Tocar na bolinha"
        className={`mx-auto mt-5 block rounded-full ring-4 ring-dourado/40 ring-offset-4 ring-offset-[#FBF3E3] transition ${
          pulsou ? "scale-95" : "scale-100"
        }`}
      >
        <img
          src="/icones/app/bolinha-percebi.png"
          alt=""
          className="h-36 w-36 rounded-full object-cover"
        />
      </button>
      <p className="mt-5 text-xl font-bold text-verde">Toque na bolinha</p>
      <p className="mt-1 whitespace-pre-line text-lg leading-snug">{texto}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {Array.from({ length: bolinhas }, (_, i) => (
          <span
            key={i}
            className={`h-4 w-4 rounded-full border-2 border-ocre ${i < n ? "bg-ocre" : "bg-white"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-base font-bold text-ocre">
        Hoje: {n} {n === 1 ? "vez" : "vezes"}
      </p>
    </div>
  );
}

/** Quantas vezes a pessoa tocou no contador hoje (guardado só no celular). */
export function vezesContador(id: string, i: number): number {
  try {
    return Number(localStorage.getItem(`contador:${id}:${i}:${hojeNoBrasil()}`) ?? "0") || 0;
  } catch {
    return 0;
  }
}

/**
 * Contadores para tocar ao longo do dia (semana 4, terça):
 * um quando percebe a queixa, outro quando consegue trocar pela pergunta.
 */
export function Contadores({
  id,
  titulo,
  texto,
  rodape,
  itens,
}: {
  id: string;
  titulo: string;
  texto: string;
  rodape?: string | undefined;
  itens: { rotulo: string; icone: string; cor: string }[];
}) {
  const [vezes, setVezes] = useState<number[]>(() => itens.map((_, i) => vezesContador(id, i)));
  const [pulsou, setPulsou] = useState<number | null>(null);

  function tocar(i: number) {
    const nova = vezes.map((v, j) => (j === i ? v + 1 : v));
    setVezes(nova);
    try {
      localStorage.setItem(`contador:${id}:${i}:${hojeNoBrasil()}`, String(nova[i]));
    } catch {
      /* sem armazenamento: só não guarda */
    }
    setPulsou(i);
    setTimeout(() => setPulsou(null), 300);
  }

  return (
    <div className="mt-6 rounded-3xl border-2 border-dourado bg-[#FFFDF6] px-4 py-5 text-center shadow-suave">
      <p className="text-xl leading-snug font-bold text-vinho">{titulo}</p>
      <p className="mt-2 whitespace-pre-line text-base leading-snug">{texto}</p>
      <div
        className={`mt-5 grid gap-3 ${itens.length === 1 ? "mx-auto max-w-[220px] grid-cols-1" : "grid-cols-2"}`}
      >
        {itens.map((it, i) => (
          <div
            key={it.rotulo}
            className="flex flex-col items-center rounded-2xl border border-[#E2D4C0] px-2 pt-3 pb-4"
            style={{ backgroundColor: it.cor }}
          >
            <img src={it.icone} alt="" className="h-24 w-24 rounded-full" />
            <p className="mt-2 whitespace-pre-line text-base leading-tight font-bold text-vinho">
              {it.rotulo}
            </p>
            <button
              type="button"
              onClick={() => tocar(i)}
              className={`mt-3 rounded-full border-2 border-dourado bg-white px-5 py-2 text-lg font-bold text-verde transition ${
                pulsou === i ? "scale-95" : "scale-100"
              }`}
            >
              Tocar · {vezes[i]}
            </button>
          </div>
        ))}
      </div>
      {rodape && (
        <p className="mt-4 whitespace-pre-line rounded-2xl bg-[#F3EBDD] px-3 py-3 text-base leading-snug">
          {rodape.split("**").map((p, k) => (k % 2 ? <strong key={k}>{p}</strong> : p))}
        </p>
      )}
    </div>
  );
}
