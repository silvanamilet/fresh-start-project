/**
 * Semana 7, sexta · "A árvore e o bambu": registro interativo (Silvana, 27 e 28/12/2026).
 * A pessoa sopra o vento, registra o corpo em cada um, escolhe a crença que enrijece e a crença
 * nova; no fim, as respostas voltam para ela.
 */
import { ArrowDown, Wind } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CaixaQueCresce } from "@/components/CaixaQueCresce";
import { PaginaAnterior } from "@/components/PaginaAnterior";
import { BOTAO, Bolinha, CAIXA, CARTAO, CartaoIcone, Chamada } from "@/components/VivenciaVenda";

const ic = (n: string) => `/icones/app/sem7-s-${n}.png`;

const NENHUMA = "Nenhuma delas";
const OUTRA = "Outra";
/** Crença que enrijece → crença fortalecedora */
const CRENCAS: Record<string, string> = {
  "Eu sempre fiz assim!": "Eu posso aprender um novo jeito.",
  "Isso não é para mim!": "Isso também é para mim.",
  "Na minha idade, não aprendo mais!": "Sempre é tempo de aprender.",
};
const CRENCA_GERAL = "Eu escolho cocriar novas crenças para a minha vida.";

type Respostas = Record<string, string | string[]>;

/** A crença nova fica no celular, para a pessoa repetir durante a semana. */
const CHAVE = "prosperando:crenca-nova";
type Guardada = { texto: string; vezes: number };
function lerCrenca(): Guardada | null {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Guardada | null;
  } catch {
    return null;
  }
}
function guardarCrenca(v: Guardada) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(v));
  } catch {
    /* sem armazenamento: só não volta depois */
  }
}

/** Contador "Falei a minha crença nova". Na abertura, só aparece para quem já escolheu a sua. */
export function ContadorCrenca({ texto }: { texto?: string }) {
  const [c, setC] = useState<Guardada | null>(null);
  useEffect(() => {
    const g = lerCrenca();
    if (texto) setC(g?.texto === texto ? g : { texto, vezes: 0 });
    else setC(g);
  }, [texto]);
  if (!c) return null;
  return (
    <div className="mt-6 rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-4 py-5 text-center">
      {!texto && (
        <>
          <p className="text-[17px] font-semibold text-vinho">A sua crença nova:</p>
          <p className="mt-1 text-balance break-words text-xl leading-snug font-bold text-[#4F5D33]">
            {c.texto}
          </p>
        </>
      )}
      <p className={`text-balance text-lg leading-snug ${texto ? "" : "mt-3"}`}>
        Repita em voz alta durante a semana. Cada vez que falar, toque aqui:
      </p>
      <button
        type="button"
        onClick={() => {
          const n = { texto: c.texto, vezes: c.vezes + 1 };
          setC(n);
          guardarCrenca(n);
        }}
        className="mt-4 w-full rounded-full bg-ocre px-5 py-3.5 text-lg font-semibold text-white transition active:scale-[0.98]"
      >
        Falei a minha crença nova
      </button>
      <p className="mt-3 text-lg font-bold text-vinho" aria-live="polite">
        {c.vezes} {c.vezes === 1 ? "vez" : "vezes"}
      </p>
    </div>
  );
}

const BASE = 236;

function Folha({
  x,
  y,
  a,
  c = "#7E9A3B",
  t = 1,
}: {
  x: number;
  y: number;
  a: number;
  c?: string;
  t?: number;
}) {
  return (
    <path
      d="M0 0 Q14 -8 32 0 Q14 7 0 0Z"
      fill={c}
      stroke="#5F7629"
      strokeWidth="0.8"
      transform={`translate(${x} ${y}) rotate(${a}) scale(${t})`}
    />
  );
}

function Raizes({ x }: { x: number }) {
  return (
    <g fill="none" stroke="#E3C376" strokeLinecap="round" strokeWidth="3">
      <path
        d={`M${x} ${BASE} q-6 22 -34 30 M${x} ${BASE} q0 24 -10 42 M${x} ${BASE} q6 22 36 30 M${x} ${BASE} q2 20 14 40`}
      />
      <path
        strokeWidth="1.8"
        d={`M${x - 18} ${BASE + 22} q-12 2 -22 0 M${x + 20} ${BASE + 23} q12 2 24 0`}
      />
    </g>
  );
}

