/**
 * Semana 6 · "O que contrai meu corpo na hora de vender?" (arquivo de Silvana, 23/12/2026).
 * Ideia dela: nesta tarefa, a pessoa vive cada momento da venda e registra na mesma hora,
 * sem deixar tudo para um registro no fim.
 */
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { AvaliacaoPiloto, somarVez, vezesFeitas } from "@/components/AvaliacaoPiloto";
import { CaixaQueCresce } from "@/components/CaixaQueCresce";
import { CabecalhoPlantinha } from "@/components/FizDeNovo";
import { PaginaAnterior } from "@/components/PaginaAnterior";
import { Etapas, TextoNegrito } from "@/components/TextoNegrito";
import { TextoViagem } from "@/components/TextoViagem";
import { supabase } from "@/integrations/supabase/client";
import {
  guardarRespostasTarefa,
  marcarConcluidaNoCelular,
  type TarefaProsperando,
} from "@/lib/conteudo-prosperando";

const ic = (n: string) => `/icones/app/sem6-v-${n}.png`;

type Chave = "mostrar" | "preco" | "caro" | "cobrar";
const NENHUM = "Nenhum deles contraiu";

const MOMENTOS: Record<
  Chave,
  { nome: string; rotulo: string; exemplo: string; orientacao?: string }
> = {
  mostrar: {
    nome: "Mostrar o trabalho",
    rotulo: "Mostrar o\ntrabalho",
    exemplo: "Fiz com muito cuidado. Quer ver de perto?",
  },
  preco: {
    nome: "Dizer o preço",
    rotulo: "Dizer o\npreço",
    exemplo: "O preço é este.",
    orientacao: "Diga com calma e espere, sem se explicar.",
  },
  caro: {
    nome: "Ouvir: Achei caro",
    rotulo: "Ouvir:\nAchei caro",
    exemplo: "Entendo. Tenho também uma opção de valor menor.",
  },
  cobrar: {
    nome: "Cobrar o combinado",
    rotulo: "Cobrar o valor\ncombinado",
    exemplo: "Que dia fica bom para você acertar o pagamento?",
  },
};
const ORDEM: Chave[] = ["mostrar", "preco", "caro", "cobrar"];

type Respostas = Record<string, unknown>;

export const BOTAO =
  "mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60";
export const CARTAO = "rounded-2xl border border-[#C6B3A2] bg-card";
export const CAIXA =
  "w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado";

export function Titulo({ children }: { children: ReactNode }) {
  return (
    <h1 className="whitespace-pre-line font-serif text-3xl leading-snug text-vinho">{children}</h1>
  );
}

export function Chamada({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`whitespace-pre-line text-[19px] font-bold leading-tight text-vinho ${className}`}
    >
      {children}
    </p>
  );
}

