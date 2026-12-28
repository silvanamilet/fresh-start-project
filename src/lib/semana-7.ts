/**
 * Semana 7 · As raízes da prosperidade (Aula 7).
 * Textos do documento "App Semana 7" revisado por Silvana (25/12) e das conversas de 25/12:
 * as tarefas de raízes começam pela mãe; o pai vem a partir da Semana 9; toda tarefa se liga às raízes.
 * Imagens e ícones ainda provisórios (sem7-*).
 */
import type {
  PraticaProsperando,
  SemanaProsperando,
  TarefaProsperando,
} from "@/lib/conteudo-prosperando";

/** Prende a última palavra curta de cada linha à anterior, para não sobrar uma palavra sozinha embaixo. */
const cola = (t: string) =>
  t
    .split("\n")
    .map((l) => (l.length > 26 ? l.replace(/ (\S{1,6})$/, "\u00a0$1") : l))
    .join("\n");

const ic = (n: string) => `/icones/app/sem7-${n}.png`;

const viagem = (voz: "alta" | "baixa", lugar: string, acao: string) =>
  `Com tudo o que você já aprendeu, dê mais um passo: **reconheça** o que trouxe você de volta. Foi a sua presença.\nFale para você, em voz ${voz}:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para ${lugar}:**\n${acao}`;

export const MENTE_VIAJOU_CADERNO = viagem(
  "alta",
  "o seu caderno",
  "Sinta os pés no chão. Solte o ar lentamente e continue de onde parou.",
);
export const MENTE_VIAJOU_CADEIRA = viagem(
  "alta",
  "a sua cadeira",
  "Sinta os pés no chão. Solte o ar lentamente e continue a tarefa.",
);

const comum = {
  semana: 7,
  ordem: 1,
  imagem_inteira: true,
  duas_colunas: true,
  destaque_tela2: null,
  gratidao: "Hoje eu agradeço por:",
  mensagem_final: null,
  audio_url: null,
  video_url: null,
} as const;

const COMO_FICOU = {
  id: "ficou",
  tipo: "radio" as const,
  texto: "Como ficou\no seu corpo?\n(escolha uma)",
  opcoes: ["Expandiu", "Ficou igual", "Contraiu", "Não percebi"],
};

const quinta: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000701",
  dia: 1,
  dia_semana: "Quinta",
  duracao: "5 minutos",
  tipo: "exercicio",
  imagem: "/imagens/sem7-quinta.jpg",
  titulo: "A fita da gratidão",
  subtitulo: cola(
    "Na aula, você lembrou do que recebeu desde criança e levou para casa a **fita da gratidão**.\n\nNo **piloto automático**, a mente costuma procurar o que falta. O que já chegou fica invisível, como as raízes de uma planta.\n\nA fita é um lembrete no seu braço. Cada vez que você olha para ela, a sua **presença** desperta.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: reconhecer três coisas que você já recebeu da vida e agradecer, sentindo no corpo.",
  ),
  materiais: {
    icone: ic("q-fita"),
    titulo: "Deixe\npor perto",
    itens: ["A sua fita da gratidão"],
    aviso: "Está sem a fita? Use um pedaço\nde fita, de lã ou de linha.",
  },
  titulo_tela2: "A prática de hoje",
  subtitulo_tela2: "A fita da gratidão",
  aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
  icones_tela2: [ic("q-presenca"), ic("q-lembrar"), ic("q-raizes"), ic("q-escolha")],
  itens_tela2: [
    "**^Esteja presente**\n• Sente-se com conforto, com os pés totalmente apoiados no chão.\n• Coloque a mão em cima da fita, no seu braço.\n• Respire lentamente 3 vezes.",
    "**PERCEPÇÃO**\n• Lembre-se de **três coisas** que você recebeu desde criança. Podem ser simples:\n• **v:a merenda da escola**\n• **v:um sapato**\n• **v:um presente**\n• **v:o cuidado de uma vizinha ou de uma professora**\n• Vale o que veio de qualquer pessoa e da própria vida.\n• Pense em uma de cada vez. Diga **gratidão** três vezes, sentindo.\n• Perceba: em que parte do corpo a gratidão aparece?",
    "**COMPREENSÃO**\n• Algumas coisas podem ter faltado. Outras chegaram até você. As duas fazem parte da sua história.\n• Agradecer o que chegou não apaga o que faltou. Ajuda você a enxergar o que já tem.\n• O que você recebeu também é **raiz da prosperidade** que você está **cocriando**.",
    "**ESCOLHA**\n• Escolha usar a fita até o próximo encontro.\n• Cada vez que olhar para ela, pare, respire lentamente, sinta a gratidão e diga:\n**v:Agradeço tudo o que já recebi na vida.**",
  ].map(cola),
  icone_mente_viajou: ic("q-viajou"),
  mente_viajou: viagem(
    "alta",
    "a sua fita",
    "Toque nela. Sinta os pés no chão. Solte o ar lentamente e continue a prática.",
  ),
  icones_perguntas: { recebeu: ic("q-lembrar"), onde: ic("q-coracao"), ficou: ic("q-expandiu") },
  perguntas: [
    { id: "recebeu", tipo: "texto", texto: "O que você reconheceu\nque recebeu?" },
    {
      id: "onde",
      tipo: "checkbox",
      texto: "Onde você sentiu\na gratidão no corpo?\n(pode marcar várias)",
      opcoes: ["Peito", "Rosto", "Garganta", "Não percebi", "Barriga", "Mãos", "Em outro local"],
    },
    COMO_FICOU,
  ],
  perola: "Quem agradece\no que recebeu\nenxerga a abundância\nque já existe.",
};

