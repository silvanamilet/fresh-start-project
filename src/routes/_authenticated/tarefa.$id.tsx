import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CaixaQueCresce } from "@/components/CaixaQueCresce";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AvaliacaoPiloto, somarVez, vezesFeitas } from "@/components/AvaliacaoPiloto";
import { campoDoOutro, opcaoComCampo } from "@/lib/outro";
import { CartoesIcones, definirAulaAtual, temIcones } from "@/components/CartoesRegistro";
import { CabecalhoPlantinha } from "@/components/FizDeNovo";
import { PaginaAnterior } from "@/components/PaginaAnterior";
import { VivenciaVenda } from "@/components/VivenciaVenda";
import { VivenciaRaizes } from "@/components/VivenciaRaizes";
import { TextoViagem } from "@/components/TextoViagem";
import {
  Etapas,
  PassoComIcone,
  TextoNegrito,
  TextoPasso,
  VerboInicial,
} from "@/components/TextoNegrito";
import {
  buscarTarefa,
  guardarRespostasTarefa,
  marcarConcluidaNoCelular,
  type PerguntaTarefa,
} from "@/lib/conteudo-prosperando";

export const Route = createFileRoute("/_authenticated/tarefa/$id")({
  head: () => ({
    meta: [
      { title: "Tarefa | Prosperando de Dentro para Fora" },
      { name: "description", content: "Tarefa da semana do Prosperando de Dentro para Fora." },
      { property: "og:title", content: "Tarefa | Prosperando de Dentro para Fora" },
      { property: "og:description", content: "Tarefa da semana, passo a passo." },
    ],
  }),
  component: TarefaPage,
});

type Respostas = Record<string, unknown>;

function Quadradinhos({
  opcoes,
  marcadas,
  alternar,
  semIcones = false,
  umaColuna = false,
}: {
  opcoes: string[];
  marcadas: string[];
  alternar: (op: string) => void;
  semIcones?: boolean;
  umaColuna?: boolean | undefined;
}) {
  if (!semIcones && temIcones(opcoes)) {
    return <CartoesIcones opcoes={opcoes} marcadas={marcadas} alternar={alternar} />;
  }
  // Duas colunas, preenchidas de cima para baixo, como no modelo aprovado.
  const linhas = Math.ceil(opcoes.length / 2);
  return (
    <div
      className={umaColuna ? "grid gap-y-3" : "grid grid-flow-col grid-cols-2 gap-x-3 gap-y-2.5"}
      style={umaColuna ? undefined : { gridTemplateRows: `repeat(${linhas}, auto)` }}
    >
      {opcoes.map((op) => (
        <label key={op} className="flex items-center gap-2.5 text-base leading-snug">
          <input
            type="checkbox"
            checked={marcadas.includes(op)}
            onChange={() => alternar(op)}
            className="h-4 w-4 shrink-0 accent-[var(--vinho)]"
          />
          {op}
        </label>
      ))}
    </div>
  );
}

const OUTRO_LOCAL = "Em outro local";

/** Quando a pessoa marca "Em outro local", aparece um campo para escrever onde sentiu. */
function CampoOutroLocal({
  valor,
  mudar,
  pergunta = "Em que outro local você sentiu?",
  dica = "Qual local?",
}: {
  valor: string;
  mudar: (v: string) => void;
  pergunta?: string;
  dica?: string;
}) {
  return (
    <div className="mt-4">
      <p className="mb-1 text-base font-semibold text-vinho">{pergunta}</p>
      <CaixaQueCresce
        maxLength={120}
        placeholder={dica}
        value={valor}
        onChange={(e) => mudar(e.target.value)}
        className="w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
      />
    </div>
  );
}

function CampoTexto({
  valor,
  mudar,
  linhas = 3,
}: {
  valor: string;
  mudar: (v: string) => void;
  linhas?: number;
}) {
  return (
    <textarea
      rows={linhas}
      maxLength={1000}
      value={valor}
      onChange={(e) => mudar(e.target.value)}
      className="w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-3 text-lg outline-none focus:border-dourado"
    />
  );
}