/** Bolinhas "O seu corpo:" em duas colunas; tocar de novo desmarca. */
function SeuCorpo({
  nome,
  valor,
  mudar,
  opcoes = ["Contraiu", "Expandiu", "Ficou igual", "Não percebi"],
}: {
  nome: string;
  valor: string | undefined;
  mudar: (v: string) => void;
  opcoes?: string[];
}) {
  return (
    <fieldset className="mt-4">
      <legend className="text-[17px] font-semibold text-vinho">O seu corpo:</legend>
      <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
        {opcoes.map((op) => (
          <label key={op} className="flex min-h-10 items-center gap-2.5 text-base leading-snug">
            <input
              type="radio"
              name={nome}
              checked={valor === op}
              onChange={() => mudar(op)}
              className="h-5 w-5 shrink-0 accent-[var(--vinho)]"
            />
            {op}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Cartão com o ícone solto no canto de cima (padrão da Semana 6 em diante). */
export function CartaoIcone({
  icone,
  direita = false,
  cabecalho,
  children,
}: {
  icone: string;
  direita?: boolean;
  cabecalho: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative pt-5">
      <img
        src={icone}
        alt=""
        className={`absolute top-0 z-10 h-[118px] w-[118px] rounded-full drop-shadow-sm ${direita ? "-right-1.5" : "-left-1.5"}`}
      />
      <div className={`${CARTAO} px-4 pb-4`}>
        <div
          className={`flex min-h-[104px] flex-col justify-center pt-2 ${direita ? "pr-[104px]" : "pl-[110px]"}`}
        >
          {cabecalho}
        </div>
        {children}
      </div>
    </div>
  );
}

export function VariasOpcoes({
  texto,
  opcoes,
  marcadas,
  outro,
  dica,
  umaColuna = false,
  mudar,
}: {
  texto: string;
  opcoes: string[];
  marcadas: string[];
  outro: string;
  dica: string;
  umaColuna?: boolean;
  mudar: (marcadas: string[], outro: string) => void;
}) {
  const ultima = opcoes[opcoes.length - 1] ?? "";
  return (
    <div className={`${CARTAO} p-5`}>
      <p className="whitespace-pre-line text-lg font-semibold leading-snug text-vinho">{texto}</p>
      <p className="mb-2 text-base text-muted-foreground">(pode marcar várias)</p>
      <div className={`grid gap-x-3 gap-y-1 ${umaColuna ? "" : "grid-cols-2"}`}>
        {opcoes.map((op) => (
          <label key={op} className="flex min-h-10 items-center gap-2.5 text-base leading-snug">
            <input
              type="checkbox"
              checked={marcadas.includes(op)}
              onChange={() =>
                mudar(
                  marcadas.includes(op) ? marcadas.filter((v) => v !== op) : [...marcadas, op],
                  op === ultima && marcadas.includes(op) ? "" : outro,
                )
              }
              className="h-[18px] w-[18px] shrink-0 accent-[var(--vinho)]"
            />
            {op}
          </label>
        ))}
      </div>
      <CaixaQueCresce
        maxLength={160}
        placeholder={dica}
        aria-label={dica}
        value={outro}
        onChange={(e) => {
          const v = e.target.value;
          mudar(v.trim() && !marcadas.includes(ultima) ? [...marcadas, ultima] : marcadas, v);
        }}
        className={`mt-3 ${CAIXA}`}
      />
    </div>
  );
}

export function VivenciaVenda({ t }: { t: TarefaProsperando }) {
  const navigate = useNavigate();
  const [tela, setTela] = useState(1);
  const [r, setR] = useState<Respostas>({});
  const [vezes, setVezes] = useState(() => vezesFeitas(t.id));
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tela]);

  const txt = (k: string) => (r[k] as string | undefined) ?? "";
  const lista = (k: string) => (r[k] as string[] | undefined) ?? [];
  const por = (k: string, v: unknown) => setR((a) => ({ ...a, [k]: v }));
  const inicio = () => void navigate({ to: "/inicio" });

  const momento = txt("momento");
  const nenhum = momento === NENHUM;
  const chave = ORDEM.find((k) => MOMENTOS[k].nome === momento);
  const preco = txt("preco").trim();

  // O que a pessoa pensou, para o resumo (o que escreveu entra no lugar de "Outro")
  const pensamentos = lista("pensamento")
    .map((p) => (p === "Outro" ? txt("pensamento_outro").trim() : p))
    .filter((p) => p && p !== "Não percebi");

  const concluir = async () => {
    setSalvando(true);
    const limpas = Object.fromEntries(
      Object.entries(r).filter(
        ([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0),
      ),
    );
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

  const voltarTela = () => (tela === 1 || tela === 6 ? inicio() : setTela(tela - 1));

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <button
        onClick={voltarTela}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-oliva"
      >
        <ArrowLeft size={16} /> Voltar
      </button>
      <Etapas
        atual={tela}
        nomes={["Abertura", "Escolha", "Viva a cena", "Compreenda", "Responda", "Para levar"]}
      />

      {tela === 1 && (
        <section key="v1" className="fade-in-up">
          {t.imagem && (
            <img
              src={t.imagem}
              alt=""
              className="mb-6 aspect-video w-full rounded-3xl object-cover shadow-suave"
            />
          )}
          <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
            Semana {t.semana} · {t.dia_semana}
            <br />
            {t.rotulo}
          </p>
          <h1 className="mt-2 whitespace-pre-line font-serif text-3xl leading-snug font-semibold text-vinho">
            {t.titulo.split("\n")[0]}
            <span className="block text-ocre">{t.titulo.split("\n").slice(1).join("\n")}</span>
          </h1>
          <p className="mt-2 whitespace-pre-line text-sm font-semibold tracking-wide text-oliva uppercase">
            {t.quando}
          </p>
          <p className="mt-7 whitespace-pre-line text-lg leading-[1.45]">
            <TextoNegrito texto={t.intro} />
          </p>
          <p className="mt-6 text-lg leading-[1.45]">
            <span className="block font-bold">Hoje, o convite é:</span>
            {t.convite}
          </p>
          <p className="mt-6 whitespace-pre-line rounded-2xl border border-dourado bg-marfim2 px-4 py-4 text-center text-lg leading-snug">
            <TextoNegrito texto={t.aviso_tela1 ?? ""} />
          </p>
          <p className="mt-6 text-lg leading-[1.45]">
            Nesta tarefa, você vive cada momento e já registra o que sentiu.
          </p>
          <button onClick={() => setTela(2)} className={BOTAO}>
            Começar
          </button>
          <PaginaAnterior onClick={inicio} />
        </section>
      )}

      {tela === 2 && (
        <section key="v2" className="fade-in-up">
          <Titulo>Esteja presente e escolha</Titulo>
          <p className="mt-1 whitespace-pre-line text-xl font-bold leading-snug text-ocre">
            {t.titulo}
          </p>
          <div className="mt-6 space-y-6">
            <CartaoIcone icone={ic("presenca")} cabecalho={<Chamada>Esteja presente</Chamada>}>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-[17px] leading-[1.4]">
                <li>Sente-se com os pés totalmente apoiados no chão.</li>
                <li>Respire lentamente 3&nbsp;vezes.</li>
              </ul>
            </CartaoIcone>
            <div className={`${CARTAO} p-5`}>
              <Chamada>ESCOLHER</Chamada>
              <p className="mt-2 text-[17px] leading-[1.4]">
                Pense num produto ou serviço seu e no preço que você acha justo cobrar por&nbsp;ele.
              </p>
              <label className="mt-4 block text-[17px] font-semibold text-vinho">
                O que você quer vender?
                <CaixaQueCresce
                  maxLength={120}
                  value={txt("produto")}
                  onChange={(e) => por("produto", e.target.value)}
                  className={`mt-1.5 font-normal text-foreground ${CAIXA}`}
                />
              </label>
              <label className="mt-4 block text-[17px] font-semibold text-vinho">
                Qual é o preço?
                <CaixaQueCresce
                  maxLength={40}
                  value={txt("preco")}
                  onChange={(e) => por("preco", e.target.value)}
                  className={`mt-1.5 font-normal text-foreground ${CAIXA}`}
                />
              </label>
            </div>
          </div>
          <button onClick={() => setTela(3)} className={BOTAO}>
            Continuar
          </button>
          <PaginaAnterior onClick={() => setTela(1)} />
        </section>
      )}

      {tela === 3 && (
        <section key="v3" className="fade-in-up">
          <Titulo>{"Viva a cena mentalmente\ne registre"}</Titulo>
          <p className="mt-3 text-[17px] leading-[1.45]">
            Imagine uma pessoa interessada no seu trabalho. Imagine e experimente um momento de cada
            vez: leia em voz alta, respire, sinta o corpo e marque a resposta.
          </p>
          <div className="mt-7 space-y-8">
            <CartaoIcone
              icone={ic("f-mostrar")}
              cabecalho={
                <>
                  <Chamada>1. Mostre o trabalho</Chamada>
                  <p className="mt-1.5 text-[17px]">Diga em voz alta:</p>
                </>
              }
            >
              <p className="mt-3 text-xl font-bold text-ocre">Fui eu que fiz.</p>
              <SeuCorpo
                nome="corpo_mostrar"
                valor={txt("corpo_mostrar")}
                mudar={(v) => por("corpo_mostrar", v)}
              />
            </CartaoIcone>
            <CartaoIcone
              icone={ic("f-preco")}
              cabecalho={
                <>
                  <Chamada>2. Diga o preço</Chamada>
                  <p className="mt-1.5 text-[17px]">Diga em voz alta:</p>
                </>
              }
            >
              <p className="mt-3 break-words text-xl font-bold text-ocre">
                O preço é {preco ? `${preco.replace(/\.$/, "")}.` : "....................."}
              </p>
              <SeuCorpo
                nome="corpo_preco"
                valor={txt("corpo_preco")}
                mudar={(v) => por("corpo_preco", v)}
              />
            </CartaoIcone>
            <CartaoIcone
              icone={ic("cliente-esq")}
              direita
              cabecalho={<Chamada>{"3. Imagine ouvindo\na cliente falando"}</Chamada>}
            >
              <p className="mt-2 text-[17px] leading-[1.4]">
                Diga em voz alta, como se a cliente estivesse falando com&nbsp;você:
              </p>
              <p className="mt-2 text-xl font-bold text-ocre">Achei caro.</p>
              <SeuCorpo
                nome="corpo_caro"
                valor={txt("corpo_caro")}
                mudar={(v) => por("corpo_caro", v)}
              />
            </CartaoIcone>
            <CartaoIcone
              icone={ic("f-cobrar")}
              cabecalho={
                <>
                  <Chamada>4. Cobre o combinado</Chamada>
                  <p className="mt-1.5 text-[17px]">Diga em voz alta:</p>
                </>
              }
            >
              <p className="mt-3 text-xl font-bold leading-snug text-ocre">
                Vim receber o valor que ficou&nbsp;combinado.
              </p>
              <SeuCorpo
                nome="corpo_cobrar"
                valor={txt("corpo_cobrar")}
                mudar={(v) => por("corpo_cobrar", v)}
              />
            </CartaoIcone>
          </div>
          <button onClick={() => setTela(4)} className={BOTAO}>
            Continuar
          </button>
          <PaginaAnterior onClick={() => setTela(2)} />
        </section>
      )}

      {tela === 4 && (
        <section key="v4" className="fade-in-up">
          <div className="mb-8 rounded-2xl border border-dourado bg-marfim2 p-5">
            <div className="flex items-center justify-center gap-3">
              <img
                src={t.icone_mente_viajou}
                alt=""
                className="h-36 w-36 shrink-0 rounded-full drop-shadow-sm"
              />
              <p className="shrink-0 whitespace-pre-line text-xl font-bold leading-tight text-vinho">
                {"A mente\nviajou?"}
              </p>
            </div>
            <TextoViagem texto={t.mente_viajou ?? ""} />
          </div>

          <Titulo>{"Compreenda o que\nestá por trás"}</Titulo>
          <Chamada className="mt-4">PERCEBER</Chamada>
          <div className={`mt-3 flex items-center gap-3 ${CARTAO} p-3`}>
            <img
              src={ic("contraido")}
              alt=""
              className="h-[112px] w-[112px] shrink-0 rounded-full"
            />
            <p className="text-balance text-center text-[17px] font-semibold leading-snug text-vinho">
              Em qual momento o seu corpo ficou desconfortável ou mais contraído?
              <span className="block font-normal text-muted-foreground">(escolha um abaixo)</span>
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {ORDEM.map((k) => {
              const marcado = momento === MOMENTOS[k].nome;
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={marcado}
                  onClick={() => por("momento", MOMENTOS[k].nome)}
                  className={`flex flex-col items-center rounded-2xl border-2 px-2 pb-3 pt-3 transition active:scale-[0.98] ${marcado ? "border-vinho bg-[#F6E9E4]" : "border-[#E2D6C6] bg-card"}`}
                >
                  <img src={ic(`c-${k}`)} alt="" className="h-[120px] w-[120px] rounded-full" />
                  <span className="mt-2 flex items-center gap-2 text-base leading-tight">
                    <Bolinha marcada={marcado} />
                    <span className="whitespace-pre-line text-left">{MOMENTOS[k].rotulo}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-pressed={nenhum}
            onClick={() => por("momento", NENHUM)}
            className={`mt-3 flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[17px] transition ${nenhum ? "border-vinho bg-[#F6E9E4]" : "border-[#E2D6C6] bg-card"}`}
          >
            <Bolinha marcada={nenhum} /> {NENHUM}
          </button>
          {nenhum && (
            <div className="fade-in-up mt-4">
              <p className="text-[17px] font-semibold leading-[1.4]">
                Se em nenhum desses você sentiu seu corpo desconfortável, escreva abaixo o momento
                em que você gostaria de ter tido mais&nbsp;firmeza.
              </p>
              <CaixaQueCresce
                maxLength={160}
                placeholder="Qual foi o momento?"
                aria-label="Qual foi o momento?"
                value={txt("momento_firmeza")}
                onChange={(e) => por("momento_firmeza", e.target.value)}
                className={`mt-2 ${CAIXA}`}
              />
            </div>
          )}

          {!momento && (
            <p className="mt-6 text-center text-[17px] text-muted-foreground">
              Escolha uma opção para continuar.
            </p>
          )}
          {momento && (
            <div className="fade-in-up mt-8 space-y-5">
              <p className="text-lg font-semibold leading-[1.45]">
                Volte mentalmente ao momento
                {(chave || txt("momento_firmeza").trim()) && (
                  <span className="block break-words text-xl font-bold text-ocre">
                    {chave ? MOMENTOS[chave].nome : txt("momento_firmeza").trim()}
                  </span>
                )}{" "}
                {nenhum
                  ? "em que você gostaria de ter mais firmeza e sinta o seu corpo."
                  : "em que você se sentiu desconfortável e sinta seu corpo novamente."}
              </p>
              <VariasOpcoes
                texto={
                  nenhum ? "Onde você sentiu no corpo?" : "Onde você sentiu desconforto\nno corpo?"
                }
                opcoes={[
                  "Rosto",
                  "Garganta",
                  "Peito",
                  "Estômago",
                  "Ombros",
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
                opcoes={[
                  "Medo",
                  "Vergonha",
                  "Raiva",
                  "Tristeza",
                  "Preocupação",
                  "Não percebi",
                  "Outra",
                ]}
                marcadas={lista("emocao")}
                outro={txt("emocao_outro")}
                dica="Qual foi?"
                mudar={(m, o) => setR((a) => ({ ...a, emocao: m, emocao_outro: o }))}
              />
              <Chamada className="pt-3">COMPREENDER</Chamada>
              <VariasOpcoes
                texto={"Que pensamento chegou\nnesse momento?"}
                umaColuna
                opcoes={[
                  "Vou perder a venda.",
                  "O meu trabalho vale pouco.",
                  "Vão achar que eu cobro demais.",
                  "É feio cobrar.",
                  "Não percebi",
                  "Outro",
                ]}
                marcadas={lista("pensamento")}
                outro={txt("pensamento_outro")}
                dica="Qual pensamento?"
                mudar={(m, o) => setR((a) => ({ ...a, pensamento: m, pensamento_outro: o }))}
              />
              <p className="rounded-2xl border border-dourado bg-marfim2 px-4 py-4 text-center text-lg leading-snug">
                Esse pensamento pode ser antigo.
                <br />
                Não é para se culpar.
                <br />
                <strong>É para compreender.</strong>
              </p>
              <button onClick={() => setTela(5)} className={BOTAO}>
                Continuar
              </button>
            </div>
          )}
          <PaginaAnterior onClick={() => setTela(3)} />
        </section>
      )}

      {tela === 5 && (
        <section key="v5" className="fade-in-up">
          <Titulo>Prepare a resposta nova</Titulo>
          <div className={`mt-5 ${CARTAO} p-5`}>
            <Chamada>FAZER A PAUSA</Chamada>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[17px] leading-[1.4]">
              <li>
                {nenhum
                  ? "Coloque a mão no peito."
                  : "Coloque a mão no lugar que contraiu, ou no\u00a0peito."}
              </li>
              <li>Respire 3 vezes e solte o ar bem&nbsp;lentamente.</li>
            </ul>
          </div>

          <Chamada className="mb-3 mt-8">PREPARAR A RESPOSTA NOVA</Chamada>
          {chave ? (
            <>
              <p className="mb-3 text-[17px] leading-[1.4]">Veja um exemplo:</p>
              <CartaoIcone
                icone={ic(`f-${chave}`)}
                cabecalho={
                  <>
                    <p className="text-[17px] font-semibold text-vinho">{MOMENTOS[chave].nome}</p>
                    <p className="mt-1 text-[17px] leading-[1.35]">{MOMENTOS[chave].exemplo}</p>
                    {MOMENTOS[chave].orientacao && (
                      <p className="mt-1 text-base leading-[1.35] text-muted-foreground">
                        {MOMENTOS[chave].orientacao}
                      </p>
                    )}
                  </>
                }
              />
            </>
          ) : (
            <p className="text-[17px] leading-[1.4]">
              Pense no momento em que você gostaria de ter mais firmeza. O que você quer dizer?
            </p>
          )}
          <label
            className={`mt-5 block ${CARTAO} p-5 text-lg font-semibold leading-snug text-vinho`}
          >
            Que resposta nova
            <br />
            você quer dar?
            <textarea
              rows={2}
              maxLength={400}
              value={txt("resposta")}
              onChange={(e) => por("resposta", e.target.value)}
              className={`mt-3 font-normal text-foreground ${CAIXA}`}
            />
          </label>

          <div className={`mt-6 ${CARTAO} p-5`}>
            <Chamada>{"Dizer a nova resposta\nem voz alta"}</Chamada>
            <p className="mt-2 text-[17px] leading-[1.4]">
              Diga a sua resposta nova <strong>3&nbsp;vezes</strong> e sinta o&nbsp;corpo.
            </p>
            <SeuCorpo
              nome="corpo_resposta"
              valor={txt("corpo_resposta")}
              mudar={(v) => por("corpo_resposta", v)}
              opcoes={["Expandiu", "Ficou igual", "Contraiu", "Não percebi"]}
            />
            <p className="mt-4 text-[17px] leading-[1.4]">
              Se ainda contraiu, tudo bem.
              <br />O caminho novo se fortalece com a&nbsp;repetição.
            </p>
          </div>

          <div className="mb-6 mt-6 rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-4 py-5 text-center shadow-suave">
            <p className="text-lg font-semibold text-oliva">Digo para mim:</p>
            <p className="mt-1 text-[21px] font-bold leading-snug text-vinho">
              O meu trabalho tem valor,
              <br />e eu escolho
              <br />
              como responder.
            </p>
          </div>
          <AvaliacaoPiloto valores={r} mudar={por} />
          <button onClick={() => void concluir()} disabled={salvando} className={BOTAO}>
            Concluir
          </button>
          <PaginaAnterior onClick={() => setTela(4)} />
        </section>
      )}

      {tela === 6 && (
        <section key="v6" className="fade-in-up">
          <Titulo>Para levar com você</Titulo>
          <div className="mt-6">
            <CartaoIcone
              icone={ic(chave ? `c-${chave}` : "presenca")}
              cabecalho={
                <>
                  <p className="text-[16.5px] font-semibold leading-snug text-vinho">
                    {nenhum
                      ? "O momento em que você quer ter mais firmeza:"
                      : "O momento em que o seu corpo sentiu mais desconforto:"}
                  </p>
                  <p className="mt-1 break-words text-xl font-bold leading-snug text-ocre">
                    {chave
                      ? MOMENTOS[chave].nome
                      : txt("momento_firmeza").trim() || "Na hora de vender"}
                  </p>
                </>
              }
            >
              {pensamentos.length > 0 && (
                <div className="mt-3 border-t border-[#E6D9C3] pt-3">
                  <p className="text-[16.5px] font-semibold text-vinho">
                    {pensamentos.length > 1
                      ? "Os pensamentos que chegaram foram:"
                      : "O pensamento que chegou foi:"}
                  </p>
                  {pensamentos.map((p) => (
                    <p key={p} className="mt-1 break-words text-xl leading-snug">
                      {p}
                    </p>
                  ))}
                </div>
              )}
              <div className="h-2" />
            </CartaoIcone>
            <div className="relative z-20 mx-auto -mb-1 -mt-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-marfim2 bg-ocre text-white">
              <ArrowDown size={22} strokeWidth={3} />
            </div>
            <div className="mt-1 flex items-center gap-3 rounded-2xl border-2 border-verde bg-[#E3EFE6] py-2 pr-4">
              <img
                src={ic(chave ? `f-${chave}` : "expandido")}
                alt=""
                className="-ml-1.5 h-[118px] w-[118px] shrink-0 rounded-full drop-shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-[16.5px] font-semibold leading-snug text-vinho">
                  A sua nova resposta é:
                </p>
                <p className="mt-1 break-words text-xl font-bold leading-snug text-[#4F5D33]">
                  {txt("resposta").trim() || "Eu escolho como responder."}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-4 py-5 text-center text-lg leading-snug">
            <p>
              Na próxima venda, lembre
              <br />
              da sua <strong>nova resposta</strong>.
            </p>
            <p className="mt-2 font-bold text-vinho">
              Quando o corpo avisar, faça
              <br />
              uma pausa e experimente.
            </p>
          </div>
          <p className="mt-6 text-balance text-center text-[17px] leading-[1.45]">
            <strong className="block">Guarde essa descoberta.</strong>
            Na próxima semana, você vai voltar a ela e compreender o que está por&nbsp;trás.
          </p>

          <div className="mt-8 rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5 text-center">
            <CabecalhoPlantinha>
              Quer fazer
              <br />
              de novo em
              <br />
              outro dia?
            </CabecalhoPlantinha>
            <p className="mt-4 text-balance text-lg leading-snug">
              Você pode repetir esta tarefa. Depois de fazer, toque aqui para&nbsp;registrar.
            </p>
            <button
              onClick={() => {
                setR({});
                setTela(2);
              }}
              className="mt-4 w-full rounded-full bg-verde px-6 py-3.5 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
            >
              Registrar de novo
            </button>
            <p className="mt-3 text-lg leading-snug">
              Você já fez esta tarefa
              <br />
              <span className="font-semibold text-vinho">
                {vezes} {vezes === 1 ? "vez" : "vezes"}
              </span>
              .
            </p>
          </div>
          <button onClick={inicio} className={BOTAO}>
            Voltar para o início
          </button>
        </section>
      )}
    </main>
  );
}

export function Bolinha({ marcada }: { marcada: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${marcada ? "border-vinho" : "border-[#7A7058]"} bg-white`}
    >
      {marcada && <span className="h-2.5 w-2.5 rounded-full bg-vinho" />}
    </span>
  );
}