const sexta: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000702",
  dia: 2,
  dia_semana: "Sexta",
  duracao: "7 minutos",
  tipo: "ludica",
  imagem: "/imagens/sem7-sexta.jpg",
  titulo: "Brincadeira: A brincadeira que eu\u00a0recebi",
  subtitulo: cola(
    "Na aula, você lembrou do que recebeu desde criança. Nem tudo foi algo que se pega com a mão. Alguém também ensinou você a **brincar**.\n\nUma brincadeira passa de uma pessoa para outra, até chegar a você. É uma **herança alegre**, que também faz parte das suas raízes.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: escolher uma brincadeira que você recebeu na infância e brincar de novo, por alguns minutos.",
  ),
  materiais: {
    icone: ic("s-materiais"),
    titulo: "Deixe\npor perto",
    itens: ["O que a sua brincadeira pedir: giz, elástico, pedrinhas ou uma folha de papel"],
    aviso: "Brincou pouco ou não\nse lembra? Escolha uma da lista.\nHoje, é você quem dá\nesse presente à sua criança.",
  },
  titulo_tela2: "A brincadeira de hoje",
  subtitulo_tela2: "A brincadeira que eu recebi",
  aviso_pratica: "Leia, faça a brincadeira e\nvolte para registrar.",
  icones_tela2: [
    ic("s-presenca"),
    ic("s-escolher"),
    ic("s-brincar"),
    ic("s-coracao"),
    ic("s-raizes"),
    ic("s-agradecer"),
  ],
  itens_tela2: [
    "**^Esteja presente**\n• Fique em pé, com os pés totalmente apoiados no chão.\n• Sacuda as mãos e solte os ombros.\n• Respire lentamente 3 vezes.",
    "**^Escolha a sua brincadeira**\n• **v:Amarelinha**\n• **v:Cantiga de roda**\n• **v:Cinco pedrinhas**\n• **v:Bater palmas cantando**\n• **v:Pular corda ou elástico**\n• **v:Aviãozinho de papel**\n• **v:Outra de que você gostava**\n• Pular não é bom para o seu corpo? Desenhe a amarelinha no papel e pule com os dedos.",
    "**^Brinque por 3\u00a0minutos**\n• Brinque sem pressa e sem precisar acertar.\n• Se errar, ria e recomece.\n• Se houver alguém em casa, convide para brincar com você.",
    "**PERCEPÇÃO**\n• Pare e perceba a respiração, o rosto e o coração.\n• O seu corpo expandiu ou contraiu?",
    "**COMPREENSÃO**\n• Alguém ensinou essa brincadeira a você: uma pessoa da família, da vizinhança ou da escola.\n• Você recebeu **alegria**. Ela também faz parte das raízes da sua prosperidade.",
    "**^Escolha a quem agradecer**\n• Diga em voz alta:\n**v:Gratidão, .............., pela alegria que você me ensinou.**\n• Não se lembra de quem foi? Diga:\n**v:Gratidão, vida, pela alegria que chegou até mim.**\n• Se quiser, ensine essa brincadeira a alguém nesta semana.",
  ].map(cola),
  icone_mente_viajou: ic("s-viajou"),
  mente_viajou: viagem(
    "alta",
    "a sua brincadeira",
    "Sacuda as mãos. Solte o ar lentamente e brinque mais uma vez.",
  ),
  icones_perguntas: {
    brincou: ic("s-brincar"),
    quem: ic("s-raizes"),
    emocao: ic("s-coracao"),
    ficou: ic("s-presenca"),
  },
  perguntas: [
    { id: "brincou", tipo: "texto", texto: "De que você\nbrincou?" },
    {
      id: "quem",
      tipo: "radio",
      uma_coluna: true,
      texto: "Quem ensinou essa\nbrincadeira a você?\n(escolha uma)",
      opcoes: [
        "Alguém da família",
        "Alguém da vizinhança",
        "Alguém da escola",
        "Não me lembro",
        "Outra",
      ],
    },
    {
      id: "emocao",
      tipo: "checkbox",
      texto: "Que emoção ou\nsentimento chegou?\n(pode marcar várias)",
      opcoes: ["Alegria", "Ternura", "Saudade", "Não percebi", "Vergonha", "Tristeza", "Outra"],
    },
    COMO_FICOU,
  ],
  perola: "A alegria também\né uma herança.\nQuando eu brinco,\nela volta a viver em mim.",
};

