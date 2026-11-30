import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, Headphones, Sparkles, Smile, Check, Lock, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { diaLiberado } from "@/lib/programa";
import {
  SEMANAS_PROSPERANDO,
  concluidasNoCelular,
  posicaoNoCurso,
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

function rotuloTipo(tipo: string) {
  if (tipo === "meditacao") return "Meditação do dia";
  if (tipo === "ludica") return "Brincadeira do dia";
  return "Prática do dia";
}

function Inicio() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [inicioPrograma, setInicioPrograma] = useState<string | null>(null);
  const [concluidos, setConcluidos] = useState<Set<string>>(new Set());
  const [carregando, setCarregando] = useState(true);
  const [semanaAberta, setSemanaAberta] = useState(1);

  useEffect(() => {
    void (async () => {
      const { data: auth } = await supabase.auth.getUser();
      const uid = auth.user?.id;
      if (!uid) return;

      const [{ data: perfil }, { data: regs }] = await Promise.all([
        supabase.from("usuarios").select("nome, criado_em").eq("id", uid).maybeSingle(),
        supabase.from("registros").select("exercicio_id").eq("usuario_id", uid),
      ]);

      const meta = auth.user?.user_metadata as { nome?: string; full_name?: string } | undefined;
      const nomeFallback = meta?.nome ?? meta?.full_name ?? auth.user?.email?.split("@")[0] ?? "";
      setNome(perfil?.nome?.trim() || nomeFallback);
      setInicioPrograma(perfil?.criado_em ?? null);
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

  const liberada = (p: { semana: number; dia: number }) =>
    diaLiberado(posicaoNoCurso(p), inicioPrograma);

  const todas = SEMANAS_PROSPERANDO.flatMap((s) => s.praticas);
  const doDia =
    todas.find((p) => liberada(p) && !concluidos.has(p.id)) ??
    [...todas].reverse().find((p) => liberada(p)) ??
    todas[0];

  const semana: SemanaProsperando =
    SEMANAS_PROSPERANDO.find((s) => s.numero === semanaAberta) ?? SEMANAS_PROSPERANDO[0]!;

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-5 pb-16 pt-6">
      <header className="fade-in-up mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="font-serif text-2xl leading-tight text-vinho">
            Prosperando
            <br />
            de Dentro para Fora
          </p>
          <p className="mt-4 text-base text-muted-foreground">Olá,</p>
          <h1 className="font-serif text-3xl text-ocre">{nome || "boas-vindas!"}</h1>
        </div>
        <button
          onClick={sair}
          aria-label="Sair"
          className="rounded-full bg-white p-2.5 text-oliva shadow-suave"
        >
          <LogOut size={20} />
        </button>
      </header>

      {carregando ? (
        <div className="h-48 rounded-3xl bg-white/60" />
      ) : (
        doDia && (
          <section className="fade-in-up mb-8 rounded-3xl bg-card p-6 shadow-suave">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-marfim2 px-3 py-1 text-sm font-medium text-oliva">
              {iconeTipo(doDia.tipo)} {rotuloTipo(doDia.tipo)}
            </span>
            <p className="mt-2 text-sm font-semibold tracking-wide text-oliva uppercase">
              Semana {doDia.semana} · {doDia.dia_semana} · {doDia.duracao}
            </p>
            <p className="mt-2 font-serif font-semibold text-vinho text-2xl leading-snug">
              {doDia.titulo}
            </p>
            <Link
              to="/exercicio/$id"
              params={{ id: doDia.id }}
              className="mt-5 inline-block rounded-full bg-vinho px-8 py-3.5 text-lg font-semibold text-primary-foreground transition active:scale-[0.98]"
            >
              {concluidos.has(doDia.id) ? "Fazer de novo" : "Começar"}
            </Link>
          </section>
        )
      )}

      {SEMANAS_PROSPERANDO.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {SEMANAS_PROSPERANDO.map((s) => (
            <button
              key={s.numero}
              onClick={() => setSemanaAberta(s.numero)}
              className={`rounded-full px-4 py-2 text-base ${
                s.numero === semana.numero
                  ? "bg-oliva text-secondary-foreground"
                  : "bg-white text-oliva shadow-suave"
              }`}
            >
              Semana {s.numero}
            </button>
          ))}
        </div>
      )}

      <h2 className="text-base font-semibold tracking-wide text-oliva uppercase">
        Semana {semana.numero}
      </h2>
      <p className="font-serif text-2xl leading-snug text-vinho">{semana.titulo}</p>
      <p className="mt-2 mb-4 text-lg leading-relaxed">{semana.abertura}</p>

      <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3">
        {semana.praticas.map((p) => {
          const aberta = liberada(p);
          const feito = concluidos.has(p.id);
          const conteudo = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-vinho">{p.dia_semana}</span>
                {feito ? (
                  <Check size={18} className="text-verde" />
                ) : aberta ? (
                  <span className="text-oliva">{iconeTipo(p.tipo)}</span>
                ) : (
                  <Lock size={17} className="text-muted-foreground" />
                )}
              </div>
              <p className="mt-3 text-base leading-snug font-semibold">{p.titulo}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {feito ? "Concluída" : aberta ? "Fazer" : "Ainda bloqueada"}
              </p>
            </>
          );
          const classe = `w-40 shrink-0 snap-start rounded-2xl p-4 text-left shadow-suave transition ${
            aberta ? "bg-card" : "bg-white/50 opacity-70"
          } ${feito ? "border border-verde/40" : ""}`;

          return aberta ? (
            <Link key={p.id} to="/exercicio/$id" params={{ id: p.id }} className={classe}>
              {conteudo}
            </Link>
          ) : (
            <div key={p.id} className={classe} aria-disabled="true">
              {conteudo}
            </div>
          );
        })}
      </div>

      <h2 className="mt-8 mb-3 text-base font-semibold tracking-wide text-oliva uppercase">
        Tarefas da semana
      </h2>
      <div className="space-y-3">
        {[semana.tarefa, semana.tarefa_maestria]
          .filter((t): t is TarefaProsperando => !!t)
          .sort((a, b) => a.dia - b.dia)
          .map((t) =>
            t ? (
              <CartaoTarefa
                key={t.id}
                tarefa={t}
                liberada={liberada({ semana: t.semana, dia: t.dia })}
                feita={concluidos.has(t.id)}
              />
            ) : null,
          )}
      </div>
    </main>
  );
}

function CartaoTarefa({
  tarefa,
  liberada,
  feita,
}: {
  tarefa: TarefaProsperando;
  liberada: boolean;
  feita: boolean;
}) {
  const conteudo = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold tracking-widest text-oliva uppercase">
          {tarefa.dia_semana} · {tarefa.rotulo}
        </span>
        {feita ? (
          <Check size={18} className="shrink-0 text-verde" />
        ) : !liberada ? (
          <Lock size={17} className="shrink-0 text-muted-foreground" />
        ) : null}
      </div>
      <p className="mt-2 font-serif text-xl leading-snug font-semibold text-vinho">
        {tarefa.titulo}
      </p>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {feita
          ? "Feita. Que bom!"
          : liberada
            ? `Fazer · fica aqui até ${tarefa.ate}`
            : `Abre na ${tarefa.dia_semana.toLowerCase()}`}
      </p>
    </>
  );
  const classe = `block rounded-2xl border p-5 text-left transition ${
    liberada ? "border-dourado bg-marfim2" : "border-transparent bg-white/50 opacity-70"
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
