/**
 * Avaliação do Projeto Piloto: duas perguntas de um toque + comentário opcional.
 * As respostas vão junto com o registro (chaves "aval_*"). Não é obrigatória.
 */
export const ROTULOS_AVALIACAO: Record<string, string> = {
  aval_como_foi: "Avaliação: como foi fazer",
  aval_sentido: "Avaliação: fez sentido",
  aval_comentario: "Avaliação: comentário",
  gratidao: "Gratidão do dia",
};

const PERGUNTAS = [
  {
    id: "aval_como_foi",
    texto: "Como foi fazer esta prática?",
    opcoes: [
      { emoji: "😊", rotulo: "Fácil" },
      { emoji: "😐", rotulo: "Médio" },
      { emoji: "😕", rotulo: "Difícil" },
    ],
  },
  {
    id: "aval_sentido",
    texto: "Fez sentido para você?",
    opcoes: [
      { emoji: "💛", rotulo: "Muito" },
      { emoji: "🤍", rotulo: "Um pouco" },
      { emoji: "🤔", rotulo: "Ainda não" },
    ],
  },
];

export function AvaliacaoPiloto({
  valores,
  mudar,
}: {
  valores: Record<string, unknown>;
  mudar: (chave: string, valor: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-dourado bg-card p-4">
      <p className="text-center text-xl leading-snug font-bold text-vinho">
        Sua opinião
        <br />é muito importante
      </p>
      <p className="mb-3 text-center text-sm text-muted-foreground">
        Responda com um toque. É rapidinho.
      </p>
      {PERGUNTAS.map((p) => (
        <div key={p.id} className="mb-3">
          <p className="mb-1.5 text-base font-semibold leading-snug">{p.texto}</p>
          <div className="grid grid-cols-3 gap-2">
            {p.opcoes.map((o) => {
              const marcada = valores[p.id] === o.rotulo;
              return (
                <button
                  key={o.rotulo}
                  type="button"
                  onClick={() => mudar(p.id, marcada ? "" : o.rotulo)}
                  className={`rounded-xl border-2 px-1 py-1.5 text-center text-sm transition ${
                    marcada ? "border-vinho bg-[#F6E9E4]" : "border-[#E2D6C6] bg-white"
                  }`}
                >
                  <span className="block text-2xl leading-none">{o.emoji}</span>
                  <span className="mt-1 block">{o.rotulo}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="mb-1.5 text-base font-semibold leading-snug">
        Quer contar alguma coisa?{" "}
        <span className="font-normal text-muted-foreground">(opcional)</span>
      </p>
      <textarea
        rows={2}
        maxLength={1000}
        value={(valores["aval_comentario"] as string) ?? ""}
        onChange={(e) => mudar("aval_comentario", e.target.value)}
        className="w-full rounded-xl border border-input bg-white px-4 py-3 text-lg outline-none focus:border-dourado"
      />
    </div>
  );
}

/** Contagem de vezes que a tarefa foi feita na semana (guardada no celular). */
export function vezesFeitas(id: string): number {
  try {
    return Number(localStorage.getItem(`vezes-${id}`) ?? "0") || 0;
  } catch {
    return 0;
  }
}
export function somarVez(id: string): number {
  const n = vezesFeitas(id) + 1;
  try {
    localStorage.setItem(`vezes-${id}`, String(n));
  } catch {
    /* sem armazenamento: só não conta */
  }
  return n;
}
