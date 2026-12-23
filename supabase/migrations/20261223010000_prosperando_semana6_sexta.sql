-- Prosperando de Dentro para Fora · Semana 6 · Sexta
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000602', 106, 2, 1, 'Prosperando · Semana 6 · Sexta · Trotando com o meu cavalinho', 'ludica')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
