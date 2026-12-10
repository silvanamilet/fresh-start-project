/**
 * Opções "Outra" / "Em outro local": quando aparecem, o registro mostra uma
 * caixinha para a pessoa escrever qual foi (pedido de Silvana, 10/12/2026).
 */
const LOCAIS = ["Em outro local", "Percebi em outro local", "Outro lugar"];

export function opcaoComCampo(opcoes: string[] | undefined): string | undefined {
  return opcoes?.find((o) => o === "Outra" || LOCAIS.includes(o));
}

export function campoDoOutro(opcao: string, pergunta: string): { pergunta: string; dica: string } {
  if (LOCAIS.includes(opcao))
    return { pergunta: "Em que outro local eu senti?", dica: "Qual local?" };
  const p = pergunta.toLowerCase();
  if (p.includes("emoção"))
    return { pergunta: "Qual foi a outra emoção ou sentimento?", dica: "Escreva aqui" };
  if (p.includes("me senti")) return { pergunta: "Como mais eu me senti?", dica: "Escreva aqui" };
  if (p.includes("sensação") || p.includes("senti"))
    return { pergunta: "Qual foi a outra sensação?", dica: "Qual sensação?" };
  if (p.includes("percebi")) return { pergunta: "O que mais eu percebi?", dica: "Escreva aqui" };
  return { pergunta: "Qual foi?", dica: "Escreva aqui" };
}
