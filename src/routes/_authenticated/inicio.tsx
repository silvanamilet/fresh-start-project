import { PaginaAnterior } from "@/components/PaginaAnterior";
import { Raminho } from "@/components/Raminho";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Headphones,
  Sparkles,
  Smile,
  Check,
  ChevronDown,
  Lock,
  LogOut,
} from "lucide-react";
import { TextoNegrito } from "@/components/TextoNegrito";
import { abrirNaFrase, marcarAberturaVista } from "@/lib/abertura-semana";
import { vezesFeitas } from "@/components/AvaliacaoPiloto";
import { supabase } from "@/integrations/supabase/client";
import {
  SEMANAS_PROSPERANDO,
  PRATICAS_TESTE,
  emModoTeste,
  concluidasNoCelular,
  praticaLiberada,
  temAcessoRevisao,
  dataDaPratica,
  hojeNoBrasil,
  type SemanaProsperando,
  type TarefaProsperando,
  nomeCurto,
} from "@/lib/conteudo-prosperando";

export const Route = createFileRoute("/_authenticated/inicio")({
  head: () => ({
    meta: [
      { title: "Minha semana | Prosperando de Dentro para Fora" },
      {
        name: "description",
        content:
          "As práticas diárias de presença da sua semana no Prosperando de Dentro para Fora.",
      },
      { property: "og:title", content: "Minha semana | Prosperando de Dentro para Fora" },
      { property: "og:description", content: "Suas práticas diárias de presença." },
    ],
  }),
  component: Inicio,
});

function iconeTipo(tipo: string) {
  if (tipo === "meditacao") return <Headphones size={18} />;
  if (tipo === "video") return <BookOpen size={18} />;
  if (tipo === "ludica") return <Smile size={18} />;
  return <Sparkles size={18} />;
}

const TOTAL_SEMANAS = 14;

function saudacao() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia";
  if (h < 18) return "Boa tarde";
  return "Boa noite";
}

