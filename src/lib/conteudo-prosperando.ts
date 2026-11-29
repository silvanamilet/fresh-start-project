/**
 * Conteúdo do aplicativo diário do "Prosperando de Dentro para Fora".
 *
 * Os textos ficam aqui no código (e não no banco de dados) para que possam
 * ser revisados e corrigidos com facilidade. Cada prática tem um id fixo,
 * que também existe na tabela "exercicios" do banco, para que os registros
 * das participantes continuem sendo guardados.
 *
 * Estrutura das telas de cada prática:
 *   Tela 1 · Introdução (imagem, título, convite)
 *   Tela 2 · A prática (passo a passo, "A mente viajou?", vídeo ou áudio)
 *   Tela 3 · Meu registro (como foi + gratidão)
 *   Tela 4 · Conclusão com a pérola do dia
 */
import type { Exercicio } from "@/lib/programa";

export type PraticaProsperando = Exercicio & {
  /** Imagem da tela 1, dentro da pasta public/imagens */
  imagem: string | null;
  /** Nome do dia da semana mostrado no cartão (Segunda, Terça...) */
  dia_semana: string;
  /** Duração mostrada para a participante */
  duracao: string;
  /** Título da tela 2 */
  titulo_tela2: string;
  /** Segunda linha do título da tela 2, em ocre */
  subtitulo_tela2?: string;
  /** Texto curto da "A mente viajou?" (tela 2) */
  mente_viajou: string;
  /** Pergunta de gratidão da tela 3 (fica só no celular) */
  gratidao: string;
  /** Vídeo da meditação (link), quando houver */
  video_url: string | null;
  /** Nota curta no fim da tela 1 (por exemplo, ler antes e depois ouvir o áudio) */
  nota_tela1?: string;
  /** Aviso mostrado na tela 2 quando a prática acontece fora do celular */
  aviso_pratica: string | null;
  aviso_meditacao?: string;
  itens_meditacao?: string[];
};

export type SemanaProsperando = {
  numero: number;
  titulo: string;
  abertura: string;
  tarefa: {
    id: string;
    titulo: string;
    texto: string;
  };
  /** Dia da semana do app (1 a 5) em que cada tarefa é liberada */
  tarefa_dia: number;
  tarefa_maestria: {
    id: string;
    titulo: string;
    texto: string;
    dia: number;
  } | null;
  caderno: string;
  praticas: PraticaProsperando[];
};

const OPCOES_REGISTRO = [
  "Fiquei presente quase o tempo todo",
  "A mente viajou algumas vezes, e eu voltei",
  "A mente viajou muito",
];

const AVISO_FORA_DO_CELULAR = "Leia, faça a prática e volte para registrar.";

function perguntas(campoLivre: string | null) {
  const lista: Exercicio["perguntas"] = [
    { id: "como_foi", tipo: "radio", texto: "Como foi a prática de hoje?", opcoes: OPCOES_REGISTRO },
  ];
  if (campoLivre) {
    lista.push({ id: "percebi", tipo: "texto", texto: `${campoLivre} (opcional)` });
  }
  return lista;
}

