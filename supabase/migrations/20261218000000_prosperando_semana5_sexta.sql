-- Prosperando de Dentro para Fora · Semana 5 · Sexta
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000505', 105, 2, 1, 'Prosperando · Semana 5 · Sexta · Sacudir e soltar', 'ludica')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