function Pergunta({
  p,
  respostas,
  setRespostas,
}: {
  p: PerguntaTarefa;
  respostas: Respostas;
  setRespostas: React.Dispatch<React.SetStateAction<Respostas>>;
}) {
  const cartao = "rounded-2xl border border-[#C6B3A2] bg-card p-5";

  if (p.tipo === "radio" && p.icone && !p.icones) {
    const marcada = respostas[p.id] as string | undefined;
    return (
      <div className="rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-5 py-5 text-center">
        <img src={p.icone} alt="" className="mx-auto mb-3 h-32 w-32 rounded-full" />
        <p className="whitespace-pre-line text-xl font-semibold leading-snug text-vinho">
          {p.texto}
        </p>
        <p className="mb-4 mt-1 text-base text-muted-foreground">Escolha uma opção</p>
        <div className="grid grid-cols-2 gap-3">
          {p.opcoes.map((op) => (
            <button
              key={op}
              type="button"
              onClick={() =>
                setRespostas((r) => ({ ...r, [p.id]: marcada === op ? undefined : op }))
              }
              className={`rounded-full border-2 px-3 py-3 text-lg font-semibold transition ${marcada === op ? "border-verde bg-verde text-primary-foreground" : "border-[#C6B3A2] bg-card text-foreground"}`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (p.tipo === "radio") {
    const marcada = respostas[p.id] as string | undefined;
    return (
      <div className={cartao}>
        <p className="whitespace-pre-line text-lg font-semibold leading-snug text-vinho">
          {p.texto}
        </p>
        <p className="mb-4 text-base text-muted-foreground">Escolha uma opção</p>
        {p.icones ? (
          <CartoesIcones
            destaque
            opcoes={p.opcoes}
            marcadas={marcada ? [marcada] : []}
            icones={p.icones}
            alternar={(op) =>
              setRespostas((r) => ({ ...r, [p.id]: marcada === op ? undefined : op }))
            }
          />
        ) : (
          // Sem ícones: bolinhas simples, uma opção por linha (semana 4)
          p.opcoes.map((op) => (
            <label key={op} className="mb-3 flex items-center gap-3 text-lg">
              <input
                type="radio"
                name={p.id}
                value={op}
                checked={marcada === op}
                onChange={() => setRespostas((r) => ({ ...r, [p.id]: op }))}
                className="h-5 w-5 shrink-0 accent-[var(--vinho)]"
              />
              {op}
            </label>
          ))
        )}
      </div>
    );
  }

  if (p.tipo === "checkbox" && p.icones) {
    const marcadas = (respostas[p.id] as string[]) ?? [];
    return (
      <div className={cartao}>
        <p className="whitespace-pre-line text-lg font-semibold leading-snug text-vinho">
          {p.texto}
        </p>
        <p className="mb-4 text-base text-muted-foreground">Pode marcar mais de uma opção</p>
        <CartoesIcones
          destaque
          opcoes={p.opcoes}
          marcadas={marcadas}
          icones={p.icones}
          alternar={(op) =>
            setRespostas((r) => ({
              ...r,
              [p.id]: marcadas.includes(op) ? marcadas.filter((v) => v !== op) : [...marcadas, op],
            }))
          }
        />
        {opcaoComCampo(p.opcoes) && (
          <CampoOutroLocal
            {...campoDoOutro(opcaoComCampo(p.opcoes)!, p.texto)}
            valor={(respostas[`${p.id}_outro`] as string | undefined) ?? ""}
            mudar={(v) => {
              const op = opcaoComCampo(p.opcoes)!;
              setRespostas((r) => ({
                ...r,
                [`${p.id}_outro`]: v,
                [p.id]: v.trim() && !marcadas.includes(op) ? [...marcadas, op] : marcadas,
              }));
            }}
          />
        )}
      </div>
    );
  }

  if (p.tipo === "checkbox") {
    const marcadas = (respostas[p.id] as string[]) ?? [];
    return (
      <div
        className={`${cartao} ${p.icone && p.icone_topo ? "relative !mt-[84px] pt-[76px]" : ""}`}
      >
        {p.icone && (
          <img
            src={p.icone}
            alt=""
            className={
              p.icone_topo
                ? "absolute -top-16 left-1/2 h-[132px] w-[132px] -translate-x-1/2 rounded-full"
                : "mx-auto mb-3 h-28 w-28 rounded-full"
            }
          />
        )}
        <p
          className={`whitespace-pre-line text-lg font-semibold leading-snug text-vinho ${p.icone ? "text-center" : ""}`}
        >
          {p.texto}
        </p>
        <p className={`mb-4 text-base text-muted-foreground ${p.icone ? "text-center" : ""}`}>
          {p.uma_coluna ? "(Pode marcar mais de uma opção)" : "Pode marcar mais de uma opção"}
        </p>
        <Quadradinhos
          umaColuna={p.uma_coluna}
          opcoes={p.opcoes}
          marcadas={marcadas}
          alternar={(op) =>
            setRespostas((r) => ({
              ...r,
              [p.id]: marcadas.includes(op) ? marcadas.filter((v) => v !== op) : [...marcadas, op],
            }))
          }
        />
        {opcaoComCampo(p.opcoes) && (
          <CampoOutroLocal
            {...campoDoOutro(opcaoComCampo(p.opcoes)!, p.texto)}
            valor={(respostas[`${p.id}_outro`] as string | undefined) ?? ""}
            mudar={(v) => {
              const op = opcaoComCampo(p.opcoes)!;
              setRespostas((r) => ({
                ...r,
                [`${p.id}_outro`]: v,
                [p.id]: v.trim() && !marcadas.includes(op) ? [...marcadas, op] : marcadas,
              }));
            }}
          />
        )}
      </div>
    );
  }

  if (p.tipo === "texto") {
    // "varios": a pessoa pode anotar mais de um momento ao longo dos dias.
    const valores: string[] = p.varios
      ? ((respostas[p.id] as string[] | undefined) ?? [""])
      : [(respostas[p.id] as string | undefined) ?? ""];
    const mudar = (i: number, v: string) =>
      setRespostas((r) => {
        if (!p.varios) return { ...r, [p.id]: v };
        const lista = [...((r[p.id] as string[] | undefined) ?? [""])];
        lista[i] = v;
        return { ...r, [p.id]: lista };
      });
    return (
      <div>
        <div
          className={`${cartao} ${p.icone && p.icone_topo ? "relative !mt-[84px] pt-[76px]" : ""}`}
        >
          {p.icone && (
            <img
              src={p.icone}
              alt=""
              className={
                p.icone_topo
                  ? "absolute -top-16 left-1/2 h-[132px] w-[132px] -translate-x-1/2 rounded-full"
                  : "mx-auto mb-3 h-28 w-28 rounded-full"
              }
            />
          )}
          <p
            className={`whitespace-pre-line text-lg leading-snug font-semibold text-vinho ${p.icone ? "text-center" : ""}`}
          >
            {p.texto}
          </p>
          {p.ajuda && (
            <p
              className={`mt-1 text-base leading-snug text-muted-foreground ${p.icone ? "text-center" : ""}`}
            >
              {p.ajuda}
            </p>
          )}
          <div className="mt-3 space-y-3">
            {valores.map((v, i) => (
              <CampoTexto
                key={i}
                linhas={p.varios ? 3 : 4}
                valor={v}
                mudar={(nv) => mudar(i, nv)}
              />
            ))}
          </div>
        </div>
        {p.varios && (
          <button
            type="button"
            onClick={() =>
              setRespostas((r) => ({
                ...r,
                [p.id]: [...((r[p.id] as string[] | undefined) ?? [""]), ""],
              }))
            }
            className="mt-3 w-full rounded-full border border-dashed border-dourado bg-white px-6 py-3 text-base font-semibold text-oliva"
          >
            + Anotar outro momento
          </button>
        )}
      </div>
    );
  }

  if (p.tipo === "textos") {
    const valores = (respostas[p.id] as Record<string, string>) ?? {};
    return (
      <div className={cartao}>
        {p.icone && <img src={p.icone} alt="" className="mx-auto mb-3 h-28 w-28 rounded-full" />}
        <p
          className={`mb-3 whitespace-pre-line text-lg font-semibold leading-snug text-vinho ${p.icone ? "text-center" : ""}`}
        >
          {p.texto}
        </p>
        <div className="space-y-3">
          {p.campos.map((c) => (
            <div key={c}>
              <p className="mb-1 text-base font-semibold text-vinho">{c}</p>
              <CampoTexto
                linhas={2}
                valor={valores[c] ?? ""}
                mudar={(v) => setRespostas((r) => ({ ...r, [p.id]: { ...valores, [c]: v } }))}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Pessoas: nome + onde senti no corpo
  type Pessoa = {
    nome: string;
    onde: string[];
    como: string[];
    outro_local?: string;
    outra_como?: string;
  };
  const pessoas = (respostas[p.id] as Pessoa[]) ?? [];
  const pessoa = (i: number): Pessoa => pessoas[i] ?? { nome: "", onde: [], como: [] };
  const mudarPessoa = (i: number, nova: Pessoa) =>
    setRespostas((r) => {
      const lista = [...((r[p.id] as Pessoa[]) ?? [])];
      for (let k = 0; k < p.quantidade; k++)
        lista[k] = lista[k] ?? { nome: "", onde: [], como: [] };
      lista[i] = nova;
      return { ...r, [p.id]: lista };
    });
  return (
    <div>
      {p.icone && <img src={p.icone} alt="" className="mx-auto mb-3 h-28 w-28 rounded-full" />}
      <p
        className={`whitespace-pre-line text-lg font-semibold leading-snug ${p.icone ? "text-center text-vinho" : ""}`}
      >
        {p.texto}
      </p>
      {p.ajuda && (
        <p
          className={`mt-1 text-base leading-snug text-muted-foreground ${p.icone ? "text-center" : ""}`}
        >
          {p.ajuda}
        </p>
      )}
      <div className="mt-4 space-y-4">
        {Array.from({ length: p.quantidade }, (_, i) => {
          const atual = pessoa(i);
          return (
            <div key={i} className={cartao}>
              <p className="text-xs font-semibold tracking-widest text-oliva uppercase">
                Pessoa {i + 1}
              </p>
              <input
                type="text"
                maxLength={60}
                placeholder="Nome"
                value={atual.nome}
                onChange={(e) => mudarPessoa(i, { ...atual, nome: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
              />
              <p className="mt-4 mb-3 text-base font-semibold">
                {/* Lembra a pessoa de quem se trata, para não se perder (Silvana, 13/12) */}
                Ao lembrar {atual.nome.trim() ? `de ${atual.nome.trim()}` : "dessa pessoa"}, onde
                você sentiu algo no corpo?
              </p>
              {/* Lista simples, sem ícones (pedido de Silvana, 10/12); "Em outro local" por último, com a caixinha para escrever */}
              <Quadradinhos
                semIcones
                opcoes={p.opcoes.filter((o) => o !== OUTRO_LOCAL)}
                marcadas={atual.onde}
                alternar={(op) =>
                  mudarPessoa(i, {
                    ...atual,
                    onde: atual.onde.includes(op)
                      ? atual.onde.filter((v) => v !== op)
                      : [...atual.onde, op],
                  })
                }
              />
              <label className="mt-2.5 flex items-center gap-2.5 text-base leading-snug">
                <input
                  type="checkbox"
                  checked={atual.onde.includes(OUTRO_LOCAL)}
                  onChange={() =>
                    mudarPessoa(i, {
                      ...atual,
                      onde: atual.onde.includes(OUTRO_LOCAL)
                        ? atual.onde.filter((v) => v !== OUTRO_LOCAL)
                        : [...atual.onde, OUTRO_LOCAL],
                    })
                  }
                  className="h-4 w-4 shrink-0 accent-[var(--vinho)]"
                />
                Em outro local:
              </label>
              <CaixaQueCresce
                maxLength={120}
                placeholder="Qual local?"
                value={atual.outro_local ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  mudarPessoa(i, {
                    ...atual,
                    outro_local: v,
                    onde:
                      v.trim() && !atual.onde.includes(OUTRO_LOCAL)
                        ? [...atual.onde, OUTRO_LOCAL]
                        : atual.onde,
                  });
                }}
                className="mt-2 w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
              />
              {p.opcoes_como && (
                <>
                  <p className="mt-5 mb-3 text-base font-semibold">
                    Como você se sentiu ao lembrar{" "}
                    {atual.nome.trim() ? `de ${atual.nome.trim()}` : "dessa pessoa"}?
                  </p>
                  <Quadradinhos
                    opcoes={p.opcoes_como}
                    marcadas={atual.como}
                    alternar={(op) =>
                      mudarPessoa(i, {
                        ...atual,
                        como: atual.como.includes(op)
                          ? atual.como.filter((v) => v !== op)
                          : [...atual.como, op],
                      })
                    }
                  />
                  {p.opcoes_como.includes("Outra") && (
                    <CampoOutroLocal
                      pergunta="Qual foi a outra sensação?"
                      dica="Qual sensação?"
                      valor={atual.outra_como ?? ""}
                      mudar={(v) =>
                        mudarPessoa(i, {
                          ...atual,
                          outra_como: v,
                          como:
                            v.trim() && !atual.como.includes("Outra")
                              ? [...atual.como, "Outra"]
                              : atual.como,
                        })
                      }
                    />
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TarefaPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const t = buscarTarefa(id);
  definirAulaAtual(id);
  const [tela, setTela] = useState(1);
  const [respostas, setRespostas] = useState<Respostas>({});
  const [vezes, setVezes] = useState(() => vezesFeitas(id));
  const [salvando, setSalvando] = useState(false);
  const [maisAberto, setMaisAberto] = useState(false);
  // A pessoa precisa abrir a segunda parte antes de começar (Silvana, 23/12)
  const [viuMais, setViuMais] = useState(false);
  const [avisoMais, setAvisoMais] = useState(false);
  const [comecou, setComecou] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tela]);

  if (!t)
    return (
      <main className="mx-auto min-h-screen w-full max-w-lg px-5 pt-16 text-center">
        <p className="text-base">Esta tarefa não foi encontrada.</p>
        <button
          onClick={() => navigate({ to: "/inicio" })}
          className="mt-6 rounded-full bg-verde px-6 py-3 font-semibold text-primary-foreground"
        >
          Voltar para o início
        </button>
      </main>
    );

  // Telas próprias: a pessoa vive a cena e já registra (Silvana, 23/12)
  if (t.vivencia === "venda") return <VivenciaVenda t={t} />;
  if (t.vivencia === "raizes") return <VivenciaRaizes t={t} />;

  const registrar = async () => {
    setSalvando(true);
    guardarRespostasTarefa(t.id, respostas);
    marcarConcluidaNoCelular(t.id);
    setVezes(somarVez(t.id));
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (auth.user) {
        const { error } = await supabase.from("registros").insert({
          usuario_id: auth.user.id,
          exercicio_id: t.id,
          respostas: {
            tarefa: "Fiz",
            ...Object.fromEntries(
              Object.entries(respostas).filter(
                ([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0),
              ),
            ),
          },
        });
        if (error) console.warn("Tarefa não enviada ao banco:", error.message);
      }
    } finally {
      setSalvando(false);
      setTela(3);
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <button
        onClick={() => (tela === 2 ? setTela(1) : navigate({ to: "/inicio" }))}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-oliva"
      >
        <ArrowLeft size={16} /> Voltar
      </button>

      <Etapas atual={tela} nomes={["A tarefa", "Meu registro", "Concluída"]} />

      {tela === 1 && (
        <section key="t1" className="fade-in-up">
          {t.imagem && (
            <img
              src={t.imagem}
              alt=""
              className="mb-6 aspect-video w-full rounded-3xl object-cover shadow-suave"
              loading="lazy"
            />
          )}
          <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
            Semana {t.semana} · {t.dia_semana} · {t.rotulo}
          </p>
          <h1
            className={`mt-2 whitespace-pre-line font-serif leading-snug font-semibold text-vinho ${t.titulo.includes("\n") ? "text-[26px]" : "text-3xl"}`}
          >
            {t.titulo}
          </h1>
          {t.quando && (
            <p className="mt-2 text-sm font-semibold tracking-wide text-oliva uppercase">
              {t.quando}
            </p>
          )}
          <p className="mt-8 whitespace-pre-line text-lg leading-relaxed">
            <TextoNegrito texto={t.intro} />
          </p>
          {t.intro_mais && (
            <>
              {avisoMais && (
                <p
                  role="status"
                  className="fade-in-up mt-7 text-balance rounded-2xl border border-dourado bg-[#FBF1DC] px-5 py-4 text-center text-lg leading-snug font-semibold text-vinho"
                >
                  {t.intro_mais.aviso}
                </p>
              )}
              <button
                id="intro-mais"
                type="button"
                aria-expanded={maisAberto}
                onClick={() => {
                  setMaisAberto((v) => !v);
                  setViuMais(true);
                  setAvisoMais(false);
                }}
                className="mt-7 flex w-full items-center gap-4 rounded-3xl border border-dourado bg-[#FFFDF9] p-3 pr-4 text-left shadow-suave transition active:scale-[0.99]"
              >
                <img
                  src={t.intro_mais.imagem}
                  alt=""
                  className="h-[112px] w-[112px] shrink-0 rounded-full border-2 border-dourado object-cover object-[56%_50%]"
                />
                <span>
                  <span className="block whitespace-pre-line text-lg leading-snug font-bold text-vinho">
                    {t.intro_mais.titulo}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-base font-semibold text-verde">
                    {maisAberto ? "Fechar" : t.intro_mais.convite}
                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition ${maisAberto ? "rotate-180" : ""}`}
                    />
                  </span>
                </span>
              </button>
              {maisAberto && (
                <p className="fade-in-up mt-5 whitespace-pre-line text-lg leading-relaxed">
                  <TextoNegrito texto={t.intro_mais.texto} />
                </p>
              )}
            </>
          )}
          <p className={`${t.intro_mais ? "mt-7" : "mt-4"} text-lg leading-relaxed`}>
            <span className="block font-bold">Hoje, o convite é:</span>
            {t.convite}
          </p>
          {t.semana >= 6 &&
            [t.deixe_por_perto, t.aviso_tela1].map(
              (quadro) =>
                quadro && (
                  <p
                    key={quadro}
                    className="mt-6 rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-4 text-center text-[16.5px] leading-[1.45] whitespace-pre-line text-balance [&_.font-bold]:text-lg"
                  >
                    <TextoNegrito texto={quadro} />
                  </p>
                ),
            )}
          {t.semana < 6 && t.aviso_tela1 && (
            <p className="mt-6 whitespace-pre-line rounded-2xl border border-dourado bg-[#FBF1DC] px-5 py-4 text-center text-lg leading-relaxed font-semibold text-vinho">
              {t.aviso_tela1}
            </p>
          )}
          {!comecou && (
            <button
              onClick={() => {
                if (t.intro_mais && !viuMais) {
                  setMaisAberto(true);
                  setViuMais(true);
                  setAvisoMais(true);
                  setTimeout(() => {
                    const el = document.getElementById("intro-mais");
                    if (el)
                      window.scrollTo({
                        top: el.getBoundingClientRect().top + window.scrollY - 130,
                        behavior: "smooth",
                      });
                  }, 80);
                  return;
                }
                setComecou(true);
                setTimeout(
                  () =>
                    document
                      .getElementById("passos-tarefa")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" }),
                  50,
                );
              }}
              className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
            >
              Começar
            </button>
          )}
          {!comecou && <PaginaAnterior onClick={() => void navigate({ to: "/inicio" })} />}
          {comecou && (
            <>
              {t.passos_icone_canto ? (
                <ul id="passos-tarefa" className="mt-6 scroll-mt-4 space-y-5">
                  {t.passos.map((passo, i) => {
                    const [primeira = "", ...resto] = passo.texto.split("\n");
                    const m = primeira.match(/^\*\*(.+)\*\*$/);
                    // Texto curto: fica ao lado do ícone, embaixo da chamada (Silvana, 22/12)
                    const curto =
                      !!m && resto.length === 1 && !passo.destaque && (resto[0] ?? "").length <= 40;
                    return (
                      <li key={i} className="relative pt-4">
                        {passo.icone && (
                          <img
                            src={passo.icone}
                            alt=""
                            loading="lazy"
                            className="absolute left-0 top-0 z-10 h-[112px] w-[112px] rounded-full drop-shadow-sm"
                          />
                        )}
                        <div className="ml-[16px] rounded-2xl border border-[#C6B3A2] bg-card pb-4 pl-4 pr-4 pt-0">
                          <div className="flex min-h-[100px] flex-col justify-center pl-[100px] pt-2">
                            <span className="text-[19px] font-bold uppercase leading-tight tracking-wide text-vinho">
                              {(m?.[1] ?? "").split("|").map((l) => (
                                <span key={l} className="block">
                                  {l}
                                </span>
                              ))}
                            </span>
                            {curto && (
                              <span className="mt-1 text-[16.5px] leading-[1.4]">
                                <TextoNegrito texto={resto[0] ?? ""} />
                              </span>
                            )}
                          </div>
                          {!curto && (
                            <div className="mt-2 text-[16.5px] leading-[1.4]">
                              {(m ? resto : passo.texto.split("\n")).map((linha, j) =>
                                linha.startsWith("• ") ? (
                                  <span key={j} className="mt-[10px] flex gap-2">
                                    <span aria-hidden="true">•</span>
                                    <span>
                                      <TextoNegrito texto={linha.slice(2)} />
                                    </span>
                                  </span>
                                ) : (
                                  <span key={j} className="block pl-[14px]">
                                    <TextoNegrito texto={linha} />
                                  </span>
                                ),
                              )}
                              {passo.destaque && (
                                <span className="mt-[7px] block pl-[14px] font-semibold text-vinho">
                                  {passo.destaque}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <ul id="passos-tarefa" className="mt-6 scroll-mt-4 space-y-3">
                  {t.passos.map((passo, i) => (
                    <PassoComIcone key={i} icone={passo.icone} grande={t.semana >= 4}>
                      <div>
                        {t.semana >= 4 ? (
                          <TextoPasso texto={passo.texto} />
                        ) : (
                          <VerboInicial texto={passo.texto} />
                        )}
                        {passo.lista && (
                          <ul className="mt-1.5 list-disc space-y-0.5 pl-5 font-semibold text-vinho">
                            {passo.lista.map((l) => (
                              <li key={l}>{l}</li>
                            ))}
                          </ul>
                        )}
                        {passo.destaque && (
                          <span
                            className={`block font-semibold text-vinho ${t.semana >= 4 ? "mt-[7px]" : ""}`}
                          >
                            {passo.destaque}
                          </span>
                        )}
                      </div>
                    </PassoComIcone>
                  ))}
                </ul>
              )}
              {t.mente_viajou && (
                <div className="mt-6 rounded-2xl border border-dourado bg-marfim2 p-5">
                  <div className="flex items-center justify-center gap-3">
                    <img
                      src={t.icone_mente_viajou ?? "/icones/app/mente-viajou.png"}
                      alt=""
                      className="h-36 w-36 shrink-0 rounded-full drop-shadow-sm"
                    />
                    <p className="shrink-0 whitespace-pre-line text-xl font-bold leading-tight text-vinho">
                      {"A mente\nviajou?"}
                    </p>
                  </div>
                  <TextoViagem texto={t.mente_viajou} />
                </div>
              )}
              <button
                onClick={() => setTela(2)}
                className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
              >
                Fiz a tarefa, agora
                <br />
                vamos registrar
              </button>
              <PaginaAnterior onClick={() => void navigate({ to: "/inicio" })} />
            </>
          )}
        </section>
      )}

      {tela === 2 && (
        <section key="t2" className="fade-in-up">
          <h1 className="font-serif text-3xl leading-snug text-vinho">Meu registro</h1>
          {t.aviso_registro && (
            <p className="mt-1 text-base text-muted-foreground">{t.aviso_registro}</p>
          )}
          <div className="mt-6 space-y-5">
            {t.registro.map((p) => (
              <Pergunta key={p.id} p={p} respostas={respostas} setRespostas={setRespostas} />
            ))}
            {t.repito && t.repito_destaque && (
              <div className="rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-5 py-5 text-center shadow-suave">
                <img
                  src={t.icone_repito ?? "/icones/app/digo-bolinha.png"}
                  alt=""
                  className="mx-auto mb-3 h-32 w-32 rounded-full"
                />
                <p className="text-lg font-semibold text-oliva">Repito para mim:</p>
                <p className="mt-1 whitespace-pre-line text-[22px] font-bold leading-snug text-vinho">
                  {t.repito}
                </p>
              </div>
            )}
            {t.repito && !t.repito_destaque && (
              <div className="flex items-center gap-3 rounded-2xl border border-[#C6B3A2] bg-card px-4 py-3">
                <img
                  src={
                    t.icone_repito ??
                    t.passos.find((p) => p.texto.startsWith("Digo para mim"))?.icone ??
                    "/icones/app/digo-bolinha.png"
                  }
                  alt=""
                  className={`${t.semana >= 4 ? "h-[106px] w-[106px]" : "h-[90px] w-[90px]"} shrink-0 rounded-full`}
                />
                <p className="text-lg leading-snug">
                  Repito para mim:
                  <span className="block font-bold text-vinho">{t.repito}</span>
                </p>
              </div>
            )}
            {t.acolhimento && (
              <p className="rounded-2xl border border-[#C6B3A2] bg-card px-5 py-4 text-center text-lg leading-relaxed text-oliva">
                {t.acolhimento}
              </p>
            )}
            {t.frase_final && (
              <div className="rounded-2xl border-2 border-dourado bg-[#FBF1DC] px-5 py-5 text-center shadow-suave">
                {t.icone_final && t.icone_ao_lado ? (
                  // Ícone à esquerda e a primeira frase ao lado (Silvana, 13/12: o presente)
                  <>
                    <div className="flex items-center gap-4 text-left">
                      <img
                        src={t.icone_final}
                        alt=""
                        className="h-24 w-24 shrink-0 rounded-full object-cover"
                      />
                      <p className="whitespace-pre-line text-lg leading-snug text-vinho">
                        <TextoNegrito texto={t.frase_final.split("\n\n")[0] ?? ""} />
                      </p>
                    </div>
                    <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-vinho">
                      <TextoNegrito texto={t.frase_final.split("\n\n").slice(1).join("\n\n")} />
                    </p>
                  </>
                ) : (
                  <>
                    {t.icone_final && (
                      <img
                        src={t.icone_final}
                        alt=""
                        className={
                          t.icone_final.endsWith(".jpg")
                            ? "mb-4 w-full rounded-xl object-cover"
                            : "mx-auto mb-3 h-28 w-28 rounded-full object-cover"
                        }
                      />
                    )}
                    <p className="whitespace-pre-line text-lg leading-relaxed text-vinho">
                      <TextoNegrito texto={t.frase_final} />
                    </p>
                  </>
                )}
              </div>
            )}
            <AvaliacaoPiloto
              valores={respostas}
              mudar={(k, v) => setRespostas((r) => ({ ...r, [k]: v }))}
            />
            <button
              onClick={() => void registrar()}
              disabled={salvando}
              className="w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60"
            >
              Registrar
            </button>
            <PaginaAnterior onClick={() => setTela(1)} />
          </div>
        </section>
      )}

      {tela === 3 && (
        <section key="t3" className="fade-in-up pt-6 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-verde text-white">
            <Check size={28} />
          </div>
          <h1 className="font-serif text-3xl leading-snug text-vinho">Tarefa feita. Parabéns!</h1>
          <p className="mt-4 whitespace-pre-line text-2xl font-bold leading-snug text-vinho">
            {t.titulo}
          </p>
          <div className="mt-8 rounded-3xl border-2 border-dourado bg-[#E3EFE6] p-5">
            <CabecalhoPlantinha>
              Quer fazer
              <br />
              de novo em
              <br />
              outro dia?
            </CabecalhoPlantinha>
            <p className="mt-4 text-lg leading-relaxed">
              {t.novo_registro ? (
                "A cada dia, uma nova situação. Toque aqui para registrar."
              ) : (
                <>
                  Você pode repetir esta tarefa. Depois de fazer, toque aqui
                  <br />
                  para registrar.
                </>
              )}
            </p>
            <button
              onClick={() => {
                if (t.novo_registro) {
                  setRespostas({});
                  setTela(2);
                  return;
                }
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
              className="mt-4 w-full rounded-full bg-verde px-6 py-3.5 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
            >
              Registrar de novo
            </button>
            <p className="mt-3 text-lg leading-relaxed">
              Você já fez esta tarefa
              <br />
              <span className="font-semibold text-vinho">
                {vezes} {vezes === 1 ? "vez" : "vezes"}
              </span>{" "}
              nesta semana.
            </p>
          </div>
          <button
            onClick={() => navigate({ to: "/inicio" })}
            className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-secondary-foreground transition active:scale-[0.98]"
          >
            Voltar para o início
          </button>
        </section>
      )}
    </main>
  );
}