function Arvore({ v }: { v: number }) {
  const copa: [number, number, number, number, string][] = [
    [118, 92, 38, 33, "#6F8F3A"],
    [204, 92, 38, 33, "#6F8F3A"],
    [160, 64, 50, 40, "#7E9E45"],
    [160, 104, 52, 32, "#86A64C"],
  ];
  return (
    <>
      <Raizes x={160} />
      <g transform={`rotate(${v * 1.6} 160 ${BASE})`}>
        <path
          d={`M144 ${BASE} Q150 170 147 118 L173 118 Q170 170 178 ${BASE}Z`}
          fill="#8A5A36"
          stroke="#5E3B22"
          strokeWidth="1.6"
        />
        <path
          d="M156 222 Q160 180 157 136 M166 226 Q167 190 165 150"
          stroke="#6B4427"
          strokeWidth="1.5"
          fill="none"
        />
        {copa.map(([x, y, rx, ry, c]) => (
          <ellipse
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            fill={c}
            stroke="#58732B"
            strokeWidth="1.4"
          />
        ))}
      </g>
    </>
  );
}

function Bambu({ v }: { v: number }) {
  // Haste que se curva: quanto mais alto, mais acompanha o vento
  const ponto = (x0: number, h: number, t: number) => ({
    x: x0 + (v * 100 + 8) * t * t,
    y: BASE - h * t * (1 - 0.34 * v * v * t),
  });
  const hastes = [
    { x: 140, h: 146 },
    { x: 160, h: 178 },
    { x: 180, h: 156 },
  ];
  return (
    <>
      <Raizes x={160} />
      {hastes.map(({ x, h }) => {
        const pts = Array.from({ length: 21 }, (_, i) => ponto(x, h, i / 20));
        const d = pts
          .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(" ");
        const ang = (i: number) => {
          const a = pts[Math.max(0, i - 1)]!;
          const b = pts[Math.min(20, i + 1)]!;
          return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        };
        return (
          <g key={x}>
            <path d={d} fill="none" stroke="#5F7629" strokeWidth="10" strokeLinecap="round" />
            <path d={d} fill="none" stroke="#97B24E" strokeWidth="7.6" strokeLinecap="round" />
            {[4, 8, 12, 16].map((i) => (
              <line
                key={i}
                x1="0"
                x2="0"
                y1="-5"
                y2="5"
                stroke="#D9B45B"
                strokeWidth="2.6"
                transform={`translate(${pts[i]!.x} ${pts[i]!.y}) rotate(${ang(i)})`}
              />
            ))}
            {[12, 16, 20].map((i) => (
              <g key={i}>
                <Folha x={pts[i]!.x} y={pts[i]!.y} a={ang(i) + 42 - v * 20} t={0.95} />
                <Folha x={pts[i]!.x} y={pts[i]!.y} a={ang(i) - 48 + v * 24} c="#8FAE45" t={0.95} />
              </g>
            ))}
            <Folha x={pts[20]!.x} y={pts[20]!.y} a={ang(20)} />
          </g>
        );
      })}
    </>
  );
}

