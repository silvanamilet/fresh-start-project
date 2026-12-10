import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { TextoNegrito } from "@/components/TextoNegrito";
import { SEMANAS_PROSPERANDO } from "@/lib/conteudo-prosperando";
import { CarrosQuemConduz } from "./inicio";

export const Route = createFileRoute("/_authenticated/ensinamento/$numero")({
  head: () => ({
    meta: [{ title: "Relembrando a aula | Prosperando de Dentro para Fora" }],
  }),
  component: EnsinamentoPage,
});

/** Como o título e a imagem de cada parte aparecem. */
const ESTILO: "imagem_esquerda" | "imagem_direita" | "centro" = "imagem_esquerda";

function EnsinamentoPage() {
  const { numero } = Route.useParams();
  const semana = SEMANAS_PROSPERANDO.find((s) => s.numero === Number(numero));
  const ens = semana?.ensinamento;

  return (
    <main className="mx-auto min-h-screen max-w-md bg-background px-5 pt-6 pb-16">
      <Link to="/inicio" className="inline-flex items-center gap-2 text-base text-oliva">
        <ArrowLeft className="h-4 w-4" /> Voltar
      </Link>
      {!semana || !ens ? (
        <p className="mt-8 text-lg">O ensinamento desta semana ainda não está disponível.</p>
      ) : (
        <>
          <p className="mt-6 text-sm font-bold tracking-[0.2em] text-oliva uppercase">
            <span className="block">Relembrando a aula</span>
            <span className="block">Semana {semana.numero}</span>
          </p>
          <h1 className="mt-1 text-2xl leading-snug font-bold text-vinho">{ens.titulo}</h1>
          <div className="mt-6 space-y-4">
            {ens.secoes.map((s) => (
              <section
                key={s.titulo}
                className="rounded-3xl border border-[#C6B3A2] bg-card px-5 py-5 shadow-suave"
              >
                {ESTILO === "centro" ? (
                  <>
                    <h2 className="text-center text-lg leading-snug font-bold text-vinho">
                      {s.titulo}
                    </h2>
                    {s.imagem && (
                      <img
                        src={s.imagem}
                        alt=""
                        className="mx-auto mt-4 h-32 w-32 rounded-full object-cover"
                      />
                    )}
                  </>
                ) : s.imagem_larga ? (
                  <>
                    <img
                      src={s.imagem_larga}
                      alt=""
                      className="aspect-video w-full rounded-2xl object-cover"
                    />
                    <h2 className="mt-4 text-xl leading-snug font-bold text-vinho">{s.titulo}</h2>
                  </>
                ) : (
                  <div
                    className={`flex items-center gap-4 ${ESTILO === "imagem_direita" ? "flex-row-reverse" : ""}`}
                  >
                    {s.imagem && (
                      <img
                        src={s.imagem}
                        alt=""
                        className="h-24 w-24 shrink-0 rounded-full object-cover"
                      />
                    )}
                    <h2 className="flex-1 text-xl leading-snug font-bold text-vinho">{s.titulo}</h2>
                  </div>
                )}
                {s.carros && <CarrosQuemConduz />}
                {s.ciclo && <Ciclo observador={s.ciclo === "observador"} />}
                {s.texto.split("\n\n").map((par, i) => (
                  <p
                    key={i}
                    className={`mt-3 whitespace-pre-line text-base leading-relaxed ${ESTILO === "centro" ? "text-center" : ""}`}
                  >
                    <TextoNegrito texto={par} />
                  </p>
                ))}
              </section>
            ))}
          </div>
          {ens.frase_final && (
            <p className="mt-6 rounded-3xl border border-dourado bg-[#FBF3E3] px-6 py-5 text-center text-lg leading-relaxed font-semibold text-vinho">
              {ens.frase_final}
            </p>
          )}
          <Link
            to="/inicio"
            className="mt-8 block w-full rounded-full bg-verde px-6 py-4 text-center text-lg font-semibold text-primary-foreground"
          >
            Voltar para a semana
          </Link>
        </>
      )}
    </main>
  );
}

/** Situação ↓ Pensamento ↓ Emoção ↓ (Observo) ↓ Reação/Escolho, em coluna */
function Ciclo({ observador }: { observador: boolean }) {
  const etapas = observador
    ? ["Situação", "Pensamento", "Emoção", "👁 Observo", "Escolho"]
    : ["Situação", "Pensamento", "Emoção", "Reação"];
  return (
    <div className="mt-4 flex flex-col items-center gap-1 text-sm font-semibold">
      {etapas.map((e, i) => (
        <span key={e} className="flex flex-col items-center gap-1">
          {i > 0 && <span className="leading-none text-ocre">↓</span>}
          <span
            className={`min-w-[150px] rounded-full px-4 py-1.5 text-center ${
              e === "Escolho"
                ? "bg-verde text-white"
                : e.startsWith("👁")
                  ? "border-2 border-verde bg-white text-verde"
                  : "bg-[#F6E9E4] text-vinho"
            }`}
          >
            {e}
          </span>
        </span>
      ))}
    </div>
  );
}
