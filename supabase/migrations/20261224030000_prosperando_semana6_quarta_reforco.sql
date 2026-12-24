-- Prosperando de Dentro para Fora · Semana 6 · Quarta e Tarefa de Reforço
-- Os textos ficam no código (src/lib/conteudo-prosperando.ts).
INSERT INTO public.exercicios (id, semana, dia, ordem, titulo, tipo)
VALUES
  ('a1b2c3d4-0000-4000-8000-000000000605', 106, 5, 1, 'Prosperando · Semana 6 · Quarta · Escolhendo águas limpas para a minha mente', 'exercicio'),
  ('a1b2c3d4-0000-4000-8000-000000000691', 106, 0, 2, 'Prosperando · Semana 6 · Tarefa de Reforço · Meus compromissos e o meu cheque', 'tarefa')
ON CONFLICT (id) DO UPDATE SET titulo = EXCLUDED.titulo, tipo = EXCLUDED.tipo;