const segunda: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000703",
  dia: 3,
  dia_semana: "Segunda",
  duracao: "8 minutos",
  tipo: "exercicio",
  imagem: "/imagens/sem7-segunda.jpg",
  abertura_compacta: true,
  gratidao_linhas: 2,
  audio_no_topo: true,
  titulo: "Meditação: Acolhendo as minhas\nraízes no coração",
  subtitulo: cola(
    "Na aula, você ocupou o lugar de filha ou de filho diante dos pais e disse três palavras: **gratidão, por favor, sim**.\n\nHoje, você volta a essas palavras em silêncio, no seu tempo.\n\nAcolher as raízes é reconhecer que a vida chegou até você através deles. Acolher as raízes não é aprovar tudo o que aconteceu.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: respirar com as mãos em cima do coração e acolher a vida que você recebeu.",
  ),
  titulo_tela2: "A meditação de hoje",
  subtitulo_tela2: "Acolhendo as minhas\nraízes no coração",
  aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
  preparo_tela2:
    "**v:Cuide de você**\nEste exercício continua o da última quinta-feira. Siga com a mesma pessoa que você\u00a0escolheu.\nSe houve violência ou se essa história ainda dói muito, imagine uma árvore de raízes fortes no lugar da\u00a0pessoa.\nSe ficar difícil, abra os olhos, sinta os pés no chão e procure alguém de confiança ou um profissional.",
  icones_tela2: [
    ic("m-presenca"),
    ic("m-raizes"),
    ic("m-atras"),
    ic("m-coracao"),
    ic("m-abrir"),
  ],
  itens_tela2: [
    "**^Esteja presente**\n• Sente-se com conforto, com os pés totalmente apoiados no chão.\n• Feche os olhos ou olhe para um ponto no chão.\n• Coloque as mãos em cima do coração.\n• Inspire contando até 4. Solte o ar contando até 6. Faça 3 vezes.",
    "**PERCEPÇÃO**\n• Leve a atenção para os pés. Perceba o chão sustentando você.\n• Imagine raízes saindo dos seus pés e entrando na terra, lentamente.\n• Perceba o coração embaixo das suas mãos.",
    "**COMPREENSÃO**\n• Imagine, atrás de você, a pessoa que você escolheu. Deixe a distância que for boa para o seu corpo.\n• Você não precisa olhar para trás nem conversar. Só perceba que a vida veio de antes de você.",
    "**ESCOLHA**\n• Diga em silêncio, uma frase em cada respiração:\n**v:Gratidão, pela vida que chegou até mim.**\n**v:Por favor, olhe para mim com carinho.**\n**v:Sim, eu acolho a vida que recebi.**\n• Repita as três frases mais 2 vezes, sem pressa.\n• O seu sim é para a vida. Não é para o que machucou você.\n• Se você escolheu a árvore, a segunda frase é:\n**v:Por favor, vida, sustente os meus passos.**",
    "**^Para terminar**\n• Solte o ar lentamente. Mexa os pés e as mãos.\n• Abra os olhos e olhe ao seu redor.\n• Leve com você a força das suas raízes. Ela sustenta a **cocriação** da sua prosperidade.",
  ].map(cola),
  icone_mente_viajou: ic("m-viajou"),
  mente_viajou: viagem(
    "baixa",
    "o seu coração",
    "Sinta as mãos em cima do peito. Solte o ar lentamente e continue a meditação.",
  ),
  icones_perguntas: {
    coracao: ic("m-coracao"),
    palavra: ic("m-palavra"),
    onde: ic("m-raizes"),
  },
  perguntas: [
    {
      id: "coracao",
      tipo: "radio",
      icone_no_meio: true,
      texto: "Como ficou\no seu coração?\n(escolha uma)",
      opcoes: ["Mais sereno", "Igual ao começo", "Mais inquieto", "Não percebi"],
    },
    {
      id: "palavra",
      tipo: "radio",
      icone_no_meio: true,
      texto: "Que palavra o seu corpo\nrecebeu melhor?\n(escolha uma)",
      opcoes: ["Gratidão", "Por favor", "Sim", "Não percebi"],
    },
    {
      id: "onde",
      tipo: "checkbox",
      icone_no_meio: true,
      texto: "Onde você sentiu\nno corpo?\n(pode marcar várias)",
      opcoes: ["Peito", "Garganta", "Barriga", "Não percebi", "Costas", "Pés", "Em outro local"],
    },
  ],
  convite_encontro:
    "**v:O coração ficou mais inquieto?**\nTudo bem. Caminhe um pouco, beba água e respire lentamente. Se precisar, converse com alguém de confiança.",
  perola:
    "Ampliar a consciência\nnão apaga o passado.\nEla nos devolve\na possibilidade\nde escolher o futuro.",
};

