-- Prosperando de Dentro para Fora · Semana 3 (quinta e sexta)
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
-- Estas linhas existem só para que os registros possam ser guardados.
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000301', 103, 1, 1, 'Prosperando · Semana 3 · Quinta · Sentir a gratidão no corpo', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000305', 103, 2, 1, 'Prosperando · Semana 3 · Sexta · A outra mão', 'ludica')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
