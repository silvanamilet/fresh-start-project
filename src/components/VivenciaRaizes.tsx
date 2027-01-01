/**
 * Três tarefas para olhar as raízes (Semana 7, a mãe). Texto combinado com Silvana em 25/12/2026.
 * As três são com a mesma pessoa: o que se escreve na primeira volta na segunda e na terceira.
 * NÃO avisar à participante que são três, nem que o pai vem depois (Silvana, 26/12): quem tem
 * dificuldade com a mãe poderia travar já na primeira.
 */
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { AvaliacaoPiloto, somarVez, vezesFeitas } from "@/components/AvaliacaoPiloto";
import { CaixaQueCresce } from "@/components/CaixaQueCresce";
import { CartaoFizDeNovoFinal } from "@/components/FizDeNovo";
import { PaginaAnterior } from "@/components/PaginaAnterior";
import { Raminho } from "@/components/Raminho";
import { Etapas, TextoNegrito } from "@/components/TextoNegrito";
import { TextoViagem } from "@/components/TextoViagem";
import {
  BOTAO,
  Bolinha,
  CAIXA,
  CARTAO,
  CartaoIcone,
  Chamada,
  Titulo,
  VariasOpcoes,
} from "@/components/VivenciaVenda";
import { supabase } from "@/integrations/supabase/client";
import {
  guardarGratidao,
  guardarRespostasTarefa,
  marcarConcluidaNoCelular,
  type TarefaProsperando,
} from "@/lib/conteudo-prosperando";

type Respostas = Record<string, unknown>;

const ic = (n: string) => `/icones/app/sem7-${n}.png`;
const MAE = "Minha mãe";
const OUTRA_PESSOA = "Quem ocupou esse lugar";

/** O que volta de uma tarefa para a outra. Fica só no celular da pessoa. */
const CHAVE = "prosperando:raizes-mae";
function lerRaiz(): { quem?: string; nome?: string; recebeu?: string[] } {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "{}") as ReturnType<typeof lerRaiz>;
  } catch {
    return {};
  }
}
function guardarRaiz(v: ReturnType<typeof lerRaiz>) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...lerRaiz(), ...v }));
  } catch {
    /* sem armazenamento: só não volta na próxima tarefa */
  }
}

const NOMES = {
  1: ["Abertura", "Presença", "Descreva", "Áudio", "Meu registro", "Pérola"],
  2: ["Abertura", "Presença", "O que doeu", "O sonho", "Para levar", "Pérola"],
  3: ["Abertura", "Escuta", "Semelhanças", "O corpo", "Para levar", "Pérola"],
} as const;
const PEROLAS = {
  1: "A vida que recebi\ndos meus pais é a minha\nprimeira riqueza.",
  2: "Transformar dor\nem compreensão.\nQuando a compreensão\nchega, novas possibilidades\naparecem.",
  3: "Não escolhemos\nos programas que recebemos\nna infância. Mas podemos\nescolher quais programas\ncontinuaremos executando\nna vida adulta.",
} as const;
const CONTINUAR = {
  1: "Olhar para as raízes pede coragem.\n**Acolha o que você sentiu hoje.**",
  2: "Você olhou com respeito para a história dessa raiz. **Cuide de você hoje.**",
  3: "Você olhou para essa raiz com sinceridade. **Leve com você o que fortalece.**",
} as const;

function P({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`whitespace-pre-line text-lg leading-[1.42] ${className}`}>
      <TextoNegrito texto={children} />
    </p>
  );
}

function Lista({ itens, numerada = false }: { itens: string[]; numerada?: boolean }) {
  const Tag = numerada ? "ol" : "ul";
  return (
    <Tag
      className={`mt-3 space-y-2.5 pl-5 text-[17px] leading-[1.4] ${numerada ? "list-decimal marker:font-bold marker:text-vinho" : "list-disc"}`}
    >
      {itens.map((i) => (
        <li key={i} className="whitespace-pre-line text-pretty">
          {i.includes("\n- ") ? (
            i.split("\n").map((l) =>
              l.startsWith("- ") ? (
                <span key={l} className="mt-1.5 flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px] border-[#4A3B2C] bg-white"
                  />
                  <span>{l.slice(2)}</span>
                </span>
              ) : (
                <span key={l} className="mt-1.5 block first:mt-0">
                  <TextoNegrito texto={l} />
                </span>
              ),
            )
          ) : (
            <TextoNegrito texto={i} />
          )}
        </li>
      ))}
    </Tag>
  );
}

function Quadro({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-4">
      <p className="text-center text-lg font-bold text-vinho">{titulo}</p>
      {children}
    </div>
  );
}

/** Folhinha que marca o começo de cada frase. */
function Folhinha() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0">
      <path d="M3 17C2 8 8 2.5 18 2.5 18 12 12.500 18 3 17Z" fill="#8FA36B" />
      <path d="M3 17C7 12 10.500 9 14 6.500" stroke="#5F7340" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

