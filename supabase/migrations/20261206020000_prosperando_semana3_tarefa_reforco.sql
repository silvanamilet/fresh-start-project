-- Prosperando · Semana 3 · Tarefa de Reforço
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000391', 103, 0, 2, 'Prosperando · Semana 3 · Tarefa de Reforço · Que alimentos chegaram à minha mente?', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
