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

/** Texto de Silvana (29/12) */
const viagem = (voz: "alta" | "baixa", lugar: string, acao: string) =>
  `Com tudo o que você já aprendeu, dê mais um passo: **reconheça que\u00a0viajou**.\nO que fez sua mente viajar? Uma lembrança, um receio, uma preocupação, um\u00a0medo?\nFale para você, em voz ${voz}:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para ${lugar}:**\n${acao}`;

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
  abertura_compacta: true,
  subtitulo: cola(
    "Na aula, você lembrou do que recebeu desde criança e levou para casa a **fita da gratidão**.\n\nNo **piloto automático**, a mente costuma procurar o que falta e, às vezes, nem percebe o que já chegou.\n\nA fita é um lembrete no seu braço. Cada vez que você olha para ela, sua **presença desperta**.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: reconhecer três coisas que você já recebeu na vida, agradecer e sentir a gratidão no corpo.",
  ),
  convite_na_parte1: true,
  icone_parte2: ic("q-coracao"),
  titulo_parte2: "O que é sentir gratidão?",
  subtitulo_parte2: cola(
    "Agradecer com palavras é um começo. Quando você sente a gratidão no corpo, como um calor no peito ou uma respiração mais solta, ela se torna uma experiência viva e favorece a cocriação da sua **prosperidade**, seja na vida financeira, na saúde ou nos relacionamentos.",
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
    "**^Esteja presente**\n• Sente-se confortavelmente, com os pés totalmente apoiados no chão.\n• Coloque a mão em cima da fita, no seu braço.\n• Respire lentamente 3 vezes.",
    "**PERCEPÇÃO**\n• Lembre-se de **três coisas** que você recebeu desde criança. Podem ser simples:\n• **v:a merenda da escola**\n• **v:um sapato**\n• **v:um presente**\n• **v:o cuidado de uma vizinha ou de uma professora**\n• Vale o que veio de qualquer pessoa e da própria vida.\n• Pense em uma de cada vez. Diga **gratidão** três vezes, sentindo.\n• Perceba: em que parte do corpo a gratidão aparece?",
    "**COMPREENSÃO**\n• Algumas coisas chegaram até você, outras podem ter faltado, e tudo faz parte da sua história.\n• Agradecer o que chegou não apaga o que faltou, mas ajuda você a enxergar o que já tem.\n• Reconhecer o que você já recebeu fortalece as **raízes da prosperidade** que você está **cocriando**.",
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

/** Texto de Silvana (27 e 28/12): a crença que enrijece e a crença nova, preparando a aula das crenças. */
const sexta: PraticaProsperando = {
  ...comum,
  id: "a1b2c3d4-0000-4000-8000-000000000702",
  dia: 2,
  dia_semana: "Sexta",
  duracao: "7 minutos",
  tipo: "ludica",
  imagem: "/imagens/sem7-sexta.jpg",
  titulo: "Brincadeira: A árvore e o\u00a0bambu",
  subtitulo: cola(
    "As raízes sustentam a árvore.\n\nDa nossa família, recebemos a vida, que é a nossa primeira raiz, e também muitas **crenças**. Algumas são **fortalecedoras**, outras são **limitantes**.\n\nCrenças são ideias que, de tanto ouvir e viver, aprendemos como verdade.\n\nAs **crenças fortalecedoras** nos sustentam e nos guiam por melhores caminhos. Já as **crenças limitantes** nos enrijecem e dificultam a nossa fluidez na vida.\n\nNão é culpa de ninguém: a nossa família também aprendeu com quem veio antes.",
  ),
  abertura_compacta: true,
  icone_parte2: ic("s-planta-arvore"),
  subtitulo_parte2: cola(
    "A **árvore** tem raízes fortes, que a sustentam, mas, sem flexibilidade, ela enrijece e sofre mais com a ventania.\n\n[icone]/icones/app/sem7-s-planta-bambu.png\n\nO **bambu** também tem raízes. Só que ele se verga, deixa a ventania passar e **se ergue novamente**.\n\nAssim também podemos honrar as nossas raízes, **cocriar novas crenças** e viver com mais flexibilidade.",
  ),
  descricao_tela1: cola(
    "Hoje, a brincadeira é: sentir no corpo a crença que enrijece e descobrir a leveza da crença que fortalece.",
  ),
  materiais: {
    icone: ic("s-materiais"),
    titulo: "Deixe\npor perto",
    itens: ["Uma música de que você gosta"],
  },
  titulo_tela2: "A brincadeira de hoje",
  subtitulo_tela2: "A árvore e o bambu",
  aviso_pratica: "Leia, faça a brincadeira e\nvolte para registrar.",
  preparo_tela2:
    "**Cuide de você**\nEscolha um piso seco e um espaço livre. Se tiver dor, tontura ou pouco equilíbrio, use uma cadeira firme como apoio ou brinque sem se levantar\u00a0dela.",
  icones_tela2: [
    ic("s-presenca"),
    ic("s-rigida"),
    ic("s-bambu"),
    ic("s-frase"),
    ic("s-dancar"),
    ic("b-raiz"),
    ic("s-escolha"),
  ],
  itens_tela2: [
    "**^Plante os pés**\n• Tire os sapatos e afaste os pés na largura dos quadris.\n• Respire lentamente 3 vezes.\n• Imagine raízes crescendo da sola dos seus pés e entrando na terra. Sinta a **segurança** e a **estabilidade** que elas trazem.",
    "**^Vire uma|árvore rígida**\n• Endureça os braços, os ombros e o rosto. Faça cara de zanga!\n• Tente dançar assim, contando até 5.\n• Perceba: o seu corpo contraiu ou expandiu?",
    "**^Vire um bambu**\n• Solte o ar, os ombros e os joelhos.\n• Leve os braços para cima e balance para um lado e para o outro, até onde for confortável.\n• Diga:\n**v:Eu me vergo e me ergo novamente!**\n• Perceba: e agora, o que mudou no corpo?",
    "**^Agora, troque|a crença**\nVocê sentiu no corpo a diferença entre a árvore rígida e o bambu. Com as crenças acontece algo parecido: algumas enrijecem, outras trazem leveza.\n• Como **árvore rígida**, diga com voz bem grossa:\n**c:Eu sempre fiz assim!**\n• Como **bambu**, solte o corpo, balance e diga:\n**g:Eu posso aprender um novo jeito.**\n• Faça o mesmo com as outras frases:\n[pares]\n• Se der vontade de rir, ria!",
    "**^Dance com|o vento**\n• Coloque a música e dance do seu jeito: os pés com raízes, o corpo como bambu.\n• Enquanto dança, repita a crença fortalecedora de que mais gostou.",
    "**COMPREENSÃO**\n• Uma crença repetida muitas vezes vira **piloto automático**.\n• Quando a **crença limita** a sua vida, precisa ser **ressignificada**. Você pode treinar sua mente para olhar para ela de um jeito novo e exercitar a troca por uma **crença fortalecedora**.\n• Cada crença é um caminho neural. Quanto mais você usar a crença nova, mais fortalecidos ficarão os circuitos neurais dela, e a antiga vai perdendo força.\n• Ser flexível não é perder as raízes nem aceitar tudo. O bambu se verga **e se ergue novamente**.",
    "**ESCOLHA**\n• Com as mãos no coração, diga:\n**v:Eu honro as minhas raízes e escolho cocriar novas crenças para a minha vida.**",
  ].map(cola),
  icone_mente_viajou: ic("s-viajou"),
  mente_viajou:
    "Com tudo o que você já aprendeu, dê mais um passo: **reconheça**.\nA sua mente viajou, e você percebeu. O que trouxe você de volta foi a sua **presença**. Ela é uma força que você está cultivando, e já **criou raízes em você**.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nAo falar, escute o que você falou, sem entrar na história.\n**v:Agora, volte para os seus pés:**\nSinta o chão. Solte o ar lentamente e balance como bambu.",
  registro_vivo: "bambu",
  // Com registro_vivo, as perguntas aparecem dentro das cenas; aqui servem de rótulo no painel da terapeuta
  perguntas: [
    { id: "corpo_rigida", tipo: "texto", texto: "Como ficou o corpo na árvore rígida?" },
    { id: "corpo_bambu", tipo: "texto", texto: "Como ficou o corpo no bambu?" },
    { id: "crenca", tipo: "texto", texto: "Que crença parece mais com você?" },
    { id: "crenca_outro", tipo: "texto", texto: "Outra crença" },
    { id: "crenca_nova", tipo: "texto", texto: "Que crença nova escolheu fortalecer?" },
  ],
  perola:
    "Honro as minhas raízes\ne, com a flexibilidade\ndo bambu, cocrio\nnovas crenças.",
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
  titulo: "Meditação: Olhando para minhas raízes\natravés do coração",
  subtitulo: cola(
    "Na aula, você ocupou o lugar de filha ou de filho diante dos pais e disse três palavras: **gratidão, por favor, sim**.\n\nHoje, você volta a essas palavras em silêncio, e no seu tempo.",
  ),
  icone_parte2: ic("m-raizes"),
  subtitulo_parte2: cola(
    "A vida chegou até você através da sua mãe e do seu pai. Antes deles, vieram os seus avós e muitas outras pessoas. Esse é o seu **sistema familiar**: são as suas raízes.\n\nUma árvore cresce com a força das raízes. Quando você olha para as suas raízes, pode reconhecer a força que recebeu e pode escolher o que não quer repetir. Assim, você cocria a sua vida com mais consciência e harmonia.",
  ),
  descricao_tela1: cola(
    "Hoje, o convite é: respirar com as mãos em cima do coração, olhar para as suas raízes e reconhecer a vida que chegou até você, através da sua mãe e do seu pai.",
  ),
  titulo_tela2: "A meditação de hoje",
  subtitulo_tela2: "Olhando para minhas raízes\natravés do coração",
  aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
  preparo_tela2:
    "**v:Cuide de você**\nNesta meditação, você olha para as suas raízes: a sua mãe, o seu pai e todo o seu **sistema\u00a0familiar**.\nOlhar para seu sistema familiar não é aceitar tudo o que aconteceu. Quando você olha para a sua história **com consciência**, **pode escolher o que não quer\u00a0repetir**.",
  orientacoes_tela2: {
    chamada: "**v:Abaixo temos duas orientações.**\nSe você se reconhece em alguma,\nleia antes de começar.",
    itens: [
      {
        titulo: "Se você sofreu violência",
        fundo: "pessego",
        blocos: [
          "Olhar para as suas raízes não é aceitar o que aconteceu.\n**A violência não deve ser aceita.**",
          "Nesta meditação, imagine a pessoa que foi violenta, numa distância segura, na qual o seu corpo fique confortável. Se preferir, imagine só quem cuidou de\u00a0você.",
          "**Na hora das frases, fale só para quem cuidou de você, ou para a\u00a0vida.**",
          "**v:Se ficar difícil, pare.**\nFaça a Meditação do Movimento Consciente da\u00a0Cabeça.",
          "[quadro]Sinta seus pés apoiados no chão.\nGire, lentamente, a cabeça de um lado para o outro, observe, respirando, o que seu olhar enxerga, e perceba como seu corpo fica depois de girar 2 ou 3 vezes para cada\u00a0lado.",
          "Se ainda continuar desconfortável e se você preferir não continuar, volte outro dia, com o apoio de uma pessoa ou de algum profissional de sua\u00a0confiança.",
        ],
      },
      {
        titulo: "Se outra família criou você",
        titulo_quebra: "Se outra família\ncriou você",
        icone: ic("m-duas"),
        blocos: [
          "Na adoção, ou quando outra família cuida de você, durante a meditação **imagine duas\u00a0árvores**.",
          "**c:A árvore dourada, maior,** é a da sua origem. Dela veio a vida que está em cada célula do seu corpo. Mesmo que você não conheça essa história, ela faz parte de você, pois as informações do seu DNA vieram\u00a0dela.",
          "**g:A árvore verde,** ao lado, é a de quem cuidou de você. Dela vieram o cuidado, os ensinamentos e o\u00a0alimento.",
          "**v:As duas têm um lugar na sua história. Você não precisa escolher entre\u00a0elas.**",
          "Se a árvore da origem trouxer desconforto, imagine essa árvore mais longe, até ficar\u00a0confortável.",
        ],
        rodape:
          "**Se avós, tios ou outros parentes criaram você, a árvore é a\u00a0mesma.**\nEles também fazem parte das suas\u00a0raízes.\n\n**Se você não conheceu um deles,** imagine só a\u00a0árvore.",
      },
    ],
  },
  icones_tela2: [
    ic("m-presenca"),
    ic("m-raizes"),
    "",
    ic("m-tras"),
    ic("m-frente"),
    ic("m-presenca"),
    ic("m-abrir"),
  ],
  itens_tela2: [
    "**^Fique presente**\n• Sente-se confortavelmente, com os pés totalmente apoiados no chão.\n• Feche os olhos ou olhe para um ponto à sua frente.\n• Coloque as mãos em cima do coração.\n• Inspire contando **até 4**.\nSolte o ar contando **até 6**.\n**Repita 3 vezes.**",
    "**PERCEPÇÃO**\n• Leve a atenção para os pés. Perceba o chão sustentando você.\n• Inspire e, ao expirar, imagine raízes saindo da sola dos seus pés e entrando lentamente na terra.\n• Imagine você se conectando e agradecendo pela força, pela sabedoria e pelos ensinamentos do seu sistema familiar.\n• Perceba o coração embaixo das suas mãos.",
    "[quadro]**v:COMPREENSÃO**\nA vida passou pela sua mãe e pelo seu pai para chegar até você. **Perceba onde o seu corpo prefere que eles\u00a0fiquem.**",
    "**^1. Atrás de você**\nImagine, atrás de você, a sua mãe do lado esquerdo e o seu pai do lado direito. Eles podem ficar perto ou longe, como for confortável para você.\n[espaco]\nCom eles, vem também **todo o seu sistema familiar**, como as raízes desta árvore.",
    "**^2. Na sua frente**\nSe for desconfortável imaginar os dois atrás de você, imagine os dois à sua frente, na distância que for boa para você.\n[espaco]\nDê preferência a ficar com os olhos abertos, pois isso ajuda a mente a viajar menos.\n[caixa]\n• Se o corpo contrair, **aumente a distância** até respirar de forma confortável.\n• Cada um dos pais pode ficar numa distância diferente.\n• Se você não quiser conversar com eles, tudo bem. O importante é entender que a sua história começou antes de você.",
    "**ESCOLHA**\n• Diga em silêncio uma frase em cada respiração:\n**v:1 - Gratidão,** **pela vida que chegou até mim, através de vocês.**\n**v:2 - Por favor,** **olhem para mim com carinho e acolham minhas escolhas.**\n**v:3 - Sim,** **eu acolho a vida que recebi e que veio através de vocês.**\n• Repita as três frases mais 2 vezes, sem pressa.\n• **v:O seu sim é para a vida. Não é para o que machucou você.**",
    "**^Para terminar**\n• Inspire e solte o ar lentamente. Mexa lentamente os pés e as mãos.\n• Abra os olhos e olhe ao seu redor.\n• Leve com você a força das suas raízes. Ela sustenta a **cocriação** da sua prosperidade.",
  ].map(cola),
  icone_mente_viajou: ic("m-viajou"),
  mente_viajou: viagem(
    "baixa",
    "o seu coração",
    "Sinta as mãos em cima do peito. Solte o ar lentamente e continue de onde parou.",
  ),
  icones_perguntas: {
    coracao: ic("m-presenca"),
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
      texto: "Que palavra seu\ncorpo recebeu\nmelhor?\n(escolha uma)",
      opcoes: ["Gratidão", "Por favor", "Sim", "Não percebi"],
    },
    {
      id: "onde",
      tipo: "checkbox",
      icone_no_meio: true,
      texto: "Ao sentir suas raízes,\nonde você sentiu\nno corpo?\n(pode marcar várias)",
      opcoes: ["Peito", "Garganta", "Barriga", "Não percebi", "Costas", "Pés", "Em outro local"],
    },
  ],
  convite_encontro:
    "**v:O coração ficou mais inquieto?**\nTudo bem. Caminhe um pouco, beba água e respire lentamente. Se precisar, converse com alguém de confiança.",
  perola:
    "Ampliar a consciência\nnão apaga o passado.\nEla nos devolve\na possibilidade de\nescolher um novo futuro.",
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
    "**PERCEPÇÃO**\n• Olhe para as raízes do feijão.\n• **Para onde elas estão crescendo?**\n• **Que cor têm as raízes?**\n• Antes de mostrar as folhas, a planta cria raízes, em silêncio e sem pressa. É delas que vem a força para crescer.\n• Agora, coloque o copo na mesa e leve a atenção para os seus pés.\n• Sinta os calcanhares, a sola dos pés e os dedos tocando o chão.\n• Inspire e, ao soltar o ar, entregue o peso do corpo ao chão. Solte os ombros, o quadril, as pernas, o tronco e tudo mais que estiver tenso.\n• O chão recebe o peso e as suas tensões, como a terra recebe as raízes. **Perceba: você tem\u00a0apoio.**",
    "**COMPREENSÃO**\n• As raízes quase não aparecem, mas sustentam a planta inteira.\n• Lembre-se de uma força que você recebeu da sua família ou de quem cuidou de você.\n• Diga em voz alta:\n**v:Algumas coisas me faltaram, mas recebi ..............**",
    "**ESCOLHA**\n• Toque na fita da gratidão.\n• Escolha uma pequena atitude para usar essa força hoje. Por exemplo:\n• **v:Coragem:** mostrar o seu trabalho a uma pessoa.\n• **v:Cuidado:** preparar com carinho uma encomenda.\n• **v:Força para recomeçar:** voltar a algo que ficou parado.",
    "**^Respire com as suas\u00a0raízes**\n• Coloque as mãos em cima do coração.\n• Imagine raízes saindo da sola dos seus pés, crescendo lentamente e entrando na terra.\n• A cada respiração, elas ficam mais profundas e mais seguras. Sinta o seu corpo se aterrando.\n• Inspire contando **até 4**. Intencione a sua força subindo pelas raízes até o coração.\n[espaco]\nSolte o ar contando **até 6**. Ao mesmo tempo, as raízes descem mais fundo na terra.\n[espaco]\n**Repita 3 vezes.**\n• Para terminar, diga:\n**v:Agradeço tudo o que já recebi na vida.**",
  ].map(cola),
  icone_mente_viajou: ic("r-viajou"),
  mente_viajou: viagem(
    "alta",
    "as suas raízes",
    "Olhe para o copo. Sinta os pés no chão. Solte o ar lentamente e continue de onde parou.",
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
      texto: "Onde você sentiu\nessa força\nno corpo?\n(pode marcar várias)",
      // A força escolhida na pergunta anterior aparece aqui (ideia de Silvana, 29/12)
      conforme: {
        id: "forca",
        troca: "essa força",
        textos: {
          Coragem: "a coragem",
          Fé: "a fé",
          Trabalho: "a força do trabalho",
          Cuidado: "o cuidado",
          "Força para recomeçar": "a força para recomeçar",
          "Não percebi": "as suas raízes",
        },
      },
      opcoes: [
        "Pés",
        "Pernas",
        "Barriga",
        "Peito",
        "Costas",
        "Pescoço",
        "Cabeça",
        "Em outro local",
        "Não percebi",
      ],
    },
    COMO_FICOU,
    { id: "atitude", tipo: "texto", texto: "Que pequena atitude\nvocê escolheu\npara hoje?" },
  ],
  convite_encontro: "**v:Hoje é dia de encontro**\nVá com a sua fita da gratidão.\nO tema será as crenças\nque trazemos conosco.",
  perola: "Quando honro\nas minhas raízes,\na força de quem veio antes\nalimenta o meu coração\nde amor, e eu cocrio\nnovos caminhos\nde prosperidade.",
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
  titulo: "Descrevendo\nminha mãe",
  imagem: "/imagens/sem7-mae-1.jpg",
  quando: "12 minutos",
  parte: 1,
  icone_mente_viajou: ic("a-viajou"),
  mente_viajou: MENTE_VIAJOU_CADERNO,
  intro: "",
  convite: "olhar para as raízes que vieram da sua mãe, **descrevê-la com sinceridade e sem julgar**, como também **reconhecer a força** que chegou até você através dela.",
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

