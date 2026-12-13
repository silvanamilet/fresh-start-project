/**
 * Caixa de escrever de uma linha que cresce sozinha conforme a pessoa escreve
 * (regra de Silvana, 13/12/2026, para as caixinhas de "Outra" e "Em outro local").
 */
import { useLayoutEffect, useRef, type TextareaHTMLAttributes } from "react";

export function CaixaQueCresce(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [props.value]);
  return <textarea ref={ref} rows={1} {...props} style={{ resize: "none", overflow: "hidden" }} />;
}
