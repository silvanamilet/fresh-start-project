-- Prosperando de Dentro para Fora · Semana 5 · Quarta
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000503', 105, 5, 1, 'Prosperando · Semana 5 · Quarta · Da emoção que contrai à que nutre', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
