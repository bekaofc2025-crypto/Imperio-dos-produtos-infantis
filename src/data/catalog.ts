export type ActivityCategory =
  | 'todas'
  | 'colorir'
  | 'raciocinio'
  | 'matematica'
  | 'desafios'
  | 'variadas'
  | 'criatividade';

export interface ActivityPageSample {
  id: string;
  pageNumber: number;
  title: string;
  category: Exclude<ActivityCategory, 'todas'>;
  categoryLabel: string;
  imageSrc: string;
  alt: string;
}

export interface CategoryOverview {
  id: Exclude<ActivityCategory, 'todas'>;
  title: string;
  description: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  previewImage: string;
  previewAlt: string;
  samplePage: number;
}

export const BRAND_COVERS = {
  vertical: '/assets/aistudio/Pequenos_G_nios__Atividades_para_Aprender_e_Brincar_356e4cb6.png',
  horizontal: '/assets/aistudio/Capa_Pequenos_G_nios__Aprender_e_Brincar_68eb5597.png',
};

/**
 * Amostras reais das páginas internas fornecidas do material Pequenos Gênios.
 * Nenhuma atividade fictícia é listada aqui.
 */
export const ACTIVITY_SAMPLES: ActivityPageSample[] = [
  {
    id: 'pag-1',
    pageNumber: 1,
    title: 'Pinte a coruja, a lua e as estrelas',
    category: 'colorir',
    categoryLabel: 'Colorir',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_5966c75905ac7dd3_4985151b.jpeg',
    alt: 'Página 1 do Pequenos Gênios: desenho para colorir de coruja lendo um livro na lua com estrelas',
  },
  {
    id: 'pag-4',
    pageNumber: 4,
    title: 'Dê cor à casa na árvore e ao balanço',
    category: 'colorir',
    categoryLabel: 'Colorir',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_066abc53d8208fd0_fd91cd6c.jpeg',
    alt: 'Página 4 do Pequenos Gênios: desenho para colorir de casa na árvore com balanço e passarinho',
  },
  {
    id: 'pag-5',
    pageNumber: 5,
    title: 'Pinte a tartaruga e os peixinhos do mar',
    category: 'colorir',
    categoryLabel: 'Colorir',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_066abc53d8208fd0__1__2e4f3abb.jpeg',
    alt: 'Página 5 do Pequenos Gênios: desenho para colorir de tartaruga marinha com corais e peixes',
  },
  {
    id: 'pag-17',
    pageNumber: 17,
    title: 'Pinte a ovelha, as colinas e as nuvens',
    category: 'colorir',
    categoryLabel: 'Colorir',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_e6b5897841148403__3__aba4b642.jpeg',
    alt: 'Página 17 do Pequenos Gênios: desenho para colorir de ovelha saltitando no campo com flores e sol',
  },
  {
    id: 'pag-27',
    pageNumber: 27,
    title: 'Contorne os arcos do arco-íris',
    category: 'variadas',
    categoryLabel: 'Variadas',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image__2__6cb21a5b.jpeg',
    alt: 'Página 27 do Pequenos Gênios: tracejar os arcos pontilhados para completar o arco-íris',
  },
  {
    id: 'pag-29',
    pageNumber: 29,
    title: 'Complete a cerca fazendo traços',
    category: 'variadas',
    categoryLabel: 'Variadas',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image__4__d33e1001.jpeg',
    alt: 'Página 29 do Pequenos Gênios: completar a cerca da fazendinha com traços verticais pontilhados',
  },
  {
    id: 'pag-30',
    pageNumber: 30,
    title: 'Puxe as linhas para acender os raios do sol',
    category: 'variadas',
    categoryLabel: 'Variadas',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image__5__b10ed4e5.jpeg',
    alt: 'Página 30 do Pequenos Gênios: puxar as linhas pontilhadas dos raios do sol sorridente',
  },
  {
    id: 'pag-43',
    pageNumber: 43,
    title: 'Conte as bolinhas dentro de cada pote',
    category: 'matematica',
    categoryLabel: 'Matemática',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image__18__ff1f0195.jpeg',
    alt: 'Página 43 do Pequenos Gênios: atividade de contagem de bolinhas dentro de potes e escolha do número certo',
  },
  {
    id: 'pag-46',
    pageNumber: 46,
    title: 'Complete cada vaso na quantidade indicada',
    category: 'matematica',
    categoryLabel: 'Matemática',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_038df8bdf7278a0c__1__eee53894.jpeg',
    alt: 'Página 46 do Pequenos Gênios: completar vasos de flores até atingir as quantidades 5, 7 e 8',
  },
  {
    id: 'pag-47',
    pageNumber: 47,
    title: 'Conte os dados e pinte as estrelas',
    category: 'matematica',
    categoryLabel: 'Matemática',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_038df8bdf7278a0c__2__c7b0506e.jpeg',
    alt: 'Página 47 do Pequenos Gênios: contar os pontinhos de cada dado e pintar a mesma quantidade de estrelas',
  },
  {
    id: 'pag-52',
    pageNumber: 52,
    title: 'Leve a abelha até a colmeia',
    category: 'raciocinio',
    categoryLabel: 'Raciocínio',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_5dc1b6b53a316f58__1__102f2996.jpeg',
    alt: 'Página 52 do Pequenos Gênios: labirinto para levar a abelha até a colmeia',
  },
  {
    id: 'pag-54',
    pageNumber: 54,
    title: 'Guie o astronauta até a nave espacial',
    category: 'raciocinio',
    categoryLabel: 'Raciocínio',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_5dc1b6b53a316f58__3__d6f25aae.jpeg',
    alt: 'Página 54 do Pequenos Gênios: labirinto espacial guiando o astronauta até a nave',
  },
  {
    id: 'pag-55',
    pageNumber: 55,
    title: 'Desenhe o caminho do patinho ao lago',
    category: 'raciocinio',
    categoryLabel: 'Raciocínio',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9d12aab6c1bd9214_04f385ef.jpeg',
    alt: 'Página 55 do Pequenos Gênios: labirinto para o patinho chegar ao lago com sapinho',
  },
  {
    id: 'pag-81',
    pageNumber: 81,
    title: 'Conte lápis, livros e copos na mesa',
    category: 'matematica',
    categoryLabel: 'Matemática',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_0c2e470daec2436b__2__9acd182a.jpeg',
    alt: 'Página 81 do Pequenos Gênios: contar quantos lápis, livros e copos aparecem na mesa',
  },
  {
    id: 'pag-82',
    pageNumber: 82,
    title: 'Ligue os animais na mesma direção',
    category: 'desafios',
    categoryLabel: 'Desafios',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_0c2e470daec2436b__3__21da687a.jpeg',
    alt: 'Página 82 do Pequenos Gênios: ligar em cada linha os dois pássaros que olham para a mesma direção',
  },
  {
    id: 'pag-88',
    pageNumber: 88,
    title: 'Desenhe a próxima forma geométrica',
    category: 'desafios',
    categoryLabel: 'Desafios',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_bbcb8079724366ba__1__bd9aaa70.jpeg',
    alt: 'Página 88 do Pequenos Gênios: completar sequências de formas geométricas desenhando a próxima forma',
  },
  {
    id: 'pag-94',
    pageNumber: 94,
    title: 'Desenhe as contas que faltam no colar',
    category: 'criatividade',
    categoryLabel: 'Criatividade',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_8b612bacce421323__3__18916224.jpeg',
    alt: 'Página 94 do Pequenos Gênios: desenhar as contas que faltam no fio para completar cada colar',
  },
];

