-- Prosperando de Dentro para Fora · Semana 5 · Terça
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000502', 105, 4, 1, 'Prosperando · Semana 5 · Terça · Onde eu sinto?', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
