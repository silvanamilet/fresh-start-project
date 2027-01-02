import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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

/** Botão que abre a avaliação na página final, depois do registro (Silvana, 01/01/2027). */
export function BotaoOpiniao({ id, oque }: { id: string; oque: "esta tarefa" | "este exercício" }) {
  const [aberta, setAberta] = useState(false);
  const [v, setV] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<"" | "enviando" | "enviada" | "erro">("");
  const dadas = Object.fromEntries(Object.entries(v).filter(([, x]) => x.trim()));
  const enviar = async () => {
    setEstado("enviando");
    try {
      const { data } = await supabase.auth.getUser();
      if (!data.user) throw new Error("sem sessão");
      const { error } = await supabase
        .from("registros")
        .insert({ usuario_id: data.user.id, exercicio_id: id, respostas: dadas });
      if (error) throw error;
      setEstado("enviada");
    } catch (e) {
      console.warn("Opinião não enviada ao banco:", e);
      setEstado("erro");
    }
  };
  if (estado === "enviada")
    return (
      <p className="my-7 rounded-3xl border-2 border-dourado bg-[#FBF1DC] px-6 py-4 text-center text-lg leading-snug font-semibold text-vinho">
        Gratidão por contar!
      </p>
    );
  return (
    <div className="my-7">
      <button
        type="button"
        aria-expanded={aberta}
        onClick={() => setAberta(!aberta)}
        className="flex w-full items-center justify-between gap-3 rounded-3xl border-2 border-dourado bg-[#FBF1DC] px-6 py-4 text-left text-lg leading-snug font-semibold text-vinho"
      >
        <span>
          Conte como foi para você
          <br />
          fazer {oque}
        </span>
        <ChevronDown size={24} className={`shrink-0 transition ${aberta ? "rotate-180" : ""}`} />
      </button>
      {aberta && (
        <div className="fade-in-up mt-4 text-left">
          <AvaliacaoPiloto valores={v} mudar={(k, x) => setV((a) => ({ ...a, [k]: x }))} />
          {estado === "erro" && (
            <p className="mt-3 text-center text-base text-destructive">
              Não foi possível enviar agora. Tente de novo.
            </p>
          )}
          <button
            type="button"
            disabled={!Object.keys(dadas).length || estado === "enviando"}
            onClick={() => void enviar()}
            className="mt-4 w-full rounded-full bg-ocre px-6 py-3.5 text-lg font-semibold text-white transition active:scale-[0.98] disabled:opacity-50"
          >
            Enviar
          </button>
        </div>
      )}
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
