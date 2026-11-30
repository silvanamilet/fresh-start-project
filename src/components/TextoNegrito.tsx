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
