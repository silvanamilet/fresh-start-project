/** "← Página anterior" embaixo do botão principal das páginas das práticas e tarefas (vistoria da semana 2). */
export function PaginaAnterior({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 block w-full py-2 text-center text-lg text-oliva underline-offset-4 active:underline"
    >
      ← Página anterior
    </button>
  );
}