const terca: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000704",
  dia: 4,
  dia_semana: "Terça",
  duracao: "ao longo do dia",
  tipo: "exercicio",
  imagem: "/imagens/sem7-terca.jpg",
  titulo: "O que eu recebo hoje",
  subtitulo: cola(
    "Na quinta, você agradeceu o que recebeu desde criança. Hoje, você vai perceber **o que chega agora**.\n\nMuitas vezes, alguém nos dá algo e respondemos sem perceber: obrigada, não precisava. É o **piloto automático** recusando o que chegou.\n\nUma planta só cresce porque as raízes **recebem** a água. Com a prosperidade também é assim.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: perceber o que você recebe ao longo do dia e receber com presença e sentimento de gratidão.",
  ),
  materiais: {
    icone: ic("q-fita"),
    titulo: "Deixe\npor perto",
    itens: ["A sua fita da gratidão, no braço"],
  },
  titulo_tela2: "A prática de hoje",
  subtitulo_tela2: "O que eu recebo hoje",
  aviso_pratica: "Leia pela manhã, viva o seu dia\ne volte à noite para registrar.",
  icones_tela2: [ic("t-presenca"), ic("t-perceber"), ic("t-receber"), ic("t-compreender")],
  itens_tela2: [
    "**^Esteja presente**\n• Pare por um instante e sinta os pés no chão.\n• Toque na fita e respire lentamente 3 vezes.",
    "**PERCEPÇÃO**\n• Durante o dia, perceba o que chega até você. Pode ser simples:\n• **v:um bom-dia**\n• **v:uma ajuda**\n• **v:um elogio**\n• **v:uma comida feita com carinho**\n• **v:o pagamento pelo seu trabalho**\n• Perceba o corpo quando recebe: ele expande ou contrai?",
    "**ESCOLHA**\n• Solte o ar antes de responder.\n• Olhe para a pessoa e diga só:\n**v:Gratidão.**\n• Não explique e não diminua o que recebeu. Por exemplo, alguém diz: O seu bolo ficou lindo!\n• No piloto automático:\n**v:Ah, foi só uma coisinha simples.**\n• Com presença:\n**g:Gratidão. Fiz com carinho.**",
    "**COMPREENSÃO**\n• Receber com presença e sentimento de gratidão também se aprende. Cada vez que você recebe com presença, um novo caminho neural se fortalece.\n• Quem recebe um elogio e um pagamento com presença reconhece o **valor do próprio trabalho**. Isso também é **cocriação**.",
  ].map(cola),
  contadores: {
    titulo: "Contadores do dia",
    texto: "Cada vez que você receber\nalgo, toque aqui.",
    itens: [
      { rotulo: "Percebi\nque recebi", icone: ic("t-perceber"), cor: "#EDE5D8" },
      { rotulo: "Recebi\ncom presença", icone: ic("t-receber"), cor: "#E3EFE6" },
    ],
    depois_do_passo: 2,
  },
  titulo_mente_viajou: "Esqueceu\nde perceber?",
  icone_mente_viajou: ic("t-viajou"),
  mente_viajou:
    "Tudo bem. Recomece agora.\nFale para você, em voz baixa:\n**A minha atenção foi para ..............**\nEscute o que você falou, sem entrar na história.\n**Reconheça** o que trouxe você de volta. Foi a sua presença.\n**v:Agora, volte para a sua fita:**\nToque nela. Sinta os pés no chão e olhe para o que está à sua frente.",
  icones_perguntas: {
    recebeu: ic("t-perceber"),
    dificil: ic("t-dificil"),
    ficou: ic("t-receber"),
  },
  perguntas: [
    { id: "recebeu", tipo: "texto", texto: "O que você\nrecebeu hoje?" },
    {
      id: "dificil",
      tipo: "radio",
      uma_coluna: true,
      texto: "O que foi mais\ndifícil receber?\n(escolha uma)",
      opcoes: [
        "Um elogio",
        "Uma ajuda",
        "Um presente",
        "O pagamento pelo meu trabalho",
        "Nada foi difícil",
        "Não percebi",
        "Outra",
      ],
    },
    {
      ...COMO_FICOU,
      texto: "Ao receber com\npresença, como ficou\no seu corpo?\n(escolha uma)",
    },
  ],
  perola: "Reconhecer o que recebi\né um passo importante\npara cocriar\na prosperidade.",
};

