import { Check } from "lucide-react";

/** Ícone de cada opção do registro (cartões coloridos aprovados pela Silvana). */
export const ICONE_REGISTRO: Record<string, string> = {
  Pensamentos: "/icones/registro/pensamentos.png",
  "Sensações no corpo": "/icones/registro/sensacoes-no-corpo.png",
  Emoções: "/icones/registro/emocoes.png",
  Pressa: "/icones/registro/pressa.png",
  Leveza: "/icones/registro/leveza.png",
  "Vontade de rir": "/icones/registro/vontade-de-rir.png",
  // "Nada em especial", "Não percebi" e "Outra": botões simples, sem ícone (pedido de Silvana, 11/12)
  "Nada em especial": "-",
  Peso: "/icones/registro/peso.png",
  Calor: "/icones/registro/calor.png",
  Coração: "/icones/registro/coracao.png",
  Peito: "/icones/registro/peito.png",
  Respiração: "/icones/registro/respiracao.png",
  Garganta: "/icones/registro/garganta.png",
  Rosto: "/icones/registro/rosto.png",
  Barriga: "/icones/registro/barriga.png",
  Perna: "/icones/registro/perna.png",
  Ombros: "/icones/registro/ombros.png",
  Costas: "/icones/registro/costas.png",
  // "Outra" aparece sempre como botão simples, sem ícone, com a caixinha embaixo (10/12)
  Outra: "-",
  Preocupações: "/icones/registro/preocupacoes.png",
  "O cheiro": "/icones/registro/o-cheiro.png",
  "A textura": "/icones/registro/a-textura.png",
  "O sabor": "/icones/registro/o-sabor.png",
  "A temperatura": "/icones/registro/a-temperatura.png",
  "Sons perto de mim": "/icones/registro/sons-perto-de-mim.png",
  "Sons longe": "/icones/registro/sons-longe.png",
  "Da natureza (pássaros, vento, chuva)": "/icones/registro/da-natureza-passaros-vento-chuva.png",
  "Da casa": "/icones/registro/da-casa.png",
  "Da rua": "/icones/registro/da-rua.png",
  "O calcanhar tocando o chão": "/icones/registro/o-calcanhar-tocando-o-chao.png",
  "Como é o chão": "/icones/registro/como-e-o-chao.png",
  "O peso passando de um pé para o outro":
    "/icones/registro/o-peso-passando-de-um-pe-para-o-outro.png",
  "Pressa para finalizar": "/icones/registro/pressa-para-finalizar.png",
  "Algo que eu nunca tinha reparado": "/icones/registro/algo-que-eu-nunca-tinha-reparado.png",
  "Formas, cores e materiais": "/icones/registro/formas-cores-e-materiais.png",
  "Sons que eu não tinha notado": "/icones/registro/sons-que-eu-nao-tinha-notado.png",
  "Onde o meu corpo estava apoiado": "/icones/registro/onde-o-meu-corpo-estava-apoiado.png",
  "Isso eu já sabia": "/icones/registro/isso-eu-ja-sabia.png",
  "Isso é óbvio": "/icones/registro/isso-e-obvio.png",
  "Não percebi nenhum": "/icones/registro/nao-percebi-nenhum.png",
  "Isso é simples": "/icones/registro/isso-e-simples.png",
  "Sou assim mesmo": "/icones/registro/sou-assim-mesmo.png",
  Alegria: "/icones/registro/alegria.png",
  Emoção: "/icones/registro/emocao.png",
  Incômodo: "/icones/registro/estranhamento.png",
  "Partes do corpo tensas": "/icones/registro/partes-do-corpo-tensas.png",
  "Que eu estava no piloto automático": "/icones/registro/que-eu-estava-no-piloto-automatico.png",
  "Que eu estava presente": "/icones/registro/que-eu-estava-presente.png",
  "Vergonha de falar em voz alta": "/icones/registro/vergonha-de-falar-em-voz-alta.png",
  "Os braços subindo e descendo": "/icones/registro/os-bracos-subindo-e-descendo.png",
  "Vontade de acelerar o movimento": "/icones/registro/vontade-de-acelerar-o-movimento.png",
  "No que já passou": "/icones/registro/no-que-ja-passou.png",
  "No que ainda vai acontecer": "/icones/registro/no-que-ainda-vai-acontecer.png",
  "Numa preocupação": "/icones/registro/numa-preocupacao.png",
  "No celular": "/icones/registro/no-celular.png",
  "No que eu estava fazendo": "/icones/registro/no-que-eu-estava-fazendo.png",
  Tensão: "/icones/registro/tensao.png",
  Cansaço: "/icones/registro/cansaco.png",
  Dor: "/icones/registro/dor.png",
  Conforto: "/icones/registro/conforto.png",
  "Vontade de me espreguiçar": "/icones/registro/vontade-de-me-espreguicar.png",
  Expansão: "/icones/registro/expansao.png",
  Aperto: "/icones/registro/aperto.png",
  "Não percebi": "-",
  "Calor ou frio": "/icones/registro/calor.png",
  "A respiração": "/icones/registro/respiracao.png",
  "Sons do meu corpo": "/icones/registro/sons-do-meu-corpo.png",
  "A temperatura da água": "/icones/app/s2-d1-3.png",
  "A água escorrendo pelo corpo": "/icones/app/s2-d1-4.png",
  "O cheiro do sabonete": "/icones/app/s2-d1v2-5.png",
};

