-- Prosperando de Dentro para Fora · Semana 7
-- Os textos ficam no código (src/lib/semana-7.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000701', 107, 1, 1, 'Prosperando · Semana 7 · Quinta · A fita da gratidão', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000702', 107, 2, 1, 'Prosperando · Semana 7 · Sexta · Brincadeira: A árvore e o bambu', 'ludica'),
  ('a1b2c3d4-0000-4000-8000-000000000703', 107, 3, 1, 'Prosperando · Semana 7 · Segunda · Meditação: Olhando para as minhas raízes através do coração', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000704', 107, 4, 1, 'Prosperando · Semana 7 · Terça · O que eu recebo hoje', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000705', 107, 5, 1, 'Prosperando · Semana 7 · Quarta · As raízes que me sustentam', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000790', 107, 0, 1, 'Prosperando · Semana 7 · Tarefa de Prosperidade · Descrevendo a minha mãe', 'tarefa'),
  ('a1b2c3d4-0000-4000-8000-000000000791', 107, 0, 2, 'Prosperando · Semana 7 · Tarefa de Prosperidade · As dores e os sonhos da minha mãe', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
