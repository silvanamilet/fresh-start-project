-- Prosperando de Dentro para Fora · Semana 3 · Terça e Quarta
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000302', 103, 4, 1, 'Prosperando · Semana 3 · Terça · Do pensamento automático ao olhar consciente', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000303', 103, 5, 1, 'Prosperando · Semana 3 · Quarta · O ambiente que me cerca', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
