import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, Headphones, Sparkles, Smile, Check, Lock, LogOut } from "lucide-react";
import { TextoNegrito } from "@/components/TextoNegrito";
import { supabase } from "@/integrations/supabase/client";
import {
  SEMANAS_PROSPERANDO,
  emModoTeste,
  concluidasNoCelular,
  praticaLiberada,
  dataDaPratica,
  hojeNoBrasil,
  type SemanaProsperando,
  type TarefaProsperando,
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
  const setSemanaEscolhida = (n: number) => {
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
      setEhTerapeuta(!!papel);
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

  // Todas começam juntas, na data de início do curso. A terapeuta vê tudo.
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
  const tarefas = [semana.tarefa, semana.tarefa_maestria].filter(
    (t): t is TarefaProsperando => !!t,
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <header className="fade-in-up">
        <div className="flex items-center gap-4">
          <img src="/imagens/semana/logo-maestria-emblema.png" alt="" className="h-28 w-auto" />
          <div className="text-center font-semibold text-oliva">
            <p className="text-2xl tracking-[0.3em]">MAESTRIA</p>
            <p className="mt-0.5 text-base tracking-[0.25em]">CORPO E MENTE</p>
          </div>
        </div>
        <p className="mt-2 font-serif text-2xl text-ocre">Prosperando de Dentro para Fora</p>
        <p className="mt-6 text-lg">{saudacao()},</p>
        <h1 className="font-serif text-3xl font-semibold text-ocre">
          {nome ? `${nome}!` : "boas-vindas!"}
        </h1>
      </header>

      <section className="mt-4">
        <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
          Meu caminho · Semana {numeroSemana} de {TOTAL_SEMANAS}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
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
                className={`h-5 w-5 rounded-full border ${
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
          <section className="fade-in-up mt-5 rounded-3xl border border-dourado bg-card p-5 shadow-suave">
            <p className="text-sm font-semibold tracking-wide text-oliva uppercase">
              Semana {semana.numero}
            </p>
            <h2 className="mt-1 text-2xl leading-snug font-semibold text-vinho">{semana.titulo}</h2>
            <p className="mt-3 text-lg leading-relaxed">
              <TextoNegrito texto={semana.cartao_texto} />
            </p>
            {semana.mentes && VISUAL_SEMANA1 === "carros" && <CarrosQuemConduz />}
            {semana.mentes && VISUAL_SEMANA1 === "mentes" && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  {
                    img: "/imagens/semana/mente-inconsciente.png",
                    nome: "Mente inconsciente",
                    texto: "conduz o piloto automático",
                    cor: "text-vinho",
                    borda: "border-t-vinho",
                  },
                  {
                    img: "/imagens/semana/mente-consciente.png",
                    nome: "Mente consciente",
                    texto: "percebe, escolhe e decide",
                    cor: "text-verde",
                    borda: "border-t-verde",
                  },
                ].map((m) => (
                  <div
                    key={m.nome}
                    className={`rounded-2xl border border-t-4 border-[#C6B3A2] ${m.borda} bg-marfim2 p-3 text-center`}
                  >
                    <img src={m.img} alt="" className="mx-auto h-24 w-24 rounded-full" />
                    <p className={`mt-1 text-base font-semibold ${m.cor}`}>{m.nome}</p>
                    <p className="text-sm leading-snug text-muted-foreground">{m.texto}</p>
                  </div>
                ))}
              </div>
            )}
            {semana.cartao_fechamento && (
              <p className="mt-4 text-lg leading-relaxed">
                <TextoNegrito texto={semana.cartao_fechamento} />
              </p>
            )}
            <ConviteDaSemana texto={semana.convite} />
          </section>

          <section className="relative mt-5 overflow-hidden rounded-2xl bg-vinho px-6 pt-5 pb-6 text-center shadow-suave">
            <span
              aria-hidden
              className="absolute top-0 left-3 font-serif text-7xl leading-none text-dourado/80"
            >
              “
            </span>
            <p className="inline-block rounded-full bg-[#F3D9A4] px-4 py-1 text-sm font-bold tracking-[0.2em] text-vinho uppercase">
              Frase da semana
            </p>
            <p className="mt-4 whitespace-pre-line text-lg leading-relaxed font-semibold text-white italic">
              {semana.frase_semana}
            </p>
          </section>

          <h2 className="mt-8 mb-3 text-sm font-semibold tracking-[0.2em] text-oliva uppercase">
            Os dias da semana {semana.numero}
          </h2>
          <div className="space-y-3">
            {semana.praticas.map((p) => {
              const aberta = liberada(p);
              const feito = concluidos.has(p.id);
              // "Hoje" só no dia exato da prática (sábado e domingo não marcam nenhum dia).
              const ehHoje = dataDaPratica(p) === dataDeHoje;
              const tarefasDoDia = tarefas.filter((t) => t.dia === p.dia);
              const conteudo = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-semibold text-vinho">{p.dia_semana}</span>
                      {ehHoje && <SeloHoje />}
                    </div>
                    {feito ? (
                      <Check size={18} className="text-verde" />
                    ) : aberta ? (
                      <span className="text-ocre">{iconeTipo(p.tipo)}</span>
                    ) : (
                      <Lock size={17} className="text-muted-foreground" />
                    )}
                  </div>
                  <p className="mt-2 text-base leading-snug">{p.titulo}</p>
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
          <Check size={18} className="shrink-0 text-verde" />
        ) : !liberada ? (
          <Lock size={17} className="shrink-0 text-muted-foreground" />
        ) : null}
      </div>
      <p className="mt-2 text-lg leading-snug font-semibold text-vinho">{tarefa.titulo}</p>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {feita
          ? "Feita. Que bom!"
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

/** Convite da semana numa faixa ocre dentro do cartão: a palavra-chave em destaque e a frase embaixo. */
function ConviteDaSemana({ texto }: { texto: string }) {
  const [primeira, ...resto] = texto.split("\n");
  const m = /o convite é\s+([^.]+)\./i.exec(primeira ?? "");
  const palavra = m?.[1] ? m[1].charAt(0).toUpperCase() + m[1].slice(1) + "." : null;
  const depois = palavra ? resto.join("\n") : texto;
  return (
    <div className="mt-5 rounded-2xl bg-ocre/15 px-5 py-4 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-ocre uppercase">
        O convite da semana
      </p>
      {palavra && <p className="mt-1 font-serif text-3xl font-semibold text-vinho">{palavra}</p>}
      {depois && (
        <p className="mt-1 whitespace-pre-line text-lg leading-snug font-semibold text-vinho">
          {depois}
        </p>
      )}
    </div>
  );
}

/** Qual imagem aparece no cartão da Semana 1: os dois carros ou as duas mentes. */
const VISUAL_SEMANA1: "carros" | "mentes" = "carros";

/** Semana 1: o mesmo carro, a mesma mulher; só muda quem conduz. */
function CarrosQuemConduz() {
  return (
    <div className="mt-5 grid grid-cols-2 gap-3">
      {[
        {
          img: "/imagens/semana/carro-piloto-automatico.png",
          titulo: "Piloto automático",
          legenda: "Algo me conduz",
          cor: "text-vinho",
          borda: "border-t-vinho",
        },
        {
          img: "/imagens/semana/carro-eu-conduzo.png",
          titulo: "Presença",
          legenda: "Eu conduzo",
          cor: "text-verde",
          borda: "border-t-verde",
        },
      ].map((c) => (
        <div
          key={c.titulo}
          className={`rounded-2xl border border-t-4 border-[#C6B3A2] ${c.borda} bg-marfim2 p-3 text-center`}
        >
          <img src={c.img} alt="" className="mx-auto w-full max-w-[150px] rounded-full" />
          <p className={`mt-2 text-base font-semibold ${c.cor}`}>{c.titulo}</p>
          <p className="text-base leading-snug font-semibold text-foreground">{c.legenda}</p>
        </div>
      ))}
    </div>
  );
}
