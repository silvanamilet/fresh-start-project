import { TextoNegrito } from "@/components/TextoNegrito";

/** Texto da caixa "A mente viajou?": uma frase por linha, com quebras equilibradas. */
export function TextoViagem({ texto }: { texto: string }) {
  // Depois de "Agora, volte...", o que fazer fica na mesma cor vinho, sem negrito (Silvana, 01/01)
  const volta = texto.split("\n").findIndex((l) => l.startsWith("**v:Agora"));
  return (
    <div className="mt-4 space-y-2 text-center text-lg leading-snug text-oliva">
      {texto
        .replace(/piloto automático/g, "**piloto automático**")
        .split("\n")
        .map((linha, i) => (
          <p
            key={i}
            className={`text-balance ${linha.startsWith("**A minha") ? "!mt-0.5" : ""} ${volta >= 0 && i > volta ? "text-vinho" : ""}`}
          >
            <TextoNegrito texto={linha} />
          </p>
        ))}
    </div>
  );
}
