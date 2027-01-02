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
import { SEMANA_7, TAREFA_MAE_3 } from "@/lib/semana-7";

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
  /** "passo_a_passo": um passo por tela, com ícone grande, e depois o botão "Percebi!" */
  formato?: "passo_a_passo";
  /** Passos agrupados por tela (formato passo a passo) */
  grupos_passos?: number[][];
  /** Passos do grupo em caixinhas separadas */
  caixas_separadas?: boolean;
  /** Passo que aparece junto do botão "Percebi!" */
  passo_no_desafio?: number;
  /** Nota curta embaixo de cada passo (mesma ordem de itens_tela2) */
  notas_passos?: (string | null)[];
  /** Tela do desafio com o botão "Percebi!" (formato passo a passo) */
  desafio?: { titulo: string; texto: string };
  /** Ícone de cada passo da tela 2 (mesma ordem de itens_tela2) */
  icones_tela2?: string[];
  /** Ícone de cada passo da meditação (mesma ordem de itens_meditacao) */
  icones_meditacao?: string[];
  /** Aviso no lugar do áudio ou vídeo que ainda vai ser enviado */
  midia_pendente?: string;
  /** A imagem da tela 1 é um ícone redondo (aparece centralizado, sem cortar) */
  imagem_redonda?: boolean;
  /** Segunda parte da abertura, aberta pelo botão Continuar (semana 7, sexta) */
  subtitulo_parte2?: string;
  /** Ícone no alto da segunda página da abertura */
  icone_parte2?: string;
  /** Título da segunda página da abertura */
  titulo_parte2?: string;
  /** O convite do dia fica na primeira página, com o botão Começar (Silvana, 02/01) */
  convite_na_parte1?: boolean;
  /** Registro feito em cenas interativas, no lugar da lista de perguntas (semana 7, sexta) */
  registro_vivo?: "bambu";
  /** Mostra a imagem da tela 1 inteira, na proporção dela (sem recortar em 16:9) */
  imagem_inteira?: boolean;
  /** Abertura e títulos das telas centralizados; respostas únicas em duas colunas */
  centro_titulos?: boolean;
  /** Títulos à esquerda, como na semana 4, só com as respostas únicas em duas colunas */
  duas_colunas?: boolean;
  /** Ícone próprio do "A mente viajou?" (com a mesma mulher dos ícones do dia) */
  icone_mente_viajou?: string;
  /** Ícone de cada pergunta do registro, pelo id da pergunta */
  icones_perguntas?: Record<string, string>;
  /** Faixas que separam os passos em etapas (ex.: Antes, Durante, Depois) */
  etapas_tela2?: { inicio: number; titulo: string; sub: string; cor: "verde" | "ocre" | "vinho" }[];
  /** Desafio com a bolinha na própria tela da prática (toque na bolinha) */
  desafio_bolinha?: { titulo: string; texto: string };
  /** Contadores para tocar ao longo do dia (semana 4, terça: percebi a queixa / troquei pela pergunta) */
  contadores?: {
    titulo: string;
    texto: string;
    rodape?: string;
    itens: { rotulo: string; icone: string; cor: string }[];
    /** Os contadores aparecem depois deste passo (índice em itens_tela2) */
    depois_do_passo?: number;
  };
  /** Título próprio do quadro "A mente viajou?" (ex.: "Esqueceu de perceber?") */
  titulo_mente_viajou?: string;
  /** Cartão de orientação acima dos passos da tela 2 */
  preparo_tela2?: string;
  /** Orientações que a pessoa abre antes de começar (Semana 7, segunda; Silvana, 29/12). Com elas, os passos só aparecem depois de Começar. */
  orientacoes_tela2?: {
    chamada: string;
    itens: {
      titulo: string;
      /** Título com quebras, ao lado da imagem */
      titulo_quebra?: string;
      icone?: string;
      fundo?: "pessego";
      /** "[quadro]" no começo põe o texto num quadro branco */
      blocos: string[];
      rodape?: string;
    }[];
  };
  /** Cabeçalho e quadro de preparo da tela 2 centralizados; chamadas dos passos em maiúsculas e vinho */
  centro_tela2?: boolean;
  /** Lugar do áudio, compacto, antes de "A mente viajou" (mostra "Em breve" enquanto não houver áudio) */
  audio_no_topo?: boolean;
  /** Campos para anotar embaixo de passos da tela 2: índice do passo → número de linhas (não são salvos) */
  anotar_passos?: Record<number, number>;
  /** Ciclo em balões com setas, mostrado depois de um passo da tela 2 */
  ciclo_tela2?: { titulo: string; etapas: string[]; saida?: string; depois_do_passo: number };
  /** Quadro "Você vai precisar de:" com ícone, lista de materiais e modo de fazer (semana 4, sexta) */
  materiais?: {
    icone: string;
    titulo: string;
    itens: string[];
    como_fazer?: string;
    aviso?: string;
  };
  /** Comparação temporária: repete a lista da prática com os destaques em semi-negrito */
  comparar_negrito?: boolean;
  /** Passos com o ícone no canto de cima, chamada ao lado e texto embaixo (semana 5, segunda e quarta). Padrão de Silvana (21/12) para a semana 6 em diante: já vale sozinho. */
  passos_icone_canto?: boolean;
  /** Abertura com menos espaço entre os parágrafos (semana 6, segunda; arquivo de Silvana, 24/12) */
  abertura_compacta?: boolean;
  /** Altura da caixa da gratidão, em linhas (padrão 3) */
  gratidao_linhas?: number;
  /** No registro, ícone à esquerda da pergunta mesmo com centro_tela2 */
  registro_icone_lateral?: boolean;
  /** Caixa champanhe depois de "A mente viajou?" (semana 5, segunda: Foi difícil sorrir?) */
  caixa_tela2?: { titulo: string; texto: string };
  /** Texto próprio do cartão "Quer fazer mais uma vez?" da página final */
  fiz_de_novo?: { titulo: string; texto: string };
  /** Caixa champanhe no fim da página da pérola, antes de Concluir (semana 6, quarta: dia de encontro) */
  convite_encontro?: string;
};

/** Ícones aprovados pela Silvana, recortados dos arquivos finais (public/icones/app) */
function icones(prefixo: string, quantidade: number) {
  return Array.from({ length: quantidade }, (_, i) => `/icones/app/${prefixo}-${i + 1}.png`);
}

export type PassoTarefa = {
  /** Ícone do passo (public/icones/app) */
  icone: string;
  texto: string;
  /** Lista curta dentro do passo (por exemplo, os quatro sabotadores) */
  lista?: string[];
  /** Segunda linha em vinho (por exemplo, a frase do "Digo para mim") */
  destaque?: string;
};

export type PerguntaTarefa =
  | {
      id: string;
      tipo: "checkbox";
      texto: string;
      opcoes: string[];
      /** Ícone de cada opção (vira cartões com ícone) */
      icones?: Record<string, string>;
      /** Ícone redondo acima da pergunta */
      icone?: string;
      /** Ícone metade para fora do cartão (Silvana, 24/12) */
      icone_topo?: boolean;
      /** Opções uma embaixo da outra, na ordem da lista */
      uma_coluna?: boolean;
    }
  | {
      id: string;
      tipo: "radio";
      texto: string;
      opcoes: string[];
      icones?: Record<string, string>;
      /** Ícone redondo acima da pergunta, com pergunta e opções centralizadas */
      icone?: string;
      /** Ícone maior, para chamar mais atenção (Silvana, 01/01) */
      icone_maior?: boolean;
    }
  | {
      id: string;
      tipo: "texto";
      texto: string;
      ajuda?: string;
      varios?: boolean;
      /** Ícone redondo acima da pergunta */
      icone?: string;
      icone_topo?: boolean;
    }
  | { id: string; tipo: "textos"; texto: string; campos: string[]; icone?: string }
  | {
      id: string;
      tipo: "pessoas";
      texto: string;
      ajuda?: string;
      /** Ícone redondo acima da pergunta */
      icone?: string;
      quantidade: number;
      opcoes: string[];
      opcoes_como?: string[];
    };

export type TarefaProsperando = {
  id: string;
  semana: number;
  /** Dia do aplicativo em que a tarefa abre (1 = quinta, 4 = terça) */
  dia: number;
  dia_semana: string;
  rotulo: "TAREFA DE PROSPERIDADE" | "TAREFA DE REFORÇO";
  titulo: string;
  /** Foto horizontal 16:9 (public/imagens), quando houver */
  imagem: string | null;
  /** Linha pequena abaixo do rótulo (por exemplo, "De quinta a domingo · uma vez") */
  quando?: string;
  /** Texto de abertura; **trecho** fica em negrito */
  intro: string;
  /** Segunda parte da abertura, fechada atrás de um botão com imagem (Silvana, 23/12: divide o texto longo) */
  intro_mais?: { titulo: string; convite: string; aviso: string; imagem: string; texto: string };
  /** Texto que vem depois de "Hoje, o convite é:" */
  convite: string;
  passos: PassoTarefa[];
  registro: PerguntaTarefa[];
  /** Frase do "Repito para mim", no fim do registro */
  repito?: string;
  /** Ícone do quadro "Repito para mim" (se faltar, usa o do passo "Digo para mim"). */
  icone_repito?: string;
  /** Frase de encerramento, no fim do registro */
  frase_final?: string;
  /** Ícone que aparece no quadro da frase final. */
  icone_final?: string;
  /** Ícone à esquerda e o primeiro parágrafo da frase final à direita (o resto embaixo). */
  icone_ao_lado?: boolean;
  /** Linha pequena abaixo de "Meu registro" */
  aviso_registro?: string;
  /** Frase de acolhimento, para tarefas que podem mexer com as emoções */
  acolhimento?: string;
  /** Quadro de acolhimento na tela da tarefa, logo depois do convite */
  aviso_tela1?: string;
  /** Quadro dos materiais, antes do aviso (semana 6 em diante) */
  deixe_por_perto?: string;
  /** Passos com o ícone solto em cima do cartão e o texto na largura toda (Silvana, 22/12) */
  passos_icone_canto?: boolean;
  /** Quadro "A mente viajou?" depois dos passos (texto crescente da semana) */
  mente_viajou?: string;
  icone_mente_viajou?: string;
  /** "Repito para mim" em destaque: cartão dourado, ícone em cima e letra maior */
  repito_destaque?: boolean;
  /** Tarefa para vários dias: na página final, "Registrar de novo" abre um registro em branco */
  novo_registro?: boolean;
  /** Tarefa com telas próprias, em que a pessoa registra enquanto vive a cena (Semana 6, 23/12) */
  vivencia?: "venda" | "raizes";
  /** Qual das três tarefas de raízes (Semana 7: a mãe) */
  parte?: 1 | 2 | 3;
  /** Até quando a tarefa fica disponível */
  ate: string;
};

export type SemanaProsperando = {
  numero: number;
  titulo: string;
  abertura: string;
  /** Texto do cartão da semana, na tela inicial; **trecho** fica em negrito */
  cartao_texto: string;
  /** Mostra as duas mentes (inconsciente e consciente) no cartão da semana */
  mentes?: boolean;
  /** Frase no fim do cartão da semana */
  cartao_fechamento?: string;
  /** Lista com pontinhos no cartão da semana, entre o texto e o fechamento */
  cartao_lista?: string[];
  /** Mantém as quebras de linha do cartao_texto exatamente como escritas. */
  cartao_quebras?: boolean;
  /** Sem cartão branco, imagem antes do título, letra 16 e espaços menores (arquivo de Silvana, 20/12) */
  cartao_compacto?: {
    sinais: { icone: string; titulo: string; texto: string }[];
    faixa: string;
    texto: string;
    /** Abertura em duas partes: botão e segunda parte do texto (Silvana, 23/12) */
    continuar?: string;
    /** O segundo sinal com a imagem do lado direito */
    alternado?: boolean;
    texto2?: string;
    /** Ícone no alto da segunda página da abertura */
    icone2?: string;
    convite: [string, string];
    /** nomes: rótulos das duas faixas (padrão: Contrai e Expande) */
    lados: { titulo: string; contrai: string; expande: string; nomes?: [string, string] };
  };
  /** Imagem do cartão da semana, com duas legendas embaixo */
  imagem_cartao?: string;
  /** tom: quadrinho com tracinho sob o título; "vinho" (creme e dourado) ou "verde" (verde-claro). */
  legendas_cartao?: { titulo: string; legenda: string; tom?: "vinho" | "verde" }[];
  /** Convite da semana, ao lado da espiral */
  convite: string;
  /** Frase da semana (fechamento da aula) */
  frase_semana: string;
  /** Mantém as quebras de linha da frase da semana exatamente como escritas. */
  frase_quebras?: boolean;
  /** Autor da frase da semana, quando houver (aparece embaixo da frase). */
  autor_frase?: string;
  /** Tarefa de Prosperidade (Construindo Prosperidade), liberada na quinta */
  tarefa: TarefaProsperando | null;
  /** Tarefa de Reforço (Maestria), liberada na terça */
  tarefa_maestria: TarefaProsperando | null;
  /** Cartão fixo da semana com a bolinha da presença (a partir da semana 2) */
  olhar_atento?: { id: string; titulo: string; texto: string };
  caderno: string;
  /** Pequena tarefa da quinta, logo depois do cartão do dia (semana 7: o feijão) */
  cartao_tarefinha?: { icone: string; titulo: string; itens: string[] };
  /** Página "Ensinamento da semana": resumo da aula, em seções */
  ensinamento?: {
    titulo: string;
    /** Ainda em montagem: não aparece na página da semana */
    em_montagem?: boolean;
    /** Frase em destaque no fim da página */
    frase_final?: string;
    /** "O passo da semana", com a espiral, depois da frase final (ideia de Silvana, 21/12) */
    passo_semana?: string;
    /** Chamada na página da semana: imagem redonda grande e título com quebra de linha */
    imagem_chamada?: string;
    /** Enquadramento da foto redonda (object-position), para a cabeça aparecer inteira */
    imagem_chamada_posicao?: string;
    /** Foto redonda da chamada um pouco maior (semana 7, Silvana, 28/12) */
    imagem_chamada_maior?: boolean;
    titulo_chamada?: string;
    /** Título no alto do resumo: 1ª parte em vinho, 2ª em oliva (sem este campo, usa titulo_chamada) */
    titulo_pagina?: [string, string];
    secoes: {
      titulo: string;
      texto: string;
      /** Imagem horizontal, na largura do cartão, acima do título */
      imagem_larga?: string;
      carros?: boolean;
      imagem?: string;
      /** Mostra o ciclo situação → pensamento → emoção → reação */
      ciclo?: "simples" | "observador";
      /** Etapas em coluna, ligadas por setas (antes do texto) */
      etapas?: string[];
      /** Dois quadrinhos lado a lado (como na página da semana), antes do texto */
      quadrinhos?: { titulo: string; legenda: string; tom: "vinho" | "verde"; icone?: string }[];
      /** Lista com ícone (emoções e órgãos, semana 5): aparece no lugar do parágrafo "[orgaos]" do texto */
      orgaos?: { icone: string; nome: string; contrai: string; nutre: string }[];
      /** Tamanho do ícone do alto, em px (semana 5 em diante; sem este campo, 108) */
      imagem_px?: number;
      /** Lista com bolinhas dentro de um quadro verde (semana 6: a respiração) */
      lista_verde?: boolean;
      /** Passos numerados, cada um com o seu ícone ao lado: aparecem no lugar do parágrafo "[passos]" */
      passos?: { icone: string; titulo: string; texto: string }[];
      /** Fundo creme e contorno dourado (cartão de fechamento) */
      creme?: boolean;
      /** Ciclo redondo da aula (anel com 5 etapas numeradas), depois do texto */
      ciclo_redondo?: {
        titulo: string;
        centro: string;
        itens: string[];
        destaque?: string;
        saida: string;
      };
    }[];
  };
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
    {
      id: "como_foi",
      tipo: "radio",
      texto: "Como foi a prática de hoje?",
      opcoes: OPCOES_REGISTRO,
    },
  ];
  if (campoLivre) {
    lista.push({ id: "percebi", tipo: "texto", texto: `${campoLivre} (opcional)` });
  }
  return lista;
}

/**
 * Semana 3 · Tarefa de Prosperidade "O que eu sinto quando penso em dinheiro?".
 * Ícones da versão "a" (fundo salmão), aprovada pela Silvana em 06/12.
 */
function tarefaDinheiro(versao: "a" | "b", id: string): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem3-p${versao}-${c}.png`;
  return {
    id,
    semana: 3,
    dia: 1,
    dia_semana: "Quinta",
    rotulo: "TAREFA DE PROSPERIDADE",
    titulo: "O que eu sinto quando penso\nem dinheiro?",
    imagem: "/imagens/dinheiro.jpg",
    intro:
      "O que pensamos e sentimos sobre o dinheiro também **alimenta a mente**. Muitas vezes, essas emoções ficam guardadas no corpo, sem a gente perceber.",
    convite:
      "dizer a palavra dinheiro, perceber o que chega no corpo e nas emoções e gravar um áudio de 1 minuto.",
    aviso_tela1: "Se chegarem emoções difíceis,\ntudo bem. Elas mostram\no ponto de partida.",
    passos: [
      {
        icone: ic("d1"),
        texto: "Sente-se num lugar **tranquilo**, com os pés no chão, e respire fundo 3 vezes.",
      },
      { icone: ic("d2"), texto: "Diga em voz alta, lentamente, 3 vezes:", destaque: "Dinheiro." },
      {
        icone: ic("d3"),
        texto:
          "Perceba o corpo: **onde algo mudou?** Aperto, calor, peso, leveza, vontade de sorrir...",
      },
      { icone: ic("d4"), texto: "Perceba **a emoção** que chegou e dê um nome a ela." },
      {
        icone: ic("d5"),
        texto:
          "Perceba **a primeira frase** que veio à cabeça.\nExemplos:\nDinheiro é difícil.\nDinheiro é bom.",
      },
      {
        icone: ic("d6"),
        texto:
          "**Grave um áudio de 1 minuto** contando o que sentiu. Guarde no celular: você vai ouvir de novo amanhã e no fim do curso.",
      },
      {
        icone: ic("d7"),
        texto:
          "**Grave um áudio** dizendo:\n**Eu me abro para uma nova relação com o dinheiro.**\nGuarde no celular: você vai ouvir sete dias seguidos.",
      },
    ],
    registro: [
      {
        id: "corpo",
        tipo: "checkbox",
        texto: "Onde você sentiu no corpo?",
        opcoes: [
          "Peito",
          "Garganta",
          "Estômago",
          "Ombros",
          "Costas",
          "Cabeça",
          "Respiração",
          "Perna",
          "Não percebi",
          "Percebi em outro local",
        ],
        icones: {
          Peito: ic("dc1"),
          Garganta: ic("dc2"),
          Estômago: ic("dc3"),
          Ombros: ic("dc4"),
          Cabeça: ic("dc5"),
          // Não percebi e Percebi em outro local: botões simples, sem ícone (pedido de Silvana, 10/12)
          "Não percebi": "-",
          "Percebi em outro local": "-",
          Costas: ic("dc7"),
          Respiração: ic("dc8"),
          Perna: ic("dc9"),
        },
      },
      {
        id: "emocao",
        tipo: "checkbox",
        texto: "Que emoção ou sentimento chegou?",
        opcoes: [
          "Alegria",
          "Esperança",
          "Tranquilidade",
          "Preocupação",
          "Medo",
          "Vergonha",
          "Tristeza",
          "Não percebi",
          "Outra",
        ],
      },
      { id: "frase", tipo: "texto", texto: "Que frase veio\nà sua cabeça?", icone: ic("df") },
      {
        id: "audio",
        tipo: "radio",
        texto: "Você gravou o áudio?",
        opcoes: ["Sim", "Ainda vou gravar"],
        icones: { Sim: ic("da1"), "Ainda vou gravar": ic("da2") },
      },
    ],
    aviso_registro: "Pode registrar de quinta até quarta",
    frase_final:
      "**Perceber o que sinto\npelo dinheiro é o primeiro\npasso para construir uma\nnova relação com ele.**",
    icone_final: ic("dz"),
    ate: "quarta",
  };
}

/** Semana 3 · Tarefa de Reforço "Que alimentos chegaram à minha mente?" (a mulher de blusa lilás). */
function tarefaAlimentos(): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem3-tr-${c}.png`;
  const alimentos = {
    "Pensamentos e emoções": ic("ra1"),
    Companhias: ic("ra2"),
    Músicas: ic("ra3"),
    "O que vi e li": ic("ra4"),
    "O lugar onde estive": ic("ra5"),
    Conversas: ic("ra6"),
    Gratidão: ic("ra7"),
  };
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000391",
    semana: 3,
    dia: 4,
    dia_semana: "Terça",
    rotulo: "TAREFA DE REFORÇO",
    titulo: "Que alimentos chegaram à minha mente?",
    imagem: "/imagens/alimentos-musica.jpg",
    intro:
      "Na última aula, conhecemos os\n**Sete alimentos da mente**. Eles chegam todos os dias, muitas vezes sem a gente perceber, e podem **fortalecer** ou **desgastar**.",
    convite:
      "ouvir uma música com presença e, depois, olhar para o meu dia passando pelos 7 alimentos.",
    passos: [
      { icone: ic("r1"), texto: "À noite, sente-se e **respire profundamente** 3 vezes." },
      {
        icone: ic("r2"),
        texto:
          "Coloque uma música que **desperte alegria, calma ou disposição**. Ouça até o fim, só sentindo o corpo.",
      },
      {
        icone: ic("r3"),
        texto: "Agora, lembre o seu dia **passando pelos 7 alimentos:**",
        lista: Object.keys(alimentos),
      },
      {
        icone: ic("r4"),
        texto: "Para cada um, pergunte:\n**isso me fortaleceu ou me desgastou?**",
      },
      {
        icone: ic("r5"),
        texto: "Escolha **um alimento que fortalece** para trazer mais para os seus dias.",
      },
      {
        icone: ic("r6"),
        texto: "Digo para mim:",
        destaque: "Eu escolho o que alimenta a minha mente.",
      },
    ],
    registro: [
      { id: "musica", tipo: "texto", texto: "Que música você ouviu?", icone: ic("rm") },
      {
        id: "corpo",
        tipo: "checkbox",
        texto: "O que você sentiu no corpo\nouvindo a música?",
        opcoes: ["Alegria", "Calma", "Disposição", "Leveza", "Emoção", "Não percebi", "Outra"],
        icones: {
          Alegria: ic("rs1"),
          Calma: ic("rs2"),
          Disposição: ic("rs3"),
          Leveza: ic("rs4"),
          Emoção: ic("rs5"),
          "Não percebi": "-",
        },
      },
      {
        id: "fortaleceu",
        tipo: "checkbox",
        texto: "O que fortaleceu você hoje?",
        opcoes: Object.keys(alimentos),
        icones: alimentos,
      },
      {
        id: "desgastou",
        tipo: "checkbox",
        texto: "O que desgastou você hoje?",
        opcoes: Object.keys(alimentos),
      },
      {
        id: "escolha",
        tipo: "texto",
        texto: "Que alimento escolho trazer\nmais para os meus dias?",
        icone: ic("re"),
      },
    ],
    aviso_registro: "Pode registrar de terça até domingo",
    frase_final:
      "Quando cuido daquilo que\nocupa minha atenção, amplio\nminhas possibilidades\nde escolha.",
    icone_final: ic("rf"),
    ate: "domingo",
  };
}

/** Semana 4 · Tarefa de Prosperidade "Pessoas prósperas que me inspiram". */
function tarefaPessoasProsperas(): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem4-p-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000490",
    semana: 4,
    dia: 1,
    dia_semana: "Quinta",
    rotulo: "TAREFA DE PROSPERIDADE",
    titulo: "Pessoas prósperas\nque me inspiram",
    imagem: "/imagens/sem4-tarefa-prosp.jpg",
    quando: "De quinta a quarta · uma vez",
    intro:
      "Quando admiramos uma qualidade em alguém, é sinal de que ela também vive em nós, como uma semente esperando para crescer.",
    convite:
      "reconhecer pessoas prósperas que me inspiram e descobrir qual qualidade delas quero cultivar em mim.",
    passos: [
      {
        icone: ic("lembrar"),
        texto:
          "**Lembrar**\n• Pense em **3 pessoas prósperas** que você admira: da família, da comunidade, do trabalho ou da vida. Pessoas que prosperam de forma honesta e fazem bem aos outros.\n• Você vai escrever o nome de cada uma, ou só a inicial, no seu registro.",
      },
      {
        icone: ic("escolher"),
        texto:
          "**Escolher**\nDas 3, **escolha uma** para olhar com mais atenção: a que mais toca o seu coração agora.",
      },
      {
        icone: ic("qualidades"),
        texto:
          "**Aprofundar**\n**O que eu admiro nela?**\nCoragem, persistência, organização, alegria, generosidade, confiança, criatividade, honestidade, calma, fé, capacidade de recomeçar...\n• **Como essa qualidade aparece na vida dela?** Lembre uma situação.\n• **O que essa qualidade trouxe para ela?** Clientes, respeito, paz, crescimento...\n• Escolha **a qualidade que você mais quer cultivar**.",
      },
      {
        icone: ic("semente"),
        texto:
          "**Reconhecer em mim**\nLembre **um momento em que você também teve essa qualidade**, mesmo que pequeno. A semente já existe.",
      },
      {
        icone: ic("respirar"),
        texto:
          "**Respirar a qualidade**\n• Feche os olhos, mão no coração, e **respire essa qualidade** três vezes, imaginando que ela se espalha pelo seu corpo.\n• Diga em voz alta:",
        destaque: "Eu reconheço em mim a semente da ............. e escolho cultivá-la.",
      },
      {
        icone: ic("atitude"),
        texto:
          "**Escolher uma atitude**\nPense em **uma atitude simples** para praticar essa qualidade no seu trabalho nesta semana.",
      },
    ],
    registro: [
      {
        id: "pessoas",
        tipo: "textos",
        icone: ic("lembrar"),
        texto: "As 3 pessoas prósperas\nque você lembrou:",
        campos: ["1", "2", "3"],
      },
      {
        id: "escolhida",
        icone: ic("escolher"),
        tipo: "texto",
        texto: "Qual pessoa você escolheu\nolhar com mais atenção?",
      },
      {
        id: "qualidades",
        icone: ic("qualidades"),
        tipo: "checkbox",
        texto: "Quais qualidades você admira nela?",
        opcoes: [
          "Coragem",
          "Persistência",
          "Organização",
          "Alegria",
          "Generosidade",
          "Confiança",
          "Criatividade",
          "Honestidade",
          "Calma",
          "Fé",
          "Recomeçar",
          "Outra",
        ],
      },
      {
        id: "cultivar",
        icone: ic("respirar"),
        tipo: "texto",
        texto: "Qual qualidade você quer\ncultivar em você?",
      },
      {
        id: "momento",
        tipo: "texto",
        texto: "Um momento em que você\ntambém teve essa qualidade:",
        icone: ic("momento"),
      },
      {
        id: "corpo",
        tipo: "radio",
        texto: "Ao respirar essa qualidade,\no seu corpo:",
        opcoes: ["Expandiu", "Ficou igual", "Contraiu"],
      },
      { id: "atitude", tipo: "texto", texto: "Que atitude você vai praticar\nno seu trabalho?" },
    ],
    repito: "Eu reconheço em mim\na semente da ...............\ne escolho cultivá-la.",
    icone_repito: ic("semente"),
    aviso_registro: "Pode registrar de quinta até quarta",
    frase_final:
      "Cada vez que reconhece\nem você a\nqualidade que admira,\na semente fica mais forte.",
    icone_final: ic("final"),
    ate: "quarta",
  };
}