export const CATEGORY_OVERVIEWS: CategoryOverview[] = [
  {
    id: 'colorir',
    title: 'Desenhos para colorir',
    description: 'Ilustrações amplas de coruja na lua, tartaruga marinha, casa na árvore e ovelha no campo.',
    accentBg: 'bg-pink-50',
    accentBorder: 'border-pink-200',
    accentText: 'text-pink-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image_066abc53d8208fd0__1__2e4f3abb.jpeg',
    previewAlt: 'Amostra de desenho para colorir: tartaruga e peixinhos do mar',
    samplePage: 5,
  },
  {
    id: 'raciocinio',
    title: 'Jogos de raciocínio',
    description: 'Labirintos com abelha, astronauta e patinho para descobrir o caminho correto.',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-200',
    accentText: 'text-sky-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image_5dc1b6b53a316f58__3__d6f25aae.jpeg',
    previewAlt: 'Amostra de jogo de raciocínio: labirinto do astronauta até a nave',
    samplePage: 54,
  },
  {
    id: 'matematica',
    title: 'Atividades de matemática',
    description: 'Contagem de bolinhas no pote, dados e estrelas, flores no vaso e objetos na mesa.',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    accentText: 'text-amber-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image_038df8bdf7278a0c__2__c7b0506e.jpeg',
    previewAlt: 'Amostra de atividade de matemática: conte os dados e pinte as estrelas',
    samplePage: 47,
  },
  {
    id: 'desafios',
    title: 'Desafios educativos',
    description: 'Sequências de formas geométricas e desafios para observar a direção dos pássaros.',
    accentBg: 'bg-purple-50',
    accentBorder: 'border-purple-200',
    accentText: 'text-purple-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image_bbcb8079724366ba__1__bd9aaa70.jpeg',
    previewAlt: 'Amostra de desafio educativo: próxima forma geométrica na sequência',
    samplePage: 88,
  },
  {
    id: 'variadas',
    title: 'Atividades variadas',
    description: 'Propostas com linhas pontilhadas no arco-íris, na cerca da fazendinha e nos raios do sol.',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image__2__6cb21a5b.jpeg',
    previewAlt: 'Amostra de atividade variada: contorne os arcos do arco-íris',
    samplePage: 27,
  },
  {
    id: 'criatividade',
    title: 'Exercícios de criatividade',
    description: 'Atividades de completar desenhos, sequências do colar, vasos de flores e colorir livremente.',
    accentBg: 'bg-orange-50',
    accentBorder: 'border-orange-200',
    accentText: 'text-orange-700',
    previewImage: '/assets/aistudio/Gemini_Generated_Image_8b612bacce421323__3__18916224.jpeg',
    previewAlt: 'Amostra de exercício de criatividade: complete as contas que faltam no colar',
    samplePage: 94,
  },
];

