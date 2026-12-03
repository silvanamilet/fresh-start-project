import { Check } from "lucide-react";

/** Ícone de cada opção do registro (cartões coloridos aprovados pela Silvana). */
export const ICONE_REGISTRO: Record<string, string> = {
  Pensamentos: "/icones/registro/pensamentos.png",
  "Sensações no corpo": "/icones/registro/sensacoes-no-corpo.png",
  Emoções: "/icones/registro/emocoes.png",
  Pressa: "/icones/registro/pressa.png",
  Leveza: "/icones/registro/leveza.png",
  "Vontade de rir": "/icones/registro/vontade-de-rir.png",
  "Nada em especial": "/icones/registro/nada-em-especial.png",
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
  "Não percebi": "/icones/registro/nada-em-especial.png",
  "Calor ou frio": "/icones/registro/calor.png",
  "A respiração": "/icones/registro/respiracao.png",
  "Sons do meu corpo": "/icones/registro/sons-do-meu-corpo.png",
  "A temperatura da água": "/icones/app/s2-d1-3.png",
  "A água escorrendo pelo corpo": "/icones/app/s2-d1-4.png",
  "O cheiro do sabonete": "/icones/app/s2-d1-5.png",
};

/** Verdadeiro quando todas as opções têm ícone: aí o registro aparece em cartões. */
export function temIcones(opcoes: string[]) {
  return opcoes.length > 0 && opcoes.every((o) => ICONE_REGISTRO[o]);
}

/** Opções do registro como cartões com ícone: toca para marcar, toca de novo para desmarcar. */
export function CartoesIcones({
  opcoes,
  marcadas,
  alternar,
}: {
  opcoes: string[];
  marcadas: string[];
  alternar: (op: string) => void;
}) {
  // Linhas: 5 opções = 2 maiores em cima + 3 embaixo; 4 = 2 + 2; senão, de 3 em 3.
  const n = opcoes.length;
  const linhas: string[][] = [];
  if (n === 5) linhas.push(opcoes.slice(0, 2), opcoes.slice(2));
  else if (n === 4) linhas.push(opcoes.slice(0, 2), opcoes.slice(2));
  else for (let i = 0; i < n; i += 3) linhas.push(opcoes.slice(i, i + 3));
  return (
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
                    src={ICONE_REGISTRO[op]}
                    alt=""
                    className={`rounded-full ${grande ? "h-[104px] w-[104px]" : "h-[84px] w-[84px]"}`}
                    loading="lazy"
                  />
                  <span
                    className={`w-full leading-tight ${grande ? "text-[17px]" : "text-[14px]"} ${sel ? "font-semibold text-vinho" : ""}`}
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
  );
}
