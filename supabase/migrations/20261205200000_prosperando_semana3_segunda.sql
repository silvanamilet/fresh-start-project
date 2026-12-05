-- Prosperando de Dentro para Fora · Semana 3 · Segunda
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000304', 103, 3, 1, 'Prosperando · Semana 3 · Segunda · O celular com presença', 'exercicio')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
