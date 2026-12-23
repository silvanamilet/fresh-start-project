-- Prosperando de Dentro para Fora · Semana 6 · Quinta
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000601', 106, 1, 1, 'Prosperando · Semana 6 · Quinta · A pausa antes da resposta', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
