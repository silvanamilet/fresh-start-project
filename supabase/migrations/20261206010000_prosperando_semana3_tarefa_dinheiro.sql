-- Prosperando · Semana 3 · Tarefa de Prosperidade (duas versões para comparar os ícones)
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000390', 103, 0, 1, 'Prosperando · Semana 3 · Tarefa de Prosperidade · O que eu sinto quando penso em dinheiro? (opção A)', 'tarefa'),
  ('a1b2c3d4-0000-4000-8000-000000000392', 103, 0, 2, 'Prosperando · Semana 3 · Tarefa de Prosperidade · O que eu sinto quando penso em dinheiro? (opção B)', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
