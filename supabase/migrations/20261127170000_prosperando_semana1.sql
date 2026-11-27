-- Prosperando de Dentro para Fora · Semana 1
-- Os textos das práticas ficam no código (src/lib/conteudo-prosperando.ts).
-- Estas linhas existem só para que os registros das participantes possam ser
-- guardados (a tabela "registros" exige que o exercício exista no banco).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000101', 101, 1, 1, 'Prosperando · Semana 1 · Segunda · Escovar os dentes com presença', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000102', 101, 2, 1, 'Prosperando · Semana 1 · Terça · Os pés ao caminhar', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000103', 101, 3, 1, 'Prosperando · Semana 1 · Quarta · Percebendo o lugar onde estou', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000104', 101, 4, 1, 'Prosperando · Semana 1 · Quinta · Meditação: presença por meio dos sons', 'meditacao'),
  ('a1b2c3d4-0000-4000-8000-000000000105', 101, 5, 1, 'Prosperando · Semana 1 · Sexta · Comer de olhos fechados', 'ludica'),
  ('a1b2c3d4-0000-4000-8000-000000000190', 101, 0, 1, 'Prosperando · Semana 1 · Tarefa da Semana: O que eu já tenho', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