export const SEMANAS_PROSPERANDO: SemanaProsperando[] = [
  {
    numero: 1,
    titulo: "Quem conduz a minha vida?",
    abertura:
      "Nesta semana, o convite é perceber o piloto automático. Perceber depois que aconteceu já é começar.",
    tarefa: {
      id: "a1b2c3d4-0000-4000-8000-000000000190",
      titulo: "Toco, reconheço e agradeço",
      texto:
        "Ande pela casa, toque 10 coisas que você tem e diga em voz alta: \"Eu tenho... e agradeço.\" Pode ser a cama, a panela, o chuveiro, uma planta, a foto de alguém querido. Faça no dia em que tiver calma, de quinta a domingo.",
    },
    tarefa_dia: 1,
    tarefa_maestria: null, // a definir com a Silvana (liberada na terça, dia 4)
    caderno:
      "Uma vez nesta semana em que o piloto automático conduziu a minha reação. O que aconteceu? Só observo, sem julgamento.",
    praticas: [
      {
        id: "a1b2c3d4-0000-4000-8000-000000000101",
        semana: 1,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/escova.jpg",
        titulo: "Escovar os dentes com presença",
        subtitulo:
          "Escovar os dentes é algo que fazemos todos os dias sem pensar. É o piloto automático cuidando da gente.",
        descricao_tela1: "Hoje, o convite é: transformar um gesto automático do dia em um momento de presença.",
        nota_tela1: "Antes de começar a prática, leia as orientações e depois ouça o áudio.",
        titulo_tela2: "Durante a prática, observe:",
        aviso_pratica: null,
        itens_tela2: [
          "Antes de começar, respire uma vez, devagar.",
          "Como você pega a escova e coloca a pasta?",
          "Perceba o cheiro e o sabor da pasta.",
          "Perceba o contato da escova com os dentes e a gengiva.",
          "Quais dentes você escova primeiro? Perceba os movimentos.",
          "Observe os pensamentos que aparecem. Tudo bem!",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Se a mente foi para outro lugar, tudo bem: é o piloto automático. Ao perceber, você já está desenvolvendo presença. Volte com calma para a escovação.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi escovar os dentes buscando estar presente?",
            opcoes: [
              "Foi fácil permanecer presente",
              "Consegui em alguns momentos",
              "A mente se distraiu muitas vezes",
              "Não consegui perceber",
            ],
          },
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que eu percebi?",
            opcoes: ["Pensamentos", "Preocupações", "Emoções", "Sensações no corpo", "Nada em especial"],
          },
          { id: "novidade", tipo: "texto", texto: "Observei algo que nunca tinha percebido antes?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Cada vez que você percebe que se distraiu e retorna, está saindo do piloto automático e voltando a sua presença.",
        perola: "Perceber é o primeiro gesto de liberdade.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000105",
        semana: 1,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "3 a 5 minutos",
        tipo: "ludica",
        imagem: "/imagens/fruta.jpg",
        titulo: "Brincadeira: Comer de olhos fechados",
        subtitulo: "Sexta é dia de leveza. Comer é algo que fazemos várias vezes por dia, quase sempre no piloto automático: mastigando rápido, olhando o celular ou pensando em outra coisa.",
        descricao_tela1: "Hoje, a brincadeira é: comer de olhos fechados e descobrir os sabores com calma.",
        nota_tela1:
          "Separe um pedaço de fruta antes de começar. Se quiser, chame alguém da casa para brincar junto.",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "Comer de olhos fechados",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Pegue um pedaço de fruta, escolha algo que faça bem para você.",
          "Feche os olhos e sinta o cheiro primeiro.",
          "Coloque na boca e, antes de mastigar, perceba a textura e sabor.",
          "Depois, mastigue bem devagar.",
          "Se quiser, faça com alguém da casa e tentem adivinhar o que é.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Se der vontade de mastigar rápido e engolir, é o piloto automático.\nBrinque com essa vontade, mastigue devagar e volte a atenção para o sabor.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi comer de olhos fechados?",
            opcoes: [
              "Foi fácil ficar presente",
              "Consegui em alguns momentos",
              "Deu vontade de mastigar rápido e engolir",
              "Não consegui perceber",
            ],
          },
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que eu percebi?",
            opcoes: ["O cheiro", "A textura", "O sabor", "A temperatura", "Vontade de rir", "Pensamentos"],
          },
          { id: "surpresa", tipo: "texto", texto: "O que mais me surpreendeu?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Quando a gente desacelera, até o que é simples ganha um novo sabor. Quem quiser conta no grupo como foi essa experiência.",
        perola: "Quando eu presto atenção, até um pedaço de fruta fica diferente.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000104",
        semana: 1,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "o tempo da meditação",
        tipo: "meditacao",
        imagem: "/imagens/meditacao-sons.jpg",
        titulo: "Meditação: Presença através dos sons",
        subtitulo:
          "Hoje a prática é a meditação. Meditar através dos sons é escutar o que está ao redor, sem julgar e sem procurar nada. Não existe meditação certa ou errada.\nMeditar é exercitar a presença, no momento presente.",
        descricao_tela1: "O convite é: escutar os sons e voltar para o agora.",
        nota_tela1: "Se puder, use fone de ouvido.",
        titulo_tela2: "Preparando o corpo para meditar",
        aviso_pratica:
          "Para quem está começando, meditar numa cadeira, com os pés no chão, ajuda a manter a atenção.",
        itens_tela2: [
          "Escolha um lugar com luz suave.",
          "E com pouco barulho.",
          "Sente-se numa cadeira, no meio do assento.",
          "Apoie a sola dos pés no chão.",
          "Se precisar, use uma almofadinha para ajustar a postura na cadeira.",
          "Coluna ereta e ombros relaxados.",
          "Apoie as mãos sobre as coxas, palmas para cima ou para baixo.",
          "Olhos abertos, olhando suavemente para a frente ou, se preferir, feche os olhos.",
          "Respire fundo 3 vezes. Depois, observe o ar entrar e sair, sem forçar.",
        ],
        destaque_tela2: null,
        mente_viajou: "Se a mente foi para um pensamento, tudo bem. Volte para o som que lhe chama mais atenção.",
        aviso_meditacao: "Leia as orientações antes de praticar. Depois, ouça o áudio.",
        itens_meditacao: [
          "Escute os sons ao redor, sem procurar nada.",
          "Perceba os sons mais altos e os mais baixos.",
          "Perceba os sons mais graves e os mais agudos.",
          "Alguns sons a gente reconhece: um motor, uma sirene, um passarinho.",
          "Outros, não dá para saber o que são. Tudo bem, é só escutar.",
          "Às vezes, tudo parece um som misturado. Aos poucos, consegue-se distinguir um som do outro.",
        ],
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi meditar através dos sons?",
            opcoes: [
              "Foi fácil ficar presente",
              "Consegui em alguns momentos",
              "A mente viajou muitas vezes",
              "Não consegui perceber",
            ],
          },
          {
            id: "sons",
            tipo: "checkbox",
            texto: "Que sons eu percebi?",
            opcoes: [
              "Sons perto de mim",
              "Sons longe",
              "Da natureza (pássaros, vento, chuva)",
              "Da casa",
              "Da rua",
              "A minha respiração",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou a minha atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Cada vez que você volta para os sons, sua presença se fortalece e reforça os novos circuitos neurais.",
        perola: "Os sons estão sempre no presente. Escutar é uma forma de voltar para o momento presente.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000102",
        semana: 1,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/caminhar.jpg",
        titulo: "Percebendo os pés ao caminhar",
        subtitulo:
          "Caminhamos o dia inteiro sem perceber os pés. Eles nos levam para todo lugar, quase sempre no piloto automático, enquanto a mente já está onde queremos chegar.",
        descricao_tela1: "Hoje, o convite é: caminhar um trajeto curto sentindo os pés.",
        nota_tela1:
          "Pode ser dentro de casa, até o portão ou até a padaria. Se puder, faça uma parte com os pés descalços.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Caminhar sentindo os pés",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Fique de pé e sinta os pés apoiados no chão e respire profundamente.",
          "Caminhe um pouco mais devagar, por cerca de 2 a 3 minutos.",
          "Sinta o calcanhar tocando o chão, depois a planta, depois os dedos.",
          "Perceba o peso do corpo passando de um pé para o outro.",
          "Perceba também o chão: liso, áspero, firme, macio, frio ou quente.",
          "Na rua, mantenha os olhos abertos e a atenção ao trânsito.",
        ],
        destaque_tela2: null,
        mente_viajou: "Se percebeu que estava pensando em outra coisa, ótimo: é o piloto automático. Volte sua atenção para os pés: calcanhar, planta, dedos.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi caminhar sentindo os pés?",
            opcoes: [
              "Foi fácil ficar presente",
              "Consegui em alguns momentos",
              "A mente foi para outros lugares",
              "Não consegui perceber",
            ],
          },
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que eu percebi?",
            opcoes: [
              "O calcanhar tocando o chão",
              "Como é o chão",
              "O peso passando de um pé para o outro",
              "Pressa para finalizar",
              "Pensamentos",
              "Sensações no corpo",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou a minha atenção nos pés?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Quantos caminhos eu já fiz sem estar presente? Hoje, eu senti o chão e meus pés.\nToda vez que volto para o presente, fortaleço um novo caminho neural.",
        perola: "Cada passo com presença é um passo em que eu assumo o lugar de piloto da minha vida.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000103",
        semana: 1,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "3 minutos",
        tipo: "exercicio",
        imagem: "/imagens/poltrona-1.jpg",
        titulo: "Percebendo o lugar onde estou",
        subtitulo: "Hoje é dia de encontro. Passamos pelos lugares quase sempre no piloto automático, sem ver o que está ao redor. Antes de sair de casa, para o encontro, a prática é parar e perceber onde estou.",
        descricao_tela1: "Hoje, o convite é: parar uns 3 minutos e perceber o lugar onde estou.",
        nota_tela1: "Pode ser na sala, no quarto ou em qualquer lugar da casa, antes de sair para o encontro.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Percebendo o lugar onde estou",
        aviso_pratica: null,
        itens_tela2: [
          "Pare onde estiver.",
          "Respire 3 vezes lentamente.",
          "Preste atenção ao ar saindo e ao ar entrando pelo nariz.",
          "Perceba 3 coisas que você está vendo. Observe a **forma**, a **cor** e o **material**.",
          "Depois, perceba 3 sons que você está escutando.",
          "Perceba os tipos diferentes dos sons: mais altos, mais baixos, mais graves, mais agudos.",
          "Perceba como estão apoiados: os pés, as pernas, as costas e as mãos.",
        ],
        destaque_tela2: null,
        mente_viajou: "Se a mente foi para o encontro de hoje à noite, tudo bem. Volte para o que você escuta, vê e sente agora, neste momento.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi perceber o lugar onde eu estava?",
            opcoes: [
              "Foi fácil ficar presente",
              "Consegui em alguns momentos",
              "A mente foi para outros lugares",
              "Não consegui perceber",
            ],
          },
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que eu percebi?",
            opcoes: [
              "Algo que eu nunca tinha reparado",
              "Formas, cores e materiais",
              "Sons que eu não tinha notado",
              "Onde o meu corpo estava apoiado",
              "A respiração",
              "Pensamentos",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou a minha atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Quando olho de verdade para onde estou, saio do piloto automático e volto para o agora.",
        perola: "Onde eu estou agora? Essa pergunta simples me traz de volta.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
];

export const PRATICAS_PROSPERANDO: PraticaProsperando[] = SEMANAS_PROSPERANDO.flatMap(
  (s) => s.praticas,
);

export function buscarPratica(id: string) {
  return PRATICAS_PROSPERANDO.find((p) => p.id === id) ?? null;
}

/**
 * Posição da prática no curso (1, 2, 3...), contando só os dias de prática.
 * Cada semana do aplicativo começa no dia seguinte à aula (quarta):
 * quinta, sexta, segunda, terça e quarta (dia do encontro seguinte).
 */
export function posicaoNoCurso(p: { semana: number; dia: number }) {
  return (p.semana - 1) * 5 + p.dia;
}

/** Guarda a gratidão só neste celular (nunca é enviada para a internet). */
export function guardarGratidao(praticaId: string, texto: string) {
  if (!texto.trim()) return;
  try {
    const chave = "prosperando:gratidao";
    const lista = JSON.parse(localStorage.getItem(chave) ?? "[]") as unknown[];
    lista.push({ praticaId, texto: texto.trim(), data: new Date().toISOString() });
    localStorage.setItem(chave, JSON.stringify(lista));
  } catch {
    /* sem armazenamento disponível: a gratidão não é guardada */
  }
}

/** Lembra no celular as práticas concluídas (reserva, caso o banco falhe). */
export function marcarConcluidaNoCelular(id: string) {
  try {
    const chave = "prosperando:concluidas";
    const lista = new Set(JSON.parse(localStorage.getItem(chave) ?? "[]") as string[]);
    lista.add(id);
    localStorage.setItem(chave, JSON.stringify([...lista]));
  } catch {
    /* ignora */
  }
}

export function concluidasNoCelular(): string[] {
  try {
    return JSON.parse(localStorage.getItem("prosperando:concluidas") ?? "[]") as string[];
  } catch {
    return [];
  }
}
