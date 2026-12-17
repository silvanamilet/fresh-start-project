-- Prosperando de Dentro para Fora · Semana 5 · Quinta
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
-- Esta linha existe só para que os registros possam ser guardados.
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000501', 105, 1, 1, 'Prosperando · Semana 5 · Quinta · Meu corpo contrai ou expande?', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
