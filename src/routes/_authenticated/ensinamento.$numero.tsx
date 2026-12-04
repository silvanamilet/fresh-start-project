import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { TextoNegrito } from "@/components/TextoNegrito";
import { SEMANAS_PROSPERANDO } from "@/lib/conteudo-prosperando";
import { CarrosQuemConduz } from "./inicio";

export const Route = createFileRoute("/_authenticated/ensinamento/$numero")({
  head: () => ({
    meta: [{ title: "Ensinamento da semana | Prosperando de Dentro para Fora" }],
  }),
  component: EnsinamentoPage,
});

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
            Ensinamento da Semana {semana.numero}
          </p>
          <h1 className="mt-1 text-2xl leading-snug font-bold text-vinho">{ens.titulo}</h1>
          <div className="mt-6 space-y-4">
            {ens.secoes.map((s) => (
              <section
                key={s.titulo}
                className="rounded-3xl border border-[#C6B3A2] bg-card px-5 py-5 shadow-suave"
              >
                <h2 className="text-lg leading-snug font-bold text-vinho">{s.titulo}</h2>
                {s.imagem && (
                  <img
                    src={s.imagem}
                    alt=""
                    className="mx-auto mt-4 h-32 w-32 rounded-full object-cover"
                  />
                )}
                {s.carros && <CarrosQuemConduz />}
                {s.texto.split("\n\n").map((par, i) => (
                  <p key={i} className="mt-3 whitespace-pre-line text-base leading-relaxed">
                    <TextoNegrito texto={par} />
                  </p>
                ))}
              </section>
            ))}
          </div>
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
