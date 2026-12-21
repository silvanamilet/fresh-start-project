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
          <p
            className={`mt-6 text-sm font-bold tracking-[0.2em] text-oliva uppercase ${semana.numero >= 4 ? "text-center" : ""}`}
          >
            <span className="block">Relembrando a aula</span>
            <span className="block">Semana {semana.numero}</span>
          </p>
          <h1
            className={`mt-1 text-2xl leading-snug font-bold whitespace-pre-line text-vinho ${semana.numero >= 4 ? "text-center" : ""}`}
          >
            {semana.numero >= 4 && ens.titulo_chamada ? ens.titulo_chamada : ens.titulo}
          </h1>
          <div className="mt-6 space-y-4">
            {ens.secoes.map((s) => (
              <section
                key={s.titulo}
                className="rounded-3xl border border-[#C6B3A2] bg-card px-5 py-5 shadow-suave"
              >
                {ESTILO === "centro" ? (
                  <>
                    <h2 className="text-center text-lg leading-snug font-bold whitespace-pre-line text-vinho">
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
                    <h2
                      className={`mt-4 text-xl leading-snug font-bold whitespace-pre-line text-vinho ${semana.numero >= 4 ? "text-center" : ""}`}
                    >
                      {s.titulo}
                    </h2>
                  </>
                ) : semana.numero >= 4 ? (
                  <>
                    {s.imagem && (
                      <img
                        src={s.imagem}
                        alt=""
                        className="mx-auto h-24 w-24 rounded-full object-cover"
                      />
                    )}
                    <h2 className="mt-3 text-center text-xl leading-snug font-bold whitespace-pre-line text-vinho">
                      {s.titulo}
                    </h2>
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
                    <h2 className="flex-1 text-xl leading-snug font-bold whitespace-pre-line text-vinho">
                      {s.titulo}
                    </h2>
                  </div>
                )}
                {s.carros && <CarrosQuemConduz />}
                {s.ciclo && <Ciclo observador={s.ciclo === "observador"} />}
                {s.etapas && <Etapas etapas={s.etapas} />}
                {s.quadrinhos && <Quadrinhos itens={s.quadrinhos} />}
                {s.texto &&
                  s.texto.split("\n\n").map((par, i) => {
                    const centro = ESTILO === "centro" || semana.numero >= 4;
                    if (par === "[orgaos]") return <Orgaos key={i} itens={s.orgaos ?? []} />;
                    if (par === "↓")
                      return (
                        <p
                          key={i}
                          className="mt-2 text-center text-2xl leading-none font-bold text-ocre"
                        >
                          ↓
                        </p>
                      );
                    if (par.includes("\n• ") || par.startsWith("• "))
                      return (
                        <div
                          key={i}
                          className={`mt-3 text-base leading-relaxed ${centro ? "text-center" : ""}`}
                        >
                          {par.split("\n").map((linha, k) =>
                            linha.startsWith("• ") ? (
                              centro ? (
                                <p key={k} className="mt-1.5">
                                  <span aria-hidden>• </span>
                                  <TextoCor texto={linha.slice(2)} />
                                </p>
                              ) : (
                                <p key={k} className="mt-1.5 flex gap-2">
                                  <span aria-hidden>•</span>
                                  <span>
                                    <TextoCor texto={linha.slice(2)} />
                                  </span>
                                </p>
                              )
                            ) : (
                              <p key={k}>
                                <TextoCor texto={linha} />
                              </p>
                            ),
                          )}
                        </div>
                      );
                    return (
                      <p
                        key={i}
                        className={`mt-3 whitespace-pre-line text-base leading-relaxed ${centro ? "text-center" : ""}`}
                      >
                        <TextoCor texto={par} />
                      </p>
                    );
                  })}
                {s.ciclo_redondo && <CicloRedondo {...s.ciclo_redondo} />}
              </section>
            ))}
          </div>
          {ens.frase_final && (
            <p
              className={`mt-6 rounded-3xl border border-dourado bg-[#FBF3E3] px-6 py-5 text-center text-lg leading-relaxed whitespace-pre-line text-vinho ${semana.numero >= 4 ? "font-semibold italic" : "font-semibold"}`}
            >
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

/** Etapas em coluna, ligadas por setas (ex.: o ciclo da reclamação, semana 4) */
function Etapas({ etapas }: { etapas: string[] }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-1 text-[15px] font-semibold">
      {etapas.map((e, i) => (
        <span key={e} className="flex flex-col items-center gap-1">
          {i > 0 && <span className="text-xl leading-none font-bold text-ocre">↓</span>}
          <span className="min-w-[220px] rounded-full bg-[#F6E9E4] px-4 py-1.5 text-center whitespace-pre-line text-vinho">
            {e}
          </span>
        </span>
      ))}
      <span className="mt-1 text-3xl leading-none font-bold text-ocre">↻</span>
    </div>
  );
}

/** Dois quadrinhos lado a lado: o que limita (creme e vinho) e o que fortalece (verde) */
function Quadrinhos({
  itens,
}: {
  itens: { titulo: string; legenda: string; tom: "vinho" | "verde"; icone?: string }[];
}) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 text-center">
      {itens.map((l) => (
        <div
          key={l.titulo}
          className={`rounded-2xl border px-2 pt-3 pb-3.5 text-[15px] leading-snug ${
            l.tom === "verde" ? "border-[#8A9A5B] bg-[#F3F5EA]" : "border-dourado bg-[#FBF7F0]"
          }`}
        >
          {l.icone && (
            <img src={l.icone} alt="" className="mx-auto h-24 w-24 rounded-full object-cover" />
          )}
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
            <p key={item} className={`whitespace-pre-line text-foreground ${k > 0 ? "mt-2" : ""}`}>
              {item}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Emoções e órgãos (semana 5): ícone, nome do órgão, a emoção que contrai e a que nutre */
function Orgaos({
  itens,
}: {
  itens: { icone: string; nome: string; contrai: string; nutre: string }[];
}) {
  return (
    <ul className="mt-5 mb-6 space-y-4">
      {itens.map((o) => (
        <li key={o.nome} className="flex items-center gap-4">
          <img src={o.icone} alt="" className="h-24 w-24 shrink-0 rounded-full object-cover" />
          <div className="text-base leading-relaxed">
            <p className="text-lg font-bold text-vinho">{o.nome}</p>
            <p>
              Contrai: <span className="font-semibold text-vinho">{o.contrai}</span>
            </p>
            <p>
              Nutre: <span className="font-semibold text-[#2F5D4A]">{o.nutre}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** O ciclo redondo da aula 4: anel com 5 etapas, centro, lista numerada e a saída do ciclo */
const CORES_CICLO = [
  ["#772F30", "#FFFFFF"],
  ["#9C5A1A", "#FFFFFF"],
  ["#C5A46D", "#1F3A2E"],
  ["#2F5D4A", "#FFFFFF"],
  ["#1F3A2E", "#FFFFFF"],
];
// posição dos números no anel (em % da imagem), tirada do slide da aula
const NUMEROS_CICLO = [
  [65.3, 11.8],
  [82.8, 55.5],
  [46.7, 85.6],
  [6.8, 60.7],
  [18.3, 15.1],
];
function CicloRedondo({
  centro,
  itens,
  destaque,
  saida,
}: {
  titulo: string;
  centro: string;
  itens: string[];
  destaque?: string | undefined;
  saida: string;
}) {
  return (
    <div className="mt-4">
      <div className="relative mx-auto aspect-square w-60">
        <img src="/imagens/anel-ciclo-erros.png" alt="" className="h-full w-full" />
        <div className="absolute top-[23.6%] left-[23.6%] flex h-[53%] w-[53%] items-center justify-center rounded-full bg-[#EDE2D2] text-center text-[15px] leading-tight font-bold whitespace-pre-line text-vinho">
          {centro}
        </div>
        {NUMEROS_CICLO.map(([x, y], i) => (
          <span
            key={i}
            className="absolute flex h-[8.7%] w-[12.2%] items-center justify-center text-lg font-bold"
            style={{ left: `${x}%`, top: `${y}%`, color: i === 2 ? "#1F3A2E" : "#F5F0E7" }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="mt-5 space-y-3">
        {itens.map((t, i) => (
          <li key={i} className="flex items-start justify-center gap-2.5 text-center">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold"
              style={{ backgroundColor: CORES_CICLO[i]?.[0], color: CORES_CICLO[i]?.[1] }}
            >
              {i + 1}
            </span>
            <span className="text-base leading-snug font-semibold whitespace-pre-line text-foreground">
              {t}
            </span>
          </li>
        ))}
      </ol>
      {destaque && (
        <p className="mt-6 rounded-2xl border border-dourado bg-[#FBF3E3] px-5 py-4 text-center text-base leading-relaxed font-bold whitespace-pre-line text-vinho">
          {destaque}
        </p>
      )}
      <div className="mt-4 rounded-2xl bg-verde px-5 py-4 text-center">
        <p className="font-bold text-[#E8C46A]">A saída do ciclo</p>
        <p className="mt-1 text-base leading-relaxed whitespace-pre-line text-white">{saida}</p>
      </div>
    </div>
  );
}

/** Texto com {{trechos em vinho}} (e **negrito** dentro ou fora deles) */
function TextoCor({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(\{\{[^}]+\}\})/g).map((parte, i) =>
        parte.startsWith("{{") ? (
          <span key={i} className="text-vinho">
            <TextoNegrito texto={parte.slice(2, -2)} />
          </span>
        ) : (
          <TextoNegrito key={i} texto={parte} />
        ),
      )}
    </>
  );
}
