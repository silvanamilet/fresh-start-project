import type React from "react";

/** Mostra o texto com os trechos entre **asteriscos** em negrito. */
export function TextoNegrito({ texto, semi }: { texto: string; semi?: boolean | undefined }) {
  return (
    <>
      {texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i, partes) =>
        parte.startsWith("**") ? (
          // semi: os destaques do texto ficam em semi-negrito; as chamadas em maiúsculas
          // (PRESENÇA, PERCEPÇÃO...) continuam em negrito (comparação pedida por Silvana, 14/12)
          <span
            key={i}
            className={
              semi &&
              parte.slice(2, -2) !== parte.slice(2, -2).toUpperCase() &&
              // o título do cartão (primeira linha inteira em negrito) continua em negrito
              !(i === 1 && partes[0] === "" && (partes[2] ?? "").startsWith("\n"))
                ? "font-semibold"
                : // **v:palavra** em vinho e **g:palavra** em verde (cores dos arquivos de Silvana)
                  parte.startsWith("**v:")
                  ? "font-bold text-vinho"
                  : parte.startsWith("**o:")
                    ? "font-bold text-oliva"
                    : // **c:palavra** em ocre
                      parte.startsWith("**c:")
                      ? "font-bold text-ocre"
                    : parte.startsWith("**g:")
                      ? "font-bold text-[#2F5D4A]"
                      : // **z:palavra** em azul-petróleo
                        parte.startsWith("**z:")
                        ? "font-bold text-[#215968]"
                        : "font-bold"
            }
          >
            {parte.slice(2, -2).replace(/^[vgzoc]:/, "")}
          </span>
        ) : (
          parte
        ),
      )}
    </>
  );
}

/** Ícone redondo de um passo (imagem aprovada pela Silvana). */
export function IconePasso({ src }: { src: string }) {
  const bolinha = src.includes("digo-bolinha");
  return bolinha ? (
    <img src={src} alt="" className="h-14 w-14 shrink-0" loading="lazy" />
  ) : (
    <img
      src={src}
      alt=""
      className="h-11 w-11 shrink-0 rounded-full border border-dourado/60 bg-marfim2 object-cover"
      loading="lazy"
    />
  );
}

/**
 * Passo com ícone grande "na frente da caixa" (formato aprovado pela Silvana no protótipo):
 * o círculo colorido fica à esquerda e a caixa do texto começa por trás dele.
 */
