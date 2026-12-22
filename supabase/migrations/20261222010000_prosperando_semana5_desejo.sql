-- Prosperando de Dentro para Fora · Semana 5 · Tarefa de Prosperidade (quinta)
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000590', 105, 0, 1, 'Prosperando · Semana 5 · Tarefa de Prosperidade · Desenhando um desejo que faz o meu corpo expandir', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