const quarta: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000705",
  dia: 5,
  dia_semana: "Quarta",
  duracao: "5 minutos",
  tipo: "exercicio",
  imagem: "/imagens/sem7-quarta.jpg",
  titulo: "As raízes que me sustentam",
  subtitulo: cola(
    "Na quinta, você plantou um feijão. Ele cria **raízes** primeiro. Só depois aparecem as folhas.\n\nCom você também é assim. Muito do que sustenta a sua vida veio das suas raízes: a coragem, a fé, o trabalho, o cuidado.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: olhar para as raízes do seu feijão e sentir, no corpo, uma força que você recebeu.",
  ),
  materiais: {
    icone: ic("r-feijao"),
    titulo: "Deixe\npor perto",
    itens: ["O copo com o seu feijão", "A fita da gratidão, no braço"],
    aviso: "O feijão não brotou?\nUse uma planta da sua casa\nou da rua. A prática é a mesma.",
  },
  titulo_tela2: "A prática de hoje",
  subtitulo_tela2: "As raízes que me sustentam",
  aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
  icones_tela2: [
    ic("r-presenca"),
    ic("r-olhar"),
    ic("r-lembrar"),
    ic("r-escolha"),
    ic("r-respirar"),
  ],
  itens_tela2: [
    "**^Esteja presente**\n• Fique em pé, com os pés totalmente apoiados no chão.\n• Segure o copo com as duas mãos.\n• Respire lentamente 3 vezes.",
    "**PERCEPÇÃO**\n• Olhe para as raízes. Para onde elas crescem? Que cor elas têm?\n• Agora, coloque o copo na mesa e leve a atenção para os seus pés.\n• Solte o peso do corpo. Perceba o chão sustentando você.",
    "**COMPREENSÃO**\n• As raízes quase não aparecem, mas sustentam a planta inteira.\n• Lembre-se de uma força que você recebeu da sua família ou de quem cuidou de você.\n• Diga em voz alta:\n**v:Algumas coisas me faltaram, mas recebi ..............**",
    "**ESCOLHA**\n• Toque na fita da gratidão.\n• Escolha uma pequena atitude para usar essa força hoje. Por exemplo:\n• **v:Coragem:** mostrar o seu trabalho a uma pessoa.\n• **v:Cuidado:** preparar com carinho uma encomenda.\n• **v:Força para recomeçar:** voltar a algo que ficou parado.",
    "**^Respire com as suas\u00a0raízes**\n• Coloque as mãos em cima do coração.\n• Inspire contando até 4. Solte o ar contando até 6. Faça 3 vezes.\n• Para terminar, diga:\n**v:Agradeço tudo o que já recebi na vida.**",
  ].map(cola),
  icone_mente_viajou: ic("r-viajou"),
  mente_viajou: viagem(
    "alta",
    "as suas raízes",
    "Olhe para o copo. Sinta os pés no chão. Solte o ar lentamente e continue a prática.",
  ),
  icones_perguntas: {
    forca: ic("r-lembrar"),
    onde: ic("r-olhar"),
    ficou: ic("r-respirar"),
    atitude: ic("r-escolha"),
  },
  perguntas: [
    {
      id: "forca",
      tipo: "radio",
      uma_coluna: true,
      texto: "Que força você\nreconheceu?\n(escolha uma)",
      opcoes: [
        "Coragem",
        "Fé",
        "Trabalho",
        "Cuidado",
        "Força para recomeçar",
        "Não percebi",
        "Outra",
      ],
    },
    {
      id: "onde",
      tipo: "checkbox",
      texto: "Onde você sentiu essa\nforça no corpo?\n(pode marcar várias)",
      opcoes: ["Pés", "Pernas", "Barriga", "Não percebi", "Peito", "Costas", "Em outro local"],
    },
    COMO_FICOU,
    { id: "atitude", tipo: "texto", texto: "Que pequena atitude\nvocê escolheu\npara hoje?" },
  ],
  convite_encontro: "**v:Hoje é dia de encontro**\nVá com a sua fita da gratidão.\nO tema será as crenças\nque trazemos conosco.",
  perola: "Quando honro\nminhas raízes,\ncaminho com mais força.",
};