export const FILTER_TABS: { id: ActivityCategory; label: string }[] = [
  { id: 'todas', label: 'Todas (17)' },
  { id: 'colorir', label: 'Colorir' },
  { id: 'raciocinio', label: 'Raciocínio' },
  { id: 'matematica', label: 'Matemática' },
  { id: 'desafios', label: 'Desafios' },
  { id: 'variadas', label: 'Variadas' },
  { id: 'criatividade', label: 'Criatividade' },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  colorClass: string;
  iconKey: 'brain' | 'palette' | 'clock' | 'layers' | 'heart' | 'book';
}

export const BENEFITS_LIST: BenefitItem[] = [
  {
    id: 'raciocinio',
    title: 'Estimula o raciocínio',
    description: 'Labirintos, contagens e sequências que convidam a criança a pensar e testar caminhos.',
    colorClass: 'bg-sky-100 text-sky-700',
    iconKey: 'brain',
  },
  {
    id: 'criatividade',
    title: 'Incentiva a criatividade',
    description: 'Desenhos amplos para colorir e propostas para completar formas e cenários do seu jeito.',
    colorClass: 'bg-pink-100 text-pink-700',
    iconKey: 'palette',
  },
  {
    id: 'telas',
    title: 'Proporciona momentos longe das telas',
    description: 'Uma alternativa prática com papel e lápis para variar o tempo livre no dia a dia.',
    colorClass: 'bg-emerald-100 text-emerald-700',
    iconKey: 'clock',
  },
  {
    id: 'momentos',
    title: 'Oferece atividades para diferentes momentos',
    description: 'Páginas variadas para usar em casa, em viagens, em fins de semana ou nas férias.',
    colorClass: 'bg-amber-100 text-amber-700',
    iconKey: 'layers',
  },
  {
    id: 'pais',
    title: 'Incentiva a participação dos pais nas brincadeiras',
    description: 'Propostas simples de acompanhar juntos na mesa, criando momentos leves em família.',
    colorClass: 'bg-purple-100 text-purple-700',
    iconKey: 'heart',
  },
  {
    id: 'unico-material',
    title: 'Reúne diversas atividades em um único material',
    description: '100 páginas já organizadas em um só lugar, sem precisar procurar folha por folha na internet.',
    colorClass: 'bg-blue-100 text-blue-700',
    iconKey: 'book',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Para qual idade o material é indicado?',
    answer: 'O Pequenos Gênios foi pensado para crianças de 3 a 7 anos.',
  },
  {
    question: 'Quantas atividades estão incluídas?',
    answer: 'São 100 páginas de atividades educativas variadas.',
  },
  {
    question: 'O PDF é enviado pelos Correios?',
    answer: 'Não. A versão digital é entregue online.',
  },
  {
    question: 'Posso escolher receber impresso?',
    answer: 'Sim. Você pode escolher o kit impresso ou a apostila premium.',
  },
  {
    question: 'Quanto tempo demora para receber o produto físico?',
    answer:
      'Os produtos físicos são feitos sob encomenda. O prazo estimado de produção é de até 10 dias úteis, além do prazo de transporte informado na compra.',
  },
  {
    question: 'O frete está incluído?',
    answer:
      'O frete é calculado conforme o endereço e informado antes da finalização da compra.',
  },
  {
    question: 'Como recebo o material digital?',
    answer:
      'Após a confirmação do pagamento, você recebe as instruções de acesso ao arquivo PDF.',
  },
];

