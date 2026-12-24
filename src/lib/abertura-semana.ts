/**
 * Onde a página da semana abre (ideia de Silvana, 24/12/2026).
 * - Primeira vez na semana: no início, com a abertura completa.
 * - Depois que a pessoa viu a abertura: na frase da semana.
 * - Segunda-feira, na primeira vez do dia: no início, para relembrar o convite.
 * Fica guardado no celular da pessoa.
 */
const CHAVE_SEMANAS = "prosperando:abertura-vista";
const CHAVE_SEGUNDA = "prosperando:segunda-vista";

/** "hoje" vem como AAAA-MM-DD, no horário de Brasília */
const ehSegunda = (hoje: string) => new Date(`${hoje}T12:00:00`).getDay() === 1;

function semanasVistas(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_SEMANAS) ?? "[]") as unknown;
    return Array.isArray(v) ? (v as number[]) : [];
  } catch {
    return [];
  }
}

export function abrirNaFrase(semana: number, hoje: string): boolean {
  if (!semanasVistas().includes(semana)) return false;
  try {
    if (ehSegunda(hoje) && localStorage.getItem(CHAVE_SEGUNDA) !== hoje) return false;
  } catch {
    /* sem armazenamento */
  }
  return true;
}

export function marcarAberturaVista(semana: number, hoje: string) {
  try {
    const vistas = semanasVistas();
    if (!vistas.includes(semana))
      localStorage.setItem(CHAVE_SEMANAS, JSON.stringify([...vistas, semana]));
    if (ehSegunda(hoje)) localStorage.setItem(CHAVE_SEGUNDA, hoje);
  } catch {
    /* sem armazenamento */
  }
}
