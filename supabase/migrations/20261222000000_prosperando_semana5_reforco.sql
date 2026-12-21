-- Prosperando de Dentro para Fora · Semana 5 · Tarefa de Reforço (terça)
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000591', 105, 0, 2, 'Prosperando · Semana 5 · Tarefa de Reforço · Que situações contraem o meu corpo?', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
