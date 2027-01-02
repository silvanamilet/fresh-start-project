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

/** Cenas de Silvana (28/12): desenho em camadas; o chão fica a 452 px do alto e as raízes não se mexem. */
const CHAO = 452;
const LARGURA = 708;
const CENAS = {
  // A árvore rígida: o tronco quase não sai do lugar, a copa balança (Silvana, 01/01)
  arvore: { altura: 644, topo: 14, curva: 0.17, expo: 2.6, copa: 300 },
  bambu: { altura: 548, topo: 14, curva: 1, expo: 1.15, copa: 0 },
} as const;
type Camadas = { fundo: HTMLImageElement; planta: HTMLImageElement; grama: HTMLImageElement };

function desenhar(cv: HTMLCanvasElement, qual: "arvore" | "bambu", c: Camadas, v: number, t = 0) {
  const g = cv.getContext("2d");
  if (!g) return;
  const { altura, topo, curva, expo, copa } = CENAS[qual];
  g.clearRect(0, 0, LARGURA, altura);
  g.drawImage(c.fundo, 0, 0);
  // Raízes: paradas
  g.drawImage(c.planta, 0, CHAO, LARGURA, altura - CHAO, 0, CHAO, LARGURA, altura - CHAO);
  // Da terra para cima, em faixas finas: quanto mais alto, mais acompanha o vento
  const faixa = 3;
  let x = LARGURA / 2;
  let y = CHAO;
  for (let b = CHAO; b > topo; b -= faixa) {
    const a = v * curva * Math.pow((CHAO - b) / (CHAO - topo), expo);
    // Folhas: cada faixa da copa treme um pouco, no seu tempo
    const folhas =
      copa && b < copa
        ? Math.abs(v) *
          Math.min(1, (copa - b) / 70) *
          (4.5 * Math.sin(b * 0.045 + t * 13) + 2.5 * Math.sin(b * 0.11 - t * 19))
        : 0;
    g.save();
    g.translate(x + folhas, y);
    g.rotate(a);
    g.drawImage(
      c.planta,
      0,
      b - faixa,
      LARGURA,
      faixa + 1,
      -LARGURA / 2,
      -faixa,
      LARGURA,
      faixa + 1,
    );
    g.restore();
    x += Math.sin(a) * faixa;
    y -= Math.cos(a) * faixa;
  }
  g.drawImage(c.grama, 0, 0);
  const forca = Math.min(1, Math.abs(v) * 1.6);
  // Folhas soltas, levadas pelo vento
  if (forca > 0.03)
    for (let i = 0; i < (copa ? 9 : 5); i++) {
      const p = (t * (0.42 + (i % 3) * 0.1) + i * 0.173) % 1;
      const px = LARGURA * (v < 0 ? 1.05 - p * 1.1 : p * 1.1 - 0.05);
      const py = 90 + ((i * 71) % 290) + 22 * Math.sin(p * 9 + i);
      g.save();
      g.globalAlpha = forca * 0.9;
      g.translate(px, py);
      g.rotate(p * 9 + i);
      g.fillStyle = i % 2 ? "#8FA36B" : "#5F7F3A";
      g.beginPath();
      g.ellipse(0, 0, 11, 5, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  // O vento
  if (forca > 0.03) {
    g.save();
    if (v < 0) {
      g.translate(LARGURA, 0);
      g.scale(-1, 1);
    }
    g.globalAlpha = forca;
    g.strokeStyle = "#C5A46D";
    g.lineWidth = 6;
    g.lineCap = "round";
    g.stroke(
      new Path2D(
        "M30 120 H140 Q172 120 164 96 Q153 80 137 93 M18 182 H112 M34 246 H158 Q190 246 181 270 Q170 286 154 273",
      ),
    );
    // Mais vento, atravessando a cena
    g.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const px = ((t * 420 + i * 230) % (LARGURA + 260)) - 200;
      const py = 62 + i * 92;
      g.beginPath();
      g.moveTo(px, py);
      g.bezierCurveTo(px + 50, py - 14, px + 100, py + 14, px + 160, py);
      g.stroke();
    }
    g.restore();
  }
}

/** Rajadas do vento, em segundos: quando começa, quanto dura e a força */
const RAJADAS = [
  [0, 1.7, 0.75],
  [1.2, 1.9, 1],
  [2.7, 1.9, 0.9],
] as const;
const DURACAO = 4.6;
const rajada = (s: number) =>
  Math.min(
    1,
    RAJADAS.reduce((soma, [de, dura, forca]) => {
      const p = (s - de) / dura;
      return soma + (p > 0 && p < 1 ? forca * Math.sin(p * Math.PI) ** 2 : 0);
    }, 0),
  );

/** Som do vento, feito no próprio celular (não precisa baixar nada). Devolve como parar. */
function tocarVento(): () => void {
  try {
    const ctx = new AudioContext();
    void ctx.resume();
    const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const d = buf.getChannelData(0);
    // Ruído suave (marrom), mais parecido com vento do que com chiado
    let u = 0;
    for (let i = 0; i < d.length; i++) {
      u = (u + 0.03 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = u * 4;
    }
    const som = ctx.createBufferSource();
    som.buffer = buf;
    som.loop = true;
    const filtro = ctx.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.Q.value = 1.1;
    const volume = ctx.createGain();
    const t0 = ctx.currentTime;
    const n = 47;
    const curva = Array.from({ length: n }, (_, i) => rajada((i / (n - 1)) * DURACAO));
    volume.gain.setValueCurveAtTime(
      curva.map((v) => v * 0.9),
      t0,
      DURACAO,
    );
    filtro.frequency.setValueCurveAtTime(
      curva.map((v) => 260 + v * 620),
      t0,
      DURACAO,
    );
    som.connect(filtro).connect(volume).connect(ctx.destination);
    som.start();
    som.stop(t0 + DURACAO);
    som.onended = () => void ctx.close().catch(() => undefined);
    return () => {
      try {
        som.stop();
      } catch {
        /* já parou */
      }
    };
  } catch {
    return () => undefined;
  }
}

function useCamadas(qual: "arvore" | "bambu") {
  const [c, setC] = useState<Camadas | null>(null);
  useEffect(() => {
    let vivo = true;
    const abrir = (n: string) =>
      new Promise<HTMLImageElement>((ok, erro) => {
        const im = new Image();
        im.onload = () => ok(im);
        im.onerror = erro;
        im.src = `/imagens/sem7-vento-${qual}${n}.webp`;
      });
    void Promise.all([abrir("-fundo"), abrir(""), abrir("-grama")])
      .then(([fundo, planta, grama]) => {
        if (vivo) setC({ fundo: fundo!, planta: planta!, grama: grama! });
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [qual]);
  return c;
}

/** Cena do vento: arrastar com o dedo ou tocar no botão. */
function CenaVento({ qual }: { qual: "arvore" | "bambu" }) {
  const [v, setV] = useState(0);
  const [soprou, setSoprou] = useState(false);
  const [parado, setParado] = useState(true);
  const quadro = useRef(0);
  const inicio = useRef<number | null>(null);
  const atual = useRef(0);
  const relogio = useRef(0);
  const calar = useRef<() => void>(() => undefined);
  const bambu = qual === "bambu";
  const tela = useRef<HTMLCanvasElement>(null);
  const camadas = useCamadas(qual);
  useEffect(() => {
    if (tela.current && camadas) desenhar(tela.current, qual, camadas, v, relogio.current);
  }, [camadas, qual, v]);

  const por = (n: number) => {
    atual.current = n;
    relogio.current = performance.now() / 1000;
    setV(n);
  };
  useEffect(
    () => () => {
      cancelAnimationFrame(quadro.current);
      calar.current();
    },
    [],
  );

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
    calar.current();
    calar.current = tocarVento();
    const t0 = performance.now();
    const passo = (t: number) => {
      const s = (t - t0) / 1000;
      if (s >= DURACAO) {
        por(0);
        setParado(true);
        return;
      }
      por(rajada(s));
      quadro.current = requestAnimationFrame(passo);
    };
    quadro.current = requestAnimationFrame(passo);
  };

  const fala = !soprou
    ? "Passe o dedo na cena ou toque no botão."
    : bambu
      ? parado
        ? "Eu me vergo e\nme ergo novamente!"
        : "Fuuuu!!! O bambu\nacompanha o vento..."
      : parado
        ? "As folhas balançam,\nmas o tronco continua rígido!"
        : "Crec! Crec!";

  return (
    <div>
      <canvas
        ref={tela}
        width={LARGURA}
        height={CENAS[qual].altura}
        role="img"
        aria-label={
          bambu
            ? "Bambu que se verga com o vento"
            : "Árvore frondosa: as folhas balançam e o tronco continua rígido"
        }
        className="block h-auto w-full cursor-grab touch-pan-y select-none rounded-3xl border border-dourado"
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
      />
      <p
        aria-live="polite"
        className={`mt-3 min-h-[52px] whitespace-pre-line text-balance text-center text-lg leading-snug font-bold ${soprou ? (bambu ? "text-[#4F5D33]" : "text-ocre") : "text-muted-foreground"}`}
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
          <Chamada>A árvore frondosa, porém rígida</Chamada>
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
            Assim como a árvore rígida, uma <strong>crença limitante</strong> também pode deixar a
            pessoa rígida. Olhe com carinho para as suas crenças, sem se&nbsp;julgar.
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