/** Ícones com a mesma mulher da explicação de cada aula (vale antes do ICONE_REGISTRO). */
/** Marca uma opção que fica sem ícone, mesmo quando as outras da pergunta têm. */
export const SEM_ICONE = "-";

const ICONE_POR_AULA: Record<string, Record<string, string>> = {
  "a1b2c3d4-0000-4000-8000-000000000103": {
    "Onde o meu corpo estava apoiado": "/icones/registro/aula/a05-1.png",
    "A respiração": "/icones/registro/aula/a05-2.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000202": {
    "No que eu estava fazendo": "/icones/registro/aula/a11-1v2.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000101": {
    Preocupações: "/icones/registro/aula/a01-1.png",
    "Sensações no corpo": "/icones/registro/aula/a01-2.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000105": {
    "O cheiro": "/icones/registro/aula/a02-1.png",
    "A textura": "/icones/registro/aula/a02-2.png",
    "O sabor": "/icones/registro/aula/a02-3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000104": {
    "Sons perto de mim": "/icones/registro/aula/a03-1.png",
    "Sons do meu corpo": "/icones/registro/aula/a03-3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000102": {
    "O calcanhar tocando o chão": "/icones/registro/aula/a04-1.png",
    "O peso passando de um pé para o outro": "/icones/registro/aula/a04-2.png",
    "Sensações no corpo": "/icones/registro/aula/a04-3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000190": {
    Alegria: "/icones/registro/aula/a06-1.png",
    Emoção: "/icones/registro/aula/a06-2.png",
    Incômodo: "/icones/registro/aula/a06-3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000191": {
    "Isso eu já sabia": "/icones/registro/aula/a07-5.png",
    "Sou assim mesmo": "/icones/registro/aula/a07-6.png",
    "Não percebi nenhum": "/icones/registro/aula/a07-7.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000201": {
    "Partes do corpo tensas": "/icones/registro/aula/a08-1v2.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000205": {
    "Que eu estava presente": "/icones/registro/aula/a09-1.png",
    "Vergonha de falar em voz alta": "/icones/registro/aula/a09-2.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000204": {
    "Os braços subindo e descendo": "/icones/registro/aula/a10-1v2.png",
    "Sensações no corpo": "/icones/registro/aula/a10-2v2.png",
    "Vontade de acelerar o movimento": "/icones/registro/aula/a10-3v2.png",
    Leveza: "/icones/registro/aula/a10-leveza.png",
    Emoções: "/icones/registro/aula/a10-emocoes.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000203": {
    Cansaço: "/icones/registro/aula/a12-1.png",
    Dor: "/icones/registro/aula/a12-2.png",
    "Vontade de me espreguiçar": "/icones/registro/aula/a12-3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000290": {
    Coração: "/icones/registro/aula/a13-1.png",
    Peito: "/icones/registro/aula/a13-2.png",
    Respiração: "/icones/registro/aula/a13-3.png",
    Garganta: "/icones/registro/aula/a13-4.png",
    Rosto: "/icones/registro/aula/a13-5.png",
    Barriga: "/icones/registro/aula/a13-6.png",
    Perna: "/icones/registro/aula/a13-7.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000304": {
    Notícias: "/icones/registro/aula/a17-h1.png",
    "Redes sociais": "/icones/registro/aula/a17-h2.png",
    Mensagens: "/icones/registro/aula/a17-h3.png",
    Vídeos: "/icones/registro/aula/a17-h4.png",
    Trabalho: "/icones/registro/aula/a17-h5.png",
    "Conversa com alguém querido": "/icones/registro/aula/a17-h6.png",
    "Me fortaleceu": "/icones/registro/aula/a17-k1.png",
    "Me desgastou": "/icones/registro/aula/a17-k2.png",
    "Foi neutro": "/icones/registro/aula/a17-k3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000302": {
    Cabeça: "/icones/registro/aula/a18-p1.png",
    Garganta: "/icones/registro/aula/a18-p2.png",
    Peito: "/icones/registro/aula/a18-p3.png",
    Estômago: "/icones/registro/aula/a18-p4.png",
    Ombros: "/icones/registro/aula/a18-p5.png",
    Mãos: "/icones/registro/aula/a18-p6.png",
    Minhas: "/icones/registro/aula/a18-c1.png",
    "De outras pessoas": "/icones/registro/aula/a18-c2.png",
    // Semana 3: "Não percebi" aparece sem ícone, embaixo dos dois cartões (pedido de Silvana, 08/12)
    "Não percebi": SEM_ICONE,
    "Percebi em outro local": SEM_ICONE,
  },
  "a1b2c3d4-0000-4000-8000-000000000303": {
    Organizado: "/icones/registro/aula/a19-l1.png",
    Bagunçado: "/icones/registro/aula/a19-l2.png",
    Barulhento: "/icones/registro/aula/a19-l3.png",
    Tranquilo: "/icones/registro/aula/a19-l4.png",
    Iluminado: "/icones/registro/aula/a19-l5.png",
    Escuro: "/icones/registro/aula/a19-l6.png",
    "Mais leve": "/icones/registro/aula/a19-s1.png",
    "Mais energia": "/icones/registro/aula/a19-s2.png",
    Igual: "/icones/registro/aula/a19-s3.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000305": {
    "Foi divertido": "/icones/registro/aula/a16-a1.png",
    "Foi difícil, mas continuei": "/icones/registro/aula/a16-a2.png",
    "A mão voltou muitas vezes": "/icones/registro/aula/a16-a3.png",
    "Não consegui perceber": "/icones/registro/aula/a16-a4.png",
  },
  "a1b2c3d4-0000-4000-8000-000000000291": {
    Peito: "/icones/registro/aula/a14-1.png",
    Garganta: "/icones/registro/aula/a14-2.png",
    Barriga: "/icones/registro/aula/a14-3.png",
    Ombros: "/icones/registro/aula/a14-4.png",
    Perna: "/icones/registro/aula/a14-5.png",
    Rosto: "/icones/registro/aula/a14-6.png",
    Costas: "/icones/registro/aula/a14-7.png",
    "Em outro local": "/icones/registro/aula/a14-8.png",
  },
};

let aulaAtual = "";
/** A página da prática/tarefa informa qual aula está aberta. */
export function definirAulaAtual(id: string) {
  aulaAtual = id;
}
export function iconeDoRegistro(op: string) {
  return ICONE_POR_AULA[aulaAtual]?.[op] ?? ICONE_REGISTRO[op];
}

/** Verdadeiro quando todas as opções têm ícone: aí o registro aparece em cartões. */
export function temIcones(opcoes: string[]) {
  return opcoes.length > 0 && opcoes.every((o) => iconeDoRegistro(o));
}

/** Opções do registro como cartões com ícone: toca para marcar, toca de novo para desmarcar. */
export function CartoesIcones({
  opcoes,
  marcadas,
  alternar,
  icones,
  destaque,
  porLinha,
}: {
  opcoes: string[];
  marcadas: string[];
  alternar: (op: string) => void;
  /** Ícones próprios da pergunta (têm prioridade sobre os da aula) */
  icones?: Record<string, string> | undefined;
  /**
   * Modelo dos registros a partir da semana 3: duas colunas, ícone grande
   * "saindo" do cartão (o cartão começa no meio do ícone) e bolinha de marcar
   * embaixo do nome.
   */
  destaque?: boolean;
  /** Quantos ícones por linha (2 = ícones maiores). Sem valor: regra automática. */
  porLinha?: 2 | 3;
}) {
  // Modelo 1 (Silvana, 12/12): "Não percebi" / "Nada em especial" ganham ícone quando completam
  // uma grade de 6; se já houver 6 ícones, viram botão simples ao lado de "Outra".
  const neutros = ["Não percebi", "Nada em especial"];
  const base = opcoes.filter((op) => (icones?.[op] ?? iconeDoRegistro(op)) !== SEM_ICONE);
  const completaGrade = base.length === 5;
  const iconeDe = (op: string) =>
    icones?.[op] && icones[op] !== SEM_ICONE
      ? icones[op]
      : completaGrade && neutros.includes(op)
        ? "/icones/registro/nada-em-especial.png"
        : (icones?.[op] ?? iconeDoRegistro(op));
  const comIcone = opcoes.filter((op) => iconeDe(op) !== SEM_ICONE);
  const semIcone = opcoes.filter((op) => iconeDe(op) === SEM_ICONE);
  if (destaque) {
    return (
      <>
        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-16">
          {comIcone.map((op, i) => {
            const sel = marcadas.includes(op);
            const sozinho = comIcone.length % 2 === 1 && i === comIcone.length - 1;
            return (
              <button
                key={op}
                type="button"
                onClick={() => alternar(op)}
                aria-pressed={sel}
                className={`relative flex flex-col items-center rounded-2xl border-2 px-2 pt-14 pb-3 text-center transition active:scale-[0.97] ${
                  sozinho ? "col-span-2 mx-auto w-[calc(50%-6px)]" : ""
                } ${sel ? "border-vinho bg-[#F6E9E4]" : "border-[#C6B3A2] bg-white"}`}
              >
                <img
                  src={iconeDe(op)}
                  alt=""
                  className="absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full"
                  loading="lazy"
                />
                <span
                  className={`w-full text-[16px] leading-tight ${sel ? "font-semibold text-vinho" : ""}`}
                >
                  {op}
                </span>
                <span
                  className={`mt-2 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    sel ? "border-vinho bg-vinho text-white" : "border-[#C6B3A2] bg-white"
                  }`}
                >
                  {sel && <Check size={12} strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
        <BotoesSemIcone opcoes={semIcone} marcadas={marcadas} alternar={alternar} />
      </>
    );
  }
  // Linhas: 5 opções = 2 maiores em cima + 3 embaixo; 4 = 2 + 2; senão, de 3 em 3.
  const n = comIcone.length;
  const linhas: string[][] = [];
  if (porLinha === 2) for (let i = 0; i < n; i += 2) linhas.push(comIcone.slice(i, i + 2));
  else if (n === 5) linhas.push(comIcone.slice(0, 2), comIcone.slice(2));
  else if (n === 4) linhas.push(comIcone.slice(0, 2), comIcone.slice(2));
  else for (let i = 0; i < n; i += 3) linhas.push(comIcone.slice(i, i + 3));
  return (
    <>
      <div className="space-y-2">
        {linhas.map((linha, li) => {
          const grande = linha.length <= 2;
          return (
            <div key={li} className={`grid gap-2 ${grande ? "grid-cols-2" : "grid-cols-3"}`}>
              {linha.map((op) => {
                const sel = marcadas.includes(op);
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={() => alternar(op)}
                    aria-pressed={sel}
                    className={`relative flex flex-col items-center gap-1.5 rounded-2xl border-2 px-1 pt-3 pb-3 text-center transition active:scale-[0.97] ${
                      sel ? "border-vinho bg-[#F6E9E4]" : "border-[#C6B3A2] bg-white"
                    }`}
                  >
                    {sel && (
                      <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-vinho text-white">
                        <Check size={13} strokeWidth={3} />
                      </span>
                    )}
                    <img
                      src={iconeDe(op)}
                      alt=""
                      className={`rounded-full ${grande ? "h-[104px] w-[104px]" : "h-[84px] w-[84px]"}`}
                      loading="lazy"
                    />
                    <span
                      className={`w-full leading-tight ${grande ? "text-[17px]" : !op.includes(" ") && op.length >= 11 ? "text-[12.5px]" : "text-[14px]"} ${sel ? "font-semibold text-vinho" : ""}`}
                    >
                      {op}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
      <BotoesSemIcone opcoes={semIcone} marcadas={marcadas} alternar={alternar} />
    </>
  );
}

/** "Não percebi", "Outra", "Percebi em outro local": botões simples, sem ícone, lado a lado. */
function BotoesSemIcone({
  opcoes: semIcone,
  marcadas,
  alternar,
}: {
  opcoes: string[];
  marcadas: string[];
  alternar: (op: string) => void;
}) {
  return (
    <>
      {semIcone.length > 0 && (
        <div className="mt-4 flex justify-center gap-3">
          {semIcone.map((op) => {
            const sel = marcadas.includes(op);
            return (
              <button
                key={op}
                type="button"
                onClick={() => alternar(op)}
                aria-pressed={sel}
                className={`flex w-[calc(50%-6px)] items-center justify-center gap-2 rounded-2xl border-2 px-2 py-3 text-center text-[16px] leading-snug transition active:scale-[0.97] ${
                  sel
                    ? "border-vinho bg-[#F6E9E4] font-semibold text-vinho"
                    : "border-[#C6B3A2] bg-white"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    sel ? "border-vinho bg-vinho text-white" : "border-[#C6B3A2] bg-white"
                  }`}
                >
                  {sel && <Check size={12} strokeWidth={3} />}
                </span>
                {op}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