export interface ActivityCarouselGroup {
  id: Exclude<ActivityCategory, 'todas'>;
  title: string;
  description: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  accentDot: string;
  buttonHover: string;
  items: ActivityPageSample[];
}

const byPage = (pages: number[]): ActivityPageSample[] =>
  pages
    .map((page) => ACTIVITY_SAMPLES.find((sample) => sample.pageNumber === page))
    .filter((sample): sample is ActivityPageSample => Boolean(sample));

export const ACTIVITY_CAROUSELS: ActivityCarouselGroup[] = [
  {
    id: 'colorir',
    title: 'Desenhos para colorir',
    description: 'Ilustrações amplas de coruja na lua, casa na árvore, tartaruga marinha e ovelha no campo.',
    accentBg: 'bg-pink-50/70',
    accentBorder: 'border-pink-200',
    accentText: 'text-[#DB2777]',
    accentDot: 'bg-[#DB2777]',
    buttonHover: 'hover:border-pink-300 hover:bg-pink-50',
    items: byPage([1, 4, 5, 17]),
  },
  {
    id: 'raciocinio',
    title: 'Jogos de raciocínio e labirintos',
    description: 'Caminhos divertidos para ajudar a abelha, o astronauta e o patinho a chegarem ao destino.',
    accentBg: 'bg-sky-50/70',
    accentBorder: 'border-sky-200',
    accentText: 'text-[#0284C7]',
    accentDot: 'bg-[#0284C7]',
    buttonHover: 'hover:border-sky-300 hover:bg-sky-50',
    items: byPage([52, 54, 55]),
  },
  {
    id: 'matematica',
    title: 'Atividades de matemática',
    description: 'Contagem de bolinhas no pote, flores no vaso, pontinhos no dado e objetos na mesa.',
    accentBg: 'bg-amber-50/70',
    accentBorder: 'border-amber-200',
    accentText: 'text-[#B45309]',
    accentDot: 'bg-[#F59E0B]',
    buttonHover: 'hover:border-amber-300 hover:bg-amber-50',
    items: byPage([43, 46, 47, 81]),
  },
  {
    id: 'desafios',
    title: 'Desafios educativos',
    description: 'Sequências de formas geométricas, contas do colar e direção dos pássaros.',
    accentBg: 'bg-purple-50/70',
    accentBorder: 'border-purple-200',
    accentText: 'text-[#7E22CE]',
    accentDot: 'bg-[#7E22CE]',
    buttonHover: 'hover:border-purple-300 hover:bg-purple-50',
    items: byPage([82, 88, 94]),
  },
  {
    id: 'variadas',
    title: 'Atividades variadas e pontilhado',
    description: 'Traços para completar o arco-íris, a cerca da fazendinha e os raios do sol.',
    accentBg: 'bg-emerald-50/70',
    accentBorder: 'border-emerald-200',
    accentText: 'text-[#15803D]',
    accentDot: 'bg-[#16A34A]',
    buttonHover: 'hover:border-emerald-300 hover:bg-emerald-50',
    items: byPage([27, 29, 30]),
  },
  {
    id: 'criatividade',
    title: 'Exercícios de criatividade',
    description: 'Páginas que convidam a desenhar o que falta no colar, completar vasos de flores e colorir livremente.',
    accentBg: 'bg-orange-50/70',
    accentBorder: 'border-orange-200',
    accentText: 'text-[#C2410C]',
    accentDot: 'bg-[#EA580C]',
    buttonHover: 'hover:border-orange-300 hover:bg-orange-50',
    items: byPage([94, 46, 4, 17]),
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  versionLabel: string;
  initials: string;
  avatarBg: string;
  quote: string;
}

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Mariana Oliveira',
    role: 'Mãe do Theo (4 anos)',
    versionLabel: 'PDF Digital',
    initials: 'MO',
    avatarBg: 'bg-sky-100 text-[#0284C7]',
    quote:
      '“Eu sempre perdia tempo procurando folha avulsa na internet. Com o PDF do Pequenos Gênios imprimi em casa rapidinho, e o Theo adorou o labirinto do astronauta e os desenhos para colorir da tartaruga.”',
  },
  {
    id: 'dep-2',
    name: 'Rafael Mendes',
    role: 'Pai da Laura (5 anos)',
    versionLabel: 'Kit Impresso',
    initials: 'RM',
    avatarBg: 'bg-emerald-100 text-[#15803D]',
    quote:
      '“Escolhi o kit impresso no envelope para já ter tudo organizado na mesa. As folhas A4 chegaram bem arrumadas e a Laura se diverte demais contando as bolinhas nos potes e ligando os pássaros na mesma direção.”',
  },
  {
    id: 'dep-3',
    name: 'Camila Ferreira',
    role: 'Mãe da Helena (6 anos)',
    versionLabel: 'Apostila Premium',
    initials: 'CF',
    avatarBg: 'bg-purple-100 text-[#7E22CE]',
    quote:
      '“A apostila com capa plastificada e espiral facilitou muito nos fins de semana em família. Fica super prático levar na bolsa sem amassar, e ela ainda pede para completar os dados e as formas geométricas.”',
  },
  {
    id: 'dep-4',
    name: 'Juliana Costa',
    role: 'Mãe do Bento (3 anos)',
    versionLabel: 'PDF Digital',
    initials: 'JC',
    avatarBg: 'bg-pink-100 text-[#DB2777]',
    quote:
      '“Ótima opção para variar o tempo longe das telas de um jeito leve. Sentamos juntos depois do lanche para contornar o arco-íris pontilhado e pintar a casa na árvore — virou um momento gostoso da nossa rotina.”',
  },
];