/** Cena do vento: arrastar com o dedo ou tocar no botão. */
function CenaVento({ qual }: { qual: "arvore" | "bambu" }) {
  const [v, setV] = useState(0);
  const [soprou, setSoprou] = useState(false);
  const [parado, setParado] = useState(true);
  const quadro = useRef(0);
  const inicio = useRef<number | null>(null);
  const atual = useRef(0);
  const bambu = qual === "bambu";

  const por = (n: number) => {
    atual.current = n;
    setV(n);
  };
  useEffect(() => () => cancelAnimationFrame(quadro.current), []);

  /** Solta: volta balançando até ficar em pé de novo. */
  const soltar = () => {
    cancelAnimationFrame(quadro.current);
    const de = atual.current;
    const t0 = performance.now();
    const passo = (t: number) => {
      const s = (t - t0) / 1000;
      const n = de * Math.exp(-2.1 * s) * Math.cos(5.2 * s);
      if (s > 2.4) {
        por(0);
        setParado(true);
        return;
      }
      por(n);
      quadro.current = requestAnimationFrame(passo);
    };
    quadro.current = requestAnimationFrame(passo);
  };
  const soprar = () => {
    cancelAnimationFrame(quadro.current);
    setSoprou(true);
    setParado(false);
    const t0 = performance.now();
    const passo = (t: number) => {
      const s = (t - t0) / 700;
      if (s >= 1) {
        por(1);
        soltar();
        return;
      }
      por(Math.sin((s * Math.PI) / 2));
      quadro.current = requestAnimationFrame(passo);
    };
    quadro.current = requestAnimationFrame(passo);
  };

  const fala = !soprou
    ? "Passe o dedo na cena ou toque no botão."
    : bambu
      ? parado
        ? "Eu me vergo e me ergo novamente!"
        : "Fuuu! O bambu acompanha o vento..."
      : parado
        ? "Quase não se mexeu. Tudo rígido!"
        : "Crec! Crec!";

  return (
    <div>
      <svg
        viewBox="0 0 320 290"
        role="img"
        aria-label={
          bambu ? "Bambu que se verga com o vento" : "Árvore rígida que quase não se mexe"
        }
        className="w-full cursor-grab touch-pan-y select-none rounded-2xl border border-dourado"
        onPointerDown={(e) => {
          cancelAnimationFrame(quadro.current);
          inicio.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (inicio.current === null) return;
          const n = Math.max(-1, Math.min(1, (e.clientX - inicio.current) / 120));
          if (Math.abs(n) > 0.05) {
            setSoprou(true);
            setParado(false);
          }
          por(n);
        }}
        onPointerUp={() => {
          inicio.current = null;
          soltar();
        }}
        onPointerCancel={() => {
          inicio.current = null;
          soltar();
        }}
      >
        <rect width="320" height="290" fill="#FDF6EA" />
        <rect y={BASE} width="320" height="60" fill="#A9774C" />
        <path
          d={`M0 ${BASE} Q80 ${BASE - 10} 160 ${BASE} T320 ${BASE} V${BASE + 7} H0Z`}
          fill="#8FA653"
        />
        <g
          fill="none"
          stroke="#C5A46D"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity={Math.min(1, Math.abs(v) * 1.6)}
          transform={v < 0 ? "translate(320 0) scale(-1 1)" : undefined}
        >
          <path d="M14 70 H66 Q80 70 76 59 Q71 52 64 58" />
          <path d="M8 102 H52" />
          <path d="M16 134 H74 Q88 134 84 145 Q79 152 72 146" />
        </g>
        {bambu ? <Bambu v={v} /> : <Arvore v={v} />}
      </svg>
      <p
        aria-live="polite"
        className={`mt-3 min-h-[28px] text-balance text-center text-lg leading-snug font-bold ${soprou ? (bambu ? "text-[#4F5D33]" : "text-ocre") : "text-muted-foreground"}`}
      >
        {fala}
      </p>
      <button
        type="button"
        onClick={soprar}
        className="mx-auto mt-2 flex items-center gap-2 rounded-full border-2 border-verde bg-white px-6 py-2.5 text-lg font-semibold text-verde transition active:scale-[0.98]"
      >
        <Wind size={22} /> Soprar o vento
      </button>
    </div>
  );
}

