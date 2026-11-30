/** Mostra o texto com os trechos entre **asteriscos** em negrito. */
export function TextoNegrito({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
        parte.startsWith("**") ? (
          <span key={i} className="font-semibold">
            {parte.slice(2, -2)}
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