/** Semana 4 · Tarefa de Reforço "Aceitação passiva ou aceitação ativa?" (a mulher de blusa vinho). */
function tarefaAceitacao(): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem4-r-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000491",
    semana: 4,
    dia: 4,
    dia_semana: "Terça",
    rotulo: "TAREFA DE REFORÇO",
    titulo: "Aceitação passiva ou\naceitação ativa?",
    imagem: "/imagens/sem4-reforco.jpg",
    quando: "De terça a domingo · uma vez",
    intro:
      "Na aula, você viu que existem duas formas de aceitar o que acontece.\nNa **aceitação passiva**, a pessoa se coloca como vítima: é assim mesmo, não há nada que eu possa fazer.\nNa **aceitação ativa**, a pessoa acolhe: reconhece o que aconteceu e **escolhe fazer diferente**.",
    convite:
      "olhar para uma situação da semana e perceber se você aceitou a situação de forma passiva ou ativa.",
    passos: [
      {
        icone: ic("presenca"),
        texto: "**1. Presença**\nSente-se com os **pés no chão** e respire lentamente três vezes.",
      },
      {
        icone: ic("aconteceu"),
        texto:
          "**2. Aconteceu**\nLembre uma situação desta semana que **não foi boa para você**.\nConte para você só o fato, sem julgar: **o que aconteceu?**",
      },
      {
        icone: ic("sinto"),
        texto:
          "**3. Sinto**\nPerceba **o que você sente** ao lembrar e **onde sente no corpo**.\nDê nome ao que sente, sem se julgar.",
      },
      {
        icone: ic("como"),
        texto:
          "**4. Como eu aceitei?**\nObserve as frases que vieram na sua cabeça:\n**Aceitação passiva:** É assim mesmo. Não tem jeito. Sempre acontece comigo.\n**Aceitação ativa:** Isso aconteceu. Não foi bom para mim. O que posso fazer diferente?",
      },
      {
        icone: ic("escolho"),
        texto:
          "**5. Escolho**\nEscolha **uma atitude**, mesmo pequena, para fazer diferente.\nDigo para mim:",
        destaque: "Eu reconheço o que aconteceu e escolho fazer diferente.",
      },
    ],
    registro: [
      { id: "situacao", tipo: "texto", texto: "Qual situação\nvocê lembrou?", icone: ic("r1") },
      {
        id: "sentiu",
        tipo: "checkbox",
        texto: "O que você sentiu ao lembrar?",
        opcoes: [
          "Tristeza",
          "Raiva",
          "Medo",
          "Frustração",
          "Cansaço",
          "Vergonha",
          "Não percebi",
          "Outra",
        ],
      },
      {
        id: "corpo",
        tipo: "checkbox",
        texto: "Onde você sentiu no corpo?",
        opcoes: [
          "Peito",
          "Garganta",
          "Barriga",
          "Ombros",
          "Cabeça",
          "Costas",
          "Não percebi",
          "Em outro local",
        ],
      },
      {
        id: "aceitou",
        tipo: "radio",
        texto: "Como você aceitou\nessa situação?",
        opcoes: ["Aceitação passiva", "Aceitação ativa", "Comecei passiva e mudei para ativa"],
      },
      {
        id: "atitude",
        tipo: "texto",
        texto: "Que atitude você escolheu\npara fazer diferente?",
        icone: ic("escolho"),
      },
    ],
    repito: "Eu reconheço o que aconteceu\ne escolho fazer diferente.",
    icone_repito: ic("r2"),
    aviso_registro: "Pode registrar de terça até domingo",
    frase_final:
      "Cada vez que sai da aceitação\npassiva para a ativa, você\nassume o lugar de piloto\nda sua vida.",
    icone_final: ic("escolho"),
    ate: "domingo",
  };
}

/** Semana 5 · Tarefa de Prosperidade "Quem conduz o meu cavalo?" (mulher morena de olhos claros, blusa amarelo-ouro). */
function tarefaCavalo(): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem5-c-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000590",
    semana: 5,
    dia: 1,
    dia_semana: "Quinta",
    rotulo: "TAREFA DE PROSPERIDADE",
    titulo: "Quem conduz\no meu cavalo?",
    imagem: "/imagens/sem5-tarefa-cavalo.jpg",
    quando: "De quinta a quarta · uma vez por dia",
    intro:
      "Diz o ditado popular:\n**Para cavalo comilão ou azougado,** **v:rédeas curtas.**\n\nImagine que você está sobre um cavalo. Ele conhece muitos caminhos e, de tanto repetir, segue sozinho pelos caminhos de sempre.\n\nPodemos dizer que o seu piloto automático é um **cavalo azougado**: inquieto, ele segue o caminho de sempre, guiado pelos hábitos, pelas crenças e pelos padrões que você aprendeu ao longo da vida.",
    intro_mais: {
      titulo: "Quem está\nconduzindo\no seu cavalo?",
      convite: "Toque e descubra",
      aviso: "Antes de começar, descubra quem está conduzindo o seu cavalo.",
      imagem: "/imagens/sem5-tarefa-cavalo-final.jpg",
      texto:
        "Quando você está com atenção no momento presente, pode segurar as rédeas e direcionar o cavalo para onde quer desenvolver a sua vida.\n\nPor isso, o cavalo azougado pede **rédeas curtas**. Manter as rédeas curtas é manter a atenção: observar e conduzir com firmeza e carinho, sem puxar com força. O cavalo é seu aliado. Ele tem força para ajudar você a caminhar para uma vida harmoniosa e próspera, desde que você o conduza estando presente no aqui e agora.\n\nNa aula, você viu que o corpo avisa antes da mente. Quando o cavalo escolhe o caminho em que está habituado, mas que você não quer mais seguir, o seu corpo pode enviar um sinal e **v:contrair**. No momento em que você perceber, pegue as rédeas e direcione as suas escolhas para um caminho que **g:expande** a sua vida.",
    },
    convite:
      "perceber quando o seu cavalo (piloto automático) leva você para o caminho de sempre. Nesta tarefa, o assunto é o seu trabalho: você vai escolher um caminho novo, que favoreça uma vida de prosperidade e abundância.",
    passos_icone_canto: true,
    passos: [
      {
        icone: ic("percebe"),
        texto:
          "**1. Perceba o cavalo**\nDurante o dia, perceba quando chegam pensamentos como:\n• Não vai dar.\n• Dinheiro é difícil.\n• Ninguém vai comprar.\n• Não sou capaz.",
      },
      {
        icone: ic("sente"),
        texto: "**2. Sinta o corpo**\nOnde ele **contraiu**?",
      },
      {
        icone: ic("cavalinho"),
        texto:
          "**3. Segure as rédeas**\nSinta os **pés no chão** e respire lentamente 3 vezes. Sorria para o seu cavalinho e diga, com humor:",
        destaque: "Ô, cavalinho! Quem escolhe o caminho aqui sou eu!",
      },
      {
        icone: ic("escolhe"),
        texto:
          "**4. Escolha um caminho novo**\nPergunte: **É para lá que eu quero ir?** Que pensamento me leva para um caminho melhor? Por exemplo:\n• **v:Não vai dar.**\n↓ **g:Qual pequeno passo posso dar hoje?**\n• **v:Dinheiro é difícil.**\n↓ **g:Posso aprender a cuidar bem do meu dinheiro.**\n• **v:Ninguém vai comprar.**\n↓ **g:O meu trabalho tem valor para quem precisa dele.**",
      },
      {
        icone: ic("fala"),
        texto:
          "**5. Diga em voz alta**\nRepita o caminho novo **3 vezes** e perceba: o seu corpo **expandiu**? Onde?\nNão é negar o que você sente. É escolher o que fazer com o que está sentindo.",
      },
    ],
    registro: [
      {
        id: "cavalo",
        uma_coluna: true,
        tipo: "checkbox",
        icone: ic("cavalinho"),
        texto: "Para onde o seu cavalo\nquis levar você?",
        opcoes: [
          "Não vai dar",
          "Dinheiro é difícil",
          "Ninguém vai comprar",
          "Não sou capaz",
          "Medo de cobrar",
          "Não percebi",
          "Outro",
        ],
      },
      {
        id: "onde",
        tipo: "checkbox",
        icone: ic("garganta"),
        texto: "Onde o seu corpo contraiu?",
        opcoes: [
          "Estômago",
          "Peito",
          "Garganta",
          "Ombros",
          "Cabeça",
          "Costas",
          "Não percebi",
          "Em outro local",
        ],
      },
      {
        id: "caminho",
        tipo: "texto",
        icone: ic("escreve"),
        texto: "Que caminho novo\nvocê escolheu?",
      },
      {
        id: "corpo",
        tipo: "radio",
        icone: ic("escolhe"),
        texto: "Diga agora em voz alta\no seu caminho novo.\nO que o seu corpo sente?",
        icone_maior: true,
        opcoes: ["Expandiu", "Ficou igual", "Contraiu", "Não percebi"],
      },
    ],
    repito: "O meu cavalo conhece\no caminho antigo,\nmas sou eu que escolho\no caminho novo.",
    icone_repito: ic("redeas"),
    repito_destaque: true,
    mente_viajou:
      "Você já **percebe**, **observa**, **escolhe** voltar, se **acolhe** e **sente** o seu corpo.\nAgora, você também **conduz**: quando a mente viajou, o cavalo pegou o caminho de sempre.\nSorria para ele, segure as rédeas curtas e volte para o caminho que você escolheu.",
    icone_mente_viajou: ic("percebe"),
    aviso_registro: "Pode registrar de quinta até quarta",
    novo_registro: true,
    frase_final: "Cada vez que você\nsegura as rédeas,\no caminho novo fica\nmais conhecido.",
    icone_final: "/imagens/sem5-tarefa-cavalo-final.jpg",
    ate: "quarta",
  };
}

/**
 * Semana 6 · Tarefa de Prosperidade "O que contrai meu corpo na hora de vender?" (a artesã de turbante).
 * As telas ficam em src/components/VivenciaVenda.tsx: a pessoa vive a cena e registra na mesma hora.
 * As respostas voltam na Tarefa de Reforço da Semana 7 (guardarRespostasTarefa).
 */
function tarefaVenda(): TarefaProsperando {
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000690",
    semana: 6,
    dia: 1,
    dia_semana: "Quinta",
    rotulo: "TAREFA DE PROSPERIDADE",
    titulo: "O que contrai meu corpo\nna hora de vender?",
    imagem: "/imagens/sem6-tarefa-venda.jpg",
    quando: "De quinta a quarta · uma vez\n10 minutos",
    intro:
      "Na aula, você viu que um **gatilho** contrai o corpo e dispara uma reação automática. Isso também acontece na hora de vender.\n\nQuando você não percebe, o piloto automático responde por você: baixa o preço, fica em silêncio ou desiste da\u00a0venda.",
    convite:
      "descobrir em que momento da venda o seu corpo contrai, compreender o que está por trás desta reação e preparar uma resposta nova, para cocriar uma relação mais harmoniosa e próspera com o seu trabalho.",
    aviso_tela1: "**Se você ainda não vende:**\nimagine a cena com algo\nque você sabe fazer.",
    vivencia: "venda",
    passos: [],
    // Só os textos das perguntas, para o painel da equipe
    registro: [
      { id: "produto", tipo: "texto", texto: "O que você quer vender?" },
      { id: "preco", tipo: "texto", texto: "Qual é o preço?" },
      { id: "corpo_mostrar", tipo: "texto", texto: "Mostrar o trabalho: o seu corpo" },
      { id: "corpo_preco", tipo: "texto", texto: "Dizer o preço: o seu corpo" },
      { id: "corpo_caro", tipo: "texto", texto: "Ouvir Achei caro: o seu corpo" },
      { id: "corpo_cobrar", tipo: "texto", texto: "Cobrar o combinado: o seu corpo" },
      { id: "momento", tipo: "texto", texto: "Momento em que o corpo mais contraiu" },
      { id: "momento_firmeza", tipo: "texto", texto: "Momento em que gostaria de mais firmeza" },
      { id: "onde", tipo: "texto", texto: "Onde você sentiu no corpo?" },
      { id: "onde_outro", tipo: "texto", texto: "Onde você sentiu no corpo? (outro local)" },
      { id: "emocao", tipo: "texto", texto: "Que emoção ou sentimento chegou?" },
      { id: "emocao_outro", tipo: "texto", texto: "Que emoção ou sentimento chegou? (outra)" },
      { id: "pensamento", tipo: "texto", texto: "Que pensamento chegou nesse momento?" },
      { id: "pensamento_outro", tipo: "texto", texto: "Que pensamento chegou? (outro)" },
      { id: "resposta", tipo: "texto", texto: "Que resposta nova você quer dar?" },
      { id: "corpo_resposta", tipo: "texto", texto: "Ao dizer a resposta nova: o seu corpo" },
    ],
    mente_viajou:
      "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para a cena da venda:**\nSinta os pés no chão. Solte o ar lentamente. Volte para o momento em que você parou.",
    icone_mente_viajou: "/icones/app/sem6-v-viajou.png",
    ate: "quarta",
  };
}

/** Semana 10 (guardada) · Tarefa de Prosperidade "Desenhando um desejo que faz o meu corpo expandir" (a moça ruiva, blusa mostarda). */
function tarefaDesejo(): TarefaProsperando {
  const ic = (c: string) => `/icones/app/sem5-d-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000001090",
    semana: 10,
    dia: 1,
    dia_semana: "Quinta",
    rotulo: "TAREFA DE PROSPERIDADE",
    titulo: "Desenhando um desejo\nque faz o meu\ncorpo expandir",
    imagem: "/imagens/sem5-tarefa-desejo.jpg",
    quando: "De quinta a quarta · uma vez",
    intro:
      "Na aula, você viu que o corpo contrai ou expande, muitas vezes antes da mente entender. Ele também responde quando você pensa em algo que **deseja**.\nQuando você desenha um desejo, ele ganha forma, e você começa a **cocriar** algo que você quer mudar na sua vida.",
    convite:
      "dizer um desejo em voz alta, perceber como o seu corpo responde e desenhar o desejo que faz você expandir.",
    passos: [
      {
        icone: ic("presenca"),
        texto: "**1. Presença**\nSente-se com os **pés no chão**. Respire lentamente 2 vezes.",
      },
      {
        icone: ic("deseje"),
        texto:
          "**2. Deseje**\nPense em algo que você quer **realizar na sua vida**. Escolha **um desejo só**.",
      },
      {
        icone: ic("fale"),
        texto: "**3. Diga em voz alta**\nComplete a frase:",
        destaque: "Eu desejo...",
      },
      {
        icone: ic("perceba"),
        texto: "**4. Perceba**\nO seu corpo **contraiu** ou **expandiu**?\nOnde você sentiu?",
      },
      {
        icone: ic("acolha"),
        texto:
          "**5. Acolha**\nSe o corpo contraiu, coloque a mão nesse lugar e respire. Depois, diga o desejo **de outro jeito** ou experimente **outro desejo**.",
      },
      {
        icone: ic("desenhe"),
        texto:
          "**6. Desenhe**\nQuando sentir o corpo expandir, **desenhe esse desejo já realizado**, com você no desenho. Use as cores de que você gosta. Não precisa saber desenhar: deixe a mão brincar.\n**Guarde o desenho**, porque você vai usar na próxima semana.",
      },
    ],
    registro: [
      {
        id: "desejo",
        tipo: "texto",
        icone: ic("desenhe"),
        texto: "Qual desejo\nvocê desenhou?",
      },
      {
        id: "onde",
        tipo: "checkbox",
        icone: ic("perceba"),
        texto: "Onde você sentiu no corpo?",
        opcoes: [
          "Estômago",
          "Peito",
          "Garganta",
          "Ombros",
          "Cabeça",
          "Costas",
          "Não percebi",
          "Em outro local",
        ],
      },
      {
        id: "sentiu",
        tipo: "checkbox",
        icone: ic("fale"),
        texto: "O que você sentiu ao\ndizer o seu desejo?",
        opcoes: ["Alegria", "Esperança", "Entusiasmo", "Medo", "Vergonha", "Não percebi", "Outra"],
      },
    ],
    repito: "Eu percebo o meu corpo\ne acolho o meu desejo.",
    icone_repito: ic("acolha"),
    aviso_registro: "Pode registrar de quinta até quarta",
    frase_final:
      "Um desejo que faz\no corpo expandir\nmerece espaço na sua vida.\nAo desenhá-lo, você começa\na **cocriar** o seu caminho.",
    icone_final: ic("deseje"),
    ate: "quarta",
  };
}

/** Semana 5 · Tarefa de Reforço "Que situações contraem o meu corpo?" (a mulher da terça, blusa azul médio). */
function tarefaCheque(): TarefaProsperando {
  // Texto do documento revisado por Silvana (24/12)
  const ic = (c: string) => `/icones/app/sem6-c-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000691",
    semana: 6,
    dia: 4,
    dia_semana: "Terça",
    rotulo: "TAREFA DE REFORÇO",
    titulo: "Meus compromissos\ne o meu cheque",
    imagem: "/imagens/sem6-tarefa-cheque.jpg",
    quando: "De terça a domingo · 8 minutos",
    intro:
      "Chega uma conta. Antes mesmo de abrir, o corpo já contraiu. Isso também é um\u00a0**gatilho**.",
    convite:
      "descobrir qual compromisso mais contrai o seu corpo e olhar para ele com\u00a0presença.",
    deixe_por_perto:
      "**v:Deixe por perto**\nPapel, caneta e lápis de cor.\nOs valores ficam só no seu papel. O aplicativo não pergunta quanto você ganha nem quanto\u00a0deve.",
    aviso_tela1:
      "**v:Cuide de você**\nSe uma dívida tira o seu sono ou se alguém ameaça você, procure ajuda. Fale com alguém de\u00a0confiança.",
    passos_icone_canto: true,
    passos: [
      {
        icone: ic("escreva"),
        texto:
          "**1. Escreva**\n• Anote até 6 compromissos do mês, com o valor ao\u00a0lado.\n• Pode incluir uma\u00a0dívida.",
      },
      {
        icone: ic("perceba"),
        texto:
          "**2. Perceba**\n• Leia um de cada vez,\u00a0lentamente.\n• Circule o que mais contraiu o seu corpo. **Esse é o seu\u00a0gatilho.**",
      },
      {
        icone: ic("pausa"),
        texto:
          "**3. Faça a pausa**\n• Sinta os pés totalmente apoiados no\u00a0chão.\n• Coloque a mão no lugar que\u00a0contraiu.\n• Respire 3 vezes, soltando o ar\u00a0lentamente.",
      },
      {
        icone: ic("desenhe"),
        texto:
          "**4. Desenhe o|seu cheque**\n• Some os\u00a0compromissos.\n• Acrescente um valor para um desejo\u00a0simples.\n• Desenhe um cheque com o seu nome e esse total, bem\u00a0colorido.",
      },
      {
        icone: ic("sinta"),
        texto:
          "**5. Sinta**\n• Segure o cheque junto ao peito e imagine-se cuidando de cada compromisso, um de cada\u00a0vez.\n• Se o corpo contrair, escolha um desejo de valor menor e respire de\u00a0novo.\n• Diga 3\u00a0vezes:",
        destaque:
          "Eu honro os meus compromissos e me abro para cocriar novos caminhos de prosperidade. Gratidão.",
      },
    ],
    icone_mente_viajou: ic("viajou"),
    mente_viajou:
      "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para o seu papel:**\nOlhe para o que você escreveu ou desenhou. Sinta os pés no chão. Solte o ar lentamente e continue a tarefa.",
    registro: [
      {
        id: "compromisso",
        tipo: "texto",
        icone: ic("compromisso"),
        icone_topo: true,
        texto: "Que compromisso mais\ncontraiu o seu corpo?",
        ajuda: "Escreva sem o valor.",
      },
      {
        id: "onde",
        tipo: "checkbox",
        icone: ic("onde"),
        icone_topo: true,
        texto: "Onde o seu corpo\ncontraiu?",
        opcoes: [
          "Rosto",
          "Garganta",
          "Peito",
          "Estômago",
          "Ombros",
          "Não percebi",
          "Em outro local",
        ],
      },
      {
        id: "pensamento",
        tipo: "checkbox",
        uma_coluna: true,
        icone: ic("pensamento"),
        icone_topo: true,
        texto: "Qual pensamento chegou?",
        opcoes: [
          "Nunca vai dar",
          "A culpa é minha",
          "Prefiro nem olhar",
          "Eu não sei lidar com dinheiro",
          "Não percebi",
          "Outro",
        ],
      },
      {
        id: "cheque",
        tipo: "radio",
        icone: ic("segurar"),
        texto: "Ao segurar o cheque,\no seu corpo:",
        opcoes: ["Expandiu", "Ficou igual", "Contraiu", "Não percebi"],
      },
    ],
    icone_final: ic("sinta"),
    frase_final:
      "**Para levar com você**\n\nGuarde o cheque num lugar onde você possa ver.\n\nEscolha um compromisso\npara cuidar nesta semana.\n\nQuando a próxima conta chegar, respire 2 vezes antes de\u00a0abrir.\n\n**o:Quando eu olho para os meus compromissos com presença,** **eu volto a segurar as\u00a0rédeas.**",
    ate: "domingo",
  };
}

function tarefaSituacoes(): TarefaProsperando {
  // Os ícones da terça com a blusa azul da abertura do reforço (Silvana, 22/12)
  const ic = (c: string) => `/icones/app/sem5-r-${c}.png`;
  return {
    id: "a1b2c3d4-0000-4000-8000-000000000591",
    semana: 5,
    dia: 4,
    dia_semana: "Terça",
    rotulo: "TAREFA DE REFORÇO",
    titulo: "Que situações contraem\no meu corpo?",
    imagem: "/imagens/sem5-tarefa-reforco.jpg",
    quando: "De terça a domingo · uma vez por dia",
    intro:
      "No exercício Onde eu sinto?, você percebe **onde** o seu corpo sente.\nAgora, dê mais um passo: descubra **quando** ele contrai.",
    convite:
      "uma vez por dia, perguntar ao seu corpo como ele está e perceber que situação aconteceu antes.",
    aviso_tela1:
      "Cuide de você: comece por situações simples do dia. Se alguma lembrança for forte demais, pare, respire e escolha outra.",
    passos: [
      {
        icone: ic("presenca"),
        texto: "**1. Presença**\nPare por um instante e respire lentamente 2 vezes.",
      },
      {
        icone: ic("percepcao"),
        texto: "**2. Pergunte**\nMeu querido corpo, você está **contraído** ou **expandido**?",
      },
      {
        icone: ic("exemplos"),
        texto:
          "**3. Lembre**\nSe estiver contraído, **que situação aconteceu antes?**\nConte só o fato, sem se julgar.",
      },
      {
        icone: ic("onde"),
        texto: "**4. Perceba**\n**Onde** você sente?\nQue emoção ou sentimento chegou?",
      },
      {
        icone: ic("escolha"),
        texto: "**5. Escolha acolher**\nColoque a mão nesse lugar e diga:",
        destaque: "Meu querido corpo, eu percebo o que você sente e acolho esta emoção.",
      },
      {
        icone: ic("emocao"),
        texto:
          "**E se estiver expandido?**\nQue bom! Agradeça e registre também: perceba **o que fez bem a você**.",
      },
    ],
    registro: [
      {
        id: "corpo",
        tipo: "radio",
        texto: "Como estava o seu corpo?",
        opcoes: ["Contraído", "Expandido", "Um pouco dos dois", "Não percebi"],
      },
      {
        id: "situacao",
        tipo: "texto",
        icone: ic("aconteceu"),
        texto: "Que situação\naconteceu antes?",
      },
      {
        id: "onde",
        tipo: "checkbox",
        icone: ic("onde"),
        texto: "Onde você sentiu no corpo?",
        opcoes: [
          "Estômago",
          "Peito",
          "Garganta",
          "Ombros",
          "Cabeça",
          "Costas",
          "Não percebi",
          "Em outro local",
        ],
      },
      {
        id: "emocao",
        tipo: "checkbox",
        icone: ic("emocao"),
        texto: "Que emoção ou sentimento\nchegou?",
        opcoes: [
          "Preocupação",
          "Ansiedade",
          "Medo",
          "Raiva",
          "Tristeza",
          "Alegria",
          "Não percebi",
          "Outra",
        ],
      },
    ],
    repito: "Eu percebo o que\no meu corpo sente\ne acolho esta emoção.",
    icone_repito: ic("escolha"),
    aviso_registro: "Pode registrar de terça até domingo",
    novo_registro: true,
    frase_final:
      "Alguma situação se repetiu?\nLeve essa descoberta\npara a próxima aula.\nVocê vai aprender o nome dela:\n**gatilho**.",
    icone_final: ic("nome"),
    ate: "domingo",
  };
}

/** Guardada para a Semana 10 (duas etapas, a estruturar com Silvana). */
export const TAREFA_DESEJO_SEMANA10 = tarefaDesejo;