/** Frases para dizer em voz alta: ícone no canto e uma folhinha em cada frase (Silvana, 01/01). */
function Dizer({
  chamada,
  frases,
  icone,
  direita = false,
}: {
  chamada: string;
  frases: string[];
  icone: string;
  direita?: boolean;
}) {
  return (
    <div className="relative mt-8 pt-5">
      <img
        src={icone}
        alt=""
        className={`absolute top-0 z-10 h-[118px] w-[118px] rounded-full drop-shadow-sm ${direita ? "-right-1.5" : "-left-1.5"}`}
      />
      <div className="rounded-2xl border border-dourado bg-[#FBF1DC] px-4 pb-5">
        <div
          className={`flex min-h-[108px] flex-col justify-center pt-2 ${direita ? "pr-[108px]" : "pl-[112px]"}`}
        >
          <p className="whitespace-pre-line text-lg leading-snug font-bold text-vinho">{chamada}</p>
        </div>
        <ul className="mt-2 space-y-2.5">
          {frases.map((f) => (
            <li key={f} className="flex gap-2.5 text-[17px] leading-snug font-semibold">
              <Folhinha />
              <span className="text-balance">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Uma({
  texto,
  opcoes,
  valor,
  mudar,
  colunas = 2,
  outro,
  mudarOutro,
  icone,
  nota,
}: {
  texto: string;
  opcoes: string[];
  valor: string;
  mudar: (v: string) => void;
  colunas?: 1 | 2;
  outro?: string;
  mudarOutro?: (v: string) => void;
  icone?: string;
  nota?: string | undefined;
}) {
  return (
    <div className={`relative ${CARTAO} p-5`}>
      {icone && (
        <img
          src={icone}
          alt=""
          className="absolute -top-5 -right-1.5 h-[118px] w-[118px] rounded-full drop-shadow-sm"
        />
      )}
      <div className={icone ? "min-h-[88px] pr-[100px]" : ""}>
        <p className="whitespace-pre-line text-lg leading-snug font-semibold text-vinho">{texto}</p>
        <p className="mb-2 text-base text-muted-foreground">(escolha uma)</p>
      </div>
      <div className={`grid gap-x-3 gap-y-1 ${colunas === 2 ? "grid-cols-2" : ""}`}>
        {opcoes.map((op) => (
          <button
            key={op}
            type="button"
            role="radio"
            aria-checked={valor === op}
            onClick={() => mudar(op)}
            className="flex min-h-10 items-center gap-2.5 text-left text-base leading-snug"
          >
            <Bolinha marcada={valor === op} /> {op}
          </button>
        ))}
      </div>
      {mudarOutro && (
        <CaixaQueCresce
          maxLength={160}
          placeholder="Qual?"
          aria-label="Qual?"
          value={outro ?? ""}
          onChange={(e) => mudarOutro(e.target.value)}
          className={`mt-3 ${CAIXA}`}
        />
      )}
      {nota && (
        <p className="fade-in-up mt-4 border-t border-[#E2D4C0] pt-4 text-center text-balance text-[17px] leading-snug">
          {nota}
        </p>
      )}
    </div>
  );
}

function Escrever({
  texto,
  valor,
  mudar,
  centro = false,
}: {
  centro?: boolean;
  texto: string;
  valor: string;
  mudar: (v: string) => void;
}) {
  return (
    <label
      className={`block ${CARTAO} p-5 text-lg leading-snug font-semibold text-vinho ${centro ? "text-center" : ""}`}
    >
      <span className="whitespace-pre-line">{texto}</span>
      <textarea
        rows={2}
        maxLength={600}
        value={valor}
        onChange={(e) => mudar(e.target.value)}
        className={`mt-3 font-normal text-foreground ${CAIXA}`}
      />
    </label>
  );
}

export function VivenciaRaizes({ t }: { t: TarefaProsperando }) {
  const navigate = useNavigate();
  const parte = t.parte ?? 1;
  const [tela, setTela] = useState(1);
  const [mais, setMais] = useState(false);
  const [opiniao, setOpiniao] = useState(false);
  const [aval, setAval] = useState<Record<string, string>>({});
  const [semMae, setSemMae] = useState(false);
  const [r, setR] = useState<Respostas>(() => {
    const g = lerRaiz();
    return { quem: g.quem ?? "", nome: g.nome ?? "" };
  });
  const [recebeuAntes] = useState(() => lerRaiz().recebeu ?? []);
  const [vezes, setVezes] = useState(() => vezesFeitas(t.id));
  const [deNovo, setDeNovo] = useState(false);
  const [gratidao, setGratidao] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tela]);

  const txt = (k: string) => (r[k] as string | undefined) ?? "";
  const lista = (k: string) => (r[k] as string[] | undefined) ?? [];
  const por = (k: string, v: unknown) => setR((a) => ({ ...a, [k]: v }));
  const inicio = () => void navigate({ to: "/inicio" });
  const outra = txt("quem") === OUTRA_PESSOA;
  /** Entra depois de "de", "em" e "como": sem artigo, serve para o nome e para "sua mãe" */
  const nome = txt("nome").trim() || (outra ? "essa pessoa" : "sua mãe");

  const concluir = async () => {
    setSalvando(true);
    const limpas = Object.fromEntries(
      Object.entries(r).filter(
        ([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0),
      ),
    );
    guardarRaiz({
      quem: txt("quem"),
      nome: txt("nome").trim(),
      ...(parte === 1
        ? {
            recebeu: lista("recebeu")
              .map((x) => (x === "Outra" ? txt("recebeu_outro").trim() : x))
              .filter((x) => x && x !== "Não percebi"),
          }
        : {}),
    });
    guardarRespostasTarefa(t.id, limpas);
    marcarConcluidaNoCelular(t.id);
    setVezes(somarVez(t.id));
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (auth.user) {
        const { error } = await supabase.from("registros").insert({
          usuario_id: auth.user.id,
          exercicio_id: t.id,
          respostas: { tarefa: "Fiz", ...limpas } as never,
        });
        if (error) console.warn("Tarefa não enviada ao banco:", error.message);
      }
    } catch (e) {
      console.warn("Tarefa não enviada ao banco:", e);
    } finally {
      setSalvando(false);
      setTela(6);
    }
  };

  const seguir = (
    <>
      <button onClick={() => setTela(tela + 1)} className={BOTAO}>
        Continuar
      </button>
      <PaginaAnterior onClick={() => setTela(tela - 1)} />
    </>
  );
  const fim = (
    <>
      <button onClick={() => void concluir()} disabled={salvando} className={BOTAO}>
        Registrar e ver a pérola do dia
      </button>
      <PaginaAnterior onClick={() => setTela(tela - 1)} />
    </>
  );
  const viagem = (
    <div className="mt-7 rounded-2xl border border-dourado bg-marfim2 p-5">
      <div className="flex items-center justify-center gap-3">
        <img
          src={t.icone_mente_viajou}
          alt=""
          className="h-36 w-36 shrink-0 rounded-full drop-shadow-sm"
        />
        <p className="shrink-0 whitespace-pre-line text-xl leading-tight font-bold text-vinho">
          {"A mente\nviajou?"}
        </p>
      </div>
      <TextoViagem texto={t.mente_viajou ?? ""} />
    </div>
  );
  const quem = (
    <>
      <Uma
        texto={parte === 1 ? "Quem você vai\ndescrever?" : "Para quem você\nvai olhar hoje?"}
        opcoes={[MAE, OUTRA_PESSOA]}
        colunas={1}
        valor={txt("quem")}
        mudar={(v) => por("quem", v)}
      />
      <label className={`block ${CARTAO} p-5 text-lg leading-snug font-semibold text-vinho`}>
        Como você chama
        <br />
        essa pessoa?
        <CaixaQueCresce
          maxLength={60}
          value={txt("nome")}
          onChange={(e) => por("nome", e.target.value)}
          className={`mt-3 font-normal text-foreground ${CAIXA}`}
        />
      </label>
    </>
  );
  const seuCorpo = (id: string, texto: string, opcoes: string[]) => (
    <Uma texto={texto} opcoes={opcoes} valor={txt(id)} mudar={(v) => por(id, v)} />
  );
  const presenca = (
    <CartaoIcone icone={ic("b-presenca")} cabecalho={<Chamada>Esteja presente</Chamada>}>
      <Lista
        numerada
        itens={[
          "Sente-se confortavelmente, com os pés totalmente apoiados no\u00a0chão.",
          "Coloque as mãos em cima do coração.",
          "Inspire contando **até 4**.\nSolte o ar contando **até 6**.\nFaça **3 vezes**.",
        ]}
      />
    </CartaoIcone>
  );
  const pare =
    "Se ficar difícil, pare, sinta os pés no chão e procure alguém de confiança ou um profissional.";
  const violencia =
    "Se houve violência ou se alguma história ainda dói muito, escolha outra pessoa que cuidou de\u00a0você.";

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <button
        onClick={() => (tela === 1 || tela === 6 ? inicio() : setTela(tela - 1))}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-oliva"
      >
        <ArrowLeft size={16} /> Voltar
      </button>
      <Etapas atual={tela} nomes={[...NOMES[parte]]} />

      {tela === 1 && (
        <section key="r1" className="fade-in-up">
          {t.imagem && !(parte === 1 && mais) && (
            <img
              src={t.imagem}
              alt=""
              className="mb-6 aspect-video w-full rounded-3xl object-cover shadow-suave"
            />
          )}
          <div className={parte === 1 && mais ? "hidden" : ""}>
            <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
              Semana {t.semana} · {t.dia_semana}
              <br />
              {t.rotulo}
            </p>
            <h1 className="mt-2 font-serif text-3xl leading-snug font-semibold text-vinho">
              {t.titulo.split("\n")[0]}
              <span className="block text-ocre">{t.titulo.split("\n")[1]}</span>
            </h1>
            <p className="mt-2 whitespace-pre-line text-base font-semibold text-oliva">
              {t.quando}
            </p>
          </div>

          {parte === 1 && !mais && (
            <>
              <p className="mt-7 text-xl leading-snug font-bold text-vinho">
                Olhe para uma
                <br />
                das suas raízes
              </p>
              <P className="mt-3">
                {
                  "A **vida** chegou até você através da sua mãe e do seu pai. As suas **raízes** vêm deles. Os dois têm um lugar na sua história."
                }
              </P>
              <P className="mt-4">
                {
                  "Uma planta cresce com a força das raízes. Reconhecer as suas também favorece a sua **prosperidade**."
                }
              </P>
              <P className="mt-4">
                {
                  "Hoje, você olha para a sua **mãe**, porque foi no corpo dela que a sua vida\u00a0começou."
                }
              </P>
              <button
                onClick={() => {
                  setMais(true);
                  window.scrollTo({ top: 0 });
                }}
                className={BOTAO}
              >
                Continuar
              </button>
            </>
          )}
          {parte === 1 && mais && (
            <div className="fade-in-up">
              <img
                src={ic("b-raiz")}
                alt=""
                className="mx-auto h-[150px] w-[150px] rounded-full drop-shadow-sm"
              />
              <h1 className="mt-4 text-center font-serif text-3xl leading-snug font-semibold text-vinho">
                Um novo olhar
              </h1>
              <P className="mt-4">
                {
                  "Esta tarefa favorece um **novo olhar** para a sua mãe e um **novo jeito de se relacionar** com ela, mesmo que ela já tenha partido."
                }
              </P>
            </div>
          )}
          {parte === 2 && (
            <>
              <P className="mt-7">
                {"Na quinta, você descreveu a sua mãe ou quem ocupou esse\u00a0lugar."}
              </P>
              <P className="mt-4">
                {
                  "Antes de cuidar de você, essa pessoa também foi criança. Teve dores e teve sonhos."
                }
              </P>
              <P className="mt-4">
                {
                  "As **raízes** também encontram pedras no caminho e continuam a buscar água. Conhecer as pedras e os sonhos dessa raiz ajuda você a reconhecer a força que recebeu\u00a0dela."
                }
              </P>
            </>
          )}
          {parte === 3 && (
            <>
              <P className="mt-7">
                {
                  "Você descreveu a sua mãe ou quem ocupou esse lugar. Depois, olhou para uma dor e um sonho dessa pessoa."
                }
              </P>
              <P className="mt-4">
                {
                  "Muito do que fazemos hoje aprendemos em casa, sem perceber: o jeito de falar, de trabalhar, de lidar com o dinheiro. É o **piloto automático**."
                }
              </P>
              <P className="mt-4">
                {
                  "Tudo isso veio das **raízes** até você. Agora, você pode escolher o que continua a nutrir a sua **prosperidade**."
                }
              </P>
            </>
          )}

          {(parte !== 1 || mais) && (
            <>
              <p className="mt-6 text-lg leading-[1.42]">
                <span className="block font-bold">Hoje, o convite é:</span>
                <TextoNegrito texto={t.convite} />
              </p>
              {parte === 1 && (
                <>
                  <P className="mt-4">
                    {"Faça **no seu tempo**, com calma e com carinho por você."}
                  </P>
                  <button
                    type="button"
                    aria-expanded={semMae}
                    onClick={() => setSemMae(!semMae)}
                    className="mt-6 flex w-full items-center justify-between rounded-full border-2 border-dourado bg-[#FBF1DC] px-6 py-3.5 text-left text-lg font-semibold text-vinho"
                  >
                    Não conheceu a sua mãe?
                    <ChevronDown
                      size={24}
                      className={`shrink-0 transition ${semMae ? "rotate-180" : ""}`}
                    />
                  </button>
                  {semMae && (
                    <div className="fade-in-up mt-3 rounded-2xl bg-[#FBF1DC] px-5 py-4">
                      <p className="text-[17px]">Você pode optar por:</p>
                      <Lista
                        itens={[
                          "imaginar uma conversa com sua mãe, mesmo sem conhecê-la, ou",
                          "escolher quem ocupou esse lugar na sua\u00a0vida.",
                        ]}
                      />
                    </div>
                  )}
                </>
              )}
              {parte === 2 && (
                <div className={`mt-6 ${CARTAO} p-5`}>
                  <Chamada>Escolha o seu caminho</Chamada>
                  <Lista
                    itens={[
                      "**v:Se for possível conversar:** pergunte, com respeito e\u00a0carinho:\n- Qual foi a maior dor da sua\u00a0vida?\n- Que sonho você ainda não\u00a0realizou?\nDepois, volte para continuar.",
                      "**v:Se essa pessoa fala pouco:** lembre-se de um momento em que ela falou sobre isso ou em que você percebeu o que ela sentia.",
                      "**v:Se ela já partiu ou se é difícil conversar:** fique em silêncio por alguns minutos, com as mãos em cima do coração, e perceba o que vai chegar e\u00a0acolha.",
                    ]}
                  />
                </div>
              )}
              {parte === 1 && (
                <div className="mt-8">
                  <CartaoIcone
                    icone={ic("a-escrever")}
                    cabecalho={<Chamada>{"Deixe\npor perto"}</Chamada>}
                  >
                    <Lista
                      itens={[
                        "O seu caderno e uma\u00a0caneta",
                        "O celular, para gravar um áudio só\u00a0seu",
                      ]}
                    />
                  </CartaoIcone>
                </div>
              )}
              {parte === 3 && (
                <div className={`mt-6 ${CARTAO} p-5`}>
                  <Chamada>Deixe por perto</Chamada>
                  <Lista itens={["O áudio que você guardou", "O seu caderno e uma\u00a0caneta"]} />
                  {parte === 3 && (
                    <P className="mt-3 text-[17px]">
                      {
                        "Ainda não gravou o áudio? Faça primeiro a tarefa **Descrevendo a minha\u00a0mãe**."
                      }
                    </P>
                  )}
                </div>
              )}
              <Quadro titulo="Cuide de você">
                <Lista
                  itens={
                    parte === 3
                      ? [
                          "Não é para se culpar nem para culpar essa pessoa. É para compreender.",
                          pare,
                        ]
                      : [
                          "Você não precisa conversar nem aprovar algumas coisas que ela\u00a0fez.",
                          violencia,
                          pare,
                        ]
                  }
                />
              </Quadro>
              <button onClick={() => setTela(2)} className={BOTAO}>
                Começar
              </button>
            </>
          )}
          <PaginaAnterior onClick={inicio} />
        </section>
      )}

      {/* ---------- 1ª · Descrevendo ---------- */}
      {parte === 1 && tela === 2 && (
        <section key="a2" className="fade-in-up">
          <Titulo>Esteja presente</Titulo>
          <div className="mt-6 space-y-5">
            {presenca}
            {quem}
            {seuCorpo("corpo_antes", "Ao pensar nessa pessoa,\ncomo está o seu corpo?", [
              "Expandido",
              "Contraído",
              "Não percebi",
            ])}
          </div>
          {seguir}
        </section>
      )}
      {parte === 1 && tela === 3 && (
        <section key="a3" className="fade-in-up">
          <Titulo>Descreva no caderno</Titulo>
          <P className="mt-3">
            {
              "Escreva à mão, em poucas palavras. Uma ou duas frases para cada item bastam. Se preferir, fale direto numa gravação."
            }
          </P>
          <div className="mt-6">
            <CartaoIcone icone={ic("a-escrever")} cabecalho={<Chamada>Escreva sobre</Chamada>}>
              <Lista
                numerada
                itens={[
                  `O que você **admira** em ${nome}.`,
                  `O que é **difícil** você aceitar em ${nome}.`,
                  `O que você **aprendeu** com ${nome}.`,
                  "O que esse aprendizado traz de bom para você, ou nem tão bom\u00a0assim.",
                  "O que **aproxima** vocês.",
                  "O que **afasta** vocês.",
                ]}
              />
            </CartaoIcone>
          </div>
          {viagem}
          {seguir}
        </section>
      )}
      {parte === 1 && tela === 4 && (
        <section key="a4" className="fade-in-up">
          <Titulo>Grave e escute</Titulo>
          <div className="mt-6">
            <CartaoIcone icone={ic("a-gravar")} cabecalho={<Chamada>{"O seu áudio"}</Chamada>}>
              <Lista
                numerada
                itens={[
                  "Grave um áudio no celular, lendo o que você escreveu.",
                  "Escute a gravação com calma, como quem assiste a um\u00a0filme.",
                  "Perceba o seu corpo enquanto escuta.",
                  "**v:Guarde este áudio.** Você vai precisar dele depois.",
                ]}
              />
            </CartaoIcone>
          </div>
          <p className="mt-6 rounded-2xl bg-marfim2 px-4 py-4 text-center text-lg leading-snug">
            <strong>O áudio é só seu.</strong>
            <br />
            Não precisa enviar para o grupo.
          </p>
          {seguir}
        </section>
      )}
      {parte === 1 && tela === 5 && (
        <section key="a5" className="fade-in-up">
          <Titulo>Meu registro</Titulo>
          <div className="mt-6 space-y-5">
            <VariasOpcoes
              texto={"Ao escutar, onde você\nsentiu no corpo?"}
              opcoes={[
                "Garganta",
                "Peito",
                "Ombros",
                "Estômago",
                "Costas",
                "Não percebi",
                "Em outro local",
              ]}
              marcadas={lista("onde")}
              outro={txt("onde_outro")}
              dica="Qual local?"
              mudar={(m, o) => setR((a) => ({ ...a, onde: m, onde_outro: o }))}
            />
            <VariasOpcoes
              texto={"Que emoção ou\nsentimento chegou?"}
              opcoes={["Amor", "Gratidão", "Saudade", "Tristeza", "Raiva", "Não percebi", "Outra"]}
              marcadas={lista("emocao")}
              outro={txt("emocao_outro")}
              dica="Qual foi?"
              mudar={(m, o) => setR((a) => ({ ...a, emocao: m, emocao_outro: o }))}
            />
            <VariasOpcoes
              texto={`Que força você recebeu\ndessa raiz?`}
              opcoes={[
                "A vida",
                "Coragem",
                "Fé",
                "Trabalho",
                "Cuidado",
                "Força para recomeçar",
                "Não percebi",
                "Outra",
              ]}
              marcadas={lista("recebeu")}
              outro={txt("recebeu_outro")}
              dica="Qual força?"
              mudar={(m, o) => setR((a) => ({ ...a, recebeu: m, recebeu_outro: o }))}
            />
          </div>
          <Dizer
            icone={ic("coracao")}
            chamada={"Diga em voz alta,\ncom calma:"}
            frases={["Algumas coisas me faltaram, mas\u00a0recebi .............."]}
          />
          {fim}
        </section>
      )}

      {/* ---------- 2ª · Dores e sonhos ---------- */}
      {parte === 2 && tela === 2 && (
        <section key="b2" className="fade-in-up">
          <Titulo>Esteja presente</Titulo>
          <div className="mt-6 space-y-5">
            {presenca}
            {!txt("quem") && quem}
            {seuCorpo("corpo_antes", `Ao pensar em ${nome},\ncomo está o seu corpo?`, [
              "Expandido",
              "Contraído",
              "Não percebi",
            ])}
          </div>
          {seguir}
        </section>
      )}
      {parte === 2 && tela === 3 && (
        <section key="b3" className="fade-in-up">
          <Titulo>As pedras no caminho</Titulo>
          <P className="mt-3">
            {`Olhe para a história de ${nome} como quem assiste a um filme. Você está na plateia. **Essa dor pertence à história dessa pessoa, não é a sua\u00a0história.**`}
          </P>
          <div className="mt-6">
            <VariasOpcoes
              texto={`O que foi difícil na vida\nde ${nome}?`}
              umaColuna
              opcoes={[
                "Uma perda",
                "Falta de dinheiro",
                "Trabalho pesado",
                "Falta de carinho",
                "Não conseguir estudar",
                "Não sei",
                "Outra",
              ]}
              marcadas={lista("dor")}
              outro={txt("dor_outro")}
              dica="Qual foi?"
              mudar={(m, o) => setR((a) => ({ ...a, dor: m, dor_outro: o }))}
            />
          </div>
          <Dizer
            icone={ic("coracao")}
            chamada="Imagine na sua frente sua mãe ou quem você escolheu e diga com respeito:"
            frases={["Eu vejo que houve dor na sua história e respeito as suas\u00a0escolhas."]}
          />
          {viagem}
          {seguir}
        </section>
      )}
      {parte === 2 && tela === 4 && (
        <section key="b4" className="fade-in-up">
          <Titulo>O maior sonho</Titulo>
          <div className="mt-6">
            <Uma
              texto={`Qual foi o maior sonho\nque ${nome} teve e não\nconseguiu realizar?`}
              colunas={1}
              opcoes={[
                "Ter a própria casa",
                "Estudar",
                "Ter o próprio negócio",
                "Viajar",
                "Viver um amor tranquilo",
                "Não sei",
                "Outro",
              ]}
              valor={txt("sonho")}
              mudar={(v) => por("sonho", v)}
              outro={txt("sonho_outro")}
              mudarOutro={(v) =>
                setR((a) => ({ ...a, sonho_outro: v, ...(v.trim() ? { sonho: "Outro" } : {}) }))
              }
            />
          </div>
          <Dizer
            icone={ic("b-presenca")}
            direita
            chamada={"Agora, diga\nem voz alta:"}
            frases={
              txt("sonho") === "Não sei"
                ? ["Eu não sei qual foi o seu sonho.", "Mesmo assim, eu vejo você."]
                : ["Eu vejo o seu sonho.", "Eu respeito o caminho que você conseguiu fazer."]
            }
          />
          <div className="mt-7">
            <CartaoIcone
              icone={ic("b-gravar")}
              cabecalho={<Chamada>{"Escreva,\ngrave e escute"}</Chamada>}
            >
              <Lista
                numerada
                itens={[
                  "Escreva no caderno, em poucas palavras, a dor e o\u00a0sonho.",
                  "Grave um áudio lendo o que você escreveu.",
                  "Escute com respeito, percebendo o seu corpo. O áudio é só\u00a0seu.",
                ]}
              />
            </CartaoIcone>
          </div>
          {seguir}
        </section>
      )}
      {parte === 2 && tela === 5 && (
        <section key="b5" className="fade-in-up">
          <div className="text-center">
            <Titulo>Para levar com você</Titulo>
          </div>
          <div className="relative mt-[104px] rounded-2xl border-2 border-verde bg-[#E3EFE6] px-5 pt-[92px] pb-6 text-center">
            <img
              src={ic("b-raiz")}
              alt=""
              className="absolute -top-[84px] left-1/2 h-[168px] w-[168px] -translate-x-1/2 rounded-full drop-shadow-sm"
            />
            <p className="text-[17px] font-semibold text-vinho">Dessa raiz, você recebeu:</p>
            <p className="mt-1 text-balance text-xl leading-snug font-bold text-[#4F5D33]">
              {recebeuAntes.length ? recebeuAntes.join(", ") : "A vida"}
            </p>
            {txt("sonho") && txt("sonho") !== "Não sei" && (
              <>
                <p className="mt-4 text-[17px] font-semibold text-vinho">O sonho era:</p>
                <p className="mt-1 text-xl leading-snug font-bold text-ocre">
                  {txt("sonho") === "Outro" ? txt("sonho_outro") || "Outro" : txt("sonho")}
                </p>
              </>
            )}
          </div>
          <div className="mt-5">
            <Escrever
              centro
              texto={"O que você recebeu dessa\nraiz e quer usar no seu\ntrabalho nesta semana?"}
              valor={txt("usar")}
              mudar={(v) => por("usar", v)}
            />
          </div>
          <Dizer
            icone={ic("coracao")}
            chamada={"Coloque as mãos\nem cima do coração\ne diga:"}
            frases={[
              outra ? "O seu cuidado chegou até mim." : "A vida chegou a mim através de você.",
              "Recebo com gratidão o que me fortalece.",
              "Com a força dessa raiz, eu cocrio a minha prosperidade.",
            ]}
          />
          <div className="mt-10">
            <Uma
              icone={ic("observa")}
              texto={"Depois de dizer\nessas frases,\nperceba: como está\no seu corpo?"}
              opcoes={["Expandido", "Contraído", "Igual ao começo", "Não percebi"]}
              valor={txt("corpo_depois")}
              mudar={(v) => por("corpo_depois", v)}
              nota={
                txt("corpo_depois") === "Contraído"
                  ? "Está tudo bem. Acolha o que você sente, no seu tempo. Caminhe um pouco, beba água e respire lentamente."
                  : undefined
              }
            />
          </div>
          {fim}
        </section>
      )}

      {/* ---------- 3ª · O que eu repito ---------- */}
      {parte === 3 && tela === 2 && (
        <section key="c2" className="fade-in-up">
          <Titulo>Escute de novo</Titulo>
          <div className="mt-6 space-y-5">
            {presenca}
            {!txt("quem") && quem}
            <CartaoIcone
              icone={ic("c-escutar")}
              cabecalho={<Chamada>{"O áudio que\nvocê guardou"}</Chamada>}
            >
              <Lista
                numerada
                itens={[
                  "Escute o áudio, do começo ao\u00a0fim.",
                  "Enquanto escuta, pergunte: **v:O que disso também existe na minha vida hoje?**",
                ]}
              />
            </CartaoIcone>
            {seuCorpo("corpo_escuta", "Ao escutar, como ficou\no seu corpo?", [
              "Expandiu",
              "Ficou igual",
              "Contraiu",
              "Não percebi",
            ])}
          </div>
          {seguir}
        </section>
      )}
      {parte === 3 && tela === 3 && (
        <section key="c3" className="fade-in-up">
          <Titulo>Perceba as semelhanças</Titulo>
          <div className="mt-6">
            <VariasOpcoes
              texto={`Em que você se parece\ncom ${nome}?`}
              umaColuna
              opcoes={[
                "No jeito de trabalhar",
                "No jeito de lidar com o dinheiro",
                "No jeito de cuidar das pessoas",
                "No jeito de falar de mim",
                "No jeito de reagir aos problemas",
                "Não percebi",
                "Outra",
              ]}
              marcadas={lista("parece")}
              outro={txt("parece_outro")}
              dica="Qual semelhança?"
              mudar={(m, o) => setR((a) => ({ ...a, parece: m, parece_outro: o }))}
            />
          </div>
          <div className="mt-6">
            <CartaoIcone
              icone={ic("c-escrever")}
              cabecalho={<Chamada>{"Escreva até\n3 semelhanças"}</Chamada>}
            >
              <p className="mt-2 text-[17px] leading-[1.4]">No caderno, complete a frase:</p>
              <p className="mt-1.5 text-xl leading-snug font-bold text-ocre">
                Assim como a minha mãe, eu também ..............
              </p>
              <p className="mt-4 text-[17px]">Por exemplo:</p>
              <Lista
                itens={[
                  "Assim como a minha mãe, eu também recomeço depois de uma dificuldade.",
                  "Assim como a minha mãe, eu também evito falar de dinheiro.",
                  "Assim como a minha mãe, eu também deixo o meu descanso para depois.",
                ]}
              />
            </CartaoIcone>
          </div>
          {viagem}
          {seguir}
        </section>
      )}
      {parte === 3 && tela === 4 && (
        <section key="c4" className="fade-in-up">
          <Titulo>Pergunte ao corpo</Titulo>
          <P className="mt-3">
            {
              "Leia cada semelhança em voz alta. Depois de cada uma, pare e perceba: o corpo expande ou contrai?"
            }
          </P>
          <div className="mt-5 overflow-hidden rounded-2xl border border-dourado text-center">
            <div className="bg-[#EEF3E8] px-4 py-4">
              <p className="text-xl font-bold text-[#2F5D4A]">O que expande</p>
              <p className="mt-1 text-[17px] leading-snug">
                pode ser uma força da raiz.
                <br />
                Ao lado, escreva: <strong>levo comigo</strong>.
              </p>
            </div>
            <div className="border-t border-dourado bg-[#FDEADA] px-4 py-4">
              <p className="text-xl font-bold text-vinho">O que contrai</p>
              <p className="mt-1 text-[17px] leading-snug">
                pode pedir um novo caminho.
                <br />
                Ao lado, escreva: <strong>escolho fazer diferente</strong>.
              </p>
            </div>
          </div>
          <P className="mt-5">
            {"Se não perceber, deixe em branco. Você pode voltar outro\u00a0dia."}
          </P>
          <P className="mt-3">
            {"Agora, grave um áudio lendo o que você escreveu e escute com carinho."}
          </P>
          <div className="mt-6 space-y-5">
            <Escrever
              texto={"O que você quer\nlevar com você?"}
              valor={txt("levo")}
              mudar={(v) => por("levo", v)}
            />
            <Escrever
              texto={"O que você escolhe\nfazer diferente?"}
              valor={txt("diferente")}
              mudar={(v) => por("diferente", v)}
            />
          </div>
          {seguir}
        </section>
      )}
      {parte === 3 && tela === 5 && (
        <section key="c5" className="fade-in-up">
          <Titulo>Para levar com você</Titulo>
          <div className="mt-6 space-y-4 text-center">
            <div className="rounded-2xl border-2 border-verde bg-[#E3EFE6] p-5">
              <p className="text-[17px] font-semibold text-vinho">Levo comigo:</p>
              <p className="mt-1 text-xl leading-snug font-bold break-words text-[#4F5D33]">
                {txt("levo").trim() || ".............."}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-dourado bg-[#FBF1DC] p-5">
              <p className="text-[17px] font-semibold text-vinho">Escolho fazer diferente:</p>
              <p className="mt-1 text-xl leading-snug font-bold break-words text-ocre">
                {txt("diferente").trim() || ".............."}
              </p>
            </div>
          </div>
          <Dizer
            icone={ic("coracao")}
            chamada="Imagine essa pessoa na sua frente. Coloque as mãos em cima do coração e diga:"
            frases={[
              "Com gratidão, levo comigo o que me fortalece.",
              "Com respeito, deixo com você o que é seu.",
              "Eu escolho cocriar um novo caminho para a minha vida.",
            ]}
          />
          <div className="mt-6">
            <Escrever
              texto={"Que pequena atitude você\npode ter nesta semana\npara fazer diferente?"}
              valor={txt("atitude")}
              mudar={(v) => por("atitude", v)}
            />
          </div>
          <P className="mt-5 text-center text-balance">
            {
              "Cada vez que você percebe a repetição e escolhe diferente, **um novo caminho neural se fortalece**."
            }
          </P>
          {fim}
        </section>
      )}

      {tela === 6 && (
        <section key="r6" className="fade-in-up pt-2 text-center">
          <h1 className="font-serif text-[32px] leading-tight font-bold text-vinho">
            Parabéns, você fez
            <br />a tarefa!
          </h1>
          <div className="relative mt-[92px] rounded-3xl border border-dourado bg-[#FFFDF9] px-6 pt-[98px] pb-6">
            <span
              aria-hidden="true"
              className="absolute -top-[73px] left-1/2 h-[146px] w-[146px] -translate-x-1/2 rounded-full border border-dourado bg-background"
              style={{ clipPath: "inset(calc(50% - 2px) -2px -2px -2px)" }}
            />
            <img
              src="/icones/app/perola-concha.png"
              alt=""
              className="absolute -top-[68px] left-1/2 h-[137px] w-[137px] -translate-x-1/2 rounded-full"
            />
            <p className="text-xs font-semibold tracking-[0.3em] text-oliva uppercase">
              Pérola do dia
            </p>
            <p className="mt-3 whitespace-pre-line font-serif text-[25px] leading-snug font-semibold text-[#5E2224] italic">
              “{PEROLAS[parte]}”
            </p>
            <Raminho />
            <p className="mt-3 text-sm font-semibold text-ocre">Silvana Milet</p>
          </div>
          <div className="mt-7 rounded-2xl bg-card p-5 shadow-suave">
            <p className="mb-1 text-lg leading-snug font-semibold text-vinho">Gratidão do dia</p>
            <p className="mb-4 text-base leading-snug text-muted-foreground">
              Hoje eu agradeço por:
            </p>
            <textarea
              rows={2}
              maxLength={1000}
              value={gratidao}
              onChange={(e) => setGratidao(e.target.value)}
              className={CAIXA}
            />
          </div>
          <p className="my-7 text-balance rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-4 text-lg leading-snug">
            <TextoNegrito texto={CONTINUAR[parte]} />
          </p>
          <button
            type="button"
            aria-expanded={opiniao}
            onClick={() => setOpiniao(!opiniao)}
            className="mb-7 flex w-full items-center justify-between gap-3 rounded-3xl border-2 border-dourado bg-[#FBF1DC] px-6 py-4 text-left text-lg leading-snug font-semibold text-vinho"
          >
            <span>
              Conte como foi para você
              <br />
              fazer esta tarefa
            </span>
            <ChevronDown
              size={24}
              className={`shrink-0 transition ${opiniao ? "rotate-180" : ""}`}
            />
          </button>
          {opiniao && (
            <div className="fade-in-up mb-7 text-left">
              <AvaliacaoPiloto
                valores={aval}
                mudar={(k, v) => setAval((a) => ({ ...a, [k]: v }))}
              />
            </div>
          )}
          <CartaoFizDeNovoFinal
            titulo={"Quer fazer\nde novo em\noutro dia?"}
            texto={"Você pode repetir esta tarefa\nquando sentir vontade."}
            vezes={Math.max(vezes, 1)}
            registrado={deNovo}
            registrar={() => {
              setDeNovo(true);
              setVezes(somarVez(t.id));
              void supabase.auth.getUser().then(({ data }) => {
                if (data.user)
                  void supabase.from("registros").insert({
                    usuario_id: data.user.id,
                    exercicio_id: t.id,
                    respostas: { repeticao: "Registrou de novo" },
                  });
              });
            }}
          />
          <button
            onClick={() => {
              guardarGratidao(t.id, gratidao);
              const dadas = Object.fromEntries(Object.entries(aval).filter(([, v]) => v.trim()));
              if (Object.keys(dadas).length)
                void supabase.auth.getUser().then(({ data }) => {
                  if (data.user)
                    void supabase
                      .from("registros")
                      .insert({ usuario_id: data.user.id, exercicio_id: t.id, respostas: dadas })
                      .then(({ error }) => {
                        if (error) console.warn("Opinião não enviada ao banco:", error.message);
                      });
                });
              inicio();
            }}
            className={BOTAO}
          >
            Concluir e voltar para o início
          </button>
        </section>
      )}
    </main>
  );
}
