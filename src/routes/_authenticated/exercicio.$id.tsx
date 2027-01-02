import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CaixaQueCresce } from "@/components/CaixaQueCresce";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, Check, Circle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AudioPlayer } from "@/components/AudioPlayer";
import { CartoesIcones, definirAulaAtual, temIcones } from "@/components/CartoesRegistro";
import { campoDoOutro, opcaoComCampo } from "@/lib/outro";
import { BotaoOpiniao, somarVez, vezesFeitas } from "@/components/AvaliacaoPiloto";
import { CartaoFizDeNovoFinal } from "@/components/FizDeNovo";
import { lembrarCrianca } from "@/lib/conteudo-prosperando";
import { ContadorCrenca, RegistroBambu } from "@/components/RegistroBambu";
import { Raminho } from "@/components/Raminho";
import { PaginaAnterior } from "@/components/PaginaAnterior";
import {
  Contadores,
  DesafioBolinha,
  PassoAPasso,
  horariosPercebi,
  vezesContador,
} from "@/components/PassoAPasso";
import { TextoViagem } from "@/components/TextoViagem";
import { Etapas, PassoComIcone, TextoNegrito, TextoPasso } from "@/components/TextoNegrito";
import {
  buscarPratica,
  guardarGratidao,
  marcarConcluidaNoCelular,
  type PraticaProsperando,
} from "@/lib/conteudo-prosperando";

export const Route = createFileRoute("/_authenticated/exercicio/$id")({
  head: () => ({
    meta: [
      { title: "Prática do dia | Prosperando de Dentro para Fora" },
      {
        name: "description",
        content: "Prática diária de presença do Prosperando de Dentro para Fora.",
      },
      { property: "og:title", content: "Prática do dia | Prosperando de Dentro para Fora" },
      { property: "og:description", content: "Prática diária de presença, passo a passo." },
    ],
  }),
  component: ExercicioPage,
});

type Respostas = Record<string, string | string[]>;

function ExercicioPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const ex = buscarPratica(id);
  definirAulaAtual(id);
  const [tela, setTela] = useState(1);
  const [respostas, setRespostas] = useState<Respostas>({});
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [gratidao, setGratidao] = useState("");
  const [diretoDesafio, setDiretoDesafio] = useState(false);
  // Quantas vezes a pessoa já fez esta prática antes de abrir agora (pedido de Silvana, 11/12)
  const [vezesAntes, setVezesAntes] = useState(0);
  const [vezes, setVezes] = useState(0);
  const [registrouDeNovo, setRegistrouDeNovo] = useState(false);
  const [aberturaToda, setAberturaToda] = useState(false);
  // Prática com orientações: "inicio" (Cuide de você e botões), o número da orientação aberta ou "pratica"
  const [passo2, setPasso2] = useState<"inicio" | "pratica" | number>("inicio");

  useEffect(() => {
    void (async () => {
      const { data: auth } = await supabase.auth.getUser();
      let v = vezesFeitas(id);
      try {
        const feitas = JSON.parse(
          localStorage.getItem("prosperando:concluidas") ?? "[]",
        ) as string[];
        if (v === 0 && feitas.includes(id)) v = 1;
      } catch {
        /* ignora */
      }
      if (v === 0 && auth.user) {
        const { count } = await supabase
          .from("registros")
          .select("id", { count: "exact", head: true })
          .eq("usuario_id", auth.user.id)
          .eq("exercicio_id", id);
        if (count && count > 0) v = 1;
      }
      if (v > 0 && vezesFeitas(id) === 0) {
        try {
          localStorage.setItem(`vezes-${id}`, String(v));
        } catch {
          /* ignora */
        }
      }
      setVezesAntes(v);
      setVezes(v);
      if (auth.user) {
        const { data: perfil } = await supabase
          .from("usuarios")
          .select("nome")
          .eq("id", auth.user.id)
          .maybeSingle();
        setNome(perfil?.nome ?? "");
      }
    })();
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tela, passo2, aberturaToda]);

  if (!ex)
    return (
      <main className="mx-auto min-h-screen w-full max-w-lg px-5 pt-16 text-center">
        <p className="text-base">Esta prática não foi encontrada.</p>
        <button
          onClick={() => navigate({ to: "/inicio" })}
          className="mt-6 rounded-full bg-verde px-6 py-3 font-semibold text-primary-foreground"
        >
          Voltar para o início
        </button>
      </main>
    );

  // Abertura em duas partes: o convite e os materiais só aparecem depois de Continuar
  const parte1 = !!ex.subtitulo_parte2 && !aberturaToda;
  // A segunda parte abre numa página própria, sem as sobras da primeira (Silvana, 01/01)
  const pagina2 = !!ex.subtitulo_parte2 && aberturaToda;

  const nomeCavalinho = ((respostas["nome"] as string) ?? "").trim() || "cavalinho";
  const antesDaPratica = !!ex.orientacoes_tela2 && passo2 !== "pratica";
  const voltarUma = () => {
    if (tela === 2 && ex.orientacoes_tela2 && passo2 !== "inicio") setPasso2("inicio");
    else if (tela > 1 && tela < 4) setTela(tela - 1);
    else if (tela === 1 && pagina2) setAberturaToda(false);
    else void navigate({ to: "/inicio" });
  };

  const salvar = async () => {
    setErro(null);
    setSalvando(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) throw new Error("Sessão expirada.");
      // A gratidão fica só no celular; para o banco vai apenas o registro da prática.
      marcarConcluidaNoCelular(ex.id);
      const { error } = await supabase.from("registros").insert({
        usuario_id: auth.user.id,
        exercicio_id: ex.id,
        respostas,
      });
      if (error) console.warn("Registro não enviado ao banco:", error.message);
      // A resposta nova da quinta volta na brincadeira do cavalinho, na sexta
      if (ex.id === PAUSA && typeof respostas["resposta"] === "string")
        try {
          localStorage.setItem(CHAVE_RESPOSTA, respostas["resposta"].trim());
        } catch {
          /* sem armazenamento: só não volta na sexta */
        }
      if (vezesAntes === 0) setVezes(somarVez(ex.id));
      setTela(4);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível salvar.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <button
        onClick={voltarUma}
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-oliva"
      >
        <ArrowLeft size={16} /> Voltar
      </button>

      <Etapas atual={tela} nomes={["Abertura", "A prática", "Meu registro", "Pérola do dia"]} />

      {tela === 1 && (
        <section key="t1" className={`fade-in-up ${ex.centro_titulos ? "text-center" : ""}`}>
          {pagina2 && ex.icone_parte2 && (
            <img
              src={ex.icone_parte2}
              alt=""
              className="mx-auto h-[150px] w-[150px] rounded-full drop-shadow-sm"
            />
          )}
          {!pagina2 && ex.imagem && ex.imagem_redonda && (
            <img
              src={ex.imagem}
              alt=""
              className="mx-auto mb-6 h-56 w-56 rounded-full drop-shadow-sm"
              loading="lazy"
            />
          )}
          {!pagina2 && ex.imagem && !ex.imagem_redonda && (
            <img
              src={ex.imagem}
              alt=""
              className={`mb-6 w-full rounded-3xl shadow-suave ${ex.imagem_inteira ? "h-auto" : "aspect-video object-cover"}`}
              loading="lazy"
            />
          )}
          {!pagina2 && (
            <>
              <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
                Semana {ex.semana} · {ex.dia_semana} · {ex.duracao}
              </p>
              {ex.titulo.includes(": ") ? (
                // Brincadeira, Meditação...: o tipo na primeira linha e o nome embaixo, em ocre
                <h1 className="mt-2 font-serif text-3xl leading-snug text-vinho font-semibold">
                  {ex.titulo.split(": ")[0]}
                  <span className="block whitespace-pre-line text-ocre">
                    {ex.titulo.split(": ").slice(1).join(": ")}
                  </span>
                </h1>
              ) : (
                <h1 className="mt-2 text-balance font-serif text-3xl leading-snug text-vinho font-semibold">
                  {ex.titulo}
                </h1>
              )}
            </>
          )}
          {!pagina2 && ex.subtitulo && (
            <div
              className={`mt-4 text-lg leading-relaxed text-foreground ${ex.abertura_compacta ? "space-y-3.5" : ""}`}
            >
              {(ex.abertura_compacta ? ex.subtitulo.split("\n\n") : [ex.subtitulo]).map((t) => (
                <p key={t} className="whitespace-pre-line">
                  <TextoNegrito texto={t} />
                </p>
              ))}
            </div>
          )}
          {!pagina2 && ex.registro_vivo === "bambu" && <ContadorCrenca />}
          {pagina2 && ex.titulo_parte2 && (
            <h1 className="mt-4 text-center font-serif text-3xl leading-snug font-semibold text-vinho">
              {ex.titulo_parte2}
            </h1>
          )}
          {pagina2 && (
            <div className="mt-6 space-y-3.5 text-lg leading-relaxed text-foreground">
              {ex.subtitulo_parte2?.split("\n\n").map((t) =>
                t.startsWith("[icone]") ? (
                  <img
                    key={t}
                    src={t.slice(7)}
                    alt=""
                    className="mx-auto !mt-7 !mb-5 h-[150px] w-[150px] rounded-full drop-shadow-sm"
                  />
                ) : (
                  <p key={t} className="whitespace-pre-line">
                    <TextoNegrito texto={t} />
                  </p>
                ),
              )}
            </div>
          )}
          {(ex.convite_na_parte1 ? parte1 : !parte1) && ex.descricao_tela1 && (
            <>
              <p
                className={`mt-7 text-lg leading-relaxed text-foreground ${ex.centro_titulos ? "text-balance" : ""}`}
              >
                <ConviteNegrito texto={ex.descricao_tela1.split("\n")[0] ?? ""} />
              </p>
              {ex.descricao_tela1.includes("\n") && (
                <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-foreground">
                  <TextoNegrito texto={ex.descricao_tela1.split("\n").slice(1).join("\n")} />
                </p>
              )}
            </>
          )}
          {!parte1 && ex.materiais && (
            // Quadro dos materiais com a receita (bolhas de sabão, 14/12)
            <div className="mt-6 rounded-3xl border border-[#E2D4C0] bg-[#EDE5D8] px-5 pt-5 pb-6 shadow-suave">
              <div className="flex items-center gap-4">
                <img src={ex.materiais.icone} alt="" className="h-28 w-28 shrink-0 rounded-full" />
                <p className="whitespace-pre-line text-xl leading-snug font-bold text-vinho">
                  {ex.materiais.titulo}
                </p>
              </div>
              <ul className="mt-4 space-y-1.5 text-lg leading-snug">
                {ex.materiais.itens.map((it) => (
                  <li key={it} className="flex items-baseline gap-2">
                    <span className="text-vinho">•</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              {ex.materiais.como_fazer && (
                <>
                  <p className="mt-4 text-lg font-bold text-vinho">Como fazer:</p>
                  <p className="mt-1 text-lg leading-snug">{ex.materiais.como_fazer}</p>
                </>
              )}
              {ex.materiais.aviso && (
                <p className="mt-3 whitespace-pre-line text-lg leading-snug font-bold">
                  {ex.materiais.aviso}
                </p>
              )}
            </div>
          )}
          {ex.nota_tela1 && (
            <p className="mt-5 whitespace-pre-line rounded-2xl border border-vinho/40 bg-card px-4 py-3 text-center text-lg font-semibold leading-relaxed text-vinho shadow-suave">
              {ex.nota_tela1}
            </p>
          )}
          {!parte1 && ex.dia_semana === "Sexta" && (
            <div className="mt-7 rounded-2xl border border-dourado bg-[#FBF1DC] px-5 py-4 text-center">
              <p className="text-lg font-bold text-ocre">Hoje é dia de brincadeira!</p>
              <p className="mt-1.5 text-balance text-lg leading-snug">
                {lembrarCrianca(ex.semana)}
              </p>
            </div>
          )}
          <button
            onClick={() => (parte1 ? setAberturaToda(true) : setTela(2))}
            className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
          >
            {ex.convite_na_parte1
              ? parte1
                ? "Começar"
                : "Começar a prática"
              : parte1
                ? "Continuar"
                : "Começar"}
          </button>
          {ex.formato === "passo_a_passo" && (
            <button
              onClick={() => {
                setDiretoDesafio(true);
                setTela(2);
              }}
              className="mt-3 w-full rounded-full border-2 border-verde bg-white px-6 py-3 text-lg font-semibold text-verde transition active:scale-[0.98]"
            >
              Ir direto para o Percebi!
              {horariosPercebi(ex.id).length > 0 && ` (${horariosPercebi(ex.id).length} hoje)`}
            </button>
          )}
          <PaginaAnterior
            onClick={() => (pagina2 ? setAberturaToda(false) : void navigate({ to: "/inicio" }))}
          />
        </section>
      )}

      {tela === 2 && ex.formato === "passo_a_passo" && ex.desafio && (
        <section key="t2p" className="fade-in-up">
          <PassoAPasso
            id={ex.id}
            itens={ex.itens_tela2}
            icones={ex.icones_tela2}
            notas={ex.notas_passos}
            grupos={ex.grupos_passos}
            passoNoDesafio={ex.passo_no_desafio}
            caixas={ex.caixas_separadas}
            desafio={ex.desafio}
            menteViajou={ex.mente_viajou}
            direto={diretoDesafio}
            onFim={(vezes) => {
              setRespostas((r) => ({ ...r, vezes_percebi: String(vezes) }));
              setTela(3);
            }}
          />
          <PaginaAnterior onClick={() => setTela(1)} />
        </section>
      )}

      {tela === 2 && antesDaPratica && ex.orientacoes_tela2 && (
        <section key={`t2o${passo2}`} className="fade-in-up">
          {typeof passo2 === "number" ? (
            <Orientacao
              o={ex.orientacoes_tela2.itens[passo2]!}
              voltar={() => setPasso2("inicio")}
            />
          ) : (
            <>
              <h1 className="font-serif text-3xl leading-snug text-vinho">{ex.titulo_tela2}</h1>
              <p className="mt-1 whitespace-pre-line text-xl leading-snug font-bold text-ocre">
                {ex.subtitulo_tela2}
              </p>
              <p className="mt-4 whitespace-pre-line rounded-2xl bg-marfim2 px-4 py-3 text-center text-base font-semibold text-oliva">
                {ex.aviso_pratica}
              </p>
              {ex.preparo_tela2 && (
                <div className="mt-6 space-y-3 rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-4 text-center text-[16.5px] leading-[1.45]">
                  {ex.preparo_tela2.split("\n").map((l, i) => (
                    <p key={l} className={i ? "text-pretty" : "text-lg"}>
                      <TextoNegrito texto={l} />
                    </p>
                  ))}
                </div>
              )}
              <p className="mt-7 whitespace-pre-line text-center text-[16.5px] leading-[1.45]">
                <TextoNegrito texto={ex.orientacoes_tela2.chamada} />
              </p>
              <div className="mt-4 space-y-3">
                {ex.orientacoes_tela2.itens.map((o, i) => (
                  <button
                    key={o.titulo}
                    onClick={() => setPasso2(i)}
                    className="flex w-full items-center rounded-full border-[1.5px] border-dourado bg-white px-5 py-3.5 text-[17px] font-semibold text-vinho transition active:scale-[0.98]"
                  >
                    <span className="flex-1 pl-4">{o.titulo}</span>
                    <span aria-hidden="true" className="text-2xl leading-none">
                      ›
                    </span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setPasso2("pratica")}
                className="mt-6 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
              >
                Começar
              </button>
              <PaginaAnterior onClick={() => setTela(1)} />
            </>
          )}
        </section>
      )}

      {tela === 2 && ex.formato !== "passo_a_passo" && !antesDaPratica && (
        <section key="t2" className="fade-in-up">
          <h1
            className={`font-serif text-3xl leading-snug text-vinho ${ex.centro_tela2 || ex.centro_titulos ? "text-center font-semibold" : ""}`}
          >
            {ex.titulo_tela2}
          </h1>
          {ex.subtitulo_tela2 && (
            <p
              className={`mt-1 text-xl leading-snug whitespace-pre-line text-ocre ${ex.semana >= 3 ? "font-bold" : "font-semibold"} ${ex.centro_tela2 || ex.centro_titulos ? "text-center" : ""}`}
            >
              {ex.subtitulo_tela2}
            </p>
          )}
          {ex.aviso_pratica && !ex.orientacoes_tela2 && (
            <p
              className={`mt-4 whitespace-pre-line rounded-2xl bg-marfim2 px-4 py-3 text-base font-semibold text-oliva ${ex.semana >= 3 ? "text-center" : ""}`}
            >
              {ex.aviso_pratica}
            </p>
          )}
          {ex.etapas_tela2 && ex.semana >= 6 && ex.preparo_tela2 && (
            <Preparo texto={ex.preparo_tela2} />
          )}
          {ex.etapas_tela2 ? (
            ex.etapas_tela2.map((et, n) => {
              const fim = ex.etapas_tela2![n + 1]?.inicio ?? ex.itens_tela2.length;
              const cor =
                et.cor === "verde" ? "bg-verde" : et.cor === "ocre" ? "bg-ocre" : "bg-vinho";
              return (
                <div key={et.titulo} className={ex.semana >= 6 ? "mt-9" : "mt-6"}>
                  <p className={`rounded-full ${cor} px-4 py-2 text-center text-lg text-white`}>
                    <span className="font-bold">{et.titulo}</span> · {et.sub}
                  </p>
                  <ListaPassos
                    canto={ex.semana >= 6}
                    folga={ex.semana >= 6}
                    itens={ex.itens_tela2
                      .slice(et.inicio, fim)
                      .map((i) => i.replaceAll("{cavalinho}", nomeCavalinho))}
                    blocos={{
                      "[nome]": (
                        <CaixaQueCresce
                          maxLength={40}
                          placeholder="Escreva aqui o nome dele"
                          aria-label="Nome do cavalinho"
                          value={(respostas["nome"] as string) ?? ""}
                          onChange={(e) => {
                            const v = e.target.value;
                            setRespostas((r) => ({ ...r, nome: v }));
                          }}
                          className="mt-3 w-full rounded-xl border border-[#C6B3A2] bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
                        />
                      ),
                      "[respostas]": <RespostasNovas />,
                    }}
                    icones={ex.icones_tela2?.slice(et.inicio, fim)}
                  />
                </div>
              );
            })
          ) : (
            <>
              {ex.preparo_tela2 && !ex.orientacoes_tela2 && (
                <p
                  className={`mt-6 rounded-2xl border border-dourado ${ex.semana >= 5 ? "bg-[#EDE5D8]" : "bg-[#FBF1DC]"} px-4 py-3 leading-snug whitespace-pre-line ${ex.semana >= 6 ? "text-[16.5px] leading-[1.45] [&_.font-bold]:text-lg" : "text-lg"} ${ex.centro_tela2 || ex.semana >= 5 ? "text-center" : ""}`}
                >
                  <TextoNegrito texto={ex.preparo_tela2} />
                </p>
              )}
              <ListaPassos
                blocos={{ "[pares]": <ParesCrencas /> }}
                folga={ex.semana >= 6}
                canto={!!ex.passos_icone_canto || ex.semana >= 6}
                respiro={ex.semana >= 4 || !!ex.centro_tela2}
                iconeGrande={!!ex.anotar_passos}
                anotar={ex.anotar_passos}
                itens={ex.itens_tela2.slice(
                  0,
                  (ex.contadores?.depois_do_passo ?? ex.ciclo_tela2?.depois_do_passo ?? Infinity) +
                    1,
                )}
                icones={ex.icones_tela2?.slice(
                  0,
                  (ex.contadores?.depois_do_passo ?? ex.ciclo_tela2?.depois_do_passo ?? Infinity) +
                    1,
                )}
              />
              {ex.ciclo_tela2 && (
                <>
                  <CicloTela2
                    titulo={ex.ciclo_tela2.titulo}
                    etapas={ex.ciclo_tela2.etapas}
                    saida={ex.ciclo_tela2.saida}
                  />
                  <ListaPassos
                    respiro={ex.semana >= 4}
                    itens={ex.itens_tela2.slice(ex.ciclo_tela2.depois_do_passo + 1)}
                    icones={ex.icones_tela2?.slice(ex.ciclo_tela2.depois_do_passo + 1)}
                  />
                </>
              )}
              {ex.contadores && (
                <>
                  <Contadores
                    id={ex.id}
                    titulo={ex.contadores.titulo}
                    texto={ex.contadores.texto}
                    rodape={ex.contadores.rodape}
                    itens={ex.contadores.itens}
                  />
                  {ex.contadores.depois_do_passo !== undefined && (
                    <ListaPassos
                      folga={ex.semana >= 6}
                      canto={ex.semana >= 6}
                      respiro={ex.semana >= 4}
                      itens={ex.itens_tela2.slice(ex.contadores.depois_do_passo + 1)}
                      icones={ex.icones_tela2?.slice(ex.contadores.depois_do_passo + 1)}
                    />
                  )}
                </>
              )}
            </>
          )}
          {ex.comparar_negrito && ex.itens_tela2 && (
            // Comparação temporária (14/12): a mesma lista com os destaques em semi-negrito
            <>
              <p className="mt-10 rounded-2xl bg-ocre/20 px-4 py-3 text-center text-lg font-bold text-vinho">
                Versão 2 · destaques em semi-negrito
              </p>
              <ListaPassos itens={ex.itens_tela2} icones={ex.icones_tela2} semi />
            </>
          )}
          {ex.itens_meditacao && ex.itens_meditacao.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-3xl leading-snug text-vinho">A meditação de hoje</h2>
              <p className="mt-1 text-xl font-semibold leading-snug text-ocre">
                {ex.titulo.includes(": ") ? ex.titulo.split(": ").slice(1).join(": ") : ex.titulo}
              </p>
              {ex.aviso_meditacao && (
                <p className="mt-4 rounded-2xl bg-marfim2 px-4 py-3 text-base font-semibold text-oliva">
                  {ex.aviso_meditacao}
                </p>
              )}
              <ListaPassos itens={ex.itens_meditacao} icones={ex.icones_meditacao} />
            </div>
          )}
          {ex.video_url && (
            <div className="mt-6">
              {ex.video_url.includes("youtube") ||
              ex.video_url.includes("youtu.be") ||
              ex.video_url.includes("drive.google.com") ? (
                <iframe
                  src={ex.video_url}
                  title={ex.titulo}
                  className="aspect-video w-full rounded-2xl"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video src={ex.video_url} controls className="w-full rounded-2xl" />
              )}
            </div>
          )}
          {ex.audio_url && (
            <div className="mt-6">
              <AudioPlayer src={ex.audio_url} />
            </div>
          )}
          {ex.audio_no_topo && !ex.audio_url && (
            <p className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-ocre px-5 py-2 text-base font-bold text-white">
              <span aria-hidden>▶</span> Em breve, áudio da meditação
            </p>
          )}
          {!ex.audio_no_topo &&
            !ex.video_url &&
            !ex.audio_url &&
            (ex.midia_pendente || ex.tipo === "meditacao") && (
              <p className="mt-6 rounded-2xl border border-dashed border-dourado p-5 text-center text-base text-muted-foreground">
                {ex.midia_pendente ?? "O vídeo da meditação será colocado aqui."}
              </p>
            )}
          {ex.desafio_bolinha && (
            <DesafioBolinha
              id={ex.id}
              titulo={ex.desafio_bolinha.titulo}
              texto={ex.desafio_bolinha.texto}
            />
          )}
          <div className="mt-6 rounded-2xl border border-dourado bg-marfim2 p-5">
            <div className="flex items-center justify-center gap-3">
              <img
                src={ex.icone_mente_viajou ?? "/icones/app/mente-viajou.png"}
                alt=""
                className={`${ex.icone_mente_viajou ? "h-36 w-36" : "h-32 w-32"} shrink-0 rounded-full drop-shadow-sm`}
              />
              <p className="shrink-0 whitespace-pre-line text-xl font-bold leading-tight text-vinho">
                {ex.titulo_mente_viajou ?? "A mente\nviajou?"}
              </p>
            </div>
            <TextoViagem texto={ex.mente_viajou} />
          </div>
          {ex.caixa_tela2 && (
            <div className="mt-6 rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-4 text-center">
              <p className="text-xl font-bold leading-tight text-vinho">{ex.caixa_tela2.titulo}</p>
              <p className="mt-2 whitespace-pre-line text-lg leading-snug">
                <TextoNegrito texto={ex.caixa_tela2.texto} />
              </p>
            </div>
          )}
          <button
            onClick={() => {
              if (ex.desafio_bolinha)
                setRespostas((r) => ({
                  ...r,
                  vezes_percebi: String(horariosPercebi(ex.id).length),
                }));
              setTela(3);
            }}
            className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
          >
            Fiz a prática, agora
            <br />
            vamos registrar
          </button>
          <PaginaAnterior onClick={voltarUma} />
        </section>
      )}

      {tela === 3 && ex.registro_vivo === "bambu" && (
        <section key="t3b" className="fade-in-up">
          <h1 className="font-serif text-3xl leading-snug text-vinho">Meu registro</h1>
          <RegistroBambu
            valores={respostas}
            mudar={(k, v) => setRespostas((r) => ({ ...r, [k]: v }))}
            voltar={() => setTela(2)}
            fim={
              <>
                {erro && <p className="mt-4 text-base text-destructive">{erro}</p>}
                <button
                  type="button"
                  onClick={() => void salvar()}
                  disabled={salvando}
                  className="mt-5 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60"
                >
                  Registrar e ver a pérola do dia
                </button>
              </>
            }
          />
        </section>
      )}

      {tela === 3 && !ex.registro_vivo && (
        <section key="t3" className="fade-in-up">
          <h1
            className={`font-serif text-3xl leading-snug text-vinho ${ex.centro_titulos ? "text-center font-semibold" : ""}`}
          >
            Meu registro
          </h1>
          <form
            className="mt-6 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              void salvar();
            }}
          >
            {ex.desafio_bolinha && (
              <div className="flex items-center gap-4 rounded-2xl border-2 border-ocre bg-[#FBF3E3] p-4 shadow-suave">
                <img
                  src="/icones/app/bolinha-percebi.png"
                  alt=""
                  className="h-20 w-20 shrink-0 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="text-base">Toquei na bolinha</p>
                  <p className="text-3xl leading-tight font-bold text-ocre">
                    {horariosPercebi(ex.id).length}{" "}
                    {horariosPercebi(ex.id).length === 1 ? "vez" : "vezes"}
                  </p>
                  <p className="text-sm text-oliva">Cada toque foi um momento de presença.</p>
                </div>
              </div>
            )}
            {ex.contadores && (
              <div className="rounded-2xl border-2 border-dourado bg-[#FFFDF6] p-5 text-center shadow-suave">
                <p className="text-lg font-semibold text-vinho">
                  {ex.contadores.itens.length === 1
                    ? "O meu contador de hoje"
                    : "Os meus contadores de hoje"}
                </p>
                <div
                  className={`mt-3 grid gap-3 ${ex.contadores.itens.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
                >
                  {ex.contadores.itens.map((it, i) => (
                    <div key={it.rotulo}>
                      <p className="whitespace-pre-line text-base leading-tight">{it.rotulo}</p>
                      <p
                        className={`mt-1 text-4xl font-bold ${i === 0 ? "text-vinho" : "text-verde"}`}
                      >
                        {vezesContador(ex.id, i)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {ex.perguntas.map((p, n) => {
              const [pergunta, ...ajuda] = p.texto.split("\n(");
              const icone = ex.icones_perguntas?.[p.id];
              // Ícone no meio, metade para fora do cartão, e pergunta centralizada (meditação dos cinco sentidos)
              const iconeTopo =
                !!icone && (!!p.icone_no_meio || (!!ex.centro_tela2 && !ex.registro_icone_lateral));
              return (
                <div
                  key={p.id}
                  className={`relative rounded-2xl bg-card p-5 shadow-suave ${p.icone_no_meio ? "!mt-[94px] pt-[87px]" : iconeTopo ? `${ex.semana >= 6 && n > 0 ? "!mt-[94px]" : "mt-24"} pt-[72px]` : icone ? (ex.semana >= 6 ? (n > 0 || ex.contadores ? "!mt-[70px]" : "mt-12") : "mt-10") : ""}`}
                >
                  {iconeTopo && (
                    <img
                      src={icone}
                      alt=""
                      className={`absolute left-1/2 -translate-x-1/2 rounded-full drop-shadow-sm ${p.icone_no_meio ? "-top-[55px] h-[133px] w-[133px]" : "-top-16 h-[123px] w-[123px]"}`}
                    />
                  )}
                  {icone && !iconeTopo && (
                    <img
                      src={icone}
                      alt=""
                      className={`absolute ${ex.semana >= 6 ? "-top-10 -left-[9px]" : "-top-8 -left-3"} rounded-full drop-shadow-sm ${ex.semana >= 4 ? "h-[106px] w-[106px]" : "h-24 w-24"}`}
                    />
                  )}
                  <p
                    className={`mb-4 whitespace-pre-line text-lg font-semibold leading-snug text-vinho ${iconeTopo ? "text-center" : icone ? `min-h-[48px] ${ex.semana >= 6 ? "pl-[90px]" : "pl-20"}` : ""}`}
                  >
                    {p.conforme ? (
                      <>
                        {pergunta?.split(p.conforme.troca)[0]}
                        <span className="font-bold break-words text-ocre">
                          {respostas[p.conforme.id] === "Outra"
                            ? ((respostas[`${p.conforme.id}_outro`] as string) ?? "").trim() ||
                              p.conforme.troca
                            : (p.conforme.textos[(respostas[p.conforme.id] as string) ?? ""] ??
                              p.conforme.troca)}
                        </span>
                        {pergunta?.split(p.conforme.troca)[1]}
                      </>
                    ) : p.destaque && pergunta?.endsWith(p.destaque) ? (
                      <>
                        {pergunta.slice(0, -p.destaque.length)}
                        <span className="font-bold text-oliva">{p.destaque}</span>
                      </>
                    ) : (
                      pergunta
                    )}
                    {ajuda.length > 0 && (
                      <span className="block text-base font-normal text-foreground">
                        ({ajuda.join("\n(")}
                      </span>
                    )}
                  </p>

                  {p.tipo === "radio" && p.opcoes && temIcones(p.opcoes) && (
                    <CartoesIcones
                      destaque={ex.semana >= 3}
                      opcoes={p.opcoes}
                      marcadas={respostas[p.id] ? [respostas[p.id] as string] : []}
                      alternar={(op) =>
                        setRespostas((r) => ({ ...r, [p.id]: r[p.id] === op ? "" : op }))
                      }
                    />
                  )}

                  {p.grupos?.map((g, gi) => (
                    // Mesma pergunta em dois momentos, no mesmo cartão (semana 6, quarta: antes e depois)
                    <div key={g.id} className={gi > 0 ? "mt-3 border-t border-dourado pt-4" : ""}>
                      <p className="mb-3 text-base font-semibold text-vinho">{g.rotulo}</p>
                      <div className="-mr-2 grid grid-cols-2 gap-x-1 pl-1.5 [&>label]:gap-2">
                        {p.opcoes?.map((op) => (
                          <label
                            key={op}
                            className="mb-3 flex items-center gap-3 text-base text-balance"
                          >
                            <input
                              type="radio"
                              name={g.id}
                              value={op}
                              checked={respostas[g.id] === op}
                              onChange={() => setRespostas((r) => ({ ...r, [g.id]: op }))}
                              className="h-4 w-4 shrink-0 accent-[var(--vinho)]"
                            />
                            {op}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  {p.tipo === "radio" && !p.grupos && !temIcones(p.opcoes ?? []) && (
                    <div
                      className={`${
                        !p.uma_coluna && (iconeTopo || ex.centro_titulos || ex.duas_colunas)
                          ? "grid grid-cols-2 gap-x-3"
                          : ""
                      } ${ex.semana >= 6 ? "-mr-2 pl-1.5 [&>label]:gap-2 !gap-x-1" : ""}`}
                    >
                      {p.opcoes?.map((op) => (
                        <label
                          key={op}
                          className="mb-3 flex items-center gap-3 text-base text-balance"
                        >
                          <input
                            type="radio"
                            name={p.id}
                            value={op}
                            checked={respostas[p.id] === op}
                            onChange={() => setRespostas((r) => ({ ...r, [p.id]: op }))}
                            className="h-4 w-4 shrink-0 accent-[var(--vinho)]"
                          />
                          {op}
                        </label>
                      ))}
                    </div>
                  )}

                  {p.tipo === "checkbox" && p.opcoes && temIcones(p.opcoes) && (
                    <CartoesIcones
                      destaque={ex.semana >= 3}
                      opcoes={p.opcoes}
                      marcadas={(respostas[p.id] as string[]) ?? []}
                      alternar={(op) =>
                        setRespostas((r) => {
                          const atual = (r[p.id] as string[]) ?? [];
                          return {
                            ...r,
                            [p.id]: atual.includes(op)
                              ? atual.filter((v) => v !== op)
                              : [...atual, op],
                          };
                        })
                      }
                    />
                  )}

                  {p.tipo === "checkbox" && !(p.opcoes && temIcones(p.opcoes)) && p.opcoes && (
                    // Opções curtas em duas colunas, lidas de cima para baixo (como nos arquivos
                    // de Silvana); opções longas continuam uma embaixo da outra.
                    <div
                      className={`${
                        p.opcoes.every((o) => o.length <= 18)
                          ? "grid grid-flow-col grid-cols-2 gap-x-3"
                          : ""
                      } ${ex.semana >= 6 ? "-mr-2 pl-1.5 [&>label]:gap-2 !gap-x-1" : ""}`}
                      style={
                        p.opcoes.every((o) => o.length <= 18)
                          ? { gridTemplateRows: `repeat(${Math.ceil(p.opcoes.length / 2)}, auto)` }
                          : undefined
                      }
                    >
                      {p.opcoes.map((op) => {
                        const atual = (respostas[p.id] as string[]) ?? [];
                        return (
                          <label key={op} className="mb-3 flex items-center gap-3 text-base">
                            <input
                              type="checkbox"
                              checked={atual.includes(op)}
                              onChange={() =>
                                setRespostas((r) => ({
                                  ...r,
                                  [p.id]: atual.includes(op)
                                    ? atual.filter((v) => v !== op)
                                    : [...atual, op],
                                }))
                              }
                              className="h-4 w-4 accent-[var(--vinho)]"
                            />
                            {op}
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {(p.tipo === "checkbox" || p.tipo === "radio") &&
                    (() => {
                      const op = opcaoComCampo(p.opcoes);
                      if (!op) return null;
                      const campo = campoDoOutro(op, p.texto);
                      return (
                        <div className="mt-3">
                          <p
                            className={`mb-1 whitespace-pre-line text-base font-semibold text-vinho ${ex.semana >= 6 ? "pl-1.5" : ""}`}
                          >
                            {campo.pergunta}
                          </p>
                          <CaixaQueCresce
                            maxLength={120}
                            placeholder={campo.dica}
                            value={(respostas[`${p.id}_outro`] as string) ?? ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              setRespostas((r) => {
                                if (p.tipo === "radio")
                                  return {
                                    ...r,
                                    [`${p.id}_outro`]: v,
                                    ...(v.trim() ? { [p.id]: op } : {}),
                                  };
                                const atual = (r[p.id] as string[]) ?? [];
                                return {
                                  ...r,
                                  [`${p.id}_outro`]: v,
                                  [p.id]: v.trim() && !atual.includes(op) ? [...atual, op] : atual,
                                };
                              });
                            }}
                            className="w-full rounded-xl border border-input bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
                          />
                        </div>
                      );
                    })()}

                  {p.campo_extra && (
                    <div className="mt-3">
                      <p className="mb-1 text-base leading-snug font-semibold text-vinho">
                        {p.campo_extra}
                      </p>
                      <CaixaQueCresce
                        maxLength={300}
                        placeholder="Escreva aqui"
                        value={(respostas[`${p.id}_extra`] as string) ?? ""}
                        onChange={(e) => {
                          const v = e.target.value;
                          setRespostas((r) => ({ ...r, [`${p.id}_extra`]: v }));
                        }}
                        className="w-full rounded-xl border border-input bg-white px-4 py-2.5 text-lg outline-none focus:border-dourado"
                      />
                    </div>
                  )}

                  {p.tipo === "texto" && (
                    <textarea
                      rows={2}
                      maxLength={1000}
                      value={(respostas[p.id] as string) ?? ""}
                      onChange={(e) => setRespostas((r) => ({ ...r, [p.id]: e.target.value }))}
                      className="w-full rounded-xl border border-input bg-white px-4 py-3 text-lg outline-none focus:border-dourado"
                    />
                  )}
                </div>
              );
            })}

            {erro && <p className="text-base text-destructive">{erro}</p>}

            <button
              type="submit"
              disabled={salvando}
              className="w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60"
            >
              {"Registrar e ver a pérola do dia"}
            </button>
          </form>
          <PaginaAnterior onClick={() => setTela(2)} />
        </section>
      )}

      {tela === 4 && (
        <section key="t4" className="fade-in-up pt-6 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-verde text-white">
            <Check size={28} />
          </div>
          {/* Página final reorganizada (Silvana, 12/12): Parabéns, Pérola como joia, Gratidão e Quer fazer mais uma vez? */}
          <h1 className="font-serif text-[32px] leading-tight font-bold text-vinho">
            Parabéns, você fez
            <br />o exercício!
          </h1>
          {ex.perola && (
            <div className="relative mt-[92px] rounded-3xl border border-dourado bg-[#FFFDF9] px-6 pt-[98px] pb-6">
              {/* Recorte redondo no quadro: o friso dourado acompanha o recorte e a concha fica solta no campo bege (Silvana, 13/12) */}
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
                “{ex.perola}”
              </p>
              <Raminho />
              <p className="mt-3 text-sm font-semibold text-ocre">Silvana Milet</p>
            </div>
          )}
          {/* Logo depois do registro, antes de "Quer fazer mais uma vez?" (Silvana, 01/01) */}
          {ex.convite_encontro && <Preparo texto={ex.convite_encontro} />}
          <Enfeite />
          <div className="rounded-2xl bg-card p-5 text-center shadow-suave">
            <p className="mb-1 text-lg font-semibold leading-snug text-vinho">Gratidão do dia</p>
            <p className="mb-4 text-base leading-snug text-muted-foreground">{ex.gratidao}</p>
            <textarea
              rows={ex.gratidao_linhas ?? 3}
              maxLength={1000}
              value={gratidao}
              onChange={(e) => setGratidao(e.target.value)}
              className="w-full rounded-xl border border-input bg-white px-4 py-3 text-lg outline-none focus:border-dourado"
            />
          </div>
          <BotaoOpiniao id={ex.id} oque="este exercício" />
          {/* Aparece sempre (Silvana, 12/12): convida quem fez pela primeira vez e registra quem repetiu */}
          <CartaoFizDeNovoFinal
            titulo={ex.fiz_de_novo?.titulo}
            texto={ex.fiz_de_novo?.texto}
            vezes={Math.max(vezes, 1)}
            registrado={registrouDeNovo}
            registrar={() => {
              setRegistrouDeNovo(true);
              setVezes(somarVez(ex.id));
              void supabase.auth.getUser().then(({ data }) => {
                if (data.user)
                  void supabase.from("registros").insert({
                    usuario_id: data.user.id,
                    exercicio_id: ex.id,
                    respostas: { repeticao: "Registrou de novo" },
                  });
              });
            }}
          />
          <button
            onClick={() => {
              guardarGratidao(ex.id, gratidao);
              if (gratidao.trim())
                void supabase.auth.getUser().then(({ data }) => {
                  if (data.user)
                    void supabase.from("registros").insert({
                      usuario_id: data.user.id,
                      exercicio_id: ex.id,
                      respostas: { gratidao: gratidao.trim() },
                    });
                });
              void navigate({ to: "/inicio" });
            }}
            className="mt-8 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-secondary-foreground transition active:scale-[0.98]"
          >
            Concluir e voltar para o início
          </button>
        </section>
      )}
    </main>
  );
}

function ListaPassos({
  itens,
  icones,
  semi,
  respiro,
  anotar,
  iconeGrande,
  canto,
  folga,
  blocos,
}: {
  itens: string[];
  /** Partes vivas dentro do cartão: a linha "[nome]" mostra blocos["[nome]"] */
  blocos?: Record<string, ReactNode>;
  /** Ícone mais para fora do cartão e mais espaço antes do texto (PowerPoint de Silvana, 23/12, semana 6) */
  folga?: boolean;
  /** Ícone no canto de cima do cartão, chamada ao lado e texto embaixo (PowerPoint de Silvana, 21/12) */
  canto?: boolean;
  /** Ícones 20% maiores (como na semana 4) */
  iconeGrande?: boolean;
  icones?: string[] | undefined;
  semi?: boolean;
  /** Campos para anotar embaixo de alguns passos (índice → linhas); não são salvos */
  anotar?: Record<number, number> | undefined;
  /** Padrão da semana 4: chamada em maiúsculas e vinho, espaço entre as bolinhas */
  respiro?: boolean;
}) {
  if (canto)
    return (
      <ul className="mt-8 space-y-6">
        {itens.map((item, i) => {
          if (item.startsWith("[quadro]")) {
            const [titulo = "", ...linhas] = item.slice(8).split("\n");
            return (
              <li
                key={i}
                className="rounded-2xl border border-dourado bg-card px-5 py-4 text-center text-[16.5px] leading-[1.45]"
              >
                <p className="text-[19px] font-bold tracking-wide">
                  <TextoNegrito texto={titulo} />
                </p>
                {linhas.map((l) => (
                  <p key={l} className="mt-1.5 text-pretty">
                    <TextoNegrito texto={l} />
                  </p>
                ))}
              </li>
            );
          }
          const [antes = "", caixa] = item.split("\n[caixa]\n");
          const [primeira = "", ...resto] = antes.split("\n");
          const m = primeira.match(/^\*\*(\^?)(.+)\*\*$/);
          const chamada = m ? m[2] : "";
          return (
            <li key={i} className={`relative ${folga ? "pt-[30px]" : "pt-4"}`}>
              {icones?.[i] && (
                <img
                  src={icones[i]}
                  alt=""
                  loading="lazy"
                  className="absolute left-0 top-0 z-10 h-[112px] w-[112px] rounded-full drop-shadow-sm"
                />
              )}
              <div className="ml-[16px] rounded-2xl border border-[#C6B3A2] bg-card pb-4 pl-4 pr-4 pt-0">
                <div
                  className={`flex items-center pl-[100px] ${folga ? "min-h-[96px] pb-[14px]" : "min-h-[100px] pt-2"}`}
                >
                  <span
                    className={`text-[19px] font-bold leading-tight text-vinho ${m && !m[1] ? "uppercase tracking-wide" : ""}`}
                  >
                    {chamada?.split("|").map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="text-[16.5px] leading-[1.4]">
                  {(m ? resto : item.split("\n")).map((linha, j) =>
                    blocos?.[linha] ? (
                      <div key={j}>{blocos[linha]}</div>
                    ) : linha === "[espaco]" ? (
                      <span key={j} className="block h-3" />
                    ) : linha.startsWith("• ") ? (
                      <span
                        key={j}
                        className={`flex gap-2 ${j > 0 ? (folga && !(m ? resto : item.split("\n"))[j - 1]?.startsWith("• ") ? "mt-[16px]" : "mt-[12px]") : ""}`}
                      >
                        <span aria-hidden="true">•</span>
                        <span>
                          <TextoNegrito texto={linha.slice(2)} />
                        </span>
                      </span>
                    ) : linha === "↓" ? (
                      <span
                        key={j}
                        className="my-0.5 block pl-[12px] text-[26px] leading-none font-bold"
                      >
                        ↓
                      </span>
                    ) : (
                      <span
                        key={j}
                        className={`block pl-[14px] ${folga && linha.startsWith("**") && (m ? resto : item.split("\n"))[j - 1]?.startsWith("**v:") ? "mt-[7px]" : ""}`}
                      >
                        <TextoNegrito texto={linha} />
                      </span>
                    ),
                  )}
                  {caixa && (
                    <span className="mt-4 block space-y-2.5 rounded-2xl border border-[#E8C9B0] bg-[#FEF2E9] px-3.5 py-3.5">
                      {caixa.split("\n").map((l) => (
                        <span key={l} className="flex gap-2">
                          <span aria-hidden="true">•</span>
                          <span>
                            <TextoNegrito texto={l.replace(/^• /, "")} />
                          </span>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    );
  return (
    <ul className="mt-6 space-y-3">
      {itens.map((item, i) =>
        icones?.[i] ? (
          <PassoComIcone key={i} icone={icones[i]} grande={respiro || iconeGrande}>
            {respiro ? <TextoPasso texto={item} /> : <TextoNegrito texto={item} semi={semi} />}
            {anotar?.[i] && (
              <textarea
                rows={anotar[i]}
                aria-label="Anote aqui"
                placeholder="Anote aqui, uma em cada linha"
                className="mt-2 w-full resize-none rounded-xl border border-[#C6B3A2] bg-white px-3 py-2 text-base leading-snug placeholder:text-muted-foreground"
              />
            )}
          </PassoComIcone>
        ) : (
          <li
            key={i}
            className="flex items-center gap-3 rounded-2xl border border-[#C6B3A2] bg-card px-4 py-3"
          >
            <Circle size={18} className="shrink-0 text-dourado" />
            <span className="w-full text-lg leading-snug whitespace-pre-line">
              {respiro ? <TextoPasso texto={item} /> : <TextoNegrito texto={item} semi={semi} />}
            </span>
          </li>
        ),
      )}
    </ul>
  );
}

/** Semana 6: a resposta nova escrita na quinta (A pausa antes da resposta) */
const PAUSA = "a1b2c3d4-0000-4000-8000-000000000601";
const CHAVE_RESPOSTA = "prosperando:resposta-nova";

function Par({
  antes,
  depois,
  nomes,
}: {
  antes: string;
  depois: string;
  nomes?: [string, string];
}) {
  return (
    <span className="block rounded-2xl border border-[#E2D4C0] bg-[#FDFAF4] px-3.5 py-3">
      {nomes && <span className="block text-[15px] text-oliva">{nomes[0]}</span>}
      <span className="block font-bold text-ocre">{antes}</span>
      <span aria-hidden="true" className="block leading-tight font-bold text-oliva">
        ↓
      </span>
      {nomes && <span className="block text-[15px] text-oliva">{nomes[1]}</span>}
      <span className="block font-bold text-[#2F5D4A]">{depois}</span>
    </span>
  );
}

/** Sexta da Semana 6: as frases do gatilho e as respostas novas; primeiro a que a pessoa escreveu */
function RespostasNovas() {
  const [minha] = useState(() => {
    try {
      return localStorage.getItem(CHAVE_RESPOSTA) ?? "";
    } catch {
      return "";
    }
  });
  return (
    <span className="mt-3 block space-y-2.5">
      {minha && (
        <span className="block rounded-2xl border-2 border-verde bg-[#E3EFE6] px-3.5 py-3">
          <span className="block text-[15px]">A resposta nova que você criou:</span>
          <span className="block font-bold break-words text-[#2F5D4A]">{minha}</span>
        </span>
      )}
      <Par antes="Achei caro!" depois="Entendo. Posso lhe contar como ele é feito?" />
      <Par
        antes="Faz mais barato?"
        depois="Este é um valor que acho justo para o meu trabalho e para você."
      />
      <Par
        antes="A vizinha vende por menos!"
        depois="Entendo. O meu trabalho tem o meu jeito e o meu cuidado."
      />
    </span>
  );
}

/** Sexta da Semana 7: a árvore rígida e o bambu, lado a lado com as crenças */
function ParesCrencas() {
  const nomes: [string, string] = ["A árvore rígida diz:", "O bambu responde:"];
  return (
    <span className="mt-3 block space-y-2.5">
      <Par nomes={nomes} antes="Isso não é para mim!" depois="Isso também é para mim." />
      <Par
        nomes={nomes}
        antes="Na minha idade, não aprendo mais!"
        depois="Sempre é tempo de aprender."
      />
    </span>
  );
}

/** Cuide de você (semana 6 em diante), acima dos passos separados em partes */
function Preparo({ texto }: { texto: string }) {
  return (
    <p className="mt-6 rounded-2xl border border-dourado bg-[#EDE5D8] px-4 py-3 text-center text-[16.5px] leading-[1.45] whitespace-pre-line [&_.font-bold]:text-lg">
      <TextoNegrito texto={texto} />
    </p>
  );
}

/** Orientação aberta antes da prática (Semana 7, segunda) */
function Orientacao({
  o,
  voltar,
}: {
  o: NonNullable<PraticaProsperando["orientacoes_tela2"]>["itens"][number];
  voltar: () => void;
}) {
  return (
    <>
      <div className={`relative ${o.icone ? "mt-2 pt-9" : "mt-2"}`}>
        {o.icone && (
          <img
            src={o.icone}
            alt=""
            className="absolute -left-1 top-0 z-10 h-[158px] w-[158px] rounded-full drop-shadow-sm"
          />
        )}
        <div
          className={`rounded-3xl border border-dourado px-5 pb-6 text-center text-[16.5px] leading-[1.45] ${o.fundo === "pessego" ? "bg-[#FEF2E9] pt-5" : "bg-card"}`}
        >
          <h1
            className={`whitespace-pre-line text-[19px] leading-tight font-bold text-vinho ${o.icone ? "flex min-h-[128px] items-center justify-center pl-[136px]" : ""}`}
          >
            {o.titulo_quebra ?? o.titulo}
          </h1>
          <div className="mt-2 space-y-3.5">
            {o.blocos.map((b) => {
              const quadro = b.startsWith("[quadro]");
              return (
                <p
                  key={b}
                  className={`whitespace-pre-line text-pretty ${quadro ? "rounded-2xl border border-[#C6B3A2] bg-white px-4 py-3.5" : ""}`}
                >
                  <TextoNegrito texto={quadro ? b.slice(8) : b} />
                </p>
              );
            })}
          </div>
        </div>
      </div>
      {o.rodape && (
        <div className="mt-5 space-y-3 rounded-3xl bg-[#EDE5D8] px-5 py-4 text-center text-[16.5px] leading-[1.45]">
          {o.rodape.split("\n\n").map((r) => (
            <p key={r} className="whitespace-pre-line text-pretty">
              <TextoNegrito texto={r} />
            </p>
          ))}
        </div>
      )}
      <button
        onClick={voltar}
        className="mt-6 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
      >
        Voltar para a meditação
      </button>
    </>
  );
}

/** "Hoje, o convite é:" em negrito; o resto em letra normal, na linha de baixo. */
function ConviteNegrito({ texto }: { texto: string }) {
  const i = texto.indexOf(": ");
  if (i === -1) return <>{texto}</>;
  return (
    <>
      <span className="block font-bold">{texto.slice(0, i + 1)}</span>
      <TextoNegrito texto={texto.slice(i + 2)} />
    </>
  );
}

/** Pequeno enfeite dourado entre as partes da página final. */
function Enfeite() {
  return (
    <p aria-hidden="true" className="my-7 text-sm tracking-[0.6em] text-dourado">
      ✦ ✦ ✦
    </p>
  );
}

/** Ciclo em balões ligados por setas (ex.: o ciclo dos erros, semana 4) */
function CicloTela2({
  titulo,
  etapas,
  saida,
}: {
  titulo: string;
  etapas: string[];
  saida?: string | undefined;
}) {
  return (
    <section className="mt-4 rounded-2xl border border-[#C6B3A2] bg-card px-4 py-5 text-center">
      <p className="text-lg leading-snug font-bold text-vinho">{titulo}</p>
      <div className="mt-4 flex flex-col items-center gap-1 text-base font-semibold">
        {etapas.map((e, i) => (
          <span key={e} className="flex flex-col items-center gap-1">
            {i > 0 && <span className="leading-none text-ocre">↓</span>}
            <span className="min-w-[230px] rounded-full bg-[#F6E9E4] px-4 py-2 text-vinho">
              {e}
            </span>
          </span>
        ))}
        <span className="text-xl leading-none text-ocre">↻</span>
      </div>
      {saida && (
        <p className="mt-4 whitespace-pre-line rounded-2xl bg-[#F3F5EA] px-4 py-3 text-lg leading-snug text-[#556339]">
          <TextoNegrito texto={saida} />
        </p>
      )}
    </section>
  );
}
