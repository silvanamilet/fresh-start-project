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
  // Da semana 5 em diante (Silvana, 21/12): entrelinha 1,15 do PowerPoint (1,40 aqui), textos mais
  // próximos e ícone no alto do cartão, metade para fora
  const novo = (semana?.numero ?? 0) >= 5;
  const linha = novo ? "leading-[1.4]" : "leading-relaxed";
  const margem = novo ? "mt-2" : "mt-3";
  // Da semana 6 em diante, texto um pouco maior (arquivo de Silvana, 24/12: 12 pt)
  const corpo = (semana?.numero ?? 0) >= 6 ? "text-[16.7px]" : "text-base";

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
            {ens.titulo_pagina ? (
              <>
                {ens.titulo_pagina[0]}
                <span className="block text-oliva">{ens.titulo_pagina[1]}</span>
              </>
            ) : semana.numero >= 4 && ens.titulo_chamada ? (
              ens.titulo_chamada
            ) : (
              ens.titulo
            )}
          </h1>
          {ens.passo_semana && (
            <section className="mt-5 rounded-3xl border border-[#C6B3A2] bg-card px-5 py-5 text-center shadow-suave">
              <img
                src="/imagens/semana/espiral.png"
                alt=""
                className="mx-auto h-[150px] w-[150px] rounded-full object-cover"
              />
              <h2 className="mt-3 text-xl leading-snug font-bold text-vinho">O passo da semana</h2>
              {ens.passo_semana.split("\n\n").map((par) => (
                <p key={par} className={`mt-2 ${corpo} leading-[1.4] whitespace-pre-line`}>
                  <TextoNegrito texto={par} />
                </p>
              ))}
            </section>
          )}
          <div className="mt-6 space-y-4">
            {ens.secoes.map((s, n) => (
              <section
                key={s.titulo || n}
                className={`relative rounded-3xl border px-5 shadow-suave ${s.creme ? "border-dourado bg-[#FBF3E3]" : "border-[#C6B3A2] bg-card"} ${novo && s.imagem ? "pb-5" : "py-5"}`}
                style={
                  novo && s.imagem
                    ? {
                        marginTop: (s.imagem_px ?? 108) / 2 + 18,
                        paddingTop: (s.imagem_px ?? 108) / 2 - 2,
                      }
                    : undefined
                }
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
                        className={
                          novo
                            ? "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
                            : "mx-auto h-24 w-24 rounded-full object-cover"
                        }
                        style={
                          novo
                            ? { width: s.imagem_px ?? 108, height: s.imagem_px ?? 108 }
                            : undefined
                        }
                      />
                    )}
                    {s.titulo && (
                      <h2 className="mt-3 text-center text-xl leading-snug font-bold whitespace-pre-line text-vinho">
                        {s.titulo}
                      </h2>
                    )}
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
                    <h2
                      className={`flex-1 text-xl leading-snug font-bold whitespace-pre-line text-vinho ${s.carros ? "text-center" : ""}`}
                    >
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
                    if (par === "[espaco]") return <div key={i} className="h-4" aria-hidden />;
                    if (par === "[passos]") return <Passos key={i} itens={s.passos ?? []} />;
                    if (par === "↓")
                      return (
                        <p
                          key={i}
                          className={`text-center leading-none font-bold text-ocre ${novo ? "mt-0.5 -mb-1 text-4xl" : "mt-2 text-2xl"}`}
                        >
                          ↓
                        </p>
                      );
                    if (par.includes("\n• ") || par.startsWith("• "))
                      return (
                        <div
                          key={i}
                          className={`${s.lista_verde ? "my-4 rounded-2xl border border-[#8A9A5B] bg-[#F3F5EA] px-2 pt-1.5 pb-3" : margem} ${corpo} ${linha} ${centro ? "text-center" : ""}`}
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
                        className={`${margem} whitespace-pre-line text-balance ${par.startsWith("# ") ? "text-lg" : corpo} ${linha} ${centro ? "text-center" : ""}`}
                      >
                        <TextoCor texto={par.replace(/^# /, "")} />
                      </p>
                    );
                  })}
                {s.ciclo_redondo && <CicloRedondo {...s.ciclo_redondo} />}
              </section>
            ))}
          </div>
          {ens.frase_final && (
            <p
              className={`mt-6 rounded-3xl border border-dourado bg-[#FBF3E3] px-6 py-5 text-center text-lg ${linha} whitespace-pre-line text-vinho ${semana.numero >= 4 ? "font-semibold italic" : "font-semibold"}`}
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
    <div
      className={`grid grid-cols-2 gap-3 text-center ${itens.some((l) => l.icone) ? "mt-[70px] mb-4" : "mt-4"}`}
    >
      {itens.map((l) => (
        <div
          key={l.titulo}
          className={`rounded-2xl border px-2 pt-3 pb-3.5 text-[15px] leading-snug ${
            l.tom === "verde" ? "border-[#8A9A5B] bg-[#F3F5EA]" : "border-dourado bg-[#FBF7F0]"
          }`}
        >
          {l.icone && (
            <img
              src={l.icone}
              alt=""
              className="mx-auto -mt-[70px] h-[107px] w-[107px] rounded-full object-cover"
            />
          )}
          <p
            className={`flex min-h-[44px] items-center justify-center whitespace-pre-line font-bold ${
              l.tom === "verde" ? "text-[#556339]" : "text-vinho"
            }`}
          >
            {l.titulo}
          </p>
          <div
            className={`mx-auto mt-2 mb-2.5 h-0.5 rounded ${l.icone ? "w-20" : "w-10"} ${
              l.tom === "verde" ? "bg-[#8A9A5B]" : "bg-dourado"
            }`}
          />
          {l.legenda.includes("\n\n• ") ? (
            // frases de mais de uma linha, com a bolinha à esquerda (Silvana, 24/12)
            <ul className="space-y-2 pl-0.5 text-left text-foreground">
              {l.legenda.split("\n\n").map((item) => (
                <li key={item} className="flex gap-1.5">
                  <span aria-hidden="true">•</span>
                  <span className="whitespace-pre-line">{item.replace(/^• /, "")}</span>
                </li>
              ))}
            </ul>
          ) : l.legenda.startsWith("• ") ? (
            <ul className="space-y-0.5 pl-3 text-left text-foreground">
              {l.legenda.split("\n").map((item) => (
                <li key={item} className="whitespace-nowrap">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            l.legenda.split("\n\n").map((item, k) => (
              <p
                key={item}
                className={`whitespace-pre-line text-foreground ${k > 0 ? "mt-2" : ""}`}
              >
                {item}
              </p>
            ))
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Emoções e órgãos (semana 5), como no arquivo de Silvana (21/12): a emoção que nutre um órgão
 * acalma a emoção difícil do órgão seguinte, e o ciclo volta ao primeiro.
 */
function Orgaos({
  itens,
}: {
  itens: { icone: string; nome: string; contrai: string; nutre: string }[];
}) {
  const primeiro = itens[0];
  if (!primeiro) return null;
  const volta = itens.length;
  return (
    <ul className="mt-3">
      {[...itens, primeiro].map((o, i) => {
        const proximo = i + 1 < volta ? itens[i + 1] : primeiro;
        // altura da seta: da linha "Nutre" até a linha "Contrai" do órgão seguinte
        const altura = i === volta - 1 ? 139 : 89;
        const longe = Math.max(o.nutre.length, proximo?.contrai.length ?? 0) > 10;
        return (
          <li key={i}>
            {i === volta && (
              <p className="mt-[30px] mb-3 h-5 text-center text-[15px] leading-5 font-bold text-ocre">
                O ciclo volta ao coração
              </p>
            )}
            <div
              className={`flex h-24 items-center gap-3 min-[380px]:gap-4 ${i > 0 && i < volta ? "mt-4" : ""}`}
            >
              <img
                src={o.icone}
                alt=""
                className="h-20 w-20 shrink-0 rounded-full object-cover min-[380px]:h-24 min-[380px]:w-24"
              />
              <div className="relative h-[70px] text-base leading-[22px] whitespace-nowrap">
                <p className="text-lg leading-[26px] font-bold text-vinho">{o.nome}</p>
                <p>
                  Contrai: <span className="font-bold text-vinho">{o.contrai}</span>
                </p>
                <p>
                  Nutre: <span className="font-bold text-[#2F5D4A]">{o.nutre}</span>
                </p>
                {i < volta && (
                  <div
                    className="absolute top-[60px] text-[#2A7286]"
                    style={{ left: longe ? 181 : 156, height: altura }}
                  >
                    <svg width="24" height={altura} viewBox={`0 0 24 ${altura}`} aria-hidden="true">
                      <path
                        d={`M1 2 C 24 8, 24 ${altura - 18}, 7 ${altura - 7}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M0 ${altura - 3} L 5 ${altura - 14} L 12 ${altura - 5} Z`}
                        fill="currentColor"
                      />
                    </svg>
                    <span className="absolute top-[24px] right-[14px] text-[15px] leading-5 font-bold">
                      {o.nutre.includes(" e ") ? "acalmam" : "acalma"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Passos numerados com ícone ao lado, separados por uma linha fina (Silvana, 21/12) */
function Passos({ itens }: { itens: { icone: string; titulo: string; texto: string }[] }) {
  return (
    <ol className="divide-y divide-[#E2D0A8]">
      {itens.map((p) => (
        <li key={p.icone} className="flex items-center gap-3 py-3.5 min-[380px]:gap-4">
          <img
            src={p.icone}
            alt=""
            className="h-[92px] w-[92px] shrink-0 rounded-full object-cover min-[380px]:h-[104px] min-[380px]:w-[104px]"
          />
          <div className="text-base leading-[1.4]">
            {p.titulo && <p className="text-[19px] font-bold text-vinho">{p.titulo}</p>}
            <p className="whitespace-pre-line">
              <TextoNegrito texto={p.texto} />
            </p>
          </div>
        </li>
      ))}
    </ol>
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