const tarefaBase = {
  passos: [],
  registro: [],
  rotulo: "TAREFA DE PROSPERIDADE" as const,
  vivencia: "raizes" as const,
  novo_registro: true,
};

export const TAREFA_MAE_1: TarefaProsperando = {
  ...tarefaBase,
  id: "a1b2c3d4-0000-4000-8000-000000000790",
  semana: 7,
  dia: 1,
  dia_semana: "Quinta",
  titulo: "Descrevendo\na minha mãe",
  imagem: "/imagens/sem7-mae-1.jpg",
  quando: "12 minutos",
  parte: 1,
  icone_mente_viajou: ic("a-viajou"),
  mente_viajou: MENTE_VIAJOU_CADERNO,
  intro: "",
  convite: "olhar para uma das suas raízes, descrever a sua mãe com sinceridade e sem julgar e reconhecer a força que veio dela.",
  ate: "quarta-feira",
};

export const TAREFA_MAE_2: TarefaProsperando = {
  ...tarefaBase,
  id: "a1b2c3d4-0000-4000-8000-000000000791",
  semana: 7,
  dia: 4,
  dia_semana: "Terça",
  titulo: "As dores e os sonhos\nda minha mãe",
  imagem: "/imagens/sem7-mae-2.jpg",
  quando: "12 minutos,\nsem contar a conversa",
  parte: 2,
  icone_mente_viajou: ic("b-viajou"),
  mente_viajou: MENTE_VIAJOU_CADEIRA,
  intro: "",
  convite: "conhecer, com respeito, uma dor e um sonho dessa raiz.",
  ate: "quarta-feira",
};

