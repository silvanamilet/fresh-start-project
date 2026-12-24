/**
 * Opções "Outra" / "Em outro local": quando aparecem, o registro mostra uma
 * caixinha para a pessoa escrever qual foi (pedido de Silvana, 10/12/2026).
 */
const LOCAIS = ["Em outro local", "Percebi em outro local", "Outro lugar"];

export function opcaoComCampo(opcoes: string[] | undefined): string | undefined {
  return opcoes?.find((o) => o === "Outra" || o === "Outro" || LOCAIS.includes(o));
}

export function campoDoOutro(opcao: string, pergunta: string): { pergunta: string; dica: string } {
  if (LOCAIS.includes(opcao))
    return { pergunta: "Em que outro local você sentiu?", dica: "Qual local?" };
  const p = pergunta.toLowerCase();
  if (p.startsWith("onde") && p.includes("no corpo"))
    return { pergunta: "Em que outro local você sentiu?", dica: "Qual local?" };
  if (p.includes("emoção") || p.includes("sentiu ao lembrar"))
    return { pergunta: "Qual foi a outra emoção\nou sentimento?", dica: "Escreva aqui" };
  if (p.includes("se sentiu"))
    return { pergunta: "Como mais você se sentiu?", dica: "Escreva aqui" };
  if (p.includes("sensação") || p.includes("sentiu"))
    return { pergunta: "Qual foi a outra sensação?", dica: "Qual sensação?" };
  if (p.includes("chegou")) return { pergunta: "O que mais chegou?", dica: "Escreva aqui" };
  if (p.includes("perceb")) return { pergunta: "O que mais você percebeu?", dica: "Escreva aqui" };
  return { pergunta: "Qual foi?", dica: "Escreva aqui" };
}