export const SEMANAS_PROSPERANDO: SemanaProsperando[] = [
  {
    numero: 1,
    titulo: "Quem conduz a minha vida?",
    abertura:
      "Nesta semana, o convite é perceber o piloto automático. Perceber depois que aconteceu já é começar.",
    cartao_texto:
      "Grande parte do que fazemos, no dia\na dia, acontece no **piloto automático**.\nÉ a mente inconsciente conduzindo\nnossa vida. Ela é a mente que guarda os\nnossos hábitos, crenças e reações, e\nage sem que a gente perceba.",
    mentes: true,
    cartao_fechamento:
      "Quando **percebo** o piloto automático,\nposso assumir\n**a direção da minha vida.**",
    convite: "Nesta semana, o convite é perceber.\nToda vez que percebo,\njá estou presente.",
    frase_semana:
      "Quem aprende a permanecer\npresente diante de si mesmo,\ncomeça a recuperar a confiança\npara conduzir a própria vida.",
    autor_frase: "Ralph Waldo",
    tarefa: {
      id: "a1b2c3d4-0000-4000-8000-000000000190",
      semana: 1,
      dia: 1,
      dia_semana: "Quinta",
      rotulo: "TAREFA DE PROSPERIDADE",
      titulo: "Toco, reconheço e agradeço",
      imagem: "/imagens/sem1-tarefa-toco-agradeco.jpg",
      quando: "De quinta a domingo · uma vez",
      intro: "No piloto automático, muitas vezes o que já temos fica invisível.",
      convite: "Perceber e agradecer o que já faz parte da minha vida.",
      passos: [
        { icone: "/icones/app/tarefa-s1q-1.png", texto: "Ande pela casa com calma." },
        {
          icone: "/icones/app/tarefa-s1q-2.png",
          texto: "Toque 10 coisas que são importantes para você.",
        },
        {
          icone: "/icones/app/tarefa-s1q-3.png",
          texto: "Quando tocar cada uma, diga em voz alta:",
          destaque: "Eu tenho …….. e agradeço.",
        },
        {
          icone: "/icones/app/tarefa-s1q-4.png",
          texto: "Pode ser a cama, uma panela, o chuveiro, uma planta, a foto de alguém querido.",
        },
        {
          icone: "/icones/app/tarefa-s1q-5.png",
          texto: "Perceba o que você sente no corpo ao agradecer.",
        },
      ],
      registro: [
        {
          id: "senti",
          tipo: "checkbox",
          texto: "O que você sentiu ao agradecer?",
          opcoes: ["Alegria", "Emoção", "Incômodo", "Leveza", "Peso", "Nada em especial", "Outra"],
        },
        { id: "agradeci", tipo: "texto", texto: "O que agradeci hoje?" },
        { id: "atencao", tipo: "texto", texto: "Você percebeu algo que chamou a sua atenção?" },
      ],
      ate: "domingo",
    },
    tarefa_maestria: {
      id: "a1b2c3d4-0000-4000-8000-000000000191",
      semana: 1,
      dia: 4,
      dia_semana: "Terça",
      rotulo: "TAREFA DE REFORÇO",
      titulo: "Tenho sabotadores inconscientes?",
      imagem: "/imagens/sem1-tarefa-sabotadores.jpg",
      intro:
        "Na última aula, conhecemos os quatro sabotadores da aprendizagem. Eles podem aparecer para todo mundo.",
      convite: "Perceber se algum deles apareceu em mim.",
      passos: [
        {
          icone: "/icones/app/tarefa-s1t-1.png",
          texto: "Leia os quatro sabotadores:",
          lista: ["Isso eu já sabia.", "Sou assim mesmo.", "Isso é simples.", "Isso é óbvio."],
        },
        {
          icone: "/icones/app/tarefa-s1t-2.png",
          texto:
            "Pense nos dias desde a última aula e pergunte: algum deles apareceu em mim, nas práticas ou em outro momento?",
        },
        {
          icone: "/icones/app/tarefa-s1t-3.png",
          texto: "Se apareceu, só perceba. Perceber já é sair do piloto automático.",
        },
        {
          icone: "/icones/app/tarefa-s1t-4.png",
          texto: "Digo para mim:",
          destaque: "Eu escolho manter minha mente aberta.",
        },
      ],
      registro: [
        {
          id: "sabotador",
          tipo: "checkbox",
          texto: "Qual sabotador você percebeu?",
          opcoes: [
            "Isso eu já sabia",
            "Isso é óbvio",
            "Isso é simples",
            "Sou assim mesmo",
            "Não percebi nenhum",
          ],
        },
        {
          id: "momento",
          tipo: "textos",
          texto: "Em que momento ele apareceu?",
          campos: ["Isso eu já sabia", "Sou assim mesmo", "Isso é simples", "Isso é óbvio"],
        },
      ],
      repito: "Eu escolho manter minha mente aberta.",
      ate: "quarta",
    },
    caderno:
      "Uma vez nesta semana em que o piloto automático conduziu a minha reação. O que aconteceu? Só observo, sem julgamento.",
    ensinamento: {
      titulo: "Quem conduz a minha vida?",
      secoes: [
        {
          titulo: "A mente inconsciente",
          imagem: "/imagens/semana/mente-inconsciente.png",
          texto:
            "Grande parte do que fazemos no dia acontece sem pensar: andar, escovar os dentes, dirigir, pegar o celular. Quem cuida disso é a **mente inconsciente**. Ela guarda os hábitos e as reações que fomos aprendendo desde a infância, na família e na vida.\n\nEla é muito útil, porque nos poupa de pensar em cada passo. Mas é ela também que **repete, sem a gente perceber**, as mesmas reações de sempre, até as que já não nos fazem bem.",
        },
        {
          titulo: "A mente consciente",
          imagem: "/imagens/semana/mente-consciente.png",
          texto:
            "A **mente consciente** vive o agora. É a parte de nós que **observa** o que sentimos e pensamos, **reflete** antes de agir e **escolhe** uma nova resposta.",
        },
        {
          titulo: "O piloto automático",
          imagem: "/imagens/semana/carro-piloto-automatico.png",
          texto:
            "Quando a mente consciente se distrai, quem assume o volante é a mente inconsciente. Esse é o **piloto automático**: reagimos do jeito de sempre, repetimos os mesmos padrões e colhemos os mesmos resultados. Muitas vezes, só percebemos depois que já passou.",
        },
        {
          titulo: "Você é o carona ou\no piloto na sua vida?",
          carros: true,
          texto:
            "Na vivência da aula, sentimos no corpo a diferença:\n\n**Ser carona:** de olhos fechados, alguém conduz e eu apenas sigo. Assim é viver no piloto automático: a vida vai acontecendo, e eu não escolho o caminho.\n\n**Ser piloto:** de olhos abertos, eu percebo onde estou e escolho para onde ir. Assim é viver com **presença**: eu assumo a direção da minha vida.\n\nNinguém deixa de ter piloto automático, e ele é necessário. O convite é **perceber quando ele está no comando**. No momento em que percebo, já estou de volta ao volante.",
        },
        {
          titulo: "Os quatro sabotadores da aprendizagem",
          imagem: "/icones/app/tarefa-s1t-4.png",
          texto:
            "Quando aprendemos algo novo, quatro frases podem aparecer na nossa cabeça e fechar a porta para a mudança:\n\n**“Isso eu já sabia.”**\n**“Sou assim mesmo.”**\n**“Isso é simples.”**\n**“Isso é óbvio.”**\n\nEles aparecem para todo mundo. Quando um deles surgir, não é preciso brigar com ele: basta perceber e dizer para mim: **“Eu escolho manter a mente aberta.”**",
        },
        {
          titulo: "A meta do curso",
          imagem: "/imagens/semana/espiral.png",
          texto:
            "A meta é **perceber o piloto automático cada vez mais cedo e voltar ao presente cada vez mais rápido.** Cada vez que percebo, dou um passo para conduzir a minha própria vida.",
        },
      ],
    },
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
        icones_tela2: icones("s1-d1", 6),
        midia_pendente: "O áudio de orientação será colocado aqui.",
        subtitulo:
          "Escovar os dentes é algo que fazemos todos os dias sem pensar. É o **piloto automático** cuidando da gente.",
        descricao_tela1:
          "Hoje, o convite é: transformar um gesto automático do dia em um momento de presença.",
        nota_tela1: "Antes de começar a prática, leia as orientações e depois ouça o áudio.",
        titulo_tela2: "Durante a prática, observe:",
        aviso_pratica: null,
        itens_tela2: [
          "Antes de começar, respire lentamente, 2 vezes.",
          "Como você pega a escova e coloca a pasta?",
          "Perceba o cheiro e o sabor da pasta.",
          "Perceba o contato da escova com os dentes e a gengiva.",
          "Quais dentes você escova primeiro? Perceba os movimentos.",
          "Observe os pensamentos que aparecem. Tudo bem se eles chegarem. É normal!",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Tudo bem, é o piloto automático.\nVocê **percebeu** que a mente viajou: nesse instante, a sua **presença** despertou.\nCada volta fortalece essa presença.\nVolte com calma para a escovação.",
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
            texto: "O que você percebeu?",
            opcoes: [
              "Pensamentos",
              "Preocupações",
              "Emoções",
              "Sensações no corpo",
              "Nada em especial",
              "Outra",
            ],
          },
          {
            id: "novidade",
            tipo: "texto",
            texto: "Você observou algo que nunca tinha percebido antes?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "**Cada vez que você percebe que se distraiu e retorna, está saindo do piloto automático e voltando a sua presença.**",
        perola: "Perceber é o primeiro\ngesto de liberdade.",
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
        icones_tela2: icones("s1-d2v2", 5),
        subtitulo:
          "**Sexta é dia de leveza.** Comer é algo que fazemos várias vezes por dia, quase sempre no piloto automático: mastigando rápido, olhando o celular ou pensando em outra coisa.",
        descricao_tela1:
          "Hoje, a brincadeira é: comer de olhos fechados e descobrir os sabores com calma.",
        nota_tela1:
          "Separe um pedaço de fruta antes de começar. Se quiser, chame alguém da casa para brincar junto.",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "Comer de olhos fechados",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Pegue um pedaço de fruta, escolha algo que faça bem para você.",
          "Feche os olhos e sinta o cheiro primeiro.",
          "Coloque na boca e, antes de mastigar, perceba a textura e sabor.",
          "Depois, mastigue bem lentamente.",
          "Se quiser, faça com alguém da casa e tentem adivinhar o que é.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Tudo bem, é o piloto automático.\nVocê **percebeu** que a mente viajou: nesse instante, a sua **presença** despertou.\nCada volta fortalece essa presença.\nVolte a mastigar lentamente e a perceber o sabor.",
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
            texto: "O que você percebeu?",
            opcoes: [
              "O cheiro",
              "A textura",
              "O sabor",
              "A temperatura",
              "Vontade de rir",
              "Pensamentos",
              "Nada em especial",
              "Outra",
            ],
          },
          { id: "surpresa", tipo: "texto", texto: "O que mais surpreendeu você?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando a gente desacelera, até o que é simples ganha um novo sabor. Quem quiser conta no grupo como foi essa experiência.",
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
        imagem: "/imagens/sem1-segunda.jpg",
        titulo: "Meditação: Presença através dos sons",
        icones_tela2: icones("s1-d3", 9),
        icones_meditacao: icones("s1-d3-m", 6),
        midia_pendente: "O áudio da meditação será colocado aqui.",
        subtitulo:
          "**Hoje a prática é a meditação.** Meditar através dos sons é escutar o que está ao redor, sem julgar e sem procurar nada. Não existe meditação certa ou errada.\nMeditar é exercitar a presença, no momento presente.",
        descricao_tela1: "O convite é: escutar os sons e voltar para o agora.",
        nota_tela1: "Não use fone de ouvido: a prática é escutar os sons ao seu redor.",
        titulo_tela2: "Preparando o corpo para meditar",
        aviso_pratica:
          "Para quem está começando a meditar, recomendamos fazer sentada numa cadeira com os pés no chão.",
        itens_tela2: [
          "Escolha um lugar com luz suave.",
          "E com pouco barulho.",
          "Sente-se numa cadeira, no meio do assento.",
          "Se precisar, use uma almofadinha para ajustar a postura na cadeira.",
          "Apoie a sola dos pés no chão.",
          "Coluna ereta e ombros relaxados.",
          "Apoie as mãos sobre as coxas, palmas para cima ou para baixo.",
          "Olhos abertos, olhando suavemente para a frente. Os olhos abertos ajudam a mente a ficar atenta.",
          "Respire fundo 3 vezes. Depois, observe o ar entrar e sair, sem forçar.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Tudo bem, é o piloto automático.\nVocê **percebeu** que a mente viajou: nesse instante, a sua **presença** despertou.\nCada volta fortalece essa presença.\nVolte para o som que lhe chama mais atenção.",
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
            texto: "Que sons você percebeu?",
            opcoes: [
              "Sons perto de mim",
              "Sons longe",
              "Da natureza (pássaros, vento, chuva)",
              "Da casa",
              "Da rua",
              "Sons do meu corpo",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou\na sua atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Cada vez que você volta para os sons, sua presença se fortalece.",
        perola:
          "Os sons estão sempre no presente. Escutar é uma forma de voltar para o momento presente.",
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
        icones_tela2: icones("s1-d4", 6),
        subtitulo:
          "Caminhamos o dia inteiro sem perceber os pés. Eles nos levam para todo lugar, quase sempre no **piloto automático**, enquanto a mente já está onde queremos chegar.",
        descricao_tela1: "Hoje, o convite é: caminhar um trajeto curto sentindo os pés.",
        nota_tela1:
          "Pode ser dentro de casa, até o portão ou até a padaria. Se puder, faça uma parte com os pés descalços.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Caminhar sentindo os pés",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Fique em pé e sinta os pés apoiados no chão e respire profundamente.",
          "Caminhe um pouco mais lentamente, por cerca de 2 a 3 minutos.",
          "Sinta o calcanhar tocando o chão, depois a planta, depois os dedos.",
          "Perceba o peso do corpo passando de um pé para o outro.",
          "Perceba também o chão: liso, áspero, firme, macio, frio ou quente.",
          "Na rua, mantenha os olhos abertos e a atenção ao trânsito.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Tudo bem, é o piloto automático.\nVocê **percebeu** que a mente viajou: nesse instante, a sua **presença** despertou.\nCada volta fortalece essa presença.\nVolte a atenção para os pés e perceba o contato com o chão.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi caminhar\nsentindo os pés?",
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
            texto: "O que você percebeu?",
            opcoes: [
              "O calcanhar tocando o chão",
              "Como é o chão",
              "O peso passando de um pé para o outro",
              "Pressa para finalizar",
              "Pensamentos",
              "Sensações no corpo",
              "Nada em especial",
              "Outra",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou\na sua atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quantos caminhos já fiz sem estar presente? Hoje senti o chão\ne os meus pés.\nToda vez que volto para o presente, retomo a direção da minha vida.",
        perola:
          "Cada passo com presença é um passo em que eu assumo o lugar de piloto da minha vida.",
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
        imagem: "/imagens/sem1-quarta.jpg",
        titulo: "Percebendo o lugar onde estou",
        icones_tela2: icones("s1-d5", 7),
        subtitulo:
          "Hoje é dia de encontro. Passamos pelos lugares quase sempre no **piloto automático**, sem ver o que está ao redor. Antes de sair de casa, para o encontro, a prática é parar e perceber onde estou.",
        descricao_tela1: "Hoje, o convite é: parar uns 3 minutos e perceber o lugar onde estou.",
        nota_tela1:
          "Pode ser na sala, no quarto ou em qualquer lugar da casa, antes de sair para o encontro.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Percebendo o lugar onde estou",
        aviso_pratica: null,
        itens_tela2: [
          "Pare onde estiver.",
          "Respire 3 vezes lentamente.",
          "Preste atenção ao ar saindo e ao ar entrando pelo nariz.",
          "Perceba como estão apoiados: os pés, as pernas, as costas e as mãos.",
          "Perceba 3 coisas que você está vendo. Observe a **forma**, a **cor** e o **material**.",
          "Depois, perceba 3 sons que você consegue ouvir.",
          "Perceba os tipos diferentes dos sons: mais altos, mais baixos, mais graves, mais agudos.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Tudo bem, é o piloto automático.\nVocê **percebeu** que a mente viajou: nesse instante, a sua **presença** despertou.\nCada volta fortalece essa presença.\nVolte para o que você escuta, vê e sente agora.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi perceber o lugar onde você estava?",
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
            texto: "O que você percebeu?",
            opcoes: [
              "Algo que eu nunca tinha reparado",
              "Formas, cores e materiais",
              "Sons que eu não tinha notado",
              "Onde o meu corpo estava apoiado",
              "A respiração",
              "Pensamentos",
              "Nada em especial",
              "Outra",
            ],
          },
          { id: "atencao", tipo: "texto", texto: "O que mais chamou\na sua atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando olho de verdade para onde estou, saio do piloto automático\ne volto para o agora.",
        perola: "Onde eu estou agora? Essa pergunta simples me traz de volta.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  {
    numero: 2,
    titulo: "Despertando a presença",
    abertura:
      "Na semana passada, aprendemos a perceber o piloto automático. Agora, o convite é dar um passo a mais: observar.\nObservar é olhar para dentro e fora, com curiosidade e sem julgamento. Cada vez que observo, a presença desperta, e começo a ver o que antes não enxergava.\nA partir de sexta-feira, teremos um novo recurso para nos ajudar a desenvolver a observação: a bolinha da presença.",
    cartao_texto:
      "Na semana passada, aprendemos a **perceber o piloto automático**. Agora, o convite é dar um passo a mais: **observar**.\n\nObservar é olhar para dentro e fora,\ncom curiosidade e sem julgamento.\n**Cada vez que observo, a presença**\n**desperta, e começo a ver o**\n**que antes não enxergava.**\n\nA partir de sexta-feira, teremos um novo recurso para nos ajudar a desenvolver a observação: a **bolinha da presença**.",
    imagem_cartao: "/imagens/semana/observar-semana2.jpg",
    legendas_cartao: [
      { titulo: "Para dentro", legenda: "a mão no peito:\no que eu sinto" },
      { titulo: "Para fora", legenda: "o olhar curioso:\no que está ao redor" },
    ],
    convite: "Nesta semana, o convite é observar.\nCada vez que me observo,\njá estou presente.",
    frase_semana:
      "Entre o que acontece e a\nforma como respondemos,\nexiste um espaço.\nÉ nesse espaço que nasce\na liberdade de escolha.",
    frase_quebras: true,
    autor_frase: "Inspirada em Viktor Frankl",
    tarefa: {
      id: "a1b2c3d4-0000-4000-8000-000000000290",
      semana: 2,
      dia: 4,
      dia_semana: "Terça",
      rotulo: "TAREFA DE PROSPERIDADE",
      titulo: "Quem acrescenta algo de bom\u00a0à\u00a0minha\u00a0vida?",
      imagem: "/imagens/sem2-tarefa-quem-acrescenta.jpg",
      intro:
        "Muitas pessoas acrescentam algo de bom à sua vida: um cuidado, um ensinamento, um exemplo. Quando você lembra delas com gratidão, o **corpo também reconhece**. Você pode sentir no peito, na respiração, numa alegria.",
      convite:
        "Lembrar de 10 pessoas que acrescentam algo de bom à minha vida e perceber o que o meu corpo sente.",
      passos: [
        {
          icone: "/icones/app/tarefa-s2q-1.png",
          texto: "Sente-se num lugar tranquilo e respire fundo 3 vezes.",
        },
        {
          icone: "/icones/app/tarefa-s2q-2.png",
          texto:
            "Lembre de 10 pessoas, uma de cada vez. Diga o nome em voz alta e o que ela traz de bom para você.",
        },
        {
          icone: "/icones/app/tarefa-s2q-3.png",
          texto: "A cada pessoa, perceba: o corpo deu algum sinal? Onde? Como?",
        },
        {
          icone: "/icones/app/tarefa-s2q-4.png",
          texto:
            "No final, escolha as 3 pessoas de quem você sente que mais recebeu e anote o que o corpo sentiu.",
        },
        {
          icone: "/icones/app/tarefa-s2q-5.png",
          texto: "Digo para mim:",
          destaque: "Eu recebo e agradeço.",
        },
      ],
      registro: [
        {
          id: "pessoas",
          tipo: "pessoas",
          icone: "/icones/app/tarefa-s2q-4.png",
          texto:
            "Das 10 pessoas que você lembrou,\nescolha as 3 que mais\nacrescentaram à sua vida.",
          ajuda: "Escreva só o nome e marque o que o corpo sentiu. Pode marcar mais de uma opção.",
          quantidade: 3,
          opcoes: [
            "Coração",
            "Peito",
            "Respiração",
            "Garganta",
            "Rosto",
            "Barriga",
            "Perna",
            "Não percebi",
            "Em outro local",
          ],
          opcoes_como: ["Expansão", "Leveza", "Calor", "Aperto", "Peso", "Não percebi", "Outra"],
        },
        {
          id: "emocoes",
          tipo: "texto",
          texto: "Chegou alguma emoção\ndurante o exercício?",
          ajuda: "Tudo bem, é natural. Escreva aqui:",
        },
      ],
      frase_final:
        "Cada pessoa que\nlembrei foi e é\num presente na\nminha vida.\n\n**Reconhecer o que já recebi é perceber a abundância que já existe em mim e ao meu redor.**",
      icone_final: "/icones/app/presente.png",
      icone_ao_lado: true,
      ate: "quarta",
    },
    tarefa_maestria: {
      id: "a1b2c3d4-0000-4000-8000-000000000291",
      semana: 2,
      dia: 1,
      dia_semana: "Quinta",
      rotulo: "TAREFA DE REFORÇO",
      titulo: "Quando eu fui piloto\nou carona?",
      imagem: "/imagens/piloto-carona.jpg",
      intro:
        "Na última aula, vimos que muitas das nossas reações acontecem no **piloto automático**. Quando isso acontece, sentamos no **banco do carona da nossa vida**.",
      convite:
        "Lembrar de um momento em que eu reagi no automático e de um momento em que eu percebi antes de reagir.",
      passos: [
        {
          icone: "/icones/app/tarefa-s2t-1.png",
          texto: "À noite, sente-se e respire profundamente 3 vezes.",
        },
        {
          icone: "/icones/app/tarefa-s2t-2.png",
          texto:
            "Lembre de um momento do dia em que você reagiu no automático: falou ou fez algo sem perceber. **Anote o que lembrou.**\nSe nos próximos dias perceber outros momentos, anote também.",
        },
        {
          icone: "/icones/app/tarefa-s2t-3.png",
          texto:
            "Da próxima vez que perceber que está reagindo no automático, observe também o seu corpo: ele reage? Fica tenso, aperta, esquenta?",
        },
        {
          icone: "/icones/app/tarefa-s2t-4.png",
          texto: "Agora, lembre de um momento em que você percebeu antes de reagir.",
        },
        {
          icone: "/icones/app/tarefa-s2t-5.png",
          texto: "Digo para mim:",
          destaque: "Quando percebo, eu posso escolher.",
        },
      ],
      registro: [
        {
          id: "carona",
          tipo: "texto",
          texto: "Quando você foi carona?",
          ajuda: "Qual o momento em que eu percebi que reagi no automático?",
          varios: true,
        },
        {
          id: "corpo",
          tipo: "checkbox",
          texto:
            "Quando percebeu que estava no automático, você sentiu algo no corpo? Se sim, marque onde:",
          opcoes: [
            "Peito",
            "Garganta",
            "Barriga",
            "Ombros",
            "Perna",
            "Rosto",
            "Costas",
            "Em outro local",
            "Não percebi",
          ],
        },
        {
          id: "piloto",
          tipo: "texto",
          texto: "Quando você foi piloto?",
          ajuda: "O momento em que eu percebi antes de reagir",
          varios: true,
        },
      ],
      aviso_registro: "Pode registrar de quinta até domingo",
      frase_final:
        "Enquanto não percebemos\nquem está segurando o volante,\ncontinuamos acreditando\nque estamos escolhendo\no caminho.",
      icone_final: "/imagens/piloto-volante.jpg",
      ate: "domingo",
    },
    olhar_atento: {
      id: "a1b2c3d4-0000-4000-8000-000000000292",
      titulo: "O meu olhar atento",
      texto:
        "Uma vez por dia, olhar para a bolinha, perceber se estou no piloto automático ou presente e falar de mim pelo nome.",
    },
    caderno:
      "Uma vez nesta semana em que a bolinha me mostrou que eu estava no piloto automático. O que eu percebi? Só observo, sem julgamento.",
    ensinamento: {
      titulo: "Despertando a presença",
      secoes: [
        {
          titulo: "Observar",
          imagem: "/imagens/semana/observar-semana2.jpg",
          texto:
            "Na semana passada, aprendemos a **perceber o piloto automático**. Agora, o convite é dar um passo a mais: **observar**.\n\nObservar é olhar para dentro e para fora, com curiosidade e sem julgamento: o que sinto, o que penso e o que acontece ao meu redor. Cada vez que observo, a presença desperta.",
        },
        {
          titulo: "O caminho do piloto automático",
          imagem: "/icones/app/mente-viajou.png",
          ciclo: "simples",
          texto:
            "Quase tudo o que vivemos segue o mesmo caminho: acontece uma **situação**, vem um **pensamento**, o pensamento desperta uma **emoção**, e a emoção nos leva a uma **reação**.\n\nNo piloto automático, esse caminho é tão rápido que só percebemos a reação, muitas vezes depois que ela já aconteceu.\n\n**Exemplo:** alguém fala comigo num tom mais alto (situação). Penso: “Estão me desrespeitando” (pensamento). Sinto raiva, o peito aperta (emoção). Respondo gritando (reação).",
        },
        {
          titulo: "A emoção aparece no corpo",
          imagem: "/icones/registro/aula/a13-1.png",
          texto:
            "Antes de virar reação, a emoção mostra sinais no corpo: **aperto no peito, calor no rosto, nó na garganta, tensão nos ombros**.\n\nO corpo avisa primeiro. Quando aprendo a perceber esses sinais, percebo o piloto automático **mais cedo**, antes da reação.",
        },
        {
          titulo: "O observador",
          imagem: "/imagens/semana/mente-consciente.png",
          ciclo: "observador",
          texto:
            "Quando eu me observo, é como se um **olho atento** entrasse nesse caminho, entre a emoção e a reação. Ali nasce um espaço: posso respirar e **escolher** como responder, em vez de reagir do jeito de sempre.\n\n**Entre o que acontece e a forma como respondemos, existe um espaço. É nesse espaço que nasce a liberdade de escolha.**",
        },
        {
          titulo: "A respiração e a meditação",
          imagem: "/icones/app/s1-d3-9.png",
          texto:
            "A respiração acontece o tempo todo, mesmo sem prestar atenção. Quando estamos com medo, com raiva ou sob pressão, ela fica **rápida e curta**. Quando respiramos de maneira **lenta e suave**, o corpo se acalma.\n\nA meditação é um **treino da atenção**. Com a prática, percebemos mais cedo os pensamentos, as emoções e os sinais do corpo. A respiração é uma ferramenta que está sempre conosco.",
        },
        {
          titulo: "A bolinha da presença",
          imagem: "/icones/app/bolinha-percebi.png",
          texto:
            "É o nosso novo recurso. A bolinha da presença representa a minha **consciência desperta**.\n\nCada vez que olho para ela, paro um instante e me pergunto: **estou no piloto automático ou presente?** Só de perceber, já volto ao volante da minha vida.",
        },
      ],
    },
    praticas: [
      {
        id: "a1b2c3d4-0000-4000-8000-000000000201",
        semana: 2,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "o tempo do banho",
        tipo: "exercicio",
        imagem: "/imagens/maos-banho.jpg",
        icones_tela2: icones("s2-d1v2", 6),
        titulo: "Banho com presença",
        subtitulo:
          "Tomamos banho todos os dias quase sempre no **piloto automático**. Pensamos no trabalho, nas contas, no que precisamos fazer depois. A água passa pelo corpo e a gente nem sente.",
        descricao_tela1: "Hoje, o convite é: sentir o corpo durante o banho.",
        nota_tela1: "Leia as orientações antes do banho.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Banho com presença",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Antes do banho, imagine que você é a bolinha que ganhou na aula e você está observando.",
          "Fale sobre você pelo nome. Por exemplo:\n• Maria está sentindo a água nos ombros?\n• Maria está no piloto automático ou presente?\n• Maria está sentindo o cheiro do sabonete?",
          "Sinta a temperatura da água quando ela toca a pele.",
          "Perceba por onde a água escorre: cabeça, ombros, costas, pernas, pés.",
          "Sinta o cheiro do sabonete.",
          "Lave cada parte do corpo com calma, como quem cuida de si.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já sabe **perceber** que a mente viajou.\nAgora, dê um passo a mais: **observe**, com curiosidade e sem julgar.\nPara onde ela foi?\nVolte a atenção para a água tocando a sua pele.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi tomar banho com presença?",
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
            texto: "O que você percebeu?",
            opcoes: [
              "A temperatura da água",
              "A água escorrendo pelo corpo",
              "O cheiro do sabonete",
              "Partes do corpo tensas",
              "Pressa",
              "Pensamentos",
              "Nada em especial",
              "Outra",
            ],
          },
          { id: "corpo", tipo: "texto", texto: "O que você sentiu no corpo durante o banho?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando percebo e sinto o corpo, saio do piloto automático e volto a habitar a minha casa interior.",
        perola: "O banho limpa o corpo.\nA presença acalma a mente.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000205",
        semana: 2,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "ao longo do dia",
        tipo: "ludica",
        imagem: "/imagens/sem2-sexta.jpg",
        formato: "passo_a_passo",
        grupos_passos: [[0], [1, 2, 3], [4]],
        passo_no_desafio: 5,
        caixas_separadas: true,
        titulo: "Brincadeira: A bolinha narra o meu dia",
        subtitulo:
          "**Sexta é dia de leveza.**\nHoje, a **bolinha da presença** vira locutora: ela narra o que eu faço, como num jogo de futebol. E, cada vez que eu perceber, toco na bolinha do aplicativo.",
        descricao_tela1:
          "Hoje, a brincadeira é: narrar o meu dia com a bolinha e tocar nela cada vez que perceber.",
        nota_tela1:
          "Deixe a bolinha num lugar onde você veja várias vezes no dia: na cozinha, na mesa, perto do celular.",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "A bolinha narra o meu dia",
        aviso_pratica: null,
        icones_tela2: [
          "/icones/app/s3-d3-1.png",
          "/icones/app/s3-d3-2.png",
          "/icones/app/s3-d3-3.png",
          "/icones/app/s3-d3-4.png",
          "/icones/app/s2-d2-4.png",
          "/icones/app/s3-d3-6.png",
        ],
        itens_tela2: [
          "Olhe para a bolinha, ou imagine a bolinha olhando para você.",
          "Coloque a bolinha num lugar onde você vai ver ao longo do dia.",
          "Cada vez que olhar para ela, pare um instante.",
          "Narre o que você está fazendo, pelo seu nome, como um locutor:\n• Maria pega o café!\n• Maria está com pressa!\n• Maria está com sede!",
          "**Perceba:** estou no **piloto automático** ou presente?",
          "Toque em **Percebi!** no aplicativo.\nSe der vontade de rir, ria com vontade.",
        ],
        notas_passos: [
          "Respire com calma antes de seguir.",
          null,
          null,
          "Pode falar baixinho ou só em pensamento.",
          null,
          "O aplicativo conta quantas vezes você percebeu hoje.",
        ],
        destaque_tela2: null,
        desafio: {
          titulo: "A bolinha narra\no meu dia",
          texto:
            "Cada vez que olhar para a bolinha, pare, narre o que está fazendo pelo seu nome e toque no botão.",
        },
        mente_viajou:
          "Você já sabe **perceber** que a mente viajou.\nAgora, dê um passo a mais: **observe**, com curiosidade e sem julgar.\nPara onde ela foi?\nOlhe para a bolinha e continue a narração.",
        perguntas: [
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que você percebeu?",
            opcoes: [
              "Vontade de rir",
              "Que eu estava no piloto automático",
              "Que eu estava presente",
              "Pressa",
              "Vergonha de falar em voz alta",
              "Pensamentos",
              "Nada em especial",
              "Outra",
            ],
          },
          {
            id: "narracao",
            tipo: "texto",
            texto: "Qual foi a narração mais engraçada do seu dia?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando me vejo, de fora, até o dia comum fica diferente. Quem quiser conta no grupo sua narração mais engraçada.",
        perola: "Quem se observa\ncom leveza,\naprende com alegria.",
        audio_url: null,
        video_url: null,
      },
      {
        // Segunda da semana 2 (21/12): Movimento Consciente da Cabeça, no lugar do Pássaro Observador
        // (o Pássaro fica guardado no histórico do git, commit 786bb4e, para outra semana)
        id: "a1b2c3d4-0000-4000-8000-000000000204",
        semana: 2,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "4 a 5 minutos",
        tipo: "meditacao",
        imagem: "/imagens/sem2-segunda-cabeca.jpg",
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem2-c-perceba.png",
          "/icones/app/sem2-c-sente-se.png",
          "/icones/app/sem2-c-respiracao.png",
          "/icones/app/sem2-c-cabeca-um-lado.png",
          "/icones/app/sem2-c-detalhes.png",
          "/icones/app/sem2-c-outro-lado.png",
          "/icones/app/sem2-c-centro.png",
        ],
        icone_mente_viajou: "/icones/app/sem2-c-viajou.png",
        icones_perguntas: {
          como_foi: "/icones/app/sem2-c-acelerar.png",
          onde: "/icones/app/sem2-c-sensacoes.png",
          detalhe: "/icones/app/sem2-c-detalhes.png",
        },
        titulo: "Meditação: Movimento Consciente da Cabeça",
        subtitulo:
          "Na aula, você conheceu o observador: aquele que fica entre a emoção e a reação.\n\nVocê está em casa, tomando o café da manhã. Chega uma mensagem, uma preocupação, e uma emoção toma conta. É o piloto automático que **sequestra** você.\n\nEsta meditação ajuda a voltar para o **momento presente**, aí mesmo onde você está: a xícara na mesa, a janela, a flor.",
        descricao_tela1:
          "Hoje, o convite é: mover a cabeça bem lentamente e observar cada detalhe do que você vê.",
        titulo_tela2: "A meditação de hoje",
        subtitulo_tela2: "Movimento Consciente da Cabeça",
        centro_tela2: true,
        passos_icone_canto: true,
        registro_icone_lateral: true,
        preparo_tela2:
          "**v:Cuide de você**\nMova a cabeça só até onde for confortável, com os olhos abertos. Se sentir dor ou tontura, pare e descanse. Não faça esta prática\u00a0dirigindo.",
        aviso_pratica: "Leia os passos com calma.\nDepois, assista ao vídeo\ne faça junto.",
        itens_tela2: [
          "**Perceba**\n• Como você está agora? Há alguma emoção presente?\n• Se não perceber nada, tudo bem. Continue.",
          "**Sente-se**\n• Pode ser na sala, na cozinha ou no quarto. Mantenha a coluna ereta e os pés apoiados no chão.\n• Olhe para o que está à sua frente. Apenas observe.",
          "**Deixe a respiração livre**\n• Se estiver ofegante, deixe ofegante. Se estiver serena, deixe serena.",
          "**Mova a cabeça para um lado**\n• Vá bem lentamente, até onde for confortável.\n• Observe tudo o que o seu olhar alcança, sem pressa. Mova a cabeça em **câmara lenta**.",
          "**Observe os detalhes**\n• Veja cada coisa que surgir ao alcance dos seus olhos: observe o formato, as cores e as nuances das tonalidades de cada cor.\n• Pode ser a janela, a xícara, um quadro, uma caixa ou uma planta.",
          "**Volte e vá para o outro lado**\n• Volte em **câmara lenta**, sem parar de observar o que você vê e também a sua respiração.\n• Siga para o outro lado, no mesmo ritmo.",
          "**Retorne ao centro**\n• Pare um instante. Perceba como está o seu corpo agora.\n• Repita o movimento completo **3 vezes**, sem pressa.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já sabe **perceber** que a mente viajou.\nAgora, dê um passo a mais: **observe**, com curiosidade e sem julgar.\nPara onde ela foi?\nVolte para o detalhe que você estava olhando.",
        caixa_tela2: {
          titulo: "Leve para o seu dia",
          texto:
            "Você pode fazer esta meditação mais de uma vez por dia, em qualquer cômodo da casa.\nPercebeu que uma emoção sequestrou você?\n**Pare, olhe ao redor e comece.**",
        },
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi mover\na cabeça bem lentamente?\n(escolha uma)",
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
            texto: "O que você percebeu?\n(pode marcar várias)",
            opcoes: [
              "Cores e detalhes que eu não tinha visto",
              "Sensações no corpo",
              "Leveza",
              "Emoções",
              "Vontade de acelerar o movimento",
              "Pensamentos",
              "Nada em especial",
              "Outra",
            ],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde você percebeu\nalguma sensação\nno corpo?\n(pode marcar várias)",
            opcoes: [
              "Pescoço",
              "Ombros",
              "Peito",
              "Estômago",
              "Não percebi",
              "Percebi em outro local",
            ],
          },
          {
            id: "detalhe",
            tipo: "texto",
            texto: "Que detalhe chamou\na sua atenção?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Observar um detalhe de cada vez é um jeito simples de voltar para o seu centro.",
        perola:
          "Quando mudamos a forma de olhar, encontramos caminhos que antes pareciam invisíveis.",
        audio_url: null,
        video_url: "https://drive.google.com/file/d/1th8UimBdAo1RURBbpE-Jxgs7FhdXsv_P/preview",
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000202",
        semana: 2,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "3 pausas no dia",
        tipo: "exercicio",
        imagem: "/imagens/sem2-terca.jpg",
        icones_tela2: icones("s2-d4v2", 5),
        titulo: "Encontro com a bolinha: Onde está sua atenção?",
        subtitulo:
          "A atenção vai embora sem a gente perceber: vai para o que passou, para o que vai acontecer ou para o celular.\nA **bolinha da presença** que você recebeu na aula vai funcionar como um lembrete para você.\nEla representa a sua **consciência desperta**, que percebe onde está a sua atenção.",
        descricao_tela1:
          "Hoje, o convite é: parar 3 vezes no dia e perceber onde está a minha atenção.",
        nota_tela1:
          "Escolha 3 momentos: de manhã, à tarde e à noite. Coloque um alarme no celular.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Três pausas no dia",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Pare por um instante, onde estiver.",
          "Olhe para a bolinha. Se ela não estiver por perto, lembre dela.",
          "Pergunte: onde está a minha atenção? Estou no piloto automático ou estou presente?",
          "Fale de si pelo nome. Por exemplo:\n• Maria está no celular sem perceber.\n• Maria está comendo com pressa.\n• Maria está preocupada com o trabalho.",
          "Respire lentamente, 2 vezes, e volte para o que estava fazendo. Agora você está presente, percebendo e sentindo.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já sabe **perceber** que a mente viajou.\nAgora, dê um passo a mais: **observe**, com curiosidade e sem julgar.\nPara onde ela foi?\nSe esqueceu de parar, faça a pausa no próximo momento.",
        perguntas: [
          {
            id: "pausas",
            tipo: "radio",
            texto: "Quantas pausas você conseguiu fazer?",
            opcoes: ["As 3", "2", "1", "Esqueci, mas lembrei depois"],
          },
          {
            id: "atencao",
            tipo: "checkbox",
            texto: "Onde estava a sua atenção?",
            opcoes: [
              "No que já passou",
              "No que ainda vai acontecer",
              "Numa preocupação",
              "No celular",
              "No que eu estava fazendo",
            ],
          },
          { id: "percebi", tipo: "texto", texto: "O que você percebeu sobre a sua atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Perceber onde está a atenção é o primeiro passo para escolher onde colocar nossa atenção.",
        perola: "Quando a consciência desperta, o piloto automático deixa de conduzir sozinho.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000203",
        semana: 2,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "3 minutos",
        tipo: "exercicio",
        imagem: "/imagens/respiracao-cama.jpg",
        icones_tela2: icones("s2-d5", 6),
        titulo: "Como está o meu corpo agora?",
        subtitulo:
          "O corpo fala o tempo todo: no cansaço, na tensão, no conforto. No **piloto automático**, a gente só escuta quando ele grita.",
        descricao_tela1:
          "Hoje, o convite é: escutar o corpo antes. Parar 3 minutos e percorrer o corpo com a ajuda da bolinha da presença.\nPercorrer o corpo é levar a atenção, lentamente, de uma parte para a outra, como se a bolinha fosse olhando cada parte: primeiro os pés, depois as pernas, a barriga, o peito, as costas, os ombros e o rosto.",
        nota_tela1:
          "Pode ser em qualquer momento do dia. Uma sugestão:\nao acordar, antes de\nlevantar da cama.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Percorrendo o corpo",
        aviso_pratica: AVISO_FORA_DO_CELULAR,
        itens_tela2: [
          "Olhe para a bolinha, ou imagine a bolinha olhando para você.",
          "Pergunte: estou no piloto automático ou estou presente?",
          "Respire 3 vezes, lentamente.",
          "Imagine a bolinha olhando para os seus pés. Depois, ela sobe lentamente:\n• pernas\n• barriga\n• peito\n• costas\n• ombros\n• rosto",
          "Em cada parte, perceba: tem tensão, cansaço ou conforto?",
          "Fale de si pelo nome. Por exemplo:\n• Maria está com os ombros pesados.\n• Maria está com sede.\n• Maria está com as pernas cansadas.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já sabe **perceber** que a mente viajou.\nAgora, dê um passo a mais: **observe**, com curiosidade e sem julgar.\nPara onde ela foi?\nImagine a bolinha olhando de novo para a parte do corpo onde você parou.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi percorrer o seu corpo?",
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
            texto: "O que você percebeu no corpo?",
            opcoes: [
              "Tensão",
              "Cansaço",
              "Dor",
              "Conforto",
              "Calor ou frio",
              "Vontade de me espreguiçar",
              "Não percebi",
              "Outra",
            ],
          },
          { id: "onde", tipo: "texto", texto: "Onde o seu corpo pediu mais atenção?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando percebo e escuto meu corpo, antes que ele grite, estou cuidando de mim com presença.",
        perola: "O corpo fala.\nHoje, eu parei para escutá-lo.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  {
    numero: 3,
    titulo: "O que alimenta minha mente?",
    abertura:
      "Na semana passada, aprendemos a observar. Agora, o convite é perceber o que chega à mente pelos sentidos e escolher o que a nutre.\nPensamentos e emoções, companhias, músicas, o que vejo e leio, o ambiente, as conversas e a gratidão alimentam a mente. Quando escolho o que nutre minha mente, escolho também quem estou me tornando.",
    cartao_texto:
      "Na semana passada, aprendemos a **observar**. Agora, o convite é perceber **o que chega à mente pelos sentidos** e escolher o que a nutre.\n\n**Os sete alimentos da mente:**",
    cartao_lista: [
      "Pensamentos e emoções",
      "Companhias",
      "Músicas",
      "O que vejo e leio",
      "Ambiente",
      "Conversas",
      "Gratidão",
    ],
    cartao_fechamento:
      "**Quando escolho\no que nutre minha mente,\nescolho também quem\nestou me tornando.**",
    imagem_cartao: "/imagens/semana/escolher-semana3.jpg",
    legendas_cartao: [
      { titulo: "O que\nme desgasta", legenda: "• preocupação\n• tensão\n• desânimo" },
      { titulo: "O que\nme fortalece", legenda: "• tranquilidade\n• alegria\n• gratidão" },
    ],
    convite: "Nesta semana, o convite é escolher.\nCada vez que escolho,\njá estou presente.",
    frase_semana:
      "Quando cuido daquilo\nque ocupa minha atenção,\namplio minhas\npossibilidades de escolha.",
    tarefa: tarefaDinheiro("a", "a1b2c3d4-0000-4000-8000-000000000390"),
    tarefa_maestria: tarefaAlimentos(),
    caderno: "",
    ensinamento: {
      titulo: "O que alimenta minha mente?",
      imagem_chamada: "/imagens/semana/ensinamento-semana3.jpg",
      titulo_chamada: "O que alimenta\nminha mente?",
      frase_final:
        "Quando cuido daquilo que ocupa minha atenção, amplio minhas possibilidades de escolha.",
      secoes: [
        {
          titulo: "Como a mente é nutrida",
          imagem_larga: "/imagens/semana/escolher-semana3.jpg",
          texto:
            "É pelos **cinco sentidos** que o corpo capta o que acontece ao nosso redor: o que **vejo**, **ouço**, **cheiro**, **toco** e **saboreio**. Os sentidos **conectam o corpo com a mente**.\n\nA cada momento, a mente é **estimulada** por tudo o que os sentidos captam: um cheiro de café, uma música, uma palavra dita com carinho ou com dureza. Esses estímulos vão **nutrindo** a mente e ficam **impregnados** nas lembranças, nas emoções e nos pensamentos. É por isso que um cheiro pode trazer de volta uma lembrança de muitos anos atrás. Também nutrem a mente o que **pensamos** e o que **falamos**.\n\nAssim, dia após dia, a mente vai sendo **formatada** por aquilo que chega até ela, e isso influencia o jeito como **pensamos, sentimos e reagimos**. Por isso dizemos que tudo isso “**alimenta**” a mente.\n\nAlguns “**alimentos**” trazem preocupação, tensão ou desânimo e **desgastam o corpo e a mente**. Outros trazem tranquilidade, alegria ou gratidão e **fortalecem o corpo e a mente**. O convite é perceber: **o que me fortalece e o que me desgasta?**",
        },
        {
          titulo: "Os sete alimentos da mente",
          imagem: "/icones/app/sem3-tr-r3.png",
          texto:
            "**1. Pensamentos e emoções:** o modo como interpreto o que acontece.\n\n**2. Companhias:** com quem convivo.\n\n**3. Músicas:** o que escuto.\n\n**4. O que vejo e leio:** notícias, televisão, redes sociais, mensagens.\n\n**5. Ambiente:** onde passo o meu tempo.\n\n**6. Conversas:** o que falo e o que escuto dos outros.\n\n**7. Gratidão:** o valor que reconheço no que recebi, vivi ou construí.",
        },
        {
          titulo: "Do pensamento automático ao olhar consciente",
          imagem: "/icones/app/sem3-ter-4.png",
          texto:
            "Quando algo dá errado, o **pensamento automático** costuma dizer: “Nada dá certo para mim.”\n\nO **olhar consciente** faz duas perguntas:\n**O que aconteceu?**\n**O que posso aprender?**\n\nObservar um pensamento não significa acreditar em tudo o que ele diz.",
        },
        {
          titulo: "Falar no automático ou com consciência",
          imagem: "/icones/app/sem3-tr-ra6.png",
          texto:
            "Falar no automático é **reclamar, julgar e responder sem escutar**. Falar com consciência é **perceber a intenção, escutar e escolher palavras** que constroem.\n\nTudo o que falamos e escutamos também alimenta a mente. Uma conversa pode deixar o dia mais leve ou mais pesado.",
        },
        {
          titulo: "Com quem convivo e o que escuto",
          imagem: "/icones/app/sem3-tr-ra2.png",
          texto:
            "Algumas relações oferecem **apoio**. Outras despertam **insegurança, tensão ou desânimo**.\n\nUma música pode trazer **lembranças, alegria, tristeza ou disposição**. As letras também merecem atenção.\n\nDepois de uma conversa ou de ouvir uma música, faça uma pausa e se pergunte: **como eu estou me sentindo agora?**\n\nPerceber o efeito das pessoas e das músicas sobre mim é o primeiro passo para escolher **o que me fortalece e dar menos espaço ao que me desgasta**.",
        },
        {
          titulo: "O lugar onde estou e o que vejo",
          imagem: "/icones/app/sem3-qua-5.png",
          texto:
            "Luz, barulho, organização e conforto influenciam o bem-estar. O celular, as notícias e as redes disputam a nossa atenção o dia inteiro.\n\nUma **pequena mudança** já faz diferença: abrir a janela, arrumar um cantinho, mudar as almofadas ou uma poltrona de lugar. **Com presença, posso escolher o que me faz sentir melhor no lugar onde estou.**",
        },
        {
          titulo: "A gratidão",
          imagem: "/icones/app/sem3-qui-5.png",
          texto:
            "Dizer “obrigado” é diferente de **cultivar a gratidão**. Cultivar é dar atenção ao valor do que foi recebido, vivido ou construído, inclusive às coisas simples do dia.\n\nA gratidão pode ser praticada **sem negar as dificuldades**, e o corpo sente: muitas vezes ela aparece como uma **expansão no peito**.\n\n**Agora, pare por um instante** e reconheça o valor de algo que você recebeu, viveu ou construiu hoje, mesmo que seja uma coisa simples.",
        },
        {
          titulo: "Prosperidade na prática",
          imagem: "/icones/app/sem3-pa-dz.png",
          texto:
            "O que alimenta a mente também aparece no trabalho:\n\n**No atendimento:** escutar melhor cada cliente.\n\n**Nas escolhas:** observar as influências antes de comprar ou gastar.\n\n**Na caminhada:** reconhecer os pequenos avanços.\n\n**Experimente hoje:** durante um atendimento ou uma conversa, escute a pessoa até ela terminar de falar. Depois, pergunte a si: **o que eu entendi melhor sobre o que essa pessoa precisava?**",
        },
      ],
    },
    praticas: [
      {
        id: "a1b2c3d4-0000-4000-8000-000000000301",
        semana: 3,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/gratidao-expansao.png",
        imagem_redonda: true,
        icones_tela2: [
          "/icones/app/sem3-qui-1.png",
          "/icones/app/sem3-qui-2.png",
          "/icones/app/sem3-qui-3.png",
          "/icones/app/sem3-qui-4.png",
          "/icones/app/sem3-qui-5.png",
          "/icones/app/sem3-qui-6.png",
        ],
        icone_mente_viajou: "/icones/app/sem3-qui-m.png",
        icones_perguntas: {
          percebeu: "/icones/app/sem3-qui-r1.png",
          onde: "/icones/app/sem3-qui-r2.png",
          sensacao: "/icones/app/sem3-qui-r3.png",
        },
        titulo: "Sentir a gratidão no corpo",
        subtitulo:
          "Na aula, você viu que dizer obrigado é diferente de **sentir gratidão**. Sentir gratidão é dar atenção ao valor de algo recebido, vivido ou construído.",
        descricao_tela1:
          "Hoje, o convite é: lembrar algo muito valioso e aprender a **identificar no corpo** como é a **sensação de expansão** que a gratidão promove no seu corpo.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Sentir a gratidão no corpo",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "Sente-se de forma confortável, com os **pés no chão**.",
          "**Respire lentamente**,\ntrês vezes.",
          "**Lembre algo muito valioso** para você:\n• uma pessoa,\n• um gesto,\n• uma conquista.",
          "Fique alguns instantes com essa lembrança e **perceba o que acontece no corpo**.",
          "A gratidão costuma trazer **sensação de expansão**:\n• calor no peito\n• respiração mais solta\n• ombros que relaxam\n• vontade de sorrir.",
          "Se ainda não perceber nada, tudo bem.\n**Identificar sensações se aprende com a prática.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você **percebeu** que a mente viajou e **observou** para onde ela foi.\nAgora, você pode **escolher** onde colocar a sua atenção.\nEsse pensamento nutre ou desgasta você?\nEscolha voltar.\nVolte para a sua lembrança e perceba o que sente no corpo.",
        perguntas: [
          {
            id: "percebeu",
            tipo: "radio",
            texto: "Você conseguiu perceber alguma sensação no corpo?",
            opcoes: ["Sim, com clareza", "Percebi um pouco", "Ainda não percebi"],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde você sentiu?\n(pode marcar várias)",
            opcoes: [
              "Peito",
              "Rosto",
              "Barriga",
              "Ombros",
              "Mãos",
              "Não percebi",
              "Percebi em outro local",
            ],
          },
          {
            id: "sensacao",
            tipo: "checkbox",
            texto: "Qual a sensação que você sentiu?\n(pode marcar várias)",
            opcoes: ["Calor", "Leveza", "Abertura", "Formigamento", "Não percebi", "Outra"],
          },
          { id: "palavra", tipo: "texto", texto: "Uma palavra para o que você sentiu:" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Cada vez que você reconhece\na gratidão no corpo, fortalece\nos novos circuitos neurais\nda GRATIDÃO.",
        perola: "O corpo percebe antes.\nO coração confirma.\nE a mente, só depois, compreende.",
        audio_url: null,
        video_url: null,
        midia_pendente: "O áudio de orientação será colocado aqui.",
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000305",
        semana: 3,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "3 a 5 minutos",
        tipo: "ludica",
        imagem: "/imagens/outra-mao.jpg",
        icones_tela2: [
          "/icones/app/sem3-sex-1.png",
          "/icones/app/sem3-sex-2.png",
          "/icones/app/sem3-sex-3.png",
          "/icones/app/sem3-sex-4.png",
          "/icones/app/sem3-sex-5.png",
        ],
        icone_mente_viajou: "/icones/app/sem3-sex-m.png",
        icones_perguntas: { mostrou: "/icones/app/sem3-sex-r.png" },
        titulo: "Brincadeira: A outra mão",
        subtitulo:
          "Sexta é dia de leveza. Escovar os dentes é um gesto que a mão faz sozinha, sempre do mesmo lado. É o **piloto automático** cuidando da gente.",
        descricao_tela1:
          "Hoje, a brincadeira é: escovar os dentes com a **outra mão**, com a bolinha assistindo.",
        nota_tela1:
          "A bolinha é a plateia:\nela só assiste, sem falar nada.\nSe ficar sem jeito, pode rir!",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "A outra mão",
        aviso_pratica: "Leia, faça a brincadeira e depois volte para registrar.",
        itens_tela2: [
          "Coloque a **bolinha** perto da pia, num lugar de onde ela possa **assistir**",
          "Pegue a escova com a **outra mão**, a que você não costuma usar",
          "Coloque a pasta e escove **lentamente**, percebendo cada movimento.",
          "Cada vez que a mão quiser **voltar para o lado de sempre**, toque em **Percebi!**",
          "Se ficar sem jeito,\ntudo bem.\n**Ria com carinho**:\na bolinha está assistindo.",
        ],
        destaque_tela2: null,
        desafio_bolinha: {
          titulo: "A bolinha está assistindo!",
          texto: "cada vez que a mão quiser\nvoltar para o lado de sempre.",
        },
        mente_viajou:
          "Você **percebeu** que a mente viajou e **observou** para onde ela foi.\nAgora, você pode **escolher** onde colocar a sua atenção.\nEsse pensamento nutre ou desgasta você?\nEscolha voltar.\nTroque de mão com calma e continue.",
        perguntas: [
          {
            id: "como_foi",
            tipo: "radio",
            texto: "Como foi escovar os dentes\ncom a outra mão?\n(escolha uma)",
            opcoes: [
              "Foi divertido",
              "Foi difícil, mas continuei",
              "A mão voltou muitas vezes",
              "Não consegui perceber",
            ],
          },
          {
            id: "percebi",
            tipo: "checkbox",
            texto: "O que você percebeu?\n(pode marcar várias)",
            opcoes: [
              "Vontade de trocar de mão",
              "Pressa",
              "Vontade de rir",
              "Impaciência",
              "Atenção nos movimentos",
              "Nada em especial",
              "Outra",
            ],
          },
          {
            id: "mostrou",
            tipo: "texto",
            texto: "O que a brincadeira\nmostrou a você sobre o\npiloto automático?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: "Rir de mim também\né um bom alimento\npara a mente.",
        perola: "Quando escolho fazer diferente, a minha atenção está no momento presente.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000306",
        semana: 3,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem4-segunda.jpg",
        icones_tela2: [
          "/icones/app/sem4-s-presenca.png",
          "/icones/app/sem4-s-ver.png",
          "/icones/app/sem4-s-saborear.png",
          "/icones/app/sem4-s-cheirar.png",
          "/icones/app/sem4-s-ouvir.png",
          "/icones/app/sem4-s-abraco.png",
          "/icones/app/sem4-s-gratidao.png",
        ],
        icone_mente_viajou: "/icones/app/sem4-s-mente.png",
        icones_perguntas: {
          sentido: "/icones/app/sem4-s-qual.png",
          abraco: "/icones/app/sem4-s-abraco.png",
          agradecer: "/icones/app/sem4-s-agradecer.png",
        },
        titulo: "Meditação: Gratidão pelos meus\ncinco sentidos",
        subtitulo:
          "Na aula, você viu que é pelos **cinco sentidos** que a vida chega até nós e que a **gratidão** é um alimento da mente.",
        descricao_tela1:
          "Hoje, o convite é: estar **presente** no seu corpo e agradecer aos seus sentidos, que lhe permitem ver, ouvir, tocar, cheirar e saborear a vida e finalizar com **seu próprio abraço**.",
        titulo_tela2: "A meditação de hoje",
        subtitulo_tela2: "Gratidão pelos meus\ncinco sentidos",
        centro_tela2: true,
        audio_no_topo: true,
        preparo_tela2:
          "**Para ajudar,** se quiser, anote\nembaixo de cada **sentido**\ncoisas que você **gosta** de ver,\nsaborear, cheirar e ouvir.",
        // Campos para anotar embaixo dos passos (índice do passo → número de linhas). Não ficam salvos: na próxima vez, estão limpos.
        anotar_passos: { 1: 5, 2: 4, 3: 3, 4: 2 },
        aviso_pratica:
          "Leia os passos com calma.\nNa hora de meditar, ouça o áudio.\nDepois, siga para registrar como foi.",
        itens_tela2: [
          "**^Esteja presente**\nSente-se de forma confortável, com os pés no chão, na largura dos quadris, e respire, lentamente, 2 vezes.",
          "**Visão**\nLembre **5 coisas que você gosta de VER**: o céu, o rosto de alguém querido, uma flor...",
          "**Paladar**\nLembre **4 coisas que você gosta de SABOREAR**.",
          "**Olfato**\nLembre **3 coisas que você gosta de CHEIRAR**.",
          "**Audição**\nLembre **2 coisas que você gosta de OUVIR**.",
          "**Tato**\n**O seu próprio abraço.**\nAbrace-se com carinho.",
          "**^Escolha**\nAinda no seu abraço, diga em silêncio:\n**Gratidão,**\n**meu querido corpo,**\n**por tudo que você**\n**me permite sentir.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você **percebeu** que a mente viajou e **observou** para onde ela foi.\nAgora, você pode **escolher** onde colocar a sua atenção.\nEsse pensamento nutre ou desgasta você?\nEscolha voltar.\nVolte para o sentido em que parou e agradeça.",
        perguntas: [
          {
            id: "sentido",
            tipo: "radio",
            texto: "Qual sentido trouxe mais lembranças boas para você?\n(escolha uma)",
            opcoes: ["Ver", "Saborear", "Cheirar", "Ouvir", "Tocar"],
          },
          {
            id: "abraco",
            tipo: "checkbox",
            texto: "Como você se sentiu\nao se abraçar?\n(pode marcar várias)",
            opcoes: [
              "Acolhimento",
              "Emoção",
              "Estranheza",
              "Vontade de sorrir",
              "Paz",
              "Vergonha",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "agradecer",
            tipo: "texto",
            texto: "Algo que lembrei e quero\nagradecer hoje:",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "Quando agradeço ao meu corpo, eu me acolho por inteiro",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000302",
        semana: 3,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/olhar-consciente.jpg",
        icones_tela2: [
          "/icones/app/sem3-ter-1.png",
          "/icones/app/sem3-ter-2.png",
          "/icones/app/sem3-ter-3.png",
          "/icones/app/sem3-ter-4.png",
          "/icones/app/sem3-ter-5.png",
        ],
        icone_mente_viajou: "/icones/app/sem3-ter-m.png",
        icones_perguntas: {
          pensamento: "/icones/app/sem3-ter-r1.png",
          aprender: "/icones/app/sem3-ter-r2.png",
        },
        titulo: "Do pensamento automático ao olhar consciente",
        subtitulo:
          "Quando algo dá errado, a mente costuma responder no **piloto automático**, com frases como: Nada dá certo para mim. Na aula, você viu outro caminho: o **olhar consciente**.",
        descricao_tela1:
          "Hoje, o convite é: perceber um pensamento automático e responder com as **perguntas do olhar consciente**.",
        nota_tela1:
          "As duas perguntas do\nolhar consciente:\nO que aconteceu?\nO que posso aprender?",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "O olhar consciente",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "Lembre uma situação de hoje que **incomodou**.",
          "Perceba qual **pensamento veio primeiro**.",
          "Perceba onde esse **pensamento aparece no corpo**.",
          "**Respire** e pergunte:\n• O que aconteceu?\n• O que posso aprender?",
          "Ao longo do dia, perceba **as conversas de reclamação ou julgamento**, as suas e as dos outros.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você **percebeu** que a mente viajou e **observou** para onde ela foi.\nAgora, você pode **escolher** onde colocar a sua atenção.\nEsse pensamento nutre ou desgasta você?\nEscolha voltar.\nVolte para as perguntas do olhar consciente.",
        perguntas: [
          {
            id: "pensamento",
            tipo: "texto",
            texto: "Que pensamento\nautomático apareceu?",
          },
          {
            id: "corpo",
            tipo: "checkbox",
            texto:
              "Ao perceber o pensamento automático, você sentiu alguma coisa no corpo? Onde?\n(pode marcar várias)",
            opcoes: [
              "Cabeça",
              "Garganta",
              "Peito",
              "Estômago",
              "Ombros",
              "Mãos",
              "Não percebi",
              "Percebi em outro local",
            ],
          },
          {
            id: "perguntas",
            tipo: "radio",
            texto: "Você conseguiu fazer as perguntas?\n(escolha uma)",
            opcoes: ["Sim", "Em parte", "Ainda não"],
          },
          {
            id: "conversas",
            tipo: "checkbox",
            texto: "Você percebeu conversas de reclamação ou julgamento?\n(pode marcar várias)",
            opcoes: ["Minhas", "De outras pessoas", "Não percebi"],
          },
          {
            id: "aprender",
            tipo: "texto",
            texto: "O que posso aprender\ncom isso?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Cada vez que troco o pensamento\nautomático pelo olhar consciente,\nfortaleço um novo caminho\ndentro de mim.",
        perola:
          "Não podemos mudar aquilo que vivemos. Mas podemos mudar a forma como compreendemos aquilo que vivemos.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000303",
        semana: 3,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "5 a 7 minutos",
        tipo: "exercicio",
        imagem: "/imagens/ambiente.jpg",
        icones_tela2: [
          "/icones/app/sem3-qua-1.png",
          "/icones/app/sem3-qua-2.png",
          "/icones/app/sem3-qua-c1.png",
          "/icones/app/sem3-qua-3.png",
          "/icones/app/sem3-qua-c2.png",
          "/icones/app/sem3-qua-c3.png",
          "/icones/app/sem3-qua-4.png",
          "/icones/app/sem3-qua-5.png",
        ],
        etapas_tela2: [
          { inicio: 0, titulo: "O LUGAR", sub: "onde estou", cor: "verde" },
          { inicio: 2, titulo: "O CELULAR", sub: "com presença", cor: "ocre" },
          { inicio: 6, titulo: "A MUDANÇA", sub: "uma escolha", cor: "vinho" },
        ],
        icone_mente_viajou: "/icones/app/sem3-qua-m.png",
        icones_perguntas: { mudei: "/icones/app/sem3-qua-r.png" },
        titulo: "O ambiente que me cerca",
        subtitulo:
          "O lugar onde estou **alimenta a mente**. O celular também é um ambiente: passamos horas dentro dele, e o que vejo e leio ali entra na mente como alimento.",
        descricao_tela1:
          "Hoje, o convite é: olhar o ambiente ao meu redor, entrar no celular **com atenção** e escolher **uma pequena mudança**.",
        nota_tela1: "Hoje é dia de encontro.\nA prática leva\nde 5 a 7 minutos.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "O ambiente que me cerca",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "**Pare onde está** e\nrespire lentamente 2 vezes.",
          "**Observe** a luz, os sons, a organização e os cheiros. Perceba como **o corpo reage**.",
          "**Antes de entrar**, pegue o celular com atenção e, com a tela ainda apagada, pergunte:\n**O que eu quero do celular agora?**\n• notícias\n• redes sociais\n• mensagens\n• vídeos",
          "Perceba **no corpo**:\n**isso vai me fortalecer ou me desgastar?**\nSe for desgastar, escolha outra coisa.",
          "**Ao entrar**, mantenha a atenção no que veio buscar. Se o celular levar você para outro lugar, é o **piloto automático**: respire e volte ao que veio buscar.",
          "**Ao sair**, apague a tela, respire e pergunte:\n**Fiquei no que vim buscar?\nQuanto tempo passou?**",
          "Escolha **uma pequena mudança**:\n• abrir a janela\n• arrumar um cantinho\n• silenciar um grupo\n• deixar de seguir um perfil que desgasta\n• deixar o celular longe nas refeições ou na hora de dormir",
          "**Faça a mudança** e perceba como se sente.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você **percebeu** que a mente viajou e **observou** para onde ela foi.\nAgora, você pode **escolher** onde colocar a sua atenção.\nEsse pensamento nutre ou desgasta você?\nEscolha voltar.\nVolte ao que veio buscar.",
        perguntas: [
          {
            id: "queria",
            tipo: "checkbox",
            texto: "O que você queria\ndo celular?\n(pode marcar várias)",
            opcoes: [
              "Notícias",
              "Redes sociais",
              "Mensagens",
              "Vídeos",
              "Trabalho",
              "Conversa com alguém querido",
              "Não sabia o que buscava",
            ],
          },
          {
            id: "ficou",
            tipo: "radio",
            texto: "Você ficou no que\nfoi buscar?\n(escolha uma)",
            opcoes: ["Sim", "Em parte", "O celular me levou para outro lugar"],
          },
          {
            id: "efeito",
            tipo: "radio",
            texto: "Isso fortaleceu ou\ndesgastou você?\n(escolha uma)",
            opcoes: ["Me fortaleceu", "Me desgastou", "Foi neutro"],
          },
          { id: "mudei", tipo: "texto", texto: "O que mudei?" },
          {
            id: "depois",
            tipo: "radio",
            texto: "Como você se sentiu depois?\n(escolha uma)",
            opcoes: ["Mais leve", "Mais energia", "Igual", "Outra"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Quando cuido do lugar\nonde estou e do que vejo,\ntambém cuido do que alimenta\nminha mente, meu corpo\ne minha vida.",
        perola:
          "Quando mudamos a forma de olhar, encontramos caminhos que antes pareciam invisíveis.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  {
    numero: 4,
    titulo: "Como eu me trato?",
    abertura:
      "Na semana passada, aprendemos o que alimenta a mente. Agora, o convite é olhar para a forma como me trato e: acolher minha criança interior, compreender meus erros, reconhecer meu valor e cultivar a alegria.",
    // Arquivo de Silvana (AJUSTE_14_dez, 15/12): tudo centralizado, linhas exatamente como ela escreveu
    cartao_quebras: true,
    cartao_texto:
      "Na semana passada, aprendemos\n**o que alimenta a mente**.\nAgora, o convite é olhar para\n**a forma como me trato e:**\n\n- Acolher minha **criança interior**,\n- Compreender meus erros\n- Reconhecer meu valor e\n- Cultivar a alegria.",
    cartao_fechamento: "**Quando acolho minha história,\nabro espaço para novas escolhas.**",
    imagem_cartao: "/imagens/semana/acolher-semana4.jpg",
    // Sem bolinha e com um pequeno espaço entre os itens (arquivo de Silvana, 15/12)
    legendas_cartao: [
      {
        titulo: "Autocrítica\nque me limita",
        legenda: "Eu estrago tudo.\n\nEu não mereço.\n\nEu só atrapalho.",
        tom: "vinho",
      },
      {
        titulo: "Respeito que\nme fortalece",
        legenda: "Eu posso\naprender\ncom meus\nerros.",
        tom: "verde",
      },
    ],
    convite: "Nesta semana, o convite é acolher.\nCada vez que me acolho,\njá estou presente.",
    frase_semana:
      "Quando aceito os meus\nerros, eles deixam\nde me perseguir e\npassam a me ensinar.",
    frase_quebras: true,
    autor_frase: "Silvana Milet",
    // Resumo da Aula 4 (Relembrando a aula), a partir da aula final de Silvana (v5, 08/12/2026)
    ensinamento: {
      titulo: "Aceitação, amor-próprio e alegria",
      imagem_chamada: "/imagens/sem4-quinta.jpg",
      titulo_chamada: "Aceitação,\namor-próprio\ne alegria",
      frase_final:
        "Quando acolho minha história,\nreconheço meu valor,\ncultivo a alegria e abro espaço\npara novas escolhas.",
      // Textos e quebras de linha conforme o PowerPoint revisado por Silvana (15/12/2026)
      secoes: [
        {
          titulo: "Quando não aceito\nos meus erros",
          imagem: "/icones/app/sem4-w-autocritica.png",
          texto:
            "Algumas crenças fazem o erro\ndeixar de ser um acontecimento\ne virar **prova de incapacidade**:\n\n• {{Se eu errar, sou um fracasso.}}\n• {{Confundo o erro com quem sou.}}\n• {{Só terei amor se não errar.}}\n• {{Admitir o erro me enfraquece.}}\n\nQuando não me aceito,\n**a mente inconsciente\ntrabalha contra mim**,\ncomo se eu não merecesse.",
        },
        {
          titulo: "Os erros dos outros\ne o hábito de reclamar",
          imagem: "/icones/app/sem4-t-reclamei.png",
          texto:
            "A intolerância com os próprios erros costuma se estender aos outros.\n\n**Os erros dos outros:**\n• As pessoas erram de propósito.\n• Se eu não controlar tudo, tudo vai dar errado.\n• Os outros deveriam adivinhar o que eu espero deles.\n\n**O hábito de reclamar:**\n• O mundo deve ser do meu jeito.\n• Reclamar me dá razão.\n• Não há nada que eu possa fazer: a culpa é deles.",
        },
        {
          titulo: "O ciclo que se\nretroalimenta sozinho",
          texto: "",
          ciclo_redondo: {
            titulo: "O ciclo que se\nretroalimenta sozinho",
            centro: "Crenças\nsobre os\nerros",
            itens: [
              "Não posso errar",
              "Sinto desconforto\ne pressão interna",
              "Cobro dos outros\npara não errarem",
              "Reclamo quando erram",
              "Me junto a pessoas\npessimistas e a energia\ndo campo baixa",
            ],
            destaque: "O hábito de reclamar\nprejudica a cocriação\nda prosperidade.",
            saida: "Ao aceitar os meus erros,\nabro espaço para\naceitar os dos outros.",
          },
        },
        {
          titulo: "A criança interior",
          imagem_larga: "/imagens/sem4-sexta.jpg",
          texto:
            "Na infância, aprendemos como verdade o que ouvimos, vimos e vivemos. **A criança que fomos ainda está aqui, dentro de nós:** é a nossa **criança interior**.\n\nQuando erro e me cobro com dureza, muitas vezes é minha criança interior que reage, e não a pessoa adulta que pode escolher.\n\nAcolher a criança interior é olhar para ela com o carinho que daríamos a alguém que amamos:\n**Minha querida criança, eu vejo você. Eu tenho você no meu coração.**\n\nQuando é acolhida, a pessoa\nadulta volta a conduzir.",
        },
        {
          titulo: "Aceitar não é desistir",
          imagem: "/icones/app/sem4-r-como.png",
          quadrinhos: [
            {
              titulo: "Conformismo\n(aceitação passiva)",
              legenda: "Desisto de agir,\nmesmo quando\npenso que\nposso mudar.",
              tom: "vinho",
            },
            {
              titulo: "Aceitação\nativa",
              legenda: "Reconheço\no que aconteceu\ne decido\ncomo seguir.",
              tom: "verde",
            },
          ],
          texto:
            "Aceitar não é aprovar nem desistir: é o ponto de partida para escolher.\n\n**Aconteceu:**\nAlguém criticou o produto.\n\n↓\n\n**Sinto:**\nTristeza, vergonha ou irritação.\n\n↓\n\n**Escolho:**\nEscutar e decidir o que\nposso melhorar.",
        },
        {
          titulo: "Acolher e transformar",
          imagem: "/icones/app/sem4-w-acolher.png",
          texto:
            "**Reconhecer:**\nO que aconteceu?\n\n**Acolher:**\nO que posso aceitar,\nmesmo sem aprovar?\n\n**Transformar:**\nQue atitude posso\ncomeçar a praticar?\n\n{{Posso aprender com a minha história sem precisar justificar o sofrimento.}}",
        },
        {
          titulo: "Amor-próprio e merecimento",
          imagem: "/icones/app/sem4-p-semente.png",
          quadrinhos: [
            {
              titulo: "Autocrítica\nque me limita",
              legenda:
                "Eu estrago tudo.\n\nEu não tenho\ncapacidade.\n\nEu não mereço\nser feliz.\n\nNada dá certo.",
              tom: "vinho",
            },
            {
              titulo: "Respeito que\nme fortalece",
              legenda:
                "Posso aprender\ncom meus erros.\n\nEu mereço e\nme valorizo.\n\nEu mereço e\nocupo o\nmeu lugar.",
              tom: "verde",
            },
          ],
          texto:
            "O modo como falo comigo influencia como enfrento meus desafios.\n\nOs caminhos neurais que sempre repetimos **se fortalecem**. Os que deixamos de usar **perdem força**.",
        },
        {
          titulo: "Reconheço você como\num ser de valor",
          imagem: "/icones/app/sem4-p-qualidades.png",
          texto:
            "Na Biodança, com música, caminhamos com atenção ao momento presente. Escolhemos uma pessoa, dizemos a frase em silêncio e a abraçamos:\n**Reconheço você como\num ser de valor.**\n\nPara refletir:\n{{**Que qualidade alguém já reconheceu em mim? Como posso usá-la no meu trabalho?**}}",
        },
        {
          titulo: "Despertando a alegria",
          imagem: "/icones/app/sem4-x-final.png",
          texto:
            "A alegria pode existir junto com\nas dificuldades, e pode ser\ncultivada de muitas formas:\n\n**No corpo:**\nDançar, brincar, nadar, caminhar.\n\n**Nas relações:**\nConversar, sorrir e rir junto,\nabraçar, cozinhar com alguém.\n\n**No cotidiano:**\nOuvir música, cantar, agradecer,\ncontemplar a natureza\ne cuidar das plantas.",
        },
        {
          titulo: "A prosperidade começa\npela forma como me trato",
          imagem: "/icones/app/sem4-p-atitude.png",
          texto:
            "**Aceitação:**\nAprendo mesmo com crítica,\nmas sem me desvalorizar.\n\n**Amor-próprio:**\nReconheço o valor do meu\ntrabalho e busco um preço justo.\n\n**Alegria:**\nCultivo leveza nas relações\ne no atendimento.\n\n**O que hoje faz parte da minha vida e merece ser reconhecido?**",
        },
        {
          titulo: "Prática para a semana:\nacolher os erros no dia a dia",
          imagem: "/icones/app/sem4-t-pergunta.png",
          texto:
            "**Quando eu errar,** vou respirar e dizer:\n**Posso aprender com isso.\nNa próxima vez,\neu responderei diferente.**\n\n**Quando eu reclamar,** vou perceber e trocar a queixa por uma pergunta:\n{{**O que posso fazer?**}}",
        },
      ],
    },
    tarefa: tarefaPessoasProsperas(),
    tarefa_maestria: tarefaAceitacao(),
    caderno: "",
    praticas: [
      {
        id: "a1b2c3d4-0000-4000-8000-000000000401",
        semana: 4,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem4-quinta.jpg",
        icones_tela2: [
          "/icones/app/sem4-q-presenca.png",
          "/icones/app/sem4-q-percepcao.png",
          "/icones/app/sem4-q-escolha.png",
          "/icones/app/sem4-q-c-carinho.png",
        ],
        icone_mente_viajou: "/icones/app/sem4-q-mente.png",
        icones_perguntas: {
          percebeu: "/icones/app/sem4-q-escolha.png",
          corpo: "/icones/app/sem4-q-corpo.png",
          acolher: "/icones/app/sem4-q-percepcao.png",
          cuidado: "/icones/app/sem4-q-cuidado.png",
        },
        titulo: "Acolher o que sinto",
        subtitulo:
          "A forma como me trato aparece, também, na forma como olho o que acontece na minha vida. Existem duas formas de aceitar:\n\n**Aceitação passiva**, o **conformismo**, em que me coloco como vítima da situação: aconteceu comigo, é assim mesmo, não há nada que eu possa fazer.\n\n**Aceitação ativa**, que acolhe: reconheço o que aconteceu, que não foi bom para mim nem para o outro, e escolho fazer diferente. Essa aceitação é a que favorece a possibilidade de florescer e prosperar.\n\n**Acolher é aceitação ativa.**",
        descricao_tela1:
          "Hoje, o convite é: estar **presente**, **perceber** como estou e **escolher** cuidar de mim.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Acolher o que sinto",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "**Presença**\n• Sente-se com os pés no chão e a mão no coração.\n• **Respire lentamente**\n2 vezes.",
          "**Percepção**\n• Pergunte a si: **Como estou agora?**\n• Dê um **nome** ao que sente, sem julgar: calma, cansaço, preocupação, tristeza, alegria...\n• **Perceba onde sente** no corpo: peito, barriga, ombros, garganta...",
          "**Escolha**\nDiga em silêncio:\n**Eu percebo o que sinto e me acolho.**",
          "**Escolha um pequeno cuidado** para hoje:\n• Beber água com calma\n• Fazer uma pausa\n• Falar comigo com carinho\n• Pedir ajuda",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa** e **escolhe** voltar.\nAgora, repare em como você volta: com cobrança ou com carinho?\n**Acolha-se**. Recomeçar também é cuidar de si.\nEm que momento você se dispersou: ao perceber, ao escolher ou ao se acolher?\nVolte para ele.",
        perguntas: [
          {
            id: "percebeu",
            tipo: "checkbox",
            texto: "O que você percebeu?\n(pode marcar várias)",
            opcoes: [
              "Cansaço",
              "Preocupação",
              "Tristeza",
              "Irritação",
              "Calma",
              "Alegria",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "corpo",
            tipo: "checkbox",
            texto: "Onde você sentiu no corpo?\n(pode marcar várias)",
            opcoes: [
              "Peito",
              "Barriga",
              "Ombros",
              "Garganta",
              "Cabeça",
              "Pé",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "acolher",
            tipo: "radio",
            texto: "Ao se acolher, o seu corpo:\n(escolha uma)",
            opcoes: ["Expandiu", "Ficou igual", "Contraiu"],
          },
          { id: "cuidado", tipo: "texto", texto: "Que cuidado você\nescolheu fazer hoje?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "Quando percebo o que sinto e me acolho, posso escolher cuidar de mim.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000405",
        semana: 4,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "5 minutos",
        tipo: "ludica",
        imagem: "/imagens/sem4-sexta.jpg",
        icones_tela2: [
          "/icones/app/sem4-x-presenca.png",
          "/icones/app/sem4-x-acompanhar.png",
          "/icones/app/sem4-x-percepcao.png",
          "/icones/app/sem4-x-escolha.png",
          "/icones/app/sem4-x-ultima.png",
        ],
        icone_mente_viajou: "/icones/app/sem4-x-mente.png",
        icones_perguntas: {
          sentiu: "/icones/app/sem4-x-comosenti.png",
          estourou: "/icones/app/sem4-x-estourou.png",
          lembranca: "/icones/app/sem4-x-lembranca.png",
        },
        titulo: "Brincadeira: Bolhas de sabão",
        subtitulo:
          "Dentro de cada pessoa vive a **criança interior**, que sabe brincar, se encantar e recomeçar.",
        descricao_tela1:
          "Hoje, o convite é: brincar com bolhas de sabão e **acolher a alegria** da minha criança interior.",
        materiais: {
          icone: "/icones/app/sem4-x-material.png",
          titulo: "Você vai\nprecisar de:",
          itens: [
            "1 copo de água (200 ml)",
            "2 colheres de sopa de detergente",
            "1 colher de chá de açúcar",
            "1 canudo",
          ],
          como_fazer:
            "Misture lentamente, sem fazer espuma, e deixe descansar uns minutinhos antes de soprar.",
          aviso: "Sopre pelo canudo,\nsem puxar o ar.",
        },
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "Bolhas de sabão",
        aviso_pratica: "Leia, faça a brincadeira e\nvolte para registrar.",
        itens_tela2: [
          "**PRESENÇA**\nPrepare a mistura, **respire fundo** e sopre.",
          "**Sopre lentamente** e acompanhe a bolha com os olhos até ela estourar.",
          "**PERCEPÇÃO**\n**Perceba o corpo:**\n• Veio vontade de rir?\n• Vergonha?\n• Alguma lembrança de criança?",
          "**ESCOLHA**\nQuando uma bolha estourar antes da hora, diga:\n**Tudo bem.**\n**Eu sopro outra.**",
          "Na última bolha, diga em silêncio:\n**Minha querida criança, eu vejo você. Eu tenho você no meu coração.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa** e **escolhe** voltar.\nAgora, repare em como você volta: com cobrança ou com carinho?\n**Acolha-se**. Recomeçar também é cuidar de si.\nEm que momento a brincadeira parou?\nVolte para as bolhas.",
        perguntas: [
          {
            id: "sentiu",
            tipo: "checkbox",
            texto: "Como você se sentiu brincando?\n(pode marcar várias)",
            opcoes: [
              "Alegria",
              "Leveza",
              "Vontade de rir",
              "Vergonha",
              "Saudade",
              "Paz",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "estourou",
            tipo: "radio",
            texto: "Quando a bolha estourou, você...\n(escolha uma)",
            opcoes: ["Ri e soprei outra", "Tive vontade de parar", "Nem percebi"],
          },
          {
            id: "lembranca",
            tipo: "texto",
            texto: "Que lembrança de criança\nvoltou para você?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "Quando a bolha estoura, eu sopro outra. Assim também acolho, reconheço os meus erros e recomeço.",
        audio_url: null,
        video_url: null,
      },
      {
        // Segunda nova (15/12): o ciclo dos erros, no lugar da meditação dos cinco sentidos (guardada abaixo para a semana 5)
        id: "a1b2c3d4-0000-4000-8000-000000000404",
        semana: 4,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem4-seg-ciclo.jpg",
        icones_tela2: [
          "/icones/app/sem4-c-presenca.png",
          "/icones/app/sem4-c-lembrar.png",
          "/icones/app/sem4-c-maos.png",
          "/icones/app/sem4-c-caderno.png",
        ],
        icone_mente_viajou: "/icones/app/sem4-c-viajou.png",
        icones_perguntas: {
          momento: "/icones/app/sem4-c-caderno.png",
          crenca: "/icones/app/sem4-c-lembrar.png",
          corpo: "/icones/app/sem4-c-corpo.png",
          saida: "/icones/app/sem4-c-maos.png",
          escolhida: "/icones/app/sem4-c-presenca.png",
        },
        titulo: "O ciclo dos erros: onde eu entro?",
        subtitulo:
          "Na aula, você viu que, quando acredita que **não pode errar**, você entra num **ciclo que se retroalimenta**: sente pressão por dentro, cobra dos outros que não errem, reclama quando erram e se junta a pessoas pessimistas. A energia baixa, e **o ciclo recomeça**.",
        descricao_tela1:
          "Hoje, o convite é: perceber em que **momento** do ciclo o piloto automático sequestra você, e **como** você escolhe sair dele.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "O ciclo dos erros",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "**Presença**\n• Sente-se com os pés no chão e a mão no coração.\n• **Respire lentamente**\n2 vezes.",
          "**Percepção**\n• Lembre a última vez que **algo deu errado**, com você ou com outra pessoa.\n• Olhe o ciclo abaixo: **em que momento você se reconhece?**\n• **Perceba onde sente** no corpo: peito, barriga, ombros, garganta...",
          "**Escolha**\nDiga em silêncio:\n**Posso errar e aprender.**",
          "**Escolha uma saída** para hoje:\n• Respirar antes de cobrar\n• Trocar a queixa por uma pergunta: **O que posso fazer?**\n• Falar comigo com carinho quando errar",
        ],
        ciclo_tela2: {
          titulo: "O ciclo que se retroalimenta",
          etapas: [
            "Não posso errar",
            "Sinto pressão",
            "Cobro dos outros",
            "Reclamo quando erram",
            "Me junto a pessoas pessimistas",
          ],
          saida:
            "**A saída do ciclo:**\nAo aceitar os meus erros, abro espaço para aceitar os erros dos outros.",
          depois_do_passo: 1,
        },
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa** e **escolhe** voltar.\nAgora, repare em como você volta: com cobrança ou com carinho?\n**Acolha-se**. Recomeçar também é cuidar de si.\nEm que parte do ciclo a mente fugiu?\nVolte para ela.",
        perguntas: [
          {
            id: "momento",
            tipo: "checkbox",
            texto: "Em que momento\ndo ciclo você\nse percebeu?\n(pode marcar várias)",
            opcoes: [
              "Não posso errar",
              "Senti pressão",
              "Cobrei dos outros",
              "Reclamei",
              "Me juntei a pessoas pessimistas",
              "Não percebi",
            ],
          },
          {
            id: "crenca",
            tipo: "checkbox",
            texto: "Que crença apareceu?\n(pode marcar várias)",
            opcoes: [
              "Se eu errar, sou um fracasso",
              "Admitir um erro me enfraquece",
              "Só terei amor se não errar",
              "Os outros deveriam adivinhar o que eu espero",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "corpo",
            tipo: "checkbox",
            texto: "Onde você sentiu\nno corpo?\n(pode marcar várias)",
            opcoes: [
              "Peito",
              "Barriga",
              "Ombros",
              "Garganta",
              "Cabeça",
              "Pé",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "saida",
            tipo: "radio",
            texto: "Ao ler a saída do ciclo,\no seu corpo:\n(escolha uma)",
            opcoes: ["Expandiu", "Ficou igual", "Contraiu"],
          },
          { id: "escolhida", tipo: "texto", texto: "Que saída você escolheu\npara hoje?" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        // Provisória: Silvana escolhe (Biblioteca Viva primeiro)
        perola: "Ao aceitar os meus erros, abro espaço para aceitar os erros dos outros.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000402",
        semana: 4,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "ao longo do dia",
        tipo: "exercicio",
        imagem: "/imagens/sem4-terca.jpg",
        icones_tela2: [
          "/icones/app/sem4-t-presenca.png",
          "/icones/app/sem4-t-queixa.png",
          "/icones/app/sem4-t-pergunta.png",
          "/icones/app/sem4-t-aceitacao.png",
          "/icones/app/sem4-t-exemplos.png",
        ],
        contadores: {
          titulo: "Os dois contadores do dia",
          texto:
            "Toque no primeiro quando perceber uma queixa.\nToque no segundo quando conseguir trocar a queixa pela pergunta.",
          rodape:
            "**Perceber a queixa já é um passo.**\nTrocar pela pergunta é a escolha\nque faz a mudança acontecer.",
          itens: [
            {
              rotulo: "Percebi\na queixa",
              icone: "/icones/app/sem4-t-c-queixa.png",
              cor: "#EDE5D8",
            },
            {
              rotulo: "Troquei pela\npergunta",
              icone: "/icones/app/sem4-t-c-troquei.png",
              cor: "#E3EFE6",
            },
          ],
          depois_do_passo: 1,
        },
        icone_mente_viajou: "/icones/app/sem4-t-esqueceu.png",
        titulo_mente_viajou: "Esqueceu\nde perceber?",
        icones_perguntas: {
          reclamou: "/icones/app/sem4-t-reclamei.png",
          trocar: "/icones/app/sem4-t-acao.png",
          pergunta: "/icones/app/sem4-t-caderno.png",
        },
        titulo: "Da queixa à pergunta",
        subtitulo:
          "Na aula, você viu que o **hábito de reclamar** prejudica a cocriação da prosperidade. Reclamar parece dar razão, mas deixa a gente parada no problema.",
        descricao_tela1:
          "Hoje, o convite é: **perceber** cada queixa no momento em que surge e **escolher** trocar por uma pergunta: **O que posso fazer?**",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Da queixa à pergunta",
        aviso_pratica: "Leia, faça a prática ao longo\ndo dia e volte para registrar.",
        itens_tela2: [
          "**Presença**\nPela manhã, respire fundo e combine consigo: **hoje vou perceber as minhas queixas.**",
          "**Percepção**\nAo longo do dia, perceba quando uma reclamação aparecer, em voz alta ou só no pensamento.",
          "**Escolha**\nRespire e troque a queixa pela pergunta: **O que posso fazer?**",
          "Se der, faça uma pequena ação. Se não depender de você, diga: **Isso eu aceito. Escolho cuidar do que está ao meu alcance.**",
          "**Exemplos**\n• O ônibus atrasou de novo. → **O que posso fazer?** Sair mais cedo amanhã.\n• Ninguém me ajuda em casa. → **O que posso fazer?** Pedir ajuda com carinho.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa** e **escolhe** voltar.\nAgora, repare em como você volta: com cobrança ou com carinho?\n**Acolha-se**. Recomeçar também é cuidar de si.\nQue queixa passou sem você perceber?\nVolte para a pergunta: **O que posso fazer?**",
        perguntas: [
          {
            id: "reclamou",
            tipo: "checkbox",
            texto: "Sobre o que você mais reclamou?\n(pode marcar várias)",
            opcoes: ["Trabalho", "Dinheiro", "Família", "Transporte", "Saúde", "De mim", "Outra"],
          },
          {
            id: "trocar",
            tipo: "radio",
            texto: "Ao trocar pela pergunta, você...\n(escolha uma)",
            opcoes: [
              "Encontrei uma ação",
              "Aceitei o que não depende de mim",
              "Ainda não consegui",
            ],
          },
          { id: "pergunta", tipo: "texto", texto: "Uma pergunta que fez\ndiferença hoje:" },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "A queixa me prende ao problema. A pergunta abre possibilidade para novos caminhos.",
        audio_url: null,
        video_url: null,
      },
      {
        id: "a1b2c3d4-0000-4000-8000-000000000403",
        semana: 4,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "reforço da aula",
        tipo: "exercicio",
        imagem: "/imagens/sem4-quarta.jpg",
        icones_tela2: [
          "/icones/app/sem4-w-presenca.png",
          "/icones/app/sem4-w-lembrar.png",
          "/icones/app/sem4-w-acolher.png",
          "/icones/app/sem4-w-atitude.png",
        ],
        icone_mente_viajou: "/icones/app/sem4-w-viajou.png",
        icones_perguntas: {
          erro: "/icones/app/sem4-w-erro.png",
          sentiu: "/icones/app/sem4-w-senti.png",
          voz: "/icones/app/sem4-w-autocritica.png",
          sem_julgar: "/icones/app/sem4-w-final.png",
          acolher: "/icones/app/sem4-w-acolher.png",
          ensina: "/icones/app/sem4-w-aprender.png",
          atitude: "/icones/app/sem4-w-escolho.png",
        },
        fiz_de_novo: {
          titulo: "Quer olhar\npara outro\nerro?",
          texto: "Você pode fazer o exercício\nde novo com outro erro.",
        },
        titulo: "Acolher e transformar",
        subtitulo: "Na aula, você vivenciou o **Acolher e transformar**.",
        descricao_tela1:
          "Hoje, o convite é: lembrar de **um erro que você cometeu nesta semana** e, em vez de se cobrar com dureza, **acolher e escolher o que pode fazer diferente.**",
        nota_tela1:
          "Escolha um erro simples,\nou algum que você gostaria\nde olhar e ressignificar,\nque aconteceu desde a última aula.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Acolher e transformar",
        aviso_pratica: "Leia cada passo, faça com calma\ne depois registre.",
        itens_tela2: [
          "**Presença**\n• Sente com os pés apoiados no chão, na largura dos quadris, e a mão no coração.\n• Respire três vezes, sem pressa.\n• Imagine a sua **bolinha observadora** ao seu lado, olhando para você com calma e carinho.",
          "**Reconhecer**\n**O que aconteceu?**\nA bolinha pergunta:\n**O que aconteceu, só o fato?**\n• Lembre o erro que você escolheu.\n• Conte o que aconteceu **como a bolinha veria: só o fato, sem julgar.**\n• Perceba o que sente ao lembrar e **onde sente no corpo.**",
          '**Acolher**\n**Como me trato agora?**\nA bolinha pergunta:\n**Como você gostaria que alguém que ama você falasse com você agora?**\n• Perceba se a voz da autocrítica apareceu: "Eu estrago tudo." "Eu não tenho capacidade." "Eu sempre erro."\n• Escolha falar com você com respeito e diga:\n**Eu reconheço que errei. Posso aprender com isso e escolho me acolher para fazer diferente.**\n• Respire e perceba o corpo.',
          "**Transformar**\n**O que escolho fazer?**\nA bolinha pergunta:\n**E agora, o que você escolhe fazer diferente?**\n• **O que esse erro me ensina?**\n• Escolha **uma atitude para fazer diferente** da próxima vez. Você vai escrever no seu registro.\n• Se for preciso: pedir desculpas, corrigir o que for possível, tentar de novo, com mais atenção.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa** e **escolhe** voltar.\nAgora, repare em como você volta: com cobrança ou com carinho?\n**Acolha-se**. Recomeçar também é cuidar de si.\nVocê se dispersou ao reconhecer, ao acolher ou ao transformar?\nVolte para esse passo.",
        perguntas: [
          { id: "erro", tipo: "texto", texto: "Qual erro você lembrou?" },
          {
            id: "sentiu",
            tipo: "checkbox",
            texto: "O que você sentiu ao lembrar?\n(pode marcar várias)",
            opcoes: ["Vergonha", "Irritação", "Tristeza", "Medo", "Culpa", "Não percebi", "Outra"],
          },
          {
            id: "voz",
            tipo: "checkbox",
            texto: "O que a voz da autocrítica disse?\n(pode marcar várias)",
            opcoes: [
              '"Eu estrago tudo"',
              '"Eu não tenho capacidade"',
              '"Eu sempre erro"',
              "Outra frase",
              "Não apareceu",
            ],
          },
          {
            id: "sem_julgar",
            tipo: "radio",
            texto: "Quando olhou o erro sem julgar, como a bolinha, você sentiu:",
            opcoes: ["Mais leveza", "Nada mudou", "Ainda pesa"],
          },
          {
            id: "acolher",
            tipo: "radio",
            texto: "Ao se acolher, o seu corpo:\n(escolha uma)",
            opcoes: ["Expandiu", "Ficou igual", "Contraiu"],
          },
          { id: "ensina", tipo: "texto", texto: "O que esse erro\nensina a você?" },
          {
            id: "atitude",
            tipo: "texto",
            texto: "Que atitude você escolhe para\nfazer diferente da próxima vez?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "A responsabilidade transforma aquilo que a culpa apenas mantém paralisado.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  {
    // Semana 5 em montagem: quinta, sexta e terça prontas (a equipe vê; participantes seguem o calendário)
    numero: 5,
    titulo: "O seu corpo já sabia",
    abertura:
      "Na semana passada, aprendemos a acolher. Agora, o convite é parar e sentir o que o corpo mostra, antes mesmo de a mente entender.",
    // Texto, quebras e espaços do arquivo de Silvana (20/12)
    cartao_quebras: true,
    // Página de entrada como no arquivo de Silvana App-Semana5-Pagina-de-Entrada_2 (20/12): Opção 1 com ícones e cartão contrai/expande (C)
    cartao_compacto: {
      sinais: [
        {
          icone: "/icones/app/sem5-e-peito.png",
          titulo: "Sabe o **v:aperto no peito**,",
          texto: "antes de uma\nconversa difícil?",
        },
        {
          icone: "/icones/app/sem5-e-garganta.png",
          titulo: "Sabe o **v:nó na garganta**,",
          texto: "quando você cala\no que deseja dizer?",
        },
        {
          icone: "/icones/app/sem5-e-ombros.png",
          titulo: "Sabe o **v:alívio nos ombros**,",
          texto: "quando você recebe\num abraço?",
        },
      ],
      faixa: "É o seu corpo falando.",
      texto:
        "Seu corpo se expressa através de\n**sensações**, muitas vezes, antes\nda mente entender.\n\nMas, quando você está no\n**piloto automático**, você engole o\nchoro, toma um café e segue.",
      convite: ["Nesta semana, o convite é", "parar, respirar e sentir."],
      lados: {
        titulo: "**Quando o corpo:**",
        contrai: "Algo pede atenção.",
        expande: "É sinal de que\nalgo está lhe fazendo bem.",
      },
    },
    cartao_texto: "",
    cartao_fechamento: "**v:O que seu corpo\nquer lhe mostrar hoje?**",
    imagem_cartao: "/imagens/semana/sentir-semana5-terracota.jpg",
    convite:
      "Nesta semana, o convite é sentir.\nCada vez que sinto o meu corpo,\ncom atenção, já estou presente.",
    frase_semana: "O corpo percebe antes.\nO coração confirma.\nA mente compreende depois.",
    frase_quebras: true,
    autor_frase: "Silvana Milet",
    // Resumo da Aula 5 (PDF revisado por Silvana, 16/12)
    ensinamento: {
      titulo: "O corpo fala. A linguagem do corpo e das emoções",
      // Texto e desenho do arquivo de Silvana (v2 ajustado, 21/12), com as melhorias aprovadas por ela
      imagem_chamada: "/imagens/sem5-quinta.jpg",
      titulo_chamada: "O corpo fala.\nA linguagem\ndo corpo e\ndas emoções",
      titulo_pagina: ["O corpo fala.", "A linguagem do corpo\ne das emoções"],
      frase_final:
        'Quando percebo e "escuto"\no meu corpo, descubro\no que sinto e posso cuidar\nde mim com mais carinho.',
      passo_semana:
        "**Sentir quando o corpo** **v:contrai**\n**e quando o corpo** **g:expande**.\n\nCada vez que você **percebe e sente**,\ndá mais um passo para conduzir\n**a cocriação da própria vida**.",
      secoes: [
        {
          titulo: "A sua primeira casa",
          imagem_larga: "/imagens/semana/sentir-semana5-terracota.jpg",
          texto:
            "Existe uma casa onde você mora\ndesde o primeiro dia de vida:\n{{**o seu corpo.**}}\n\nEle esteve com você em tudo:\nnos sustos e nas alegrias,\nnas despedidas e nos recomeços.\n\n{{**Quantas vezes você só\nse lembrou dele quando doeu?**}}\n\nNa semana passada, você\naprendeu a se acolher.\n**z:Agora, o convite é**\n**z:voltar para essa casa e sentir.**\n**v:- Onde ela está apertada?**\n**g:- Onde ela está leve?**\n\nCada sensação é um recado.\nVocê não precisa entender\ntudo neste momento.\nAgora, basta **parar e perceber**.\n\n{{**Como está a sua casa hoje?**}}",
        },
        {
          titulo: "O corpo fala\nantes da mente",
          imagem: "/icones/app/sem5-q-presenca.png",
          imagem_px: 118,
          texto:
            "O corpo manda sinais por meio\nde sensações, muitas vezes antes\nde você entender o que sente.\n\n**O corpo**\npercebe antes.\n\n↓\n\n**O coração**\nconfirma.\n\n↓\n\n**A mente**\ncompreende depois.",
        },
        {
          titulo: "Contração e expansão",
          quadrinhos: [
            {
              icone: "/icones/app/sem5-x-antes.png",
              titulo: "Contração",
              legenda: "• aperto\n• peso\n• nó\n• tensão\n• palpitação\n• queimação",
              tom: "vinho",
            },
            {
              icone: "/icones/app/sem5-x-depois.png",
              titulo: "Expansão",
              legenda: "• leveza\n• alívio\n• paz\n• relaxamento\n• bem-estar\n• alegria",
              tom: "verde",
            },
          ],
          texto:
            "{{**Quando o corpo contrai,**}}\nalgo pede atenção.\nPare, reflita.\nNão prossiga agora.\n\n**g:Quando o corpo expande,**\né sinal de que\nalgo está lhe fazendo bem.",
        },
        {
          titulo: "Onde eu sinto?",
          imagem: "/icones/app/sem5-t-percepcao.png",
          imagem_px: 128,
          texto:
            "Quem não sabe dizer o que sente,\nmuitas vezes sabe dizer\n**onde** sente.\n\n**Acontece a situação:**\na mãe cobra alguma coisa.\n\n↓\n\n**O corpo sente:**\no estômago aperta.\n\n↓\n\n**Chega emoção ou sentimento:**\npeso da cobrança ou\nda preocupação.\n\n{{**Quando você percebe o seu corpo,\nfica mais fácil dar nome\nao que sente.**}}",
        },
        {
          titulo: "Emoções e órgãos",
          orgaos: [
            {
              icone: "/icones/app/sem5-s-coracao.png",
              nome: "Coração",
              contrai: "ansiedade",
              nutre: "amor e alegria",
            },
            {
              icone: "/icones/app/sem5-s-estomago.png",
              nome: "Estômago",
              contrai: "preocupação",
              nutre: "equilíbrio",
            },
            {
              icone: "/icones/app/sem5-s-pulmoes.png",
              nome: "Pulmões",
              contrai: "tristeza",
              nutre: "coragem",
            },
            {
              icone: "/icones/app/sem5-s-rins.png",
              nome: "Rins",
              contrai: "medo",
              nutre: "serenidade",
            },
            {
              icone: "/icones/app/sem5-s-figado.png",
              nome: "Fígado",
              contrai: "raiva",
              nutre: "bondade",
            },
          ],
          texto:
            "Cada órgão metaboliza uma\n**v:emoção difícil, que contrai**.\nEm equilíbrio, faz nascer uma\n**g:emoção que nutre e expande**.\n\n{{**CINCO ÓRGÃOS “MÃES”**}}\n\n[orgaos]",
        },
        {
          titulo: "",
          texto:
            "Quando o seu corpo sente **v:medo**,\na **coragem** chega para ajudar,\ne a **g:serenidade** floresce no corpo.\n\nEste ensinamento é da\nsabedoria tradicional chinesa.\nEla caminha junto com\nos cuidados médicos\ne não os substitui.",
        },
        {
          titulo: "Como acolher\na emoção difícil?",
          imagem: "/icones/app/sem5-w-ombros.png",
          imagem_px: 128,
          passos: [
            {
              icone: "/icones/app/sem5-w-percepcao.png",
              titulo: "1. Perceba",
              texto: "Onde ela aparece\nno seu corpo?",
            },
            {
              icone: "/icones/app/sem5-w-dificil.png",
              titulo: "2. Dê um nome",
              texto: "É medo?\nÉ raiva?\nÉ tristeza?",
            },
            {
              icone: "/icones/app/sem5-w-acolher.png",
              titulo: "3. Respire e diga",
              texto:
                "em silêncio:\n**Meu querido corpo,**\n**eu percebo o que**\n**você sente e acolho**\n**esta emoção.**",
            },
            {
              icone: "/icones/app/sem5-w-presenca.png",
              titulo: "4. Pergunte",
              texto:
                "ao seu corpo:\n**O que você quer**\n**me mostrar?**\n**O que você está**\n**precisando agora?**",
            },
          ],
          texto:
            "Acolher não é gostar da emoção\nnem se entregar a ela.\nÉ **reconhecer que ela chegou**,\nsem brigar e sem se julgar.\n\n{{**QUATRO PASSOS**}}\n\n[passos]",
        },
        {
          titulo: "",
          creme: true,
          passos: [
            {
              icone: "/icones/app/sem5-w-cultivar.png",
              titulo: "",
              texto:
                "Quando você para\nde lutar contra a\nemoção, abre espaço\npara cultivar\n**g:a emoção que nutre**.",
            },
          ],
          texto: "[passos]\n\n{{**Posso acolher a emoção difícil\ne cultivar a que nutre.**}}",
        },
        {
          titulo: "O sintoma\né um mensageiro",
          imagem: "/icones/app/sem5-t-onde.png",
          texto:
            "O sintoma é um mensageiro.\nEle mostra o que precisa\nde cuidado.\n\n{{**Perceber o corpo:**\nO que este sinal quer me mostrar?\nO que estou sentindo?}}\n\n**Cuidando da sua saúde:**\nPerceber o corpo caminha junto\ncom os cuidados médicos\ne não substitui o médico.\n\nSe a dor for forte, não passar\nou preocupar você,\n**procure atendimento médico.**",
        },
        {
          titulo: "Prática para a semana:\nsentir o corpo todos os dias",
          imagem: "/icones/app/sem5-q-sensacao.png",
          texto:
            "**Uma vez por dia,**\npergunte ao seu corpo:\n\n{{**Meu querido corpo,\nvocê está contraído ou expandido?\nOnde percebo e sinto?**}}\n\n**Para observar:**\nQue situações deixam\no seu corpo contraído?",
        },
      ],
    },
    tarefa: tarefaCavalo(),
    tarefa_maestria: tarefaSituacoes(),
    caderno: "",
    praticas: [
      {
        id: "a1b2c3d4-0000-4000-8000-000000000501",
        semana: 5,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "3 a 5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem5-quinta.jpg",
        imagem_inteira: true,
        // Títulos à esquerda, como na semana 4 (17/12)
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem5-q-presenca.png",
          "/icones/app/sem5-q-percepcao.png",
          "/icones/app/sem5-q-escolha.png",
        ],
        icone_mente_viajou: "/icones/app/sem5-q-viajou.png",
        icones_perguntas: {
          estava: "/icones/app/sem5-q-expande.png",
          onde: "/icones/app/sem5-q-onde.png",
          sensacao: "/icones/app/sem5-q-sensacao.png",
          depois: "/icones/app/sem5-q-depois.png",
        },
        titulo: "Meu corpo contrai ou expande?",
        subtitulo:
          "Na aula, você viu que o corpo\nse expressa através de sensações.\n\nQuando o corpo **v:contrai**, ele está avisando que algo precisa ser\u00a0olhado.\n\nQuando o corpo **g:expande**, pode ser um sinal de que você está no caminho que favorece uma vida mais harmoniosa e\u00a0próspera.",
        descricao_tela1:
          "Hoje, o convite é: parar, sentir o seu corpo e perceber se ele está contraído ou expandido.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Meu corpo contrai ou expande?",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        itens_tela2: [
          "**^Esteja presente**\n• Sente-se com os pés no chão e a mão no\u00a0coração.\n• **Respire lentamente**\n2 vezes.",
          "**Percepção**\n• Pergunte em silêncio: **Meu querido corpo, você está contraído ou expandido?**\n• Leve a atenção aos ombros, à mandíbula, à garganta, ao peito e ao estômago.\n• Perceba se o seu corpo está comunicando alguma coisa e **onde você sente**.",
          "**^Escolha**\n• Se estiver **v:contraído**, solte o ar lentamente e deixe esse lugar\u00a0relaxar.\n• Se estiver **g:expandido**, agradeça ao seu corpo por esse\u00a0bem\u2011estar.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa**, **escolhe** voltar e se **acolhe**.\nAgora, **sinta**: quando a mente viajou, o seu corpo contraiu ou expandiu?\nO corpo mostra o caminho de volta.\nPergunte de novo: contraído ou expandido?",
        perguntas: [
          {
            id: "estava",
            tipo: "radio",
            texto: "Como estava\no seu corpo?\n(escolha uma)",
            opcoes: ["Contraído", "Expandido", "Um pouco dos dois", "Não percebi"],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde você sentiu\nno corpo?\n(pode marcar várias)",
            opcoes: [
              "Ombros",
              "Garganta",
              "Estômago",
              "Não percebi",
              "Mandíbula",
              "Peito",
              "Costas",
              "Em outro local",
            ],
          },
          {
            id: "sensacao",
            tipo: "checkbox",
            texto: "Que sensação\nchegou?\n(pode marcar várias)",
            opcoes: [
              "Aperto",
              "Peso",
              "Nó",
              "Tensão",
              "Não percebi",
              "Leveza",
              "Alívio",
              "Relaxamento",
              "Calor no peito",
              "Outra",
            ],
          },
          {
            id: "depois",
            tipo: "radio",
            texto: "Depois de respirar,\no seu corpo:\n(escolha uma)",
            opcoes: ["Relaxou", "Ficou igual", "Contraiu mais", "Não percebi"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "O corpo revela aquilo\nque a mente ainda não\nconseguiu perceber.",
        audio_url: null,
        video_url: null,
      },
      {
        // Sexta: texto, ordem e ícones do PowerPoint ajustado por Silvana (17/12)
        id: "a1b2c3d4-0000-4000-8000-000000000505",
        semana: 5,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "3 a 5 minutos",
        tipo: "ludica",
        imagem: "/imagens/sem5-sexta.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem5-x-presenca.png",
          "/icones/app/sem5-x-sacudir.png",
          "/icones/app/sem5-x-quadris.png",
          "/icones/app/sem5-x-rapido.png",
          "/icones/app/sem5-x-soltar.png",
          "/icones/app/sem5-x-percepcao.png",
          "/icones/app/sem5-x-escolha.png",
        ],
        icone_mente_viajou: "/icones/app/sem5-x-viajou.png",
        icones_perguntas: {
          antes: "/icones/app/sem5-x-antes.png",
          depois: "/icones/app/sem5-x-depois.png",
          chegou: "/icones/app/sem5-x-chegou.png",
        },
        titulo: "Brincadeira: Sacudir e soltar",
        subtitulo:
          "Na aula, você viu que os animais sacodem o corpo depois de um susto e seguem a vida tranquilamente.\n\nNós aprendemos a **segurar**: a raiva, o medo, a ansiedade e o cansaço do dia. Seguramos tantas emoções e muitas ficam presas nos ombros, na barriga, na garganta ou no peito.",
        descricao_tela1:
          "Hoje, o convite é: sacudir o corpo diante do espelho, soltar o que ele não precisa carregar e perceber o que muda.",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "Sacudir e soltar",
        aviso_pratica: "Leia, faça a brincadeira e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nFaça do seu jeito, sem forçar. Para sacudir os pés, apoie a mão na parede.\nSe tiver dor, tontura ou pouco equilíbrio, use uma cadeira e sacuda só as mãos.\nSe sentir algum desconforto, pare.",
        itens_tela2: [
          "**PRESENÇA**\n• Fique em pé, diante do espelho, e **respire lentamente** 2 vezes.\n• Pergunte em silêncio: **Meu querido corpo, você está contraído ou expandido?**",
          "**SACUDIR**\nSacuda e conte em voz alta: **5, 4, 3, 2, 1.**\n• a mão direita\n• a mão esquerda\n• o pé direito\n• o pé esquerdo",
          "**SOLTAR OS QUADRIS**\nImagine brincando com bambolê. Solte seu quadril.",
          "**MAIS RÁPIDO!**\n• Repita tudo, contando a partir do **4**. Depois, do **3**, do **2** e do **1**.\n• Olhe para o espelho e veja o seu corpo sacudir.\n**Se der vontade de rir, ria!**",
          "**SOLTAR SUA GARGANTA**\nEspreguice, boceje e solte um **aaah** bem alto.",
          "**PERCEPÇÃO**\n• Pare, feche os olhos e sinta os pés no chão.\n• Observe: pés, pernas, abdômen, costas, tórax, garganta, cabeça.\n• Pergunte de novo: **Meu querido corpo, como você está agora?**",
          "**ESCOLHA**\n• Abra os olhos, sorria para você no espelho e diga:\n• **Eu solto o que não preciso carregar.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa**, **escolhe** voltar e se **acolhe**.\nAgora, **sinta**: quando a mente viajou, o seu corpo contraiu ou expandiu?\nO corpo mostra o caminho de volta.\nVolte a sacudir e a soltar.",
        perguntas: [
          {
            id: "antes",
            tipo: "radio",
            texto: "Antes de sacudir, como estava o seu corpo?\n(escolha uma)",
            opcoes: ["Contraído", "Expandido", "Um pouco dos dois", "Não percebi"],
          },
          {
            id: "depois",
            tipo: "radio",
            texto: "Depois de sacudir,\ncomo ele ficou?\n(escolha uma)",
            opcoes: ["Contraído", "Expandido", "Relaxado", "Não percebi"],
            campo_extra: "Onde você sentiu a sensação de relaxamento ou expansão?",
          },
          {
            id: "chegou",
            tipo: "checkbox",
            texto: "O que chegou enquanto você sacudia?\n(pode marcar várias)",
            opcoes: [
              "Vontade de rir",
              "Leveza",
              "Calor",
              "Formigamento",
              "Cansaço",
              "Vergonha",
              "Não percebi",
              "Outra",
            ],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "Sacudir é permitir\nque o corpo solte o que\nnão precisa carregar.",
        audio_url: null,
        video_url: null,
      },
      {
        // Segunda: texto do documento ajustado por Silvana (20/12), com o ciclo dos órgãos
        id: "a1b2c3d4-0000-4000-8000-000000000504",
        semana: 5,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "8 a 10 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem5-segunda.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem5-s-presenca.png",
          "/icones/app/sem5-s-sorriso.png",
          "/icones/app/sem5-s-coracao.png",
          "/icones/app/sem5-s-estomago.png",
          "/icones/app/sem5-s-pulmoes.png",
          "/icones/app/sem5-s-rins.png",
          "/icones/app/sem5-s-figado.png",
          "/icones/app/sem5-s-escolha.png",
        ],
        icone_mente_viajou: "/icones/app/sem5-s-viajou.png",
        icones_perguntas: {
          facil: "/icones/app/sem5-s-facil.png",
          emocao: "/icones/app/sem5-s-emocao.png",
          final: "/icones/app/sem5-s-final.png",
        },
        titulo: "Meditação: O sorriso interior",
        subtitulo:
          "Na aula, você viu que cada órgão metaboliza uma **v:emoção difícil, que contrai**, e, em equilíbrio, faz nascer uma **g:emoção que nutre e expande**.\n\nQuantas vezes você só lembra do seu corpo para reclamar dele?",
        descricao_tela1:
          "Hoje, o convite é: sorrir para o seu corpo, parte por parte, acolher o que ele sente e deixar chegar a emoção que nutre.",
        titulo_tela2: "A meditação de hoje",
        subtitulo_tela2: "O sorriso interior",
        centro_tela2: true,
        // PowerPoint de Silvana (21/12): ícone no canto de cima do cartão, chamada ao lado, texto 12 pt embaixo
        passos_icone_canto: true,
        registro_icone_lateral: true,
        audio_no_topo: true,
        preparo_tela2:
          "**v:Cuide de você**\nEsta meditação vem de uma sabedoria tradicional e não substitui os cuidados médicos. Não faça enquanto estiver\u00a0dirigindo.",
        aviso_pratica: "Leia os passos com calma.\nDepois, feche os olhos e\nfaça no seu tempo.",
        itens_tela2: [
          "**^Esteja presente**\n• Sente-se de forma confortável, com os pés apoiados no chão.\n• Coloque a mão no centro do peito.\n• **Inspire** contando até 4.\n**Solte o ar** contando até 6.\nRepita 2\u00a0vezes.",
          "**O sorriso**\n• Lembre de algo que faz você sorrir: uma pessoa, um bichinho, um lugar.\n• Deixe um **sorriso suave** chegar aos olhos e aos lábios.",
          "**Coração**\n• Coloque a mão sobre o coração.\n• Leve o sorriso ao seu coração.\n• Respire 2 vezes lentamente.\n• Se perceber **ansiedade, acolha.**\n• Diga: meu querido coração eu lhe envio **bondade e gentileza.**\n• Respire profunda e lentamente 3 vezes bondade e gentileza para **nutrir e fortalecer o coração e acalmar a ansiedade.**\n• Respire lentamente e deixe chegar o sentimento de **amor** e **alegria no seu coração**.",
          "**Estômago**\n• Coloque a mão sobre o estômago.\n• Leve o sorriso para o estômago.\n• Respire 2 vezes lentamente.\n• Se perceber **preocupação, acolha.**\n• Diga: meu querido estômago eu lhe envio **amor e alegria**.\n• Respire profunda e lentamente 3 vezes amor e alegria para **nutrir e fortalecer o estômago e acalmar a preocupação.**\n• Respire lentamente e deixe chegar o sentimento de **equilíbrio no estômago.**",
          "**Pulmões**\n• Coloque as mãos nos pulmões, uma de cada lado do peito.\n• Leve o sorriso para os pulmões.\n• Respire 2 vezes lentamente.\n• Se perceber **tristeza, acolha.**\n• Diga: meus queridos pulmões eu lhes **envio equilíbrio.**\n• Respire profunda e lentamente 3 vezes equilíbrio para **nutrir e fortalecer os pulmões e acalmar a tristeza.**\n• Respire lentamente e deixe chegar o sentimento da **coragem do pulmão**.",
          "**Rins**\n• Coloque as duas mãos nos rins, nas costas, um pouco acima da cintura.\n• Leve o sorriso para os rins.\n• Respire 2 vezes lentamente.\n• Se houver **medo, acolha**.\n• Diga: meus queridos rins eu lhes **envio coragem**.\n• Respire profunda e lentamente 3 vezes coragem para **nutrir e fortalecer os rins e acalmar o medo.**\n• Respire lentamente e deixe chegar o sentimento da **serenidade**.",
          "**Fígado**\n• Coloque a mão no fígado, do lado direito, embaixo das costelas.\n• Leve o sorriso para o fígado.\n• Respire 2 vezes lentamente.\n• Se houver **raiva, acolha,** sem brigar com ela.\n• Diga: meu querido fígado eu lhe **envio serenidade.**\n• Respire profunda e lentamente 3 vezes serenidade para **nutrir e fortalecer o fígado e acalmar a raiva.**\n• Respire lentamente e deixe chegar o sentimento da **bondade**.",
          "**^Escolha expandir o\u00a0seu\u00a0corpo**\n• Deixe o sorriso se espalhar pelo corpo inteiro.\n• Volte a atenção para a mão no coração e diga em silêncio:\n**Gratidão, meu querido corpo.**\n**Eu cuido de você com carinho.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já aprendeu a **perceber**, **observar**, **escolher** e agora você pode voltar e se **acolher**.\nAgora relembre, quando você percebeu que a mente viajou, o seu corpo contraiu ou expandiu?\n**Perceber e observar o seu corpo traz você de volta ao presente.**\nVolte para o sorriso, na parte do corpo em que você parou.",
        caixa_tela2: {
          titulo: "Foi difícil sorrir?",
          texto:
            "Foi difícil sorrir para alguma parte do corpo? Tudo bem.\nIsso significa que essa parte precisa de atenção.\n**Perceber e observar**\n**também é cuidar.**",
        },
        perguntas: [
          {
            id: "facil",
            tipo: "radio",
            texto: "Para que órgão\nfoi mais fácil sorrir?\n(escolha uma)",
            opcoes: ["Coração", "Estômago", "Pulmões", "Rins", "Fígado", "Não percebi"],
          },
          {
            id: "emocao",
            tipo: "checkbox",
            texto: "Que emoção ou\nsentimento chegou?\n(pode marcar várias)",
            opcoes: [
              "Amor e alegria",
              "Equilíbrio",
              "Coragem",
              "Serenidade",
              "Bondade",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "final",
            tipo: "radio",
            texto: "Como ficou o seu corpo\nno final?\n(escolha uma)",
            opcoes: ["Mais leve", "Mais calmo", "Com sono", "Igual", "Não percebi", "Outra"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final:
          "Cada vez que você sorri para o seu corpo, fortalece os novos caminhos neurais das emoções que nutrem paz e serenidade.",
        perola: "Quando o coração encontra paz, a mente se aquieta.",
        audio_url: null,
        video_url: null,
      },
      {
        // Terça: texto do documento aprovado por Silvana (19/12), com os quatro ajustes dos pilares
        id: "a1b2c3d4-0000-4000-8000-000000000502",
        semana: 5,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "ao longo do dia",
        tipo: "exercicio",
        imagem: "/imagens/sem5-terca.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem5-t-exemplos.png",
          "/icones/app/sem5-t-presenca.png",
          "/icones/app/sem5-t-percepcao.png",
          "/icones/app/sem5-t-nome.png",
          "/icones/app/sem5-t-escolha.png",
        ],
        contadores: {
          titulo: "Contador do dia",
          texto: "Cada vez que você perceber\nonde o corpo sente, toque aqui.",
          itens: [
            {
              rotulo: "Percebi\nno corpo!",
              icone: "/icones/app/sem5-t-contador.png",
              cor: "#EDE5D8",
            },
          ],
        },
        icone_mente_viajou: "/icones/app/sem5-t-viajou.png",
        icones_perguntas: {
          aconteceu: "/icones/app/sem5-t-aconteceu.png",
          onde: "/icones/app/sem5-t-onde.png",
          emocao: "/icones/app/sem5-t-emocao.png",
        },
        titulo: "Onde eu sinto?",
        subtitulo:
          "Na aula, você viu que quem não sabe dizer **o que** sente, muitas vezes sabe dizer **onde** sente.\n\nAcontece uma situação,\no corpo sente e, depois, chega\na emoção ou o sentimento.",
        descricao_tela1:
          "Hoje, o convite é: quando algo mexer com você, perguntar primeiro ao seu corpo onde\u00a0ele\u00a0sente.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Onde eu sinto?",
        aviso_pratica: "Leia agora e leve a prática\ncom você. À noite, volte\npara registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nComece por situações simples do dia. Dor forte, ou que não passa, pede atendimento\u00a0médico.",
        itens_tela2: [
          "**VEJA COMO ACONTECE**\n• Alguém cobra você. O estômago aperta. Chega a **preocupação**.\n• Alguém fala alto com você. A garganta dá um nó. Chega a **raiva**.\n• Alguém elogia o seu trabalho. O peito aquece. Chega a **alegria**.",
          "**PRESENÇA**\n• Quando algo mexer com você, bom ou difícil, **pare por um instante**.\n• Respire lentamente 2\u00a0vezes.",
          "**PERCEPÇÃO**\n• Pergunte em silêncio: **Meu querido corpo, onde você sente?**\n• Leve a atenção ao estômago, ao peito, à garganta e aos ombros.\n• Perceba a sensação: aperto, nó ou peso, quando o corpo **v:contrai**; calor ou leveza, quando ele **g:expande**.",
          "**DAR NOME**\n• Pergunte: **que emoção ou sentimento chegou?**\n• Se o nome não vier, tudo bem. Saber onde você sente já é\u00a0perceber.",
          "**ESCOLHA**\n• Escolha acolher o que sentiu, sem brigar e sem se\u00a0julgar.\n• Coloque a mão no lugar onde você sentiu.\n• Diga em silêncio: **Meu querido corpo, eu percebo o que você sente e acolho esta\u00a0emoção.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa**, **escolhe** voltar e se **acolhe**.\nAgora, **sinta**: quando a mente viajou, o seu corpo contraiu ou expandiu?\nO corpo mostra o caminho de volta.\nSe você só lembrou agora, volte a um momento de hoje: onde o seu corpo sentiu?",
        perguntas: [
          {
            id: "aconteceu",
            tipo: "texto",
            texto: "O que aconteceu?\n(em poucas palavras)",
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde você sentiu\nno corpo?\n(pode marcar várias)",
            opcoes: [
              "Estômago",
              "Garganta",
              "Cabeça",
              "Não percebi",
              "Peito",
              "Ombros",
              "Costas",
              "Em outro local",
            ],
          },
          {
            id: "emocao",
            tipo: "checkbox",
            texto: "Que emoção ou\nsentimento chegou?\n(pode marcar várias)",
            opcoes: [
              "Preocupação",
              "Ansiedade",
              "Medo",
              "Raiva",
              "Tristeza",
              "Alegria",
              "Gratidão",
              "Não percebi",
              "Outra",
            ],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "Nossa consciência se amplia quando aprendemos a observar nossos pensamentos, emoções e sensações, em vez de sermos conduzidos por eles.",
        audio_url: null,
        video_url: null,
      },
      {
        // Quarta: versão 1 do documento aprovada por Silvana (21/12), só com as emoções
        id: "a1b2c3d4-0000-4000-8000-000000000503",
        semana: 5,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "3 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem5-quarta.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        // Como na segunda (PowerPoint de Silvana, 21/12): ícone no canto de cima e texto no cartão todo
        passos_icone_canto: true,
        icones_tela2: [
          "/icones/app/sem5-w-presenca.png",
          "/icones/app/sem5-w-percepcao.png",
          "/icones/app/sem5-w-acolher.png",
          "/icones/app/sem5-w-ajuda.png",
          "/icones/app/sem5-w-cultivar.png",
        ],
        icone_mente_viajou: "/icones/app/sem5-w-viajou.png",
        icones_perguntas: {
          dificil: "/icones/app/sem5-w-dificil.png",
          onde: "/icones/app/sem5-w-ombros.png",
          nasceu: "/icones/app/sem5-w-nasceu.png",
          final: "/icones/app/sem5-w-final.png",
        },
        titulo: "Da emoção que contrai à que nutre",
        subtitulo:
          "Na aula, você viu que as emoções também se ajudam: quando uma **v:emoção difícil contrai**, outra emoção pode chegar para ajudar.\n\nCom essa ajuda, o corpo encontra o equilíbrio, e nasce a **g:emoção que nutre**.",
        descricao_tela1:
          "Hoje, o convite é: acolher uma emoção difícil desta semana, receber ajuda e abrir espaço para a emoção que\u00a0nutre.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Da emoção que contrai à que nutre",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nEscolha uma emoção do dia a dia, e não a mais difícil da sua vida. Esta prática vem da sabedoria tradicional chinesa e não substitui os cuidados\u00a0médicos.",
        itens_tela2: [
          "**PRESENÇA**\n• Sente-se com os pés no chão.\n• Respire lentamente 2\u00a0vezes.",
          "**PERCEPÇÃO**\n• Lembre: **que emoção difícil apareceu mais nesta semana?**\n• Perceba onde o seu corpo contrai quando você se lembra\u00a0dela.",
          "**ACOLHER**\n• Coloque a mão nesse lugar, com carinho.\n• Diga em silêncio: **Meu querido corpo, eu percebo o que você sente e acolho esta\u00a0emoção.**",
          "**RECEBER AJUDA**\nEncontre a sua emoção e veja qual emoção chega para ajudar:\n• Medo: a **coragem** ajuda, e nasce a **serenidade**.\n• Raiva: a **serenidade** ajuda, e nasce a **bondade**.\n• Ansiedade: a **bondade** ajuda, e nascem o **amor** e a **alegria**.\n• Preocupação: o **amor** e a **alegria** ajudam, e nasce o **equilíbrio**.\n• Tristeza: o **equilíbrio** ajuda, e nasce a **coragem**.\nSe a sua emoção não está na lista, pergunte em silêncio: **que emoção pode me ajudar\u00a0agora?**",
          "**^Escolha cultivar**\n• Lembre-se de um momento, mesmo pequeno, em que você sentiu a emoção que ajuda.\n• Respire e deixe essa sensação chegar ao lugar que estava contraído.\n• Diga em silêncio a sua frase, como nestes exemplos:\n• **Eu acolho o medo. A coragem me ajuda, e a serenidade nasce em\u00a0mim.**\n• **Eu acolho a raiva. A serenidade me ajuda, e a bondade nasce em\u00a0mim.**\n• **Eu acolho a tristeza. O equilíbrio me ajuda, e a coragem nasce em\u00a0mim.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Você já **percebe**, **observa**, **escolhe** voltar e se **acolhe**.\nAgora, **sinta**: quando a mente viajou, o seu corpo contraiu ou expandiu?\nO corpo mostra o caminho de volta.\nVolte para a emoção que chegou para ajudar você.",
        perguntas: [
          {
            id: "dificil",
            tipo: "radio",
            texto: "Que emoção difícil\napareceu mais nesta\nsemana?\n(escolha uma)",
            opcoes: [
              "Ansiedade",
              "Preocupação",
              "Tristeza",
              "Medo",
              "Raiva",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde o seu corpo\ncontraiu?\n(pode marcar várias)",
            opcoes: [
              "Estômago",
              "Garganta",
              "Cabeça",
              "Não percebi",
              "Peito",
              "Ombros",
              "Costas",
              "Em outro local",
            ],
          },
          {
            id: "nasceu",
            tipo: "radio",
            texto: "Que emoção nasceu\nem você?\n(escolha uma)",
            opcoes: [
              "Serenidade",
              "Bondade",
              "Amor e alegria",
              "Equilíbrio",
              "Coragem",
              "Não percebi",
              "Outra",
            ],
          },
          {
            id: "final",
            tipo: "radio",
            texto: "Como ficou o seu corpo\nno final?\n(escolha uma)",
            opcoes: ["Expandiu", "Expandiu um pouco", "Continuou contraído", "Não percebi"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola: "Posso acolher a emoção difícil e cultivar a que nutre.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  {
    // Semana 6, em montagem: página de entrada e quinta.
    numero: 6,
    titulo: "O corpo avisa\nantes da reação",
    abertura:
      "Na semana passada, aprendemos a sentir o corpo. Agora, o convite é fazer uma pausa e compreender o que faz você reagir.",
    cartao_quebras: true,
    // Página de entrada como no arquivo de Silvana App-Semana6-Pagina-de-Abertura-v4_AJUSTADA (22/12)
    cartao_compacto: {
      sinais: [
        {
          icone: "/icones/app/sem6-e-cobranca-goiaba.png",
          titulo: "Sabe aquela **v:cobrança**,",
          texto: "que chega na hora em\nque você menos espera?",
        },
        {
          icone: "/icones/app/sem6-e-frase-goiaba.png",
          titulo: "Sabe aquela **v:frase**,",
          texto: "Achei caro, que fica na\nsua cabeça o dia inteiro?",
        },
        {
          icone: "/icones/app/sem6-e-tom-goiaba.png",
          titulo: "Sabe aquele **v:tom de voz**,",
          texto: "que faz o seu corpo\ncontrair na mesma hora?",
        },
      ],
      faixa: "Isso é um gatilho.",
      texto:
        "Ele dispara uma **reação automática**,\nantes mesmo de você pensar.\n\nNo **piloto automático**, você reage\ncom raiva, engole o que sente\nou baixa o preço.\nDepois, fica remoendo.\n\n**Mas lembre: o seu corpo**\n**avisa antes.**\nNa semana passada, você aprendeu\na perceber e a sentir esse sinal.\nAgora, ele pode ajudar você\na fazer uma pausa.",
      convite: ["Nesta semana, o convite é", "fazer uma pausa\ne compreender."],
      lados: {
        titulo: "**Quando você:**",
        nomes: ["Reage", "Percebe o gatilho,\nfaz uma pausa e compreende"],
        contrai: "O piloto automático conduz.",
        expande: "Você pode escolher o caminho.",
      },
    },
    cartao_texto: "",
    cartao_fechamento: "**v:O que faz você\nreagir sem pensar?**",
    imagem_cartao: "/imagens/semana/compreender-semana6-goiaba.jpg",
    convite:
      "Nesta semana, o convite é compreender.\nCada vez que compreendo\no que me faz reagir,\njá estou presente.",
    frase_semana:
      "“Assumir o volante\nda própria vida não significa\ncontrolar tudo o que acontece.\nSignifica escolher\nconscientemente como\nresponder ao que acontece.”",
    frase_quebras: true,
    autor_frase: "Silvana Milet",
    // Resumo da Aula 6: texto do documento revisado por Silvana (22/12), com ícones dos dias da semana
    ensinamento: {
      titulo: "Do sinal à resposta: reconhecendo meus gatilhos",
      imagem_chamada: "/imagens/sem6-quinta-ocre.jpg",
      imagem_chamada_posicao: "28% 50%",
      titulo_chamada: "Do sinal\nà resposta:\nreconhecendo\nmeus gatilhos",
      titulo_pagina: ["Do sinal à resposta:", "reconhecendo\nmeus gatilhos"],
      frase_final:
        "Quando percebo\no sinal do corpo\ne faço uma pausa,\nposso escolher\ncomo responder.",
      passo_semana:
        "**Compreender o que**\n**faz você reagir e fazer uma**\n**pausa antes de responder.**\n\nCada vez que você **percebe**,\n**compreende e escolhe**, dá mais um\npasso para conduzir **a cocriação**\n**da própria vida**.",
      secoes: [
        {
          titulo: "Quem respondeu\npor você?",
          imagem_larga: "/imagens/semana/compreender-semana6-goiaba.jpg",
          texto:
            "Alguém diz uma frase. Em segundos, o corpo aperta, a voz muda e a **resposta sai**.\n\nDepois, vem a pergunta:\n{{**Por que eu falei assim?**}}\n\nFoi o **piloto automático** que respondeu por você.\n\nNa semana passada, você aprendeu a sentir quando o corpo contrai. **Agora, o convite é compreender o que acontece entre o sinal do corpo e a sua resposta.**\n\nNão é para se culpar. Perceber a reação, mesmo depois que ela aconteceu, também faz parte do aprendizado.",
        },
        {
          titulo: "O que é um gatilho?",
          passos: [
            {
              icone: "/icones/app/sem6-e-cobranca-goiaba.png",
              titulo: "Uma situação",
              texto: "Uma cobrança,\num atraso,\numa crítica.",
            },
            {
              icone: "/icones/app/sem6-e-frase-goiaba.png",
              titulo: "Uma frase",
              texto: "Achei caro.\nVocê sempre esquece.",
            },
            {
              icone: "/icones/app/sem6-e-tom-goiaba.png",
              titulo: "Um tom de voz",
              texto: "Um grito,\numa ironia,\num descaso.",
            },
          ],
          texto:
            "É uma situação, uma frase ou um tom de voz que {{**dispara uma reação automática**}}, antes mesmo de você pensar.\n\n[passos]\n\nCada pessoa tem os seus gatilhos.\nO que faz uma pessoa reagir pode não incomodar outra.",
        },
        {
          titulo: "O caminho do gatilho",
          imagem: "/icones/app/sem6-v-c-caro.png",
          imagem_px: 128,
          texto:
            "**A situação acontece:**\na cliente pede desconto.\n\n↓\n\n**O corpo sente:**\no estômago aperta.\n\n↓\n\n**A emoção chega:**\nmedo de perder a venda.\n\n↓\n\n**A reação sai no automático:**\nvocê baixa o preço sem pensar.\n\nTudo isso acontece muito rápido. {{**O sinal do corpo é a sua chance de parar no meio do caminho.**}}\n\nVocê pode treinar o seu corpo para ajudar você a reconhecer o gatilho assim que ele for acionado e evitar a reação automática.\n\nDiga ao seu corpo:\n{{**Meu querido corpo, me avise antes, para evitar que eu reaja automaticamente.**}}",
        },
        {
          titulo: "Por trás do gatilho,\numa crença",
          imagem: "/icones/app/sem6-q-compreender.png",
          imagem_px: 128,
          texto:
            "Por que o mesmo gatilho se repete? Porque, por trás dele, existe uma {{**crença aprendida**}}.\n\n**A crença:**\nSe eu cobrar o preço justo,\nvou perder clientes.\n\n↓\n\n**A interpretação:**\no pedido de desconto\nparece uma ameaça.\n\n↓\n\n**O corpo:**\ncontrai.\n\n↓\n\n**A reação:**\nvocê baixa o preço.\n\n↓\n\n**A crença se reforça,**\ne o ciclo recomeça.\n\n**g:A saída do ciclo:**\n**g:fazer uma pausa e escolher.**\n\nCada vez que você faz essa pausa, o caminho neural antigo perde força e um novo se fortalece.",
        },
        {
          titulo: "A pausa que\npermite escolher",
          passos: [
            {
              icone: "/icones/app/sem6-q-perceber.png",
              titulo: "1. Perceba o corpo",
              texto: "Onde ele contraiu?",
            },
            {
              icone: "/icones/app/sem6-q-nome.png",
              titulo: "2. Dê um nome",
              texto: "É raiva?\nÉ medo?\nÉ tristeza?",
            },
            {
              icone: "/icones/app/sem6-q-respirar.png",
              titulo: "3. Respire",
              texto: "Solte o ar\nmais lentamente\ndo que inspirou.",
            },
            {
              icone: "/icones/app/sem6-q-responder.png",
              titulo: "4. Responda",
              texto: "Agora, é você\nque escolhe.",
            },
          ],
          texto:
            "Entre o que acontece e a forma como você responde, existe um espaço. É nesse espaço que você pode {{**agir, em vez de reagir**}}.\n\n{{**QUATRO PASSOS**}}\n\n[passos]",
        },
        {
          titulo: "A respiração é uma ponte\nentre o corpo e a mente",
          imagem: "/icones/app/sem6-m-ponte.png",
          imagem_px: 149,
          lista_verde: true,
          texto:
            "A respiração acontece sozinha, mas você também pode conduzi-la.\n\nQuando o gatilho chega, o {{**corpo entra em alerta**}}: o coração acelera e a respiração fica curta.\n\nQuando você respira lentamente, ajuda o corpo a {{**sair do estado de alerta**}} e **passar para o estado de calma**:\n\n• O coração pode desacelerar.\n• A mente percebe as emoções.\n• O corpo solta as tensões.\n\nParece simples, mas pede treino. No começo, a mente viaja e a respiração demora a acalmar.\n**Pratique um pouco todos os dias.**\nA cada treino, fica mais fácil lembrar de perceber o ar e soltar lentamente quando o gatilho\u00a0chega.\n\n{{**Quando eu respiro e percebo o meu corpo, crio a oportunidade de responder com mais consciência.**}}",
        },
        {
          titulo: "Reagir ou responder?",
          quadrinhos: [
            {
              icone: "/icones/app/sem6-s-disparar.png",
              titulo: "Reagir\né o automático",
              legenda:
                "• Agir\ncom raiva.\n\n• Baixar o preço\nsem pensar.\n\n• Engolir e ficar\nremoendo.\n\n• Desistir\nda venda.",
              tom: "vinho",
            },
            {
              icone: "/icones/app/sem6-s-redeas.png",
              titulo: "Responder\né escolher",
              legenda:
                "• Respirar\ne escutar.\n\n• Explicar o valor\ndo trabalho.\n\n• Combinar\na data de\npagamento.\n\n• Dizer não\ncom respeito.",
              tom: "verde",
            },
          ],
          texto:
            "**Na aula, em duplas,\nvocê ouviu frases de cliente:**\n\n• Faz mais barato?\n• Vou pagar mês que vem.\n• Achei caro.\n• A vizinha vende por menos.\n\n{{**O que mudou quando houve uma pausa antes da resposta?**}}",
        },
        {
          titulo: "O seu gatilho\nmais frequente",
          imagem: "/icones/app/sem6-q-lembrar.png",
          imagem_px: 128,
          texto:
            "Na aula, você escolheu um gatilho que se repete na sua vida ou no seu trabalho. **Relembre:**\n\n{{**Qual é a situação?**}}\n\n{{**Onde você sente no corpo?**}}\n\n{{**Que emoção chega?**}}\n\n{{**Que resposta nova você quer experimentar?**}}\n\nConhecer o seu gatilho ajuda você a perceber a chegada dele mais cedo.",
        },
        {
          titulo: "Para o momento\ndo gatilho",
          passos: [
            {
              icone: "/icones/app/sem6-m-presenca.png",
              titulo: "1. Sinta",
              texto: "os pés no chão.",
            },
            {
              icone: "/icones/app/sem6-m-observar.png",
              titulo: "2. Observe",
              texto: "a respiração\npor 3 ciclos.",
            },
            {
              icone: "/icones/app/sem6-m-escutar.png",
              titulo: "3. Toque",
              texto: "onde o corpo\npede atenção.",
            },
            {
              icone: "/icones/app/sem6-m-conduzir.png",
              titulo: "4. Respire",
              texto: "Faça 3 respirações\nprofundas e lentas.",
            },
            {
              icone: "/icones/app/sem6-m-acolher.png",
              titulo: "5. Diga para você",
              texto:
                "**Eu vejo você.**\n**Eu olho para você**\n**com carinho.**\n**Eu aceito você**\n**da forma que**\n**você foi e é.**",
            },
          ],
          texto:
            "[passos]\n\nSe não der tempo de fazer tudo, sinta os pés no chão e respire uma vez. {{**A pausa já começou.**}}",
        },
        {
          titulo: "A sua caminhada\naté aqui",
          imagem: "/icones/app/sem6-s-caminho.png",
          imagem_px: 128,
          texto:
            "Você chegou ao final do primeiro módulo. Veja o que aprendeu em cada semana:\n\n{{**Semana 1 · Perceber**\nQuem conduz a minha vida?}}\n\n**Semana 2 · Observar**\nDespertando a presença\n\n{{**Semana 3 · Escolher**\nO que alimenta a minha mente}}\n\n**Semana 4 · Acolher**\nAceitação, amor-próprio e alegria\n\n{{**Semana 5 · Sentir**\nO corpo fala}}\n\n**Semana 6 · Compreender**\nDo sinal à resposta\n\n{{**O que mudou na forma como você conduz a sua vida?**}}",
        },
        {
          titulo: "Prática para a semana:\nreconhecer os gatilhos\nno dia a dia",
          imagem: "/icones/app/sem6-t-compreender.png",
          imagem_px: 128,
          passos: [
            {
              icone: "/icones/app/sem6-t-depois.png",
              titulo: "",
              texto: "**A planta que**\n**ajuda você**\n**a perceber**",
            },
          ],
          texto:
            "**Escolha um gatilho por dia\ne pergunte:**\n\n{{**Qual foi a situação?**}}\n\n{{**Onde apareceu no corpo?**}}\n\n{{**Qual foi a emoção?**}}\n\n[passos]\n\nCuide de uma plantinha com bastantes folhas. Quando perceber que reagiu no automático, tire uma folhinha, cole no caderno e anote o que aconteceu.\n\nA folhinha não é um castigo.\n{{**Ela mostra que você percebeu.**}}",
        },
      ],
    },
    tarefa: tarefaVenda(),
    tarefa_maestria: tarefaCheque(),
    caderno: "",
    praticas: [
      {
        // Quinta: texto do documento revisado por Silvana (22/12)
        id: "a1b2c3d4-0000-4000-8000-000000000601",
        semana: 6,
        dia: 1,
        ordem: 1,
        dia_semana: "Quinta",
        duracao: "5 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem6-quinta-ocre.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem6-q-presenca.png",
          "/icones/app/sem6-q-lembrar.png",
          "/icones/app/sem6-q-perceber.png",
          "/icones/app/sem6-q-nome.png",
          "/icones/app/sem6-q-respirar.png",
          "/icones/app/sem6-q-compreender.png",
          "/icones/app/sem6-q-responder.png",
        ],
        icone_mente_viajou: "/icones/app/sem6-q-viajou.png",
        icones_perguntas: {
          gatilho: "/icones/app/sem6-q-lembrar.png",
          onde: "/icones/app/sem6-q-perceber.png",
          emocao: "/icones/app/sem6-q-nome.png",
          resposta: "/icones/app/sem6-q-escreve.png",
        },
        titulo: "A pausa antes da resposta",
        subtitulo:
          "Na aula, você viu que um **gatilho** dispara uma reação automática, antes mesmo de você\u00a0pensar.\n\nEntre o gatilho e a sua resposta, existe um espaço. Quando você faz uma **pausa**, o piloto automático deixa de responder por\u00a0você.",
        descricao_tela1:
          "Hoje, o convite é: perceber, com atenção, uma situação em que você reagiu automaticamente, compreender o que aconteceu e, a partir dessa compreensão, experimentar uma resposta\u00a0nova.",
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "A pausa antes da resposta",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nEscolha uma situação simples do dia a dia, e não a mais difícil da sua vida. Se a lembrança ficar forte demais, abra os olhos, sinta os pés no\u00a0chão\u00a0e\u00a0pare.",
        itens_tela2: [
          "**^Esteja presente**\n• Sente-se com os pés no chão.\n• Respire lentamente 2\u00a0vezes.",
          "**LEMBRAR**\n• Lembre de uma situação desta semana em que você **reagiu sem\u00a0pensar**.\n• Pode ser uma cobrança, uma frase ou um tom de\u00a0voz.\n• Conte para você **apenas o que aconteceu**, como quem assiste a um filme, sem se\u00a0julgar.",
          "**PERCEBER**\n• Pergunte em silêncio:\n**Meu querido corpo, onde você\u00a0contraiu?**\n• Leve a atenção para:\n• **v:rosto**\n• **v:garganta**\n• **v:peito**\n• **v:estômago**\n• **v:ombros**",
          "**DAR NOME**\n• Pergunte: **Que emoção ou sentimento chegou?**\n• Se o nome não vier, tudo bem. Saber onde você sente já é\u00a0perceber.",
          "**RESPIRAR**\n• Coloque a mão no lugar que\u00a0contraiu.\n• Respire 3 vezes e solte o ar bem\u00a0lentamente.",
          "**COMPREENDER**\n• Pergunte: **O que eu pensei naquele momento?**\n• Talvez apareça um pensamento antigo, como: **Se eu não baixar o preço, vou perder a\u00a0cliente.**\n• Não é para se culpar. É para conhecer o que faz você\u00a0reagir.",
          "**^Escolha responder**\n• Imagine a mesma situação de novo. Agora, faça a pausa e diga em voz alta a sua **resposta nova**, como nestes\u00a0exemplos:\n• **v:Achei caro.**\n**g:Entendo. Posso lhe contar como ele é\u00a0feito?**\n• **v:Faz mais barato?**\n**g:Este é um valor que acho justo para o meu trabalho e para\u00a0você.**\n• **v:Você sempre esquece.**\n**g:Desta vez, eu esqueci. Vou\u00a0resolver.**\n• Para terminar, diga:\n**Eu percebo, respiro e escolho como\u00a0responder.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para a sua pausa:**\nSinta os pés no chão. Coloque a mão no peito. Solte o ar lentamente e continue a prática.",
        perguntas: [
          {
            id: "gatilho",
            tipo: "radio",
            texto: "O que fez\nvocê reagir?\n(escolha uma)",
            opcoes: [
              "Uma cobrança",
              "Uma frase",
              "Um tom de voz",
              "Uma crítica",
              "Um atraso",
              "Outra",
            ],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde o seu corpo\ncontraiu?\n(pode marcar várias)",
            opcoes: [
              "Rosto",
              "Peito",
              "Ombros",
              "Não percebi",
              "Garganta",
              "Estômago",
              "Em outro local",
            ],
          },
          {
            id: "emocao",
            tipo: "checkbox",
            texto: "Que emoção ou\nsentimento chegou?\n(pode marcar várias)",
            opcoes: [
              "Raiva",
              "Tristeza",
              "Preocupação",
              "Não percebi",
              "Medo",
              "Vergonha",
              "Outra",
            ],
          },
          {
            id: "resposta",
            tipo: "texto",
            texto: "Que resposta nova\nvocê experimentou?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "Cada sequestro percebido\né um momento de liberdade\ne um passo para um caminho\nmais harmonioso e abundante.",
        audio_url: null,
        video_url: null,
      },
      {
        // Sexta: ideia de Silvana, o cavalinho de pau (23/12)
        id: "a1b2c3d4-0000-4000-8000-000000000602",
        semana: 6,
        dia: 2,
        ordem: 1,
        dia_semana: "Sexta",
        duracao: "10 minutos",
        tipo: "ludica",
        imagem: "/imagens/sem6-sexta.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem6-s-bolinha.png",
          "/icones/app/sem6-s-peito.png",
          "/icones/app/sem6-s-observa.png",
          "/icones/app/sem6-s-guarde.png",
          "/icones/app/sem6-s-monte.png",
          "/icones/app/sem6-s-gatilho.png",
          "/icones/app/sem6-s-disparar.png",
          "/icones/app/sem6-s-redeas.png",
          "/icones/app/sem6-s-caminho.png",
          "/icones/app/sem6-s-vista.png",
        ],
        etapas_tela2: [
          { inicio: 0, titulo: "PARTE 1", sub: "A consciência em você", cor: "verde" },
          { inicio: 4, titulo: "PARTE 2", sub: "Vamos trotar!", cor: "ocre" },
          { inicio: 9, titulo: "PARTE 3", sub: "O cavalinho à vista", cor: "vinho" },
        ],
        icone_mente_viajou: "/icones/app/sem6-s-viajou.png",
        icones_perguntas: {
          nome: "/icones/app/sem6-s-vista.png",
          frase: "/icones/app/sem6-s-gatilho.png",
          redeas: "/icones/app/sem6-s-redeas.png",
          sentiu: "/icones/app/sem6-s-monte.png",
          conduzir: "/icones/app/sem6-s-caminho.png",
        },
        titulo: "Brincadeira: Trotando com o\u00a0meu\u00a0cavalinho",
        subtitulo:
          "A bolinha ajudou você a perceber quem observa. Agora você já sabe: a **consciência** que observa está dentro de\u00a0você.\n\nO cavalinho é o seu **piloto automático**. Ele tem força, conhece o caminho de sempre e, quando aparece um gatilho, quer\u00a0disparar.\n\n**v:Você é quem segura as\u00a0rédeas.**",
        descricao_tela1:
          "Hoje, a brincadeira é: trotar com o seu cavalinho, perceber quando ele quer disparar e escolher o\u00a0caminho.",
        titulo_tela2: "A brincadeira de hoje",
        subtitulo_tela2: "Trotando com o meu cavalinho",
        aviso_pratica: "Leia, faça a brincadeira e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nEscolha um espaço livre, sem tapete solto nem móveis no caminho.\nSe trotar não for confortável, ande lentamente ou brinque numa cadeira, com o cavalinho nas\u00a0mãos.",
        itens_tela2: [
          "**^Segure a sua bolinha**\n• Lembre-se: ela ajudou você a perceber e entender quem é o\u00a0observador.",
          "**^Leve a bolinha até o\u00a0peito**\n• Feche os olhos e respire lenta e profundamente 3\u00a0vezes.\n• Agradeça à bolinha pelo aprendizado que ela trouxe para a sua\u00a0vida.",
          "**^Agora é você quem\u00a0observa**\n• Você assume o papel da bolinha e pode escolher os caminhos que quer seguir, para uma vida mais próspera e\u00a0abundante.\n• Diga:\n**v:Eu sou a consciência que observa meu corpo e a\u00a0mente.**\n**Eu conduzo minhas reações e escolhas para cocriar uma vida mais abundante e\u00a0próspera.**",
          "**^Guarde a bolinha**\n• Escolha um lugar especial para\u00a0ela.\n• A consciência agora está em\u00a0você.",
          "**^Monte no seu cavalinho**\n• Escolha um nome para ele. Como a sua criança gostaria de chamar este\u00a0cavalinho?\n[nome]\n• Segure as rédeas e chame: **v:{cavalinho}!**\n• Trote pela casa. **Pode\u00a0rir!**",
          "**^O gatilho apareceu**\n• Diga em voz alta, com uma voz bem engraçada, uma destas\u00a0frases:\n• **v:Achei caro!**\n• **v:Faz mais barato?**\n• **v:A vizinha vende por menos!**",
          "**^O cavalinho quer disparar**\n• Trote mais rápido por alguns\u00a0passos.\n• **Opa!** Sem as suas mãos nas rédeas, **{cavalinho}** corre para o caminho de\u00a0sempre.",
          "**^Segure as rédeas**\n• Pare. Sinta os pés totalmente apoiados no chão e respire lentamente 3\u00a0vezes.\n• Sorria para ele, chame pelo nome e\u00a0diga:\n**Ô, {cavalinho}!**\n**Quem escolhe o caminho\u00a0aqui\u00a0sou\u00a0eu!**",
          "**^Escolha o caminho**\n• Vire o cavalinho para outra\u00a0direção.\n• Diga em voz alta a sua **resposta nova** e volte a trotar, no seu\u00a0ritmo.\n[respostas]\n• Repita com as outras frases. A cada vez, o caminho novo fica mais\u00a0conhecido.",
          "**^Agora, é você quem olha para\u00a0ele**\n• A bolinha olhava para você.\nAgora, é você quem olha para o\u00a0cavalinho.\n• Encaixe o cabo na base e deixe o cavalinho onde você passa muitas\u00a0vezes.\n• Cada vez que olhar para ele, toque nas rédeas, respire e\u00a0pergunte:\n**Quem está conduzindo\u00a0agora?**\n• Leve o cavalinho pequeno com você. Prenda no caderno ou na bancada, para lembrar na hora de\u00a0vender.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para o seu cavalinho:**\nSegure as rédeas. Sinta os pés no chão. Sorria e volte a trotar.",
        perguntas: [
          {
            id: "nome",
            tipo: "texto",
            texto: "Qual é o nome\ndo seu cavalinho?",
          },
          {
            id: "frase",
            tipo: "radio",
            uma_coluna: true,
            texto: "Que frase fez o seu cavalinho disparar?\n(escolha uma)",
            opcoes: ["Achei caro!", "Faz mais barato?", "A vizinha vende por menos!", "Outra"],
          },
          {
            id: "redeas",
            tipo: "radio",
            texto: "Você conseguiu\nsegurar as rédeas?\n(escolha uma)",
            opcoes: ["Sim", "Em parte", "Ainda não"],
          },
          {
            id: "sentiu",
            tipo: "checkbox",
            texto: "Como você se sentiu\nao brincar?\n(pode marcar várias)",
            opcoes: [
              "Alegria",
              "Leveza",
              "Liberdade",
              "Não percebi",
              "Coragem",
              "Vergonha",
              "Outra",
            ],
          },
          {
            id: "conduzir",
            tipo: "texto",
            texto: "Para onde você quer\nconduzir o seu cavalinho?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "Quando percebo\no meu cavalinho querendo\nconduzir a minha vida,\nsorrio para ele\ne seguro as rédeas.",
        audio_url: null,
        video_url: null,
      },
      {
        // Segunda: texto do documento ajustado por Silvana (23/12).
        id: "a1b2c3d4-0000-4000-8000-000000000603",
        semana: 6,
        dia: 3,
        ordem: 1,
        dia_semana: "Segunda",
        duracao: "8 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem6-segunda-clara.jpg",
        imagem_inteira: true,
        abertura_compacta: true,
        gratidao_linhas: 2,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem6-m-presenca.png",
          "/icones/app/sem6-m-observar.png",
          "/icones/app/sem6-m-conduzir.png",
          "/icones/app/sem6-m-escutar.png",
          "/icones/app/sem6-m-acolher.png",
          "/icones/app/sem6-m-compreender.png",
          "/icones/app/sem6-m-ponte.png",
        ],
        icone_mente_viajou: "/icones/app/sem6-m-viajou.png",
        icones_perguntas: {
          comeco: "/icones/app/sem6-m-comeco.png",
          onde: "/icones/app/sem6-m-escutar.png",
          emocao: "/icones/app/sem6-m-acolher.png",
          final: "/icones/app/sem6-m-final.png",
        },
        titulo: "Meditação: A respiração é uma ponte",
        subtitulo:
          "Na aula, você viu que, quando o gatilho chega, o corpo entra em **alerta**: o coração acelera e a respiração fica\u00a0curta.\n\nA respiração acontece sozinha, mas você também pode conduzi-la. Por isso, ela é uma **ponte** entre o corpo e a\u00a0mente.\n\nHoje, você vai conhecer essa ponte com calma. Assim, fica mais fácil se lembrar dela quando o gatilho\u00a0aparecer.",
        descricao_tela1:
          "Hoje, o convite é: respirar lentamente, escutar a parte do corpo que pede atenção e olhar para ela com\u00a0carinho.",
        titulo_tela2: "A meditação de hoje",
        subtitulo_tela2: "A respiração é uma ponte",
        audio_no_topo: true,
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nRespire sem forçar. Se sentir tontura ou desconforto, volte à sua respiração natural e abra os\u00a0olhos.",
        itens_tela2: [
          "**^Esteja presente**\n• Sente-se com os pés totalmente apoiados no\u00a0chão.\n• Solte os ombros, as pernas e a\u00a0mandíbula.\n• Feche os olhos ou olhe para um ponto à sua\u00a0frente.",
          "**OBSERVAR**\n• Observe o ar entrando e saindo por 3 vezes, sem mudar\u00a0nada.\n• Pergunte em silêncio: **Como está a minha respiração\u00a0agora?**\n• Pode estar curta, presa, rápida ou tranquila. Apenas perceba, não mude\u00a0nada.",
          "**CONDUZIR**\n• Agora, inspire pelo nariz, contando até\u00a04.\n• Solte o ar lentamente, contando até\u00a06.\n• Repita 3 vezes. Se a contagem incomodar, apenas solte o ar mais lentamente do que\u00a0inspirou.",
          "**ESCUTAR**\n• Passeie com a atenção pelo rosto, pela garganta, pelo peito, pelo estômago e pelos\u00a0ombros.\n• Pergunte: **Meu querido corpo, que parte de você pede a minha\u00a0atenção?**\n• Coloque a mão nesse lugar. Se nenhuma parte chamar sua atenção, coloque a mão no\u00a0peito.",
          "**ACOLHER**\n• Respire 3 vezes, sentindo o calor da sua\u00a0mão.\n• Diga em silêncio, para essa parte do\u00a0corpo:\n**v:Eu vejo você.**\n**v:Eu olho para você com carinho.**\n**v:Eu aceito você da forma que você foi e\u00a0é.**",
          "**COMPREENDER**\n• Pergunte: **O que você quer me\u00a0mostrar?**\n• Espere um pouco, sem procurar a resposta. Pode chegar uma palavra, uma lembrança, uma sensação ou apenas o\u00a0silêncio.",
          "**^Escolha levar a\u00a0ponte com\u00a0você**\n• Sinta de novo os pés no\u00a0chão.\n• Diga: **Quando o gatilho chegar, eu respiro e volto para mim e para o meu\u00a0centro.**\n• Mexa as mãos, abra os olhos e continue o seu dia\u00a0lentamente.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz baixa:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para a sua respiração:**\nSinta o ar entrando e saindo. Solte o ar lentamente e continue a meditação.",
        perguntas: [
          {
            id: "comeco",
            tipo: "radio",
            texto: "Como estava a sua\nrespiração no começo?\n(escolha uma)",
            opcoes: ["Curta", "Rápida", "Presa", "Tranquila", "Não percebi", "Outra"],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Que parte do corpo\npediu a sua atenção?\n(pode marcar várias)",
            opcoes: [
              "Rosto",
              "Peito",
              "Ombros",
              "Não percebi",
              "Garganta",
              "Estômago",
              "Em outro local",
            ],
          },
          {
            id: "emocao",
            tipo: "checkbox",
            texto: "Que emoção ou sentimento\nchegou ao dizer: Eu vejo você?\n(pode marcar várias)",
            destaque: "Eu vejo você?",
            icone_no_meio: true,
            opcoes: [
              "Carinho",
              "Gratidão",
              "Alívio",
              "Não percebi",
              "Tristeza",
              "Estranheza",
              "Outra",
            ],
          },
          {
            id: "final",
            tipo: "radio",
            texto: "E no final, como ficou\na sua respiração?\n(escolha uma)",
            opcoes: ["Mais lenta", "Mais solta", "Igual", "Mais curta", "Não percebi", "Outra"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "A serenidade nasce\nquando aprendemos\na responder à vida\ncom presença\ne discernimento.",
        audio_url: null,
        video_url: null,
      },
      {
        // Terça: texto do documento revisado por Silvana (24/12)
        id: "a1b2c3d4-0000-4000-8000-000000000604",
        semana: 6,
        dia: 4,
        ordem: 1,
        dia_semana: "Terça",
        duracao: "ao longo do dia",
        tipo: "exercicio",
        imagem: "/imagens/sem6-terca.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem6-t-presenca.png",
          "/icones/app/sem6-t-perceber.png",
          "/icones/app/sem6-t-antes.png",
          "/icones/app/sem6-t-depois.png",
          "/icones/app/sem6-t-compreender.png",
          "/icones/app/sem6-t-escolha.png",
        ],
        contadores: {
          titulo: "Contadores do dia",
          texto: "Cada vez que você perceber\num gatilho, toque aqui.",
          itens: [
            { rotulo: "Percebi\nantes", icone: "/icones/app/sem6-t-antes.png", cor: "#E3EFE6" },
            { rotulo: "Percebi\ndepois", icone: "/icones/app/sem6-t-depois.png", cor: "#EDE5D8" },
          ],
          depois_do_passo: 3,
        },
        titulo_mente_viajou: "Esqueceu\nde perceber?",
        icone_mente_viajou: "/icones/app/sem6-t-esqueceu.png",
        icones_perguntas: {
          origem: "/icones/app/sem6-t-gatilho.png",
          onde: "/icones/app/sem6-t-perceber.png",
          emocao: "/icones/app/sem6-t-emocao.png",
          compreendi: "/icones/app/sem6-t-compreender.png",
        },
        titulo: "Um gatilho no meu dia",
        subtitulo:
          "Na quinta, você se lembrou de um gatilho. Na sexta, brincou com ele. Na segunda, conheceu a ponte da\u00a0respiração.\n\nHoje, a prática acontece **na vida real**, enquanto o seu dia\u00a0passa.\n\nÀs vezes, você vai perceber o gatilho antes de reagir. Outras vezes, só depois. **As duas formas valem**, porque nas duas você\u00a0percebeu.",
        descricao_tela1:
          "Hoje, o convite é: reconhecer pelo menos um gatilho e compreender o caminho que ele fez em\u00a0você.",
        materiais: {
          icone: "/icones/app/sem6-t-depois.png",
          titulo: "Deixe\npor perto",
          itens: ["A sua plantinha", "O caderno e um pouco de\u00a0cola"],
          aviso: "Se não tiver a plantinha,\ndesenhe uma folha no caderno.",
        },
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Um gatilho no meu dia",
        aviso_pratica: "Leia pela manhã, viva o seu dia\ne volte à noite para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nEscolha uma situação simples. Se alguém ameaçar ou machucar você, a prática não é ficar e respirar: procure um lugar seguro e peça\u00a0ajuda.",
        itens_tela2: [
          "**^Esteja presente**\n• Pela manhã, sinta os pés no chão e respire lentamente 3\u00a0vezes.\n• Diga:\n**Meu querido corpo, me avise quando um gatilho\u00a0chegar.**",
          "**PERCEBER**\n• Durante o dia, fique com atenção aos sinais do corpo: um aperto, um calor, um nó, um\u00a0peso.\n• O sinal pode aparecer em casa, na rua, no celular ou no\u00a0trabalho.\n• Quando perceber, diga em silêncio: **É\u00a0um\u00a0gatilho.**",
          "**^Percebi antes de\u00a0reagir**\n• Sinta os pés totalmente apoiados no\u00a0chão.\n• Solte o ar\u00a0lentamente.\n• Escolha como responder. Pode ser: **Vou pensar e respondo mais\u00a0tarde.**\n• Toque no contador **Percebi\u00a0antes**.",
          "**^Percebi depois de\u00a0reagir**\n• Coloque a mão no lugar que contraiu e\u00a0respire.\n• Tire uma folhinha da sua plantinha e cole no caderno.\nAo lado, anote o que\u00a0aconteceu.\n• A folhinha não é um castigo.\n**Ela mostra que você\u00a0percebeu.**\n• Toque no contador **Percebi\u00a0depois**.",
          "**COMPREENDER**\nÀ noite, escolha um gatilho do dia e refaça o caminho\u00a0dele:\n**v:O que aconteceu?**\n↓\n**v:Onde o corpo contraiu?**\n↓\n**v:Que emoção ou sentimento chegou?**\n↓\n**v:O que você fez?**",
          "**^Escolha aprender com o seu\u00a0dia**\n• Olhe para esse caminho sem se\u00a0julgar.\n• Diga: **Hoje eu conheci um pouco mais o que me faz reagir. Amanhã, posso perceber mais\u00a0cedo.**",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA atenção costuma ir para a pressa, para o celular ou para uma tarefa.\nFale para você, em voz baixa:\n**A minha atenção foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para o seu corpo:**\nSinta os pés no chão. Solte o ar lentamente e perceba: o seu corpo está contraído ou expandido?",
        perguntas: [
          {
            id: "origem",
            tipo: "radio",
            texto: "De onde veio o\ngatilho que você\nescolheu?\n(escolha uma)",
            opcoes: [
              "Da família",
              "Da clientela",
              "Do trabalho",
              "Do celular",
              "Da rua",
              "De um pensamento",
              "Outro",
            ],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde o seu corpo\ncontraiu?\n(pode marcar várias)",
            opcoes: [
              "Rosto",
              "Peito",
              "Ombros",
              "Não percebi",
              "Garganta",
              "Estômago",
              "Em outro local",
            ],
          },
          {
            id: "emocao",
            tipo: "checkbox",
            texto: "Que emoção ou\nsentimento chegou?\n(pode marcar várias)",
            opcoes: [
              "Raiva",
              "Tristeza",
              "Preocupação",
              "Não percebi",
              "Medo",
              "Vergonha",
              "Outra",
            ],
          },
          {
            id: "compreendi",
            tipo: "texto",
            texto: "O que você\ncompreendeu sobre\no que faz você reagir?",
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        perola:
          "Ampliar nossa consciência\nnão elimina os desafios da vida.\nEla nos permite atravessá-los\ncom mais clareza,\nresponsabilidade e leveza.",
        audio_url: null,
        video_url: null,
      },
      {
        // Quarta: texto do documento revisado por Silvana (24/12)
        id: "a1b2c3d4-0000-4000-8000-000000000605",
        semana: 6,
        dia: 5,
        ordem: 1,
        dia_semana: "Quarta",
        duracao: "7 minutos",
        tipo: "exercicio",
        imagem: "/imagens/sem6-quarta.jpg",
        imagem_inteira: true,
        duas_colunas: true,
        icones_tela2: [
          "/icones/app/sem6-a-presenca.png",
          "/icones/app/sem6-a-gota.png",
          "/icones/app/sem6-a-embacou.png",
          "/icones/app/sem6-a-agua.png",
          "/icones/app/sem6-a-onde.png",
          "/icones/app/sem6-a-interpretei.png",
          "/icones/app/sem6-a-escolha.png",
          "/icones/app/sem6-a-olhe.png",
        ],
        etapas_tela2: [
          { inicio: 0, titulo: "PARTE 1", sub: "A gota", cor: "ocre" },
          { inicio: 3, titulo: "PARTE 2", sub: "As quatro águas", cor: "verde" },
        ],
        icone_mente_viajou: "/icones/app/sem6-a-viajou.png",
        icones_perguntas: {
          embacou: "/icones/app/sem6-a-embacou.png",
          onde: "/icones/app/sem6-a-onde.png",
          pensando: "/icones/app/sem6-a-interpretei.png",
          clarear: "/icones/app/sem6-a-clarear.png",
        },
        titulo: "Escolhendo águas limpas para a minha\u00a0mente",
        subtitulo:
          "Imagine que a sua mente é como um copo de água\u00a0**transparente**.\n\nUm pensamento que se repete é como uma gota de café. Ela é pequena, mas se espalha, **embaça** a água, e você já não vê com\u00a0clareza.\n\nFoi o que você viu na aula: algo acontece, você **interpreta**, o corpo contrai e a reação vem\u00a0sozinha.",
        descricao_tela1:
          "Hoje, o convite é: perceber um pensamento que tem embaçado a sua mente e escolher águas limpas para\u00a0ela.",
        materiais: {
          icone: "/icones/app/sem6-a-embacou.png",
          titulo: "Deixe\npor perto",
          itens: [
            "Um copo pequeno e transparente, com\u00a0água",
            "Um copinho de café bem\u00a0forte",
            "Um conta-gotas",
            "Uma jarra com 1 litro de água\u00a0limpa",
            "Uma bacia, para colocar o copo\u00a0dentro",
          ],
        },
        titulo_tela2: "A prática de hoje",
        subtitulo_tela2: "Escolhendo águas limpas\npara a minha mente",
        aviso_pratica: "Leia, faça a prática e\nvolte para registrar.",
        preparo_tela2:
          "**v:Cuide de você**\nNeste exercício, deixe de fora as lembranças muito dolorosas, pois elas pedem o apoio de alguém de confiança ou de um\u00a0profissional.\n**Escolha um pensamento**\n**simples do dia a dia.**",
        itens_tela2: [
          "**^Esteja presente**\n• Coloque o copo com água dentro da\u00a0bacia.\n• Sinta os pés totalmente apoiados no\u00a0chão.\n• Respire lentamente 3 vezes, olhando para a água\u00a0limpa.",
          "**A GOTA**\n• Lembre-se de um pensamento que voltou muitas vezes nesta semana. Por\u00a0exemplo:\n• **v:Ela não respondeu a minha mensagem. Deve estar com raiva de\u00a0mim.**\n• **v:Achou caro o valor que pedi. O meu trabalho não tem\u00a0valor.**\n• **v:Isso sempre acontece\u00a0comigo.**\n• Pegue o café com o conta-gotas e pingue na água, lentamente, até mudar a cor. A cada gota, repita o\u00a0pensamento.\n• Observe como o café se espalha sozinho na\u00a0água.",
          "**^Perceba quem embaçou a\u00a0água**\n• Olhe para o copo. A água estava\u00a0transparente.\n• Cada gota foi uma vez em que você repetiu o\u00a0pensamento.\n• Diga:\n**v:Eu percebo que, sem querer, embacei a minha própria\u00a0água.**\n• Perceba o seu corpo agora: ele está contraído ou\u00a0expandido?\n• Não é para se culpar: foi você, no piloto automático, quem embaçou a sua\u00a0água.\n• **Se é você quem pinga o café, você pode escolher parar de embaçar a sua\u00a0água.**\n• Agora, tome essa decisão e deixe o café de lado. Ao deixar de lado, você escolheu não alimentar mais esse\u00a0pensamento.",
          "**^1ª água|Presença**\n• Despeje a água da jarra no copo, um pouco de cada vez. O copo vai transbordar na bacia. É\u00a0assim\u00a0mesmo.\n• Sinta de novo os pés no chão. Você está aqui,\u00a0agora.",
          "**^2ª água|Percepção**\n• Despeje mais um pouco de\u00a0água.\n• O que você sente e onde sente no\u00a0corpo?\n• Dê nome à emoção e coloque a mão nesse lugar, com\u00a0carinho.",
          "**^3ª água|Compreensão**\n• Despeje mais um pouco de\u00a0água.\n• Pergunte: **Isso aconteceu mesmo ou é a minha\u00a0interpretação?**",
          "**^4ª água|Escolha**\n• Despeje o restante da\u00a0água.\n• Pergunte: **Que pequena atitude posso escolher hoje para cuidar de\u00a0mim?**",
          "**^Olhe para a\u00a0sua\u00a0água**\n• Poucas gotas mudaram a cor. Para clarear, foi preciso muita água\u00a0limpa.\n• Com os pensamentos também é assim. Por isso, a prática precisa ser todos os\u00a0dias.\n• A água não precisa ficar totalmente limpa. **A mudança já\u00a0começou.**\n• Diga:\n**v:Nem toda gota que chega eu posso impedir.**\n**Mas posso escolher alimentar a minha mente com pensamentos que trazem\u00a0clareza.**\n• A água da bacia não é para beber. Se quiser, regue uma\u00a0planta.",
        ],
        destaque_tela2: null,
        mente_viajou:
          "Com tudo o que você já aprendeu, dê mais um passo: **compreenda**.\nA mente costuma ir para o passado, para o futuro ou para uma tarefa.\nFale para você, em voz alta:\n**A minha mente foi para ..............**\nEscute o que você falou, sem entrar na história.\n**v:Agora, volte para o seu copo:**\nOlhe para a água. Sinta os pés no chão. Solte o ar lentamente e continue a prática.",
        perguntas: [
          {
            id: "embacou",
            tipo: "checkbox",
            texto: "O que embaçou\na sua água?\n(pode marcar várias)",
            opcoes: [
              "Preocupação",
              "Medo",
              "Tristeza",
              "Não percebi",
              "Raiva",
              "Insegurança",
              "Outra",
            ],
          },
          {
            id: "onde",
            tipo: "checkbox",
            texto: "Onde você sentiu\nno corpo?\n(pode marcar várias)",
            opcoes: [
              "Rosto",
              "Peito",
              "Ombros",
              "Não percebi",
              "Garganta",
              "Estômago",
              "Em outro local",
            ],
          },
          {
            id: "pensando",
            tipo: "radio",
            uma_coluna: true,
            texto: "O que você estava\npensando era:\n(escolha uma)",
            opcoes: [
              "Aconteceu mesmo",
              "A minha interpretação",
              "Um pouco dos\u00a0dois",
              "Ainda não sei",
            ],
          },
          {
            id: "clarear",
            tipo: "radio",
            texto: "Como ficou\no seu corpo?\n(escolha uma em cada)",
            grupos: [
              { id: "corpo_embacar", rotulo: "Ao ver a água embaçar:" },
              { id: "corpo_clarear", rotulo: "Ao ver a água clarear:" },
            ],
            opcoes: ["Expandiu", "Ficou igual", "Contraiu", "Não percebi"],
          },
        ],
        gratidao: "Hoje eu agradeço por:",
        mensagem_final: null,
        convite_encontro:
          "**v:Hoje é dia de encontro**\nVocê já reconhece os seus gatilhos. Agora, vai conhecer de onde vem a sua força: **as raízes da\u00a0prosperidade**.",
        perola:
          "A vida me apresenta o caminho.\nCom presença,\neu assumo o volante\ne escolho como responder.",
        audio_url: null,
        video_url: null,
      },
    ],
  },
  SEMANA_7,
];

export const PRATICAS_PROSPERANDO: PraticaProsperando[] = SEMANAS_PROSPERANDO.flatMap(
  (s) => s.praticas,
);

export function buscarTarefa(id: string) {
  for (const s of SEMANAS_PROSPERANDO) {
    if (s.tarefa?.id === id) return s.tarefa;
    if (s.tarefa_maestria?.id === id) return s.tarefa_maestria;
  }
  // Pronta antes da semana dela (Semana 8)
  if (TAREFA_MAE_3.id === id) return TAREFA_MAE_3;
  return null;
}

/** Guarda as respostas da tarefa só neste celular (nunca vão para a internet). */
export function guardarRespostasTarefa(tarefaId: string, respostas: unknown) {
  try {
    const chave = "prosperando:tarefas";
    const lista = JSON.parse(localStorage.getItem(chave) ?? "[]") as unknown[];
    lista.push({ tarefaId, respostas, data: new Date().toISOString() });
    localStorage.setItem(chave, JSON.stringify(lista));
  } catch {
    /* sem armazenamento disponível */
  }
}

/** Práticas em teste de novo formato: só a equipe vê, num cartão separado na tela inicial. */
export const PRATICAS_TESTE: PraticaProsperando[] = [];

export function buscarPratica(id: string) {
  return (
    PRATICAS_PROSPERANDO.find((p) => p.id === id) ?? PRATICAS_TESTE.find((p) => p.id === id) ?? null
  );
}

/**
 * Posição da prática no curso (1, 2, 3...), contando só os dias de prática.
 * Cada semana do aplicativo começa no dia seguinte à aula (quarta):
 * quinta, sexta, segunda, terça e quarta (dia do encontro seguinte).
 */
/**
 * Data de início do curso: o dia 1 (a prática de quinta da semana 1) abre nesta data
 * para todas as participantes, e depois abre um dia por vez.
 * Antes dessa data, o aplicativo fica todo aberto, para o teste das sócias.
 * Decisão da Silvana (30/11/2026): teste hoje, curso a partir de quinta, 3/12.
 */
export const INICIO_CURSO = "2026-12-03T00:00:00-03:00";

/** Antes do início do curso, tudo fica aberto (modo de teste). */
/**
 * Acesso de revisão: estes e-mails veem todos os dias e semanas abertos.
 * Só abre os dias; não dá acesso aos registros das participantes.
 */
const EMAILS_REVISAO = [
  "maestriacorpoemente@gmail.com",
  "joseliarc2020@gmail.com",
  "terezanogueiradelegada@gmail.com",
  "thaisbgv@yahoo.es",
];

/**
 * Quem pode entrar no aplicativo além da equipe (EMAILS_REVISAO).
 * "ate" = último dia de acesso (AAAA-MM-DD, horário de Brasília). Sem "ate", não expira.
 * Para tirar alguém, basta apagar a linha.
 */
export const ACESSOS_LIBERADOS: { email: string; ate?: string }[] = [];

export function acessoLiberado(email: string | null | undefined, agora = new Date()) {
  if (!email) return false;
  const e = email.trim().toLowerCase();
  if (EMAILS_REVISAO.includes(e)) return true;
  const item = ACESSOS_LIBERADOS.find((a) => a.email.trim().toLowerCase() === e);
  return !!item && (!item.ate || hojeNoBrasil(agora) <= item.ate);
}

export const AVISO_SEM_ACESSO =
  "Seu e-mail não está liberado para este aplicativo. Fale com a equipe do Prosperando.";

/** Primeiro e segundo nome, com só a primeira letra de cada um maiúscula. */
export function nomeCurto(nome: string) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(" ");
}

export function temAcessoRevisao(email: string | null | undefined) {
  return !!email && EMAILS_REVISAO.includes(email.trim().toLowerCase());
}

export function emModoTeste(agora = new Date()) {
  return agora < new Date(INICIO_CURSO);
}

/**
 * Dias de prática na semana do curso: Quinta (dia 1), Sexta (2), Segunda (3), Terça (4), Quarta (5).
 * Quantos dias depois da quinta-feira de início de cada semana cada um cai.
 */
const DIAS_APOS_QUINTA: Record<number, number> = { 1: 0, 2: 1, 3: 4, 4: 5, 5: 6 };

/** Data (AAAA-MM-DD, horário de Brasília) em que a prática ou tarefa é liberada. */
export function dataDaPratica(p: { semana: number; dia: number }) {
  const d = new Date(`${INICIO_CURSO.slice(0, 10)}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + (p.semana - 1) * 7 + (DIAS_APOS_QUINTA[p.dia] ?? 0));
  return d.toISOString().slice(0, 10);
}

/** Data de hoje no horário de Brasília, seja qual for o fuso configurado no celular. */
export function hojeNoBrasil(agora = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(agora);
}

/** A prática já pode ser feita? Segue o calendário real (sem sábado e domingo) e o horário de Brasília. */
export function praticaLiberada(p: { semana: number; dia: number }, agora = new Date()) {
  return hojeNoBrasil(agora) >= dataDaPratica(p);
}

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

/** Sextas: a brincadeira lembra a criança de cada pessoa. Três textos que se revezam pelas semanas (Silvana, 23/12). */
const LEMBRAR_CRIANCA = [
  "Brincar é uma forma de encontrar a criança que vive em você. Convide essa criança para brincar também.",
  "A sua criança sabe rir, inventar e experimentar. Olhe para ela com carinho e deixe o dia mais leve.",
  "Lembre-se de uma brincadeira de que você gostava quando criança. Traga essa leveza e essa criatividade para hoje.",
];

export function lembrarCrianca(semana: number): string {
  return LEMBRAR_CRIANCA[(semana - 1) % LEMBRAR_CRIANCA.length] ?? "";
}