/** Abre na quinta da Semana 8: entra em SEMANAS_PROSPERANDO quando a Semana 8 for montada. */
export const TAREFA_MAE_3: TarefaProsperando = {
  ...tarefaBase,
  id: "a1b2c3d4-0000-4000-8000-000000000890",
  semana: 8,
  dia: 1,
  dia_semana: "Quinta",
  titulo: "O que eu repito\nda minha mãe",
  imagem: "/imagens/sem7-mae-3.jpg",
  quando: "12 minutos",
  parte: 3,
  icone_mente_viajou: ic("c-viajou"),
  mente_viajou: MENTE_VIAJOU_CADERNO,
  intro: "",
  convite:
    "perceber o que você repete da sua mãe e escolher o que continua a nutrir a sua prosperidade.",
  ate: "quarta-feira",
};

export const SEMANA_7: SemanaProsperando = {
  numero: 7,
  titulo: "A força que vem\ndas raízes",
  abertura:
    "Na semana passada, aprendemos a compreender o que nos faz reagir. Agora, o convite é reconhecer a força que recebemos.",
  cartao_quebras: true,
  cartao_compacto: {
    sinais: [
      {
        icone: ic("e-coragem"),
        titulo: "Sabe aquela **v:coragem**",
        texto: "que aparece quando\na vida aperta?",
      },
      {
        icone: ic("e-cuidar"),
        titulo: "Sabe o **v:jeito de cuidar**",
        texto: "que você aprendeu\nvendo alguém fazer?",
      },
      {
        icone: ic("e-tempero"),
        titulo: "Sabe aquele **v:tempero**",
        texto: "que tem gosto da casa\nonde você cresceu?",
      },
    ],
    faixa: "Isso também é herança.",
    texto:
      "No **piloto automático**, a mente\ncostuma contar só o que faltou.\n\nO que você recebeu continua ali,\nmas fica invisível, como as **raízes**\nde uma planta.",
    continuar: "Continuar",
    texto2:
      "A primeira herança foi a **vida**.\nEla chegou até você através\nda sua mãe e do seu pai.\n\nReconhecer isso não é aprovar\ntudo o que aconteceu.\nQuem cuidou de você também\nfaz parte das suas **raízes**.\n\nNa semana passada, você aprendeu\na compreender o que faz você reagir.\nAgora, você vai olhar\npara a força que recebeu.",
    convite: ["Nesta semana, o convite é", "reconhecer."],
    lados: {
      titulo: "**Quando você olha:**",
      nomes: ["Só para o que faltou", "Também para o que recebeu"],
      contrai: "O corpo pode contrair.",
      expande: "Você enxerga a força que já tem.",
    },
  },
  cartao_texto: "",
  cartao_fechamento: "**v:Que força você recebeu**\n**v:e ainda não reconheceu?**",
  imagem_cartao: "/imagens/sem7-abertura.jpg",
  convite: "Nesta semana, o convite é reconhecer.\nCada vez que reconheço\no que recebi,\njá estou presente.",
  frase_semana: "“Reconhecer e aceitar\nas nossas raízes\nnos fortalece.”",
  frase_quebras: true,
  autor_frase: "Silvana Milet",
  caderno: "",
  cartao_tarefinha: {
    icone: ic("e-feijao"),
    titulo: "Plante o seu feijão",
    itens: [
      "Forre um copo transparente com algodão úmido.",
      "Coloque 2 feijões entre o algodão e o copo, para você ver as raízes.",
      "Deixe perto de uma janela e mantenha o algodão úmido, sem encharcar.",
      "Olhe para ele todos os dias. Na quarta, você vai precisar dele.",
    ],
  },
  tarefa: TAREFA_MAE_1,
  tarefa_maestria: TAREFA_MAE_2,
  praticas: [quinta, sexta, segunda, terca, quarta],
};