/** Relembrando a aula: segue as páginas da Aula 7 (As raízes da prosperidade). Texto a revisar por Silvana (28/12). */
const RELEMBRANDO: NonNullable<SemanaProsperando["ensinamento"]> = {
  titulo: "As raízes da prosperidade",
  imagem_chamada: "/imagens/sem7-chamada-raizes.jpg",
  imagem_chamada_maior: true,
  titulo_chamada: "As raízes da\nprosperidade",
  titulo_pagina: ["As raízes", "da prosperidade"],
  frase_final:
    "A vida que recebi\ndos meus pais é a minha\nprimeira riqueza.\nCom gratidão, sigo\ncocriando a minha\nprosperidade.",
  passo_semana:
    "**Reconhecer o que você recebeu**\n**e agradecer.**\n\nCada vez que você **reconhece**\numa força das suas **raízes**,\npode usar essa força para **cocriar**\n**a sua prosperidade**.",
  secoes: [
    {
      titulo: "O primeiro presente",
      imagem_larga: "/imagens/sem7-segunda.jpg",
      texto:
        "Antes do primeiro trabalho e do primeiro dinheiro, você já tinha recebido um presente:\n{{**a vida**}}.\n\nEla chegou até você através da sua mãe e do seu pai.\n\nUma árvore só cresce e dá frutos porque tem raízes. Quase nunca vemos as raízes, mas são elas que sustentam a árvore.\n\nCom a prosperidade, também é assim. {{**Reconhecer e aceitar as nossas raízes nos fortalece e favorece cocriar uma vida mais abundante e próspera.**}}",
    },
    {
      titulo: "Reconhecer não é\naprovar tudo",
      imagem: ic("q-raizes"),
      imagem_px: 128,
      texto:
        "Honrar os pais como fonte da vida não significa aprovar o que eles fizeram.\n\nSe você não conviveu com sua mãe ou seu pai, {{**quem cuidou de você também faz parte da sua história**}}.\n\nReconhecer é um movimento interno. Você não precisa procurar ninguém nem ter uma conversa difícil. **Acontece dentro de você, no seu tempo.**",
    },
    {
      titulo: "Algumas coisas me\nfaltaram, mas recebi...",
      imagem: ic("r-lembrar"),
      imagem_px: 128,
      lista_verde: true,
      texto:
        "Toda família tem faltas. E toda família também passa forças adiante.\n\nNa aula, o **balanço do corpo** mostrou o que você recebeu da sua família:\n\n• Coragem e fé\n• Força para recomeçar\n• Trabalho e honestidade\n• Saberes da cozinha\n• Alimento e estudo\n• Cuidado, amor e alegria\n• Solidariedade\n\nA falta pode ter existido, e o que você recebeu também existe dentro de você.\n\n{{**Quais dessas forças moram em você?**}}",
    },
    {
      titulo: "O que meus pais\ne a vida me deram",
      passos: [
        {
          icone: ic("q-lembrar"),
          titulo: "1. Lembre",
          texto: "5 coisas que você\nrecebeu desde\ncriança.",
        },
        {
          icone: ic("q-coracao"),
          titulo: "2. Sinta",
          texto: "Para cada uma,\ndiga **gratidão**\ntrês vezes.",
        },
        {
          icone: ic("a-escrever"),
          titulo: "3. Escreva",
          texto: "**Agradeço tudo**\n**o que já recebi**\n**na vida.**",
        },
      ],
      texto:
        "A escola, a merenda, um sapato, um presente, o cuidado...\n\n[passos]\n\nVale também o que veio de {{**qualquer pessoa**}} e da {{**própria vida**}}.",
    },
    {
      titulo: "Ser pequeno perante os pais\né honrar a fonte da vida",
      imagem: ic("m-atras"),
      imagem_px: 128,
      texto:
        "Na aula, duas cadeiras representaram a **mãe** e o **pai**.\n\n**Primeiro, você subiu num banco**\ne ficou maior do que eles.\n\n↓\n\n**Depois, você desceu**\ne ocupou o lugar\nde filha ou de filho.\n\n↓\n\n**E disse aos pais:**\n{{**Gratidão. Por favor. Sim.**}}\n\nSer pequeno, aqui, não é ter menos valor. É reconhecer que {{**eles vieram antes, e a vida chegou até você através deles**}}.\n\n[espaco]\n\n**O que o seu corpo sentiu em cada lugar: expansão ou contração?**",
    },
    {
      titulo: "Acolhendo os pais\nno coração",
      passos: [
        {
          icone: ic("m-presenca"),
          titulo: "1. Coloque",
          texto: "as mãos em cima\ndo coração.",
        },
        {
          icone: ic("m-presenca"),
          titulo: "2. Respire",
          texto: "Inspire contando\naté 4.\nSolte o ar\ncontando até 6.",
        },
        {
          icone: ic("m-palavra"),
          titulo: "3. Diga",
          texto: "**Gratidão.**\n**Por favor.**\n**Sim.**",
        },
        {
          icone: ic("m-abrir"),
          titulo: "4. Perceba",
          texto: "O coração está\nmais sereno\nou mais inquieto?",
        },
      ],
      texto:
        "[passos]\n\nNão existe resposta certa. Se o coração ficou inquieto, **acolha**. Você está dando um passo de cada vez.\n\n{{**Quando honro minhas raízes, caminho com mais força.**}}",
    },
    {
      titulo: "Da gratidão\nà abundância",
      imagem: ic("t-receber"),
      imagem_px: 128,
      texto:
        "**A vida**\nveio através dos meus pais.\n\n↓\n\n**O que recebi**\ndesde criança.\n\n↓\n\n**O que já tenho**\nhoje.\n\nA gratidão pelo que você recebeu abre os olhos para o que você já tem: um saber, uma amizade, um trabalho, a força para continuar.\n\n{{**Quem agradece o que recebeu enxerga a abundância que já existe.**}}",
    },
    {
      titulo: "O que você levou da aula?",
      passos: [
        {
          icone: ic("b-raiz"),
          titulo: "Raízes",
          texto: "Que força você\nrecebeu da sua\nfamília?",
        },
        {
          icone: ic("t-perceber"),
          titulo: "Gratidão",
          texto: "O que a vida\ndeu para você?",
        },
        {
          icone: ic("q-expandiu"),
          titulo: "Abundância",
          texto: "O que você\njá tem hoje?",
        },
      ],
      texto:
        "No círculo de integração, cada pessoa contou o que levava do encontro.\n**Relembre as suas respostas:**\n\n[passos]",
    },
    {
      titulo: "Prática para a semana:\na fita da gratidão",
      imagem: ic("q-fita"),
      imagem_px: 128,
      texto:
        "**Amarre a fita no braço**\ne use até o próximo encontro.\n\n**Cada vez que olhar para ela:**\npare, respire, sinta a gratidão e diga:\n\n{{**Agradeço tudo o que já recebi na vida.**}}",
    },
    {
      titulo: "O que a sua comunidade\nprecisa?",
      imagem: ic("t-compreender"),
      imagem_px: 128,
      texto:
        "**Durante 7 dias**, observe as pessoas ao seu redor: vizinhas, clientes, família, igreja e bairro.\n\n{{**O que elas pedem?**}}\n\n{{**O que procuram?**}}\n\n{{**Do que sentem falta?**}}\n\nDepois, conte o que você observou num **áudio de até 2\u00a0minutos** no grupo do WhatsApp.",
    },
  ],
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
        icone: ic("e-tempero"),
        titulo: "Sabe aquele **v:tempero**",
        texto: "que tem gosto da casa\nonde você cresceu?",
      },
      {
        icone: ic("e-cuidar"),
        titulo: "Sabe o **v:jeito de cuidar**",
        texto: "que você aprendeu\nvendo alguém fazer?",
      },
    ],
    alternado: true,
    faixa: "Isso também é herança.",
    texto:
      "No **piloto automático**, a mente\ntende a focar mais no que falta\ndo que no que já tem.\n\nO que você recebeu de seus pais\ncontinua ali, mas fica invisível, como\nalgumas **raízes** de uma planta.",
    continuar: "Continuar",
    texto2:
      "A primeira herança é a **vida**.\nEla chegou até você através\nda **sua mãe** e do **seu pai**.\n\nO seu corpo herdou o **DNA** dos\nseus pais, que guarda informações\nde quem veio antes de você.\n\nReconhecer que a vida veio deles\nnão é aprovar tudo o que aconteceu.\n**É dizer sim à vida que você recebeu.**\n\n[espaco]\n\nNa semana passada, você aprendeu\na compreender o que faz seu corpo\nreagir. Muitas dessas reações vieram\nde casa, sem você perceber.\n\nAlém das reações, você herdou\ndas suas raízes muitas histórias\nde **força**.\n\nAgora, você vai aprender\na reconhecer, no seu corpo,\n**a força que recebeu**.",
    icone2: ic("b-raiz"),
    convite: ["Nesta semana, o convite é", "reconhecer."],
    lados: {
      titulo: "**Quando você olha:**",
      nomes: ["Só para o que faltou", "Ao olhar para o que recebeu"],
      contrai: "O corpo fica contraído.",
      expande: "Você enxerga a força que já tem.",
    },
  },
  cartao_texto: "",
  cartao_fechamento: "**v:Quais forças você recebeu**\n**v:e ainda não reconheceu?**",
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
      "Coloque 3 feijões sobre o algodão, perto da parede do copo, para você ver as raízes.",
      "Cubra com uma camada fina de algodão úmido.",
      "Deixe perto de uma janela e mantenha o algodão úmido, sem encharcar.",
      "Olhe para ele todos os dias. Na quarta, você vai precisar dele.",
    ],
  },
  ensinamento: RELEMBRANDO,
  tarefa: TAREFA_MAE_1,
  tarefa_maestria: TAREFA_MAE_2,
  praticas: [quinta, sexta, segunda, terca, quarta],
};
