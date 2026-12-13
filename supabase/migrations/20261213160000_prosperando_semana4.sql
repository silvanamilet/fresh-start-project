-- Prosperando de Dentro para Fora · Semana 4 (práticas e tarefas)
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
-- Estas linhas existem só para que os registros possam ser guardados.
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000401', 104, 1, 1, 'Prosperando · Semana 4 · Quinta · Acolher o que sinto', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000405', 104, 2, 1, 'Prosperando · Semana 4 · Sexta · Bolhas de sabão', 'ludica'),
  ('a1b2c3d4-0000-4000-8000-000000000404', 104, 3, 1, 'Prosperando · Semana 4 · Segunda · Gratidão pelos meus cinco sentidos', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000402', 104, 4, 1, 'Prosperando · Semana 4 · Terça · Da queixa à pergunta', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000403', 104, 5, 1, 'Prosperando · Semana 4 · Quarta · Acolher e transformar', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000490', 104, 0, 1, 'Prosperando · Semana 4 · Tarefa de Prosperidade · Pessoas prósperas que me inspiram', 'tarefa'),
  ('a1b2c3d4-0000-4000-8000-000000000491', 104, 0, 2, 'Prosperando · Semana 4 · Tarefa de Reforço · Aceitação passiva ou aceitação ativa?', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