function Inicio() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [ehTerapeuta, setEhTerapeuta] = useState(false);
  const [concluidos, setConcluidos] = useState<Set<string>>(new Set());
  const [carregando, setCarregando] = useState(true);
  // A semana escolhida fica guardada enquanto o app está aberto,
  // para não voltar para a semana atual ao sair de uma prática.
  const [semanaEscolhida, setSemanaEscolhidaEstado] = useState<number | null>(() => {
    try {
      const v = sessionStorage.getItem("prosperando:semana");
      return v ? Number(v) : null;
    } catch {
      return null;
    }
  });
  // Semana com abertura em duas páginas: antes do Continuar, só a abertura aparece (Silvana, 02/01)
  const [aberturas, setAberturas] = useState<Record<number, boolean>>({});
  const abrirSemana = (n: number, v: boolean) => setAberturas((a) => ({ ...a, [n]: v }));
  const setSemanaEscolhida = (n: number) => {
    abrirSemana(n, false);
    setSemanaEscolhidaEstado(n);
    try {
      sessionStorage.setItem("prosperando:semana", String(n));
    } catch {
      /* sem armazenamento */
    }
  };

  useEffect(() => {
    void (async () => {
      const { data: auth } = await supabase.auth.getUser();
      const uid = auth.user?.id;
      if (!uid) return;

      const [{ data: perfil }, { data: regs }, { data: papel }] = await Promise.all([
        supabase.from("usuarios").select("nome").eq("id", uid).maybeSingle(),
        supabase.from("registros").select("exercicio_id").eq("usuario_id", uid),
        supabase
          .from("papeis_usuario")
          .select("role")
          .eq("user_id", uid)
          .eq("role", "terapeuta")
          .maybeSingle(),
      ]);

      const meta = auth.user?.user_metadata as { nome?: string; full_name?: string } | undefined;
      const nomeFallback = meta?.nome ?? meta?.full_name ?? auth.user?.email?.split("@")[0] ?? "";
      setNome(perfil?.nome?.trim() || nomeFallback);
      setEhTerapeuta(!!papel || temAcessoRevisao(auth.user?.email));
      setConcluidos(
        new Set([...(regs ?? []).map((r) => r.exercicio_id), ...concluidasNoCelular()]),
      );
      setCarregando(false);
    })();
  }, []);

  const sair = async () => {
    await supabase.auth.signOut();
    void navigate({ to: "/", replace: true });
  };

  // Todas começam juntas, na data de início do curso. A terapeuta e quem revisa veem tudo.
  const liberada = (p: { semana: number; dia: number }) =>
    ehTerapeuta || emModoTeste() || praticaLiberada(p);

  // "Hoje" = o último dia já liberado.
  const todas = SEMANAS_PROSPERANDO.flatMap((s) => s.praticas);
  // "Hoje" segue o calendário do curso (no modo de teste, antes do início, é o dia 1).
  const hoje = [...todas].reverse().find((p) => praticaLiberada(p)) ?? todas[0]!;
  const dataDeHoje = hojeNoBrasil();
  const semanaAtual = hoje.semana;
  const numeroSemana = semanaEscolhida ?? semanaAtual;
  const semana: SemanaProsperando =
    SEMANAS_PROSPERANDO.find((s) => s.numero === numeroSemana) ?? SEMANAS_PROSPERANDO[0]!;
  const abertura =
    !semana.cartao_compacto?.continuar ||
    (aberturas[numeroSemana] ?? abrirNaFrase(numeroSemana, dataDeHoje));
  const tarefas = [semana.tarefa, semana.tarefa_maestria].filter(
    (t): t is TarefaProsperando => !!t,
  );

  // Depois que a pessoa já viu a abertura da semana, a página abre na frase da semana
  // (ideia de Silvana, 24/12). Na segunda, a primeira vez abre no início, para relembrar o convite.
  const fraseRef = useRef<HTMLDivElement>(null);
  const semanaDaPagina = useRef(numeroSemana);
  const [abriuNaFrase, setAbriuNaFrase] = useState(false);
  useEffect(() => {
    if (carregando) return;
    if (abrirNaFrase(semanaDaPagina.current, dataDeHoje)) setAbriuNaFrase(true);
    else window.scrollTo({ top: 0 });
  }, [carregando, dataDeHoje]);
  useEffect(() => {
    if (!abriuNaFrase) return;
    // As imagens de cima podem carregar depois: acerta a posição até a pessoa tocar na tela.
    const ir = () => {
      const el = fraseRef.current;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 12 });
    };
    ir();
    const relogio = setInterval(ir, 120);
    const parar = () => clearInterval(relogio);
    const fim = setTimeout(parar, 2500);
    const gestos = ["touchstart", "wheel", "keydown", "mousedown"] as const;
    gestos.forEach((g) => window.addEventListener(g, parar, { passive: true }));
    return () => {
      parar();
      clearTimeout(fim);
      gestos.forEach((g) => window.removeEventListener(g, parar));
    };
  }, [abriuNaFrase]);
  // Aplicativo que ficou aberto de um dia para o outro: recarrega ao voltar, para abrir no lugar certo.
  useEffect(() => {
    const voltou = () => {
      if (document.visibilityState === "visible" && hojeNoBrasil() !== dataDeHoje)
        window.location.reload();
    };
    document.addEventListener("visibilitychange", voltou);
    return () => document.removeEventListener("visibilitychange", voltou);
  }, [dataDeHoje]);
  // A abertura conta como vista quando a pessoa chega até a frase da semana.
  useEffect(() => {
    const el = fraseRef.current;
    if (carregando || !el) return;
    const olho = new IntersectionObserver((v) => {
      if (v.some((e) => e.isIntersecting)) marcarAberturaVista(numeroSemana, dataDeHoje);
    });
    olho.observe(el);
    return () => olho.disconnect();
  }, [carregando, numeroSemana, dataDeHoje, abertura]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <header className="fade-in-up">
        <img
          src="/imagens/semana/logo-maestria-completo.png"
          alt="Maestria Corpo e Mente"
          className="h-[100px] w-auto"
        />
        <p className="mt-3 text-[13px] text-oliva">Projeto</p>
        <p className="text-[21px] leading-tight font-semibold text-vinho">
          Prosperando de
          <br />
          Dentro para Fora
        </p>
        <p className="mt-4 text-[15px]">{saudacao()},</p>
        <h1 className="text-2xl font-semibold text-ocre">
          {nome ? `${nomeCurto(nome)}!` : "boas-vindas!"}
        </h1>
      </header>

      <section className="mt-4">
        <p className="text-[11px] font-bold tracking-wider text-oliva uppercase">
          Meu caminho · Semana {numeroSemana} de {TOTAL_SEMANAS}
        </p>
        <div className="mt-2 flex flex-wrap gap-[7px]">
          {Array.from({ length: TOTAL_SEMANAS }, (_, i) => {
            const n = i + 1;
            const temConteudo = SEMANAS_PROSPERANDO.some((s) => s.numero === n);
            const pode =
              temConteudo &&
              SEMANAS_PROSPERANDO.some(
                (s) => s.numero === n && s.praticas.some((p) => liberada(p)),
              );
            const atual = n === numeroSemana;
            return (
              <button
                key={n}
                type="button"
                disabled={!pode}
                onClick={() => setSemanaEscolhida(n)}
                aria-label={`Semana ${n}`}
                className={`h-4 w-4 rounded-full border ${
                  atual
                    ? "border-ocre bg-ocre"
                    : pode
                      ? "border-dourado bg-dourado/40"
                      : "border-dourado/60 bg-transparent"
                }`}
              />
            );
          })}
        </div>
      </section>

      {carregando ? (
        <div className="mt-6 h-48 rounded-3xl bg-white/60" />
      ) : (
        <>
          <ConviteDaSemana texto={semana.convite} numero={semana.numero} />

          {semana.cartao_compacto ? (
            <CartaoCompacto
              key={semana.numero}
              semana={semana}
              aberta={abertura}
              abrir={(v) => abrirSemana(numeroSemana, v)}
            />
          ) : (
            <section className="fade-in-up mt-4 rounded-3xl border border-[#C6B3A2] bg-card px-5 py-6 text-center shadow-suave">
              <h2 className="text-xl leading-snug font-semibold text-vinho">{semana.titulo}</h2>
              {semana.imagem_cartao && (
                <>
                  <img
                    src={semana.imagem_cartao}
                    alt=""
                    className="mt-4 w-full rounded-2xl object-cover"
                  />
                  {semana.legendas_cartao && (
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {semana.legendas_cartao.map((l) =>
                        l.tom ? (
                          // Quadrinho com tracinho sob o título (Silvana, 15/12): os dois títulos na mesma altura
                          <div
                            key={l.titulo}
                            className={`rounded-2xl border px-2 pt-3 pb-3.5 text-[15px] leading-snug ${
                              l.tom === "verde"
                                ? "border-[#8A9A5B] bg-[#F3F5EA]"
                                : "border-dourado bg-[#FBF7F0]"
                            }`}
                          >
                            <p
                              className={`flex min-h-[44px] items-center justify-center whitespace-pre-line font-bold ${
                                l.tom === "verde" ? "text-[#556339]" : "text-vinho"
                              }`}
                            >
                              {l.titulo}
                            </p>
                            <div
                              className={`mx-auto mt-2 mb-2.5 h-0.5 w-10 rounded ${
                                l.tom === "verde" ? "bg-[#8A9A5B]" : "bg-dourado"
                              }`}
                            />
                            {l.legenda.split("\n\n").map((item, k) => (
                              <p
                                key={item}
                                className={`whitespace-pre-line text-foreground ${k > 0 ? "mt-2" : ""}`}
                              >
                                {item}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <div
                            key={l.titulo}
                            className="flex min-h-[56px] flex-col justify-center rounded-2xl border border-[#C6B3A2] bg-[#FBF7F0] px-2 py-2.5 text-[15px] leading-snug"
                          >
                            <p className="whitespace-pre-line font-semibold text-vinho">
                              {l.titulo}
                            </p>
                            {l.legenda.startsWith("• ") ? (
                              // Lista com bolinha (pedido de Silvana, 12/12): bloco centralizado, itens alinhados à esquerda
                              // Com linha em branco entre os itens (semana 4): cada item pode ter mais de uma
                              // linha e ganha um pequeno espaço antes do próximo (arquivo de Silvana, 14/12)
                              <ul className="mx-auto mt-0.5 inline-block text-left text-foreground">
                                {(l.legenda.includes("\n\n")
                                  ? l.legenda.split("\n\n")
                                  : l.legenda.split("\n")
                                ).map((item, k) => (
                                  <li
                                    key={item}
                                    className={`flex items-baseline gap-1.5 ${k > 0 && l.legenda.includes("\n\n") ? "mt-1.5" : ""}`}
                                  >
                                    <span>•</span>
                                    <span className="whitespace-pre-line">
                                      {item.replace(/^•\s*/, "")}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              // Sem bolinha: itens centralizados, com um pequeno espaço entre eles
                              <div className="mt-0.5 text-foreground">
                                {l.legenda.split("\n\n").map((item, k) => (
                                  <p
                                    key={item}
                                    className={`whitespace-pre-line ${k > 0 ? "mt-1.5" : ""}`}
                                  >
                                    {item}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </>
              )}
              {semana.cartao_texto.split("\n\n").map((par, i) => (
                <p key={i} className="mt-4 whitespace-pre-line text-lg leading-relaxed">
                  <TextoNegrito texto={semana.cartao_quebras ? par : par.replace(/\n/g, " ")} />
                </p>
              ))}
              {semana.cartao_lista && (
                <ul className="mx-auto mt-3 inline-block text-left text-lg leading-relaxed">
                  {semana.cartao_lista.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-ocre">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {semana.mentes && <CarrosQuemConduz />}
              {semana.cartao_fechamento && (
                <p className="mt-5 whitespace-pre-line text-lg leading-relaxed">
                  <TextoNegrito
                    texto={
                      semana.cartao_quebras && semana.numero >= 5
                        ? semana.cartao_fechamento
                        : semana.cartao_fechamento.replace(/\n/g, " ")
                    }
                  />
                </p>
              )}
            </section>
          )}

          {abertura && (
            <>
              <div ref={fraseRef}>
                {abriuNaFrase && numeroSemana === semanaDaPagina.current && (
                  <button
                    type="button"
                    onClick={() => {
                      setAbriuNaFrase(false);
                      if (semana.cartao_compacto?.continuar) abrirSemana(numeroSemana, false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="mt-6 w-full rounded-full border-2 border-verde bg-white px-6 py-3.5 text-lg font-semibold text-verde transition active:scale-[0.98]"
                  >
                    ↑ Rever a abertura da semana
                  </button>
                )}
              </div>

              {/* Frase da semana sem caixa, com linhas douradas e raminho (Silvana, 14/12: mais leveza) */}
              <section
                className={`${semana.cartao_compacto ? "mt-[34px]" : "mt-7"} mb-9 px-2 text-center`}
              >
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-dourado" />
                  <span className="text-sm font-bold tracking-[0.2em] text-ocre uppercase">
                    Frase da semana
                  </span>
                  <span className="h-px flex-1 bg-dourado" />
                </div>
                <p
                  className={`mt-4 whitespace-pre-line font-medium text-vinho italic ${
                    semana.numero >= 6
                      ? "text-[19.5px] leading-[1.4]"
                      : "text-[21px] leading-relaxed"
                  }`}
                >
                  {semana.frase_quebras
                    ? semana.frase_semana
                    : semana.frase_semana.replace(/\n/g, " ")}
                </p>
                <Raminho />
                {semana.autor_frase && (
                  <p className="mt-1 text-[15px] font-semibold text-ocre">{semana.autor_frase}</p>
                )}
                <div className="mt-5 h-px bg-dourado" />
              </section>

              {semana.ensinamento?.em_montagem ? null : semana.ensinamento?.imagem_chamada ? (
                <Link
                  to="/ensinamento/$numero"
                  params={{ numero: String(semana.numero) }}
                  className={`mt-6 flex items-center rounded-3xl border-2 border-dourado bg-[#FBF1DC] py-4 shadow-suave ${semana.ensinamento.imagem_chamada_maior ? "gap-3 px-3" : "gap-4 px-4"}`}
                >
                  <img
                    src={semana.ensinamento.imagem_chamada}
                    alt=""
                    className={`shrink-0 rounded-full border-2 border-dourado object-cover ${semana.ensinamento.imagem_chamada_maior ? "h-28 w-28 min-[380px]:h-[134px] min-[380px]:w-[134px]" : "h-28 w-28"}`}
                    style={{ objectPosition: semana.ensinamento.imagem_chamada_posicao }}
                  />
                  <span className="flex-1">
                    <span className="block whitespace-pre-line text-xl leading-snug font-semibold text-vinho">
                      {semana.ensinamento.titulo_chamada ?? semana.ensinamento.titulo}
                    </span>
                    <span className="mt-2 block text-base leading-snug font-bold text-oliva">
                      <span className="block">Relembrando a aula</span>
                      <span className="block">Semana {semana.numero}</span>
                    </span>
                    <span className="mt-2 block text-[15px] font-semibold whitespace-nowrap text-verde">
                      Ler o resumo da aula →
                    </span>
                  </span>
                </Link>
              ) : (
                semana.ensinamento && (
                  <Link
                    to="/ensinamento/$numero"
                    params={{ numero: String(semana.numero) }}
                    className="mt-6 flex items-center gap-4 rounded-3xl border-2 border-dourado bg-[#FBF1DC] px-4 py-4 shadow-suave"
                  >
                    <img
                      src={
                        semana.ensinamento.secoes[0]?.imagem ??
                        semana.ensinamento.secoes[0]?.imagem_larga ??
                        "/imagens/semana/espiral.png"
                      }
                      alt=""
                      className="h-28 w-28 shrink-0 rounded-full border-2 border-dourado object-cover"
                    />
                    <span className="flex-1">
                      <span className="block text-base leading-snug font-bold text-oliva">
                        <span className="block">Relembrando a aula</span>
                        <span className="block">Semana {semana.numero}</span>
                      </span>
                      <span className="mt-1 block text-xl leading-snug font-semibold text-vinho">
                        {semana.ensinamento.titulo}
                      </span>
                      <span className="mt-2 block text-[15px] font-semibold whitespace-nowrap text-verde">
                        Ler o resumo da aula →
                      </span>
                    </span>
                  </Link>
                )
              )}

              {ehTerapeuta && PRATICAS_TESTE.length > 0 && (
                <div className="mt-6 rounded-3xl border-2 border-dashed border-ocre bg-[#FBF1DC] p-4">
                  <p className="text-sm font-bold tracking-[0.15em] text-ocre uppercase">
                    Teste de novo formato (só a equipe vê)
                  </p>
                  {PRATICAS_TESTE.map((p) => (
                    <Link
                      key={p.id}
                      to="/exercicio/$id"
                      params={{ id: p.id }}
                      className="mt-3 block rounded-2xl bg-white px-4 py-3 text-base font-semibold text-vinho shadow-suave"
                    >
                      Semana {p.semana} · {p.dia_semana}: {p.titulo} →
                    </Link>
                  ))}
                </div>
              )}

              <h2 className="mt-8 mb-3 text-sm font-semibold tracking-[0.2em] text-oliva uppercase">
                Os dias da semana {semana.numero}
              </h2>
              {semana.cartao_tarefinha && (
                <Tarefinha key={semana.numero} t={semana.cartao_tarefinha} />
              )}
              <div className="space-y-3">
                {semana.praticas.map((p) => {
                  const aberta = liberada(p);
                  const feito = concluidos.has(p.id);
                  // "Hoje" só no dia exato da prática (sábado e domingo não marcam nenhum dia).
                  const ehHoje = dataDaPratica(p) === dataDeHoje;
                  const tarefasDoDia = tarefas.filter(
                    (t) =>
                      t.dia === p.dia &&
                      // As tarefas das raízes só aparecem no dia delas, sem aviso antes (Silvana, 26/12)
                      (t.vivencia !== "raizes" || liberada({ semana: t.semana, dia: t.dia })),
                  );
                  const conteudo = (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-semibold text-vinho">{p.dia_semana}</span>
                          {ehHoje && <SeloHoje />}
                        </div>
                        {feito ? (
                          <SeloFeito id={p.id} palavra="Feito" />
                        ) : aberta ? (
                          <span className="text-ocre">{iconeTipo(p.tipo)}</span>
                        ) : (
                          <Lock size={17} className="text-muted-foreground" />
                        )}
                      </div>
                      <p className="mt-2 whitespace-pre-line text-base leading-snug">
                        {p.titulo.replace(/^(Brincadeira|Meditação):\s*/, "$1:\n")}
                      </p>
                    </>
                  );
                  const classe = `block rounded-2xl border bg-card p-4 text-left transition ${
                    ehHoje ? "border-2 border-dourado" : "border-[#C6B3A2]"
                  } ${aberta ? "" : "opacity-60"}`;
                  return (
                    <div key={p.id} className="space-y-3">
                      {aberta ? (
                        <Link to="/exercicio/$id" params={{ id: p.id }} className={classe}>
                          {conteudo}
                        </Link>
                      ) : (
                        <div className={classe} aria-disabled="true">
                          {conteudo}
                        </div>
                      )}
                      {tarefasDoDia.map((t) => (
                        <CartaoTarefa
                          key={t.id}
                          tarefa={t}
                          liberada={liberada({ semana: t.semana, dia: t.dia })}
                          feita={concluidos.has(t.id)}
                          hoje={ehHoje}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <button
            onClick={() => void sair()}
            className="mt-10 inline-flex items-center gap-2 text-base text-oliva"
          >
            <LogOut size={18} /> Sair do aplicativo
          </button>
        </>
      )}
    </main>
  );
}

/** Orientação dada na aula (ex.: plantar o feijão): botão que abre, antes do primeiro dia (Silvana, 01/01) */
function Tarefinha({ t }: { t: NonNullable<SemanaProsperando["cartao_tarefinha"]> }) {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="mb-4 rounded-3xl border-2 border-verde bg-[#E3EFE6]">
      <button
        type="button"
        aria-expanded={aberta}
        onClick={() => setAberta(!aberta)}
        className="flex w-full items-center gap-4 px-4 py-3 text-left"
      >
        <img src={t.icone} alt="" className="h-20 w-20 shrink-0 rounded-full" />
        <span className="flex-1 text-xl leading-snug font-bold text-vinho">{t.titulo}</span>
        <ChevronDown
          size={26}
          className={`shrink-0 text-verde transition ${aberta ? "rotate-180" : ""}`}
        />
      </button>
      {aberta && (
        <ol className="fade-in-up list-decimal space-y-2.5 px-5 pb-5 pl-10 text-[17px] leading-snug marker:font-bold marker:text-vinho">
          {t.itens.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

function SeloHoje() {
  return (
    <span className="rounded-full bg-dourado/40 px-3 py-0.5 text-sm font-semibold text-vinho">
      Hoje
    </span>
  );
}

function CartaoTarefa({
  tarefa,
  liberada,
  feita,
  hoje,
}: {
  tarefa: TarefaProsperando;
  liberada: boolean;
  feita: boolean;
  hoje: boolean;
}) {
  const conteudo = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold tracking-widest text-oliva uppercase">
          {tarefa.rotulo} · {tarefa.dia_semana}
        </span>
        {hoje && !feita && liberada ? (
          <SeloHoje />
        ) : feita ? (
          <SeloFeito id={tarefa.id} palavra="Feita" />
        ) : !liberada ? (
          <Lock size={17} className="shrink-0 text-muted-foreground" />
        ) : null}
      </div>
      <p className="mt-2 whitespace-pre-line text-lg leading-snug font-semibold text-vinho">
        {tarefa.titulo}
      </p>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {feita
          ? "Feita. Parabéns!"
          : liberada
            ? `Fazer · fica aqui até ${tarefa.ate}`
            : `Abre na ${tarefa.dia_semana.toLowerCase()}`}
      </p>
    </>
  );
  const classe = `ml-6 block rounded-2xl border p-4 text-left transition ${
    liberada
      ? "border-dourado bg-marfim2"
      : "border-dashed border-dourado/70 bg-marfim2/60 opacity-70"
  }`;
  return liberada ? (
    <Link to="/tarefa/$id" params={{ id: tarefa.id }} className={classe}>
      {conteudo}
    </Link>
  ) : (
    <div className={classe} aria-disabled="true">
      {conteudo}
    </div>
  );
}

/**
 * Página da semana como no arquivo de Silvana (20/12): imagem, título e textos direto no fundo,
 * letra 16, entrelinha 1,15 do PowerPoint (1,39 no aplicativo) e parágrafos mais próximos.
 */
function CartaoCompacto({
  semana,
  aberta,
  abrir,
}: {
  semana: SemanaProsperando;
  aberta: boolean;
  abrir: (v: boolean) => void;
}) {
  const c = semana.cartao_compacto!;
  const topo = useRef<HTMLElement>(null);
  // A segunda parte é uma página própria, com ícone (Silvana, 01/01)
  const pagina2 = aberta && !!c.continuar;
  const ir = (v: boolean) => {
    abrir(v);
    setTimeout(() => topo.current?.scrollIntoView({ block: "start" }), 30);
  };
  return (
    <section ref={topo} className="fade-in-up mt-5 scroll-mt-4 text-center">
      {!pagina2 && (
        <>
          {semana.imagem_cartao && (
            <img src={semana.imagem_cartao} alt="" className="w-full rounded-[22px] object-cover" />
          )}
          <h2 className="mt-[18px] whitespace-pre-line text-[25px] leading-tight font-bold text-vinho">
            {semana.titulo}
          </h2>
          <div className={`mt-4 space-y-3 ${semana.numero >= 6 ? "pl-[9px]" : ""}`}>
            {c.sinais.map((s, i) => (
              <div
                key={s.titulo}
                className={`flex items-center gap-4 ${c.alternado && i % 2 ? "flex-row-reverse text-right" : "text-left"}`}
              >
                <img src={s.icone} alt="" className="h-[88px] w-[88px] shrink-0" />
                <p className="text-[17px] leading-[1.4]">
                  <span className="block">
                    <TextoNegrito texto={s.titulo} />
                  </span>
                  <span className="whitespace-pre-line">{s.texto}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="my-[22px] rounded-full bg-[#8F5048] px-3 py-3.5 text-xl font-bold text-white">
            {c.faixa}
          </p>
          {c.texto.split("\n\n").map((par, i) => (
            <p
              key={i}
              className={`whitespace-pre-line text-[17px] leading-[1.4] ${i ? "mt-3" : ""}`}
            >
              <TextoNegrito texto={par} />
            </p>
          ))}
        </>
      )}
      {!aberta && (
        <button
          onClick={() => ir(true)}
          className="mt-6 w-full rounded-full bg-verde px-6 py-4 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
        >
          {c.continuar}
        </button>
      )}
      {aberta && (
        <>
          {pagina2 && c.icone2 && (
            <img
              src={c.icone2}
              alt=""
              className="mx-auto mt-2 h-[168px] w-[168px] rounded-full drop-shadow-sm"
            />
          )}
          {c.texto2?.split("\n\n").map((par, i) =>
            par === "[espaco]" ? (
              <div key={i} className="h-3" aria-hidden />
            ) : (
              <p
                key={i}
                className={`whitespace-pre-line text-[17px] leading-[1.4] ${i ? "mt-4" : "mt-6"}`}
              >
                <TextoNegrito texto={par} />
              </p>
            ),
          )}
          <div className="my-[22px] rounded-[20px] border-[1.5px] border-dourado bg-[#FFFDF6] px-2.5 py-4 shadow-suave">
            <p className="text-base">{c.convite[0]}</p>
            <p className="mt-1 whitespace-pre-line text-[21px] leading-tight font-bold text-vinho">
              {c.convite[1]}
            </p>
          </div>
          <div className="overflow-hidden rounded-[22px] border border-dourado bg-white">
            <p className="pt-2.5 pb-2 text-[19.5px] leading-[1.39]">
              <TextoNegrito texto={c.lados.titulo} />
            </p>
            <p className="border-t border-dourado bg-[#FDEADA] px-3.5 py-4 leading-[1.39]">
              <span className="text-[19px] font-bold text-vinho">
                {c.lados.nomes?.[0] ?? "Contrai"}
              </span>
              <br />
              <span className="whitespace-pre-line text-[17px] font-semibold">
                {c.lados.contrai}
              </span>
            </p>
            <p className="border-t border-dourado bg-[#EEF3E8] px-3.5 py-4 leading-[1.39]">
              <span className="text-[19px] font-bold whitespace-pre-line text-[#2F5D4A]">
                {c.lados.nomes?.[1] ?? "Expande"}
              </span>
              <br />
              <span className="whitespace-pre-line text-[17px] font-semibold">
                {c.lados.expande}
              </span>
            </p>
            {semana.cartao_fechamento && (
              <p className="border-t border-dourado bg-white px-3 py-4 whitespace-pre-line text-xl leading-[1.35]">
                <TextoNegrito texto={semana.cartao_fechamento} />
              </p>
            )}
          </div>
          {pagina2 && <PaginaAnterior onClick={() => ir(false)} />}
        </>
      )}
    </section>
  );
}

/** Convite da semana num cartão branco com borda dourada: "Na Semana N, o convite é", a palavra em destaque e a frase. */
function ConviteDaSemana({ texto, numero }: { texto: string; numero: number }) {
  const [primeira, ...resto] = texto.split("\n");
  const m = /o convite é\s+([^.]+)\./i.exec(primeira ?? "");
  const palavra = m?.[1] ? m[1].charAt(0).toUpperCase() + m[1].slice(1) + "." : null;
  const depois = palavra ? resto.join("\n") : texto;
  return (
    <section className="fade-in-up mt-5 rounded-3xl border border-dourado bg-card px-5 py-5 text-center shadow-suave">
      {palavra && (
        <>
          <p className="text-[15px] font-semibold text-oliva">Na Semana {numero}, o convite é</p>
          <p className="text-[32px] leading-tight font-semibold text-vinho">{palavra}</p>
        </>
      )}
      {depois && (
        <p className="mt-1 whitespace-pre-line text-base leading-snug font-semibold text-oliva">
          {depois}
        </p>
      )}
    </section>
  );
}

/** Semana 1: o mesmo carro, a mesma mulher; só muda quem conduz. */
export function CarrosQuemConduz() {
  return (
    <div className="-mx-2 mt-8 space-y-3">
      {[
        {
          img: "/imagens/semana/carro-piloto-automatico.png",
          titulo: "O carona",
          sub: "Estar no piloto automático",
          selo: "bg-[#F6E3DF]",
          negrito: "",
          legenda: "Banco do carona:\n**v:mente inconsciente** conduz e escolhe o caminho.",
          cor: "text-vinho",
          invertido: false,
        },
        {
          img: "/imagens/semana/carro-eu-conduzo.png",
          titulo: "O piloto",
          sub: "Estar no comando",
          selo: "bg-[#E3EFE6]",
          negrito: "[&_.font-bold]:!text-verde",
          legenda: "Quando estou presente, a **g:mente consciente** conduz e escolhe o caminho.",
          cor: "text-verde",
          invertido: true,
        },
      ].map((c) => (
        <div
          key={c.titulo}
          className={`flex items-center gap-3 rounded-2xl border border-[#C6B3A2] bg-[#FBF7F0] px-3 py-3 ${
            c.invertido ? "flex-row-reverse" : ""
          }`}
        >
          <img src={c.img} alt="" className="w-[48%] shrink-0 rounded-full" />
          <div className="flex-1 text-center leading-snug">
            <p className={`text-[22px] font-bold leading-tight ${c.cor}`}>{c.titulo}</p>
            {c.sub && (
              <span
                className={`mt-1.5 inline-block rounded-full px-3 py-1 text-[14px] font-semibold leading-tight ${c.selo} ${c.cor}`}
              >
                {c.sub}
              </span>
            )}
            <p className={`mt-2 whitespace-pre-line text-[15px] text-foreground ${c.negrito}`}>
              <TextoNegrito texto={c.legenda} />
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Selinho dos dias feitos na página principal: "✓ Feito" ou "✓ Feito 2 vezes" (sugestão aprovada em 12/12/2026). */
function SeloFeito({ id, palavra }: { id: string; palavra: string }) {
  const n = Math.max(vezesFeitas(id), 1);
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E3EFE6] px-2.5 py-1 text-sm font-semibold text-verde">
      <Check size={15} />
      {palavra}
      {n > 1 ? ` ${n} vezes` : ""}
    </span>
  );
}