export function PassoComIcone({
  icone,
  children,
  grande,
}: {
  icone: string;
  children: React.ReactNode;
  /** Ícone maior (semana 4 em diante, como nos arquivos de Silvana de 14/12: 1,07 pol.) */
  grande?: boolean | undefined;
}) {
  return (
    <li className={`relative flex items-center ${grande ? "min-h-[112px]" : "min-h-[96px]"}`}>
      <img
        src={icone}
        alt=""
        loading="lazy"
        className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full drop-shadow-sm ${grande ? "h-[107px] w-[107px]" : "h-[90px] w-[90px]"}`}
      />
      <div
        className={`flex flex-1 items-center rounded-2xl border border-[#C6B3A2] bg-card py-3 pr-4 text-lg leading-snug ${grande ? "ml-[53px] min-h-[100px] pl-[64px]" : "ml-[45px] min-h-[84px] pl-[56px]"}`}
      >
        <div className="w-full whitespace-pre-line">{children}</div>
      </div>
    </li>
  );
}

/** Mostra em que etapa a pessoa está, para ela saber que ainda tem tela pela frente. */
export function Etapas({ atual, nomes }: { atual: number; nomes: string[] }) {
  return (
    <div className="mb-6" aria-label={`Etapa ${atual} de ${nomes.length}`}>
      <div className="flex gap-1.5">
        {nomes.map((n, i) => (
          <span
            key={n}
            className={`h-1.5 flex-1 rounded-full ${i < atual ? "bg-ocre" : "bg-dourado/30"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-sm text-oliva">
        Etapa {atual} de {nomes.length} · <span className="font-semibold">{nomes[atual - 1]}</span>
        {atual < nomes.length && (
          <span className="text-muted-foreground"> · depois: {nomes[atual]}</span>
        )}
      </p>
    </div>
  );
}

const VERBOS_INICIAIS = [
  "Perceba",
  "Observe",
  "Sinta",
  "Note",
  "Repare",
  "Escute",
  "Respire",
  "Olhe",
  "Imagine",
  "Feche",
];

/** Deixa em semi-negrito o verbo que abre o passo (Perceba, Observe, Sinta...). */
export function VerboInicial({ texto }: { texto: string }) {
  const m = texto.match(/^(\S+?)([\s,:].*)$/s);
  const verbo = m?.[1] ?? "";
  const resto = m?.[2] ?? "";
  if (!m || !VERBOS_INICIAIS.includes(verbo)) return <TextoNegrito texto={texto} />;
  return (
    <>
      <span className="font-bold">{verbo}</span>
      <TextoNegrito texto={resto} />
    </>
  );
}

/**
 * Texto de um passo da prática no padrão da semana 4 (Silvana, 14/12):
 * - a chamada (primeira linha inteira em negrito, uma palavra só) em maiúsculas e vinho;
 * - um pequeno espaço (como a linha de tamanho 5 nos arquivos dela) depois da chamada
 *   e antes de cada bolinha;
 * - as bolinhas com a frase alinhada depois da bolinha.
 */
export function TextoPasso({ texto }: { texto: string }) {
  const linhas = texto.split("\n");
  return (
    <>
      {linhas.map((linha, i) => {
        const titulo = i === 0 && linhas.length > 1 && /^\*\*[^*]+\*\*$/.test(linha);
        if (titulo) {
          // "^" no início: manter como está escrito (sem MAIÚSCULAS)
          const manter = linha.slice(2, -2).startsWith("^");
          const t = manter ? linha.slice(3, -2) : linha.slice(2, -2);
          return (
            <span
              key={i}
              className={`block font-bold text-vinho ${
                // chamada curta (até 4 palavras) vai em MAIÚSCULAS
                !manter && t.trim().split(/\s+/).length <= 4 && !t.trim().endsWith(":")
                  ? "uppercase tracking-wide"
                  : ""
              }`}
            >
              {t}
            </span>
          );
        }
        const ehNegrito = (l: string | undefined) => /^\*\*[^*]+\*\*$/.test(l ?? "");
        const temTitulo = linhas.length > 1 && ehNegrito(linhas[0]);
        // subtítulo: segunda linha inteira em negrito logo depois da chamada (ex.: RECONHECER / O que aconteceu?)
        if (temTitulo && i === 1 && ehNegrito(linha) && linhas.length > 2) {
          return (
            <span key={i} className="block font-bold text-vinho">
              {linha.slice(2, -2)}
            </span>
          );
        }
        const temSubtitulo = temTitulo && linhas.length > 2 && ehNegrito(linhas[1]);
        const depoisDoTitulo = temSubtitulo ? i === 2 : temTitulo && i === 1;
        const bolinha = linha.startsWith("• ");
        // frase que continua uma bolinha (ex.: a fala depois de "diga:") fica alinhada ao texto da bolinha
        const continuaBolinha = !bolinha && i > 0 && (linhas[i - 1] ?? "").startsWith("• ");
        const espaco = depoisDoTitulo || (bolinha && i > 0) ? "mt-[7px]" : "";
        return bolinha ? (
          <span key={i} className={`flex gap-2 ${espaco}`}>
            <span aria-hidden="true">•</span>
            <span>
              <TextoNegrito texto={linha.slice(2)} />
            </span>
          </span>
        ) : (
          <span key={i} className={`block ${espaco} ${continuaBolinha ? "pl-[14px]" : ""}`}>
            <TextoNegrito texto={linha} />
          </span>
        );
      })}
    </>
  );
}
