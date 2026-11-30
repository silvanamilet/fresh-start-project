-- Prosperando de Dentro para Fora · Tarefa de Reforço da semana 1 e semana 2
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
-- Estas linhas existem só para que os registros ("Fiz") possam ser guardados.
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000191', 101, 0, 2, 'Prosperando · Semana 1 · Tarefa de Reforço: Tenho sabotadores inconscientes?', 'tarefa'),
  ('a1b2c3d4-0000-4000-8000-000000000201', 102, 1, 1, 'Prosperando · Semana 2 · Quinta · Banho com presença', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000205', 102, 2, 1, 'Prosperando · Semana 2 · Sexta · A bolinha narra o meu dia', 'ludica'),
  ('a1b2c3d4-0000-4000-8000-000000000204', 102, 3, 1, 'Prosperando · Semana 2 · Segunda · Meditação: O Pássaro Observador', 'meditacao'),
  ('a1b2c3d4-0000-4000-8000-000000000202', 102, 4, 1, 'Prosperando · Semana 2 · Terça · Encontro com a bolinha', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000203', 102, 5, 1, 'Prosperando · Semana 2 · Quarta · Como está o meu corpo agora?', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000290', 102, 0, 1, 'Prosperando · Semana 2 · Tarefa de Prosperidade: Quem deixou algo de bom em mim?', 'tarefa'),
  ('a1b2c3d4-0000-4000-8000-000000000291', 102, 0, 2, 'Prosperando · Semana 2 · Tarefa de Reforço: Quando eu fui piloto ou carona?', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