function Escolha({
  texto,
  ajuda = "(escolha uma)",
  opcoes,
  valor,
  mudar,
  duas = false,
  children,
}: {
  texto: string;
  ajuda?: string;
  opcoes: string[];
  valor: string;
  mudar: (v: string) => void;
  duas?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`${CARTAO} p-5`}>
      <p className="whitespace-pre-line text-lg leading-snug font-semibold text-vinho">{texto}</p>
      <p className="mb-2 text-base text-muted-foreground">{ajuda}</p>
      <div
        role="radiogroup"
        aria-label={texto}
        className={`grid gap-x-3 gap-y-1 ${duas ? "grid-cols-2" : ""}`}
      >
        {opcoes.map((op) => (
          <button
            key={op}
            type="button"
            role="radio"
            aria-checked={valor === op}
            onClick={() => mudar(op)}
            className="flex min-h-11 items-center gap-2.5 text-left text-[17px] leading-snug"
          >
            <Bolinha marcada={valor === op} /> {op}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

const CORPO = ["Contraiu", "Expandiu", "Ficou igual", "Não percebi"];

export function RegistroBambu({
  valores,
  mudar,
  voltar,
  fim,
}: {
  valores: Respostas;
  mudar: (chave: string, valor: string) => void;
  /** Volta para a tela da prática */
  voltar: () => void;
  /** Avaliação e botão de registrar, mostrados na última parte */
  fim: ReactNode;
}) {
  const [parte, setParte] = useState(1);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [parte]);

  const txt = (k: string) => (valores[k] as string | undefined) ?? "";
  const crenca = txt("crenca");
  const rigida = crenca === OUTRA ? txt("crenca_outro").trim() : crenca === NENHUMA ? "" : crenca;
  const sugestao = CRENCAS[crenca] ?? "";
  const nova = txt("crenca_nova").trim() || sugestao || CRENCA_GERAL;

  const seguir = (
    <>
      <button
        type="button"
        onClick={() => {
          // A crença sugerida vale como resposta de quem não escreveu outra
          if (parte === 4 && !txt("crenca_nova").trim()) mudar("crenca_nova", nova);
          setParte(parte + 1);
        }}
        className={BOTAO}
      >
        Continuar
      </button>
      <PaginaAnterior onClick={() => (parte === 1 ? voltar() : setParte(parte - 1))} />
    </>
  );

  return (
    <div>
      <div className="mt-3 flex gap-1.5" aria-label={`Parte ${parte} de 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-1.5 flex-1 rounded-full ${n <= parte ? "bg-ocre" : "bg-[#E2D4C0]"}`}
          />
        ))}
      </div>

      {parte === 1 && (
        <section key="b1" className="fade-in-up mt-6 space-y-5">
          <Chamada>A árvore rígida</Chamada>
          <p className="text-lg leading-[1.42]">
            Sopre o vento na árvore. Lembre-se de quando você ficou com o corpo todo&nbsp;rígido.
          </p>
          <CenaVento qual="arvore" />
          <Escolha
            texto={"Como ficou o seu corpo\nna árvore rígida?"}
            opcoes={CORPO}
            duas
            valor={txt("corpo_rigida")}
            mudar={(v) => mudar("corpo_rigida", v)}
          />
          {seguir}
        </section>
      )}

      {parte === 2 && (
        <section key="b2" className="fade-in-up mt-6 space-y-5">
          <Chamada>O bambu</Chamada>
          <p className="text-lg leading-[1.42]">
            Agora, sopre o vento no bambu. Veja o que ele faz quando a ventania passa.
          </p>
          <CenaVento qual="bambu" />
          <Escolha
            texto={"E no bambu, como\nficou o seu corpo?"}
            opcoes={CORPO}
            duas
            valor={txt("corpo_bambu")}
            mudar={(v) => mudar("corpo_bambu", v)}
          />
          {seguir}
        </section>
      )}

      {parte === 3 && (
        <section key="b3" className="fade-in-up mt-6 space-y-5">
          <Chamada>A crença que enrijece</Chamada>
          {txt("corpo_rigida") && txt("corpo_bambu") && (
            <div className="grid grid-cols-2 gap-3 text-center">
              {(
                [
                  ["rigida", "Na árvore rígida", txt("corpo_rigida")],
                  ["bambu", "No bambu", txt("corpo_bambu")],
                ] as const
              ).map(([i, r, v]) => (
                <div key={i} className={`${CARTAO} px-2 py-3`}>
                  <img src={ic(i)} alt="" className="mx-auto h-24 w-24 rounded-full" />
                  <p className="mt-2 text-base leading-tight">{r}</p>
                  <p className="mt-0.5 text-lg leading-tight font-bold text-ocre">{v}</p>
                </div>
              ))}
            </div>
          )}
          <p className="text-lg leading-[1.42]">
            Uma crença também pode deixar a pessoa rígida. Olhe com carinho, sem se&nbsp;julgar.
          </p>
          <Escolha
            texto={"Qual destas crenças\nparece mais com você?"}
            opcoes={[...Object.keys(CRENCAS), NENHUMA, OUTRA]}
            valor={crenca}
            mudar={(v) => {
              mudar("crenca", v);
              // Trocou a crença: a resposta nova começa de novo
              if (v !== crenca) mudar("crenca_nova", "");
              if (v !== OUTRA) mudar("crenca_outro", "");
            }}
          >
            <CaixaQueCresce
              maxLength={160}
              placeholder="Qual?"
              aria-label="Qual outra crença?"
              value={txt("crenca_outro")}
              onChange={(e) => {
                const v = e.target.value;
                mudar("crenca_outro", v);
                if (v.trim() && crenca !== OUTRA) {
                  mudar("crenca", OUTRA);
                  mudar("crenca_nova", "");
                }
              }}
              className={`mt-3 ${CAIXA}`}
            />
          </Escolha>
          {seguir}
        </section>
      )}

      {parte === 4 && (
        <section key="b4" className="fade-in-up mt-6 space-y-5">
          <Chamada>A crença nova</Chamada>
          {rigida && (
            <div className={`${CARTAO} px-5 py-4 text-center`}>
              <p className="text-[17px] font-semibold text-vinho">A árvore rígida diz:</p>
              <p className="mt-1 text-balance break-words text-xl leading-snug font-bold text-ocre">
                {rigida}
              </p>
            </div>
          )}
          <p className="text-lg leading-[1.42]">
            Balance como bambu e escolha uma crença que devolva a sua flexibilidade.
          </p>
          {sugestao && (
            <div className="rounded-2xl border-2 border-verde bg-[#E3EFE6] px-5 py-4 text-center">
              <p className="text-[17px] font-semibold text-vinho">O bambu pode responder:</p>
              <p className="mt-1 text-balance text-xl leading-snug font-bold text-[#4F5D33]">
                {sugestao}
              </p>
            </div>
          )}
          <label className={`block ${CARTAO} p-5 text-lg leading-snug font-semibold text-vinho`}>
            Que crença nova
            <br />
            você escolhe fortalecer?
            <span className="mt-1 block text-base font-normal text-muted-foreground">
              {sugestao
                ? "Se gostou da resposta do bambu, deixe em branco. Se quiser, escreva a sua."
                : "Escreva uma frase curta, em que você consiga acreditar."}
            </span>
            <textarea
              rows={2}
              maxLength={200}
              value={txt("crenca_nova") === sugestao ? "" : txt("crenca_nova")}
              onChange={(e) => mudar("crenca_nova", e.target.value)}
              className={`mt-3 font-normal text-foreground ${CAIXA}`}
            />
          </label>
          {seguir}
        </section>
      )}

      {parte === 5 && (
        <section key="b5" className="fade-in-up mt-6">
          <Chamada>Para levar com você</Chamada>
          <div className="mt-5">
            {rigida && (
              <>
                <CartaoIcone
                  icone={ic("rigida")}
                  cabecalho={
                    <>
                      <p className="text-[16.5px] leading-snug font-semibold text-vinho">
                        A sua árvore rígida dizia:
                      </p>
                      <p className="mt-1 text-balance break-words text-xl leading-snug font-bold text-ocre">
                        {rigida}
                      </p>
                    </>
                  }
                />
                <div className="relative z-20 mx-auto -mt-3 -mb-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-marfim2 bg-ocre text-white">
                  <ArrowDown size={22} strokeWidth={3} />
                </div>
              </>
            )}
            <div className="mt-1 flex items-center gap-3 rounded-2xl border-2 border-verde bg-[#E3EFE6] py-2 pr-4">
              <img
                src={ic("bambu")}
                alt=""
                className="-ml-1.5 h-[118px] w-[118px] shrink-0 rounded-full drop-shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-[16.5px] leading-snug font-semibold text-vinho">
                  {rigida ? "O seu bambu responde:" : "O seu bambu diz:"}
                </p>
                <p className="mt-1 text-balance break-words text-xl leading-snug font-bold text-[#4F5D33]">
                  {nova}
                </p>
              </div>
            </div>
          </div>
          <ContadorCrenca texto={nova} />
          <p className="mt-5 mb-6 text-balance text-center text-lg leading-[1.42]">
            Quanto mais você usa a crença nova, <strong>mais fortalecido</strong> fica o caminho
            neural&nbsp;dela.
          </p>
          {fim}
          <PaginaAnterior onClick={() => setParte(4)} />
        </section>
      )}
    </div>
  );
}
