import { Product, Differential, Testimonial } from './types';

import decorated_cake from './assets/images/decorated_cake_1781531975490.jpg';
import wedding_cake from './assets/images/wedding_cake_1781531933948.jpg';
import fine_sweets from './assets/images/fine_sweets_1781531946319.jpg';
import gourmet_tarts from './assets/images/gourmet_tarts_1781531959848.jpg';
import champagne_truffles from './assets/images/champagne_truffles_1781534958597.jpg';
import banoffee_pie from './assets/images/banoffee_pie_1781534540899.jpg';

export const CATEGORIES = [
  { id: 'todos', name: 'Todos os Mimos' },
  { id: 'bolos-decorados', name: 'Bolos Decorados' },
  { id: 'bolos-casamento', name: 'Bolos de Casamento' },
  { id: 'doces-finos', name: 'Doces Finos' },
  { id: 'tortas-sobremesas', name: 'Tortas & Sobremesas' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bolo Ninho com Morangos Premium',
    category: 'bolos-decorados',
    description: 'Camadas generosas de pão de ló super fofinho com recheio trufado de leite Ninho, cobertura aveludada de chantininho e morangos frescos selecionados do produtor local.',
    image: decorated_cake,
    tag: 'Mais Vendido',
    priceEstimate: 'Sob Consulta'
  },
  {
    id: '2',
    name: 'Bolo Splendid Wedding Classic',
    category: 'bolos-casamento',
    description: 'Três andares de sofisticação com texturas rendadas de glacê real, recheado com ganache de chocolate belga e compota artesanal de damascos, decorado com flores açucaradas esculpidas à mão.',
    image: wedding_cake,
    tag: 'Premium',
    priceEstimate: 'Projetos Exclusivos'
  },
  {
    id: '3',
    name: 'Cesta de Doces Finos Artísticos',
    category: 'doces-finos',
    description: 'Seleção impecável de bombons finos decorados com ouro comestível de 24k, trufas de avelã italiana, camafeus de nozes tradicionais e mini tortinhas de pistache.',
    image: fine_sweets,
    tag: 'Evento',
    priceEstimate: 'Sob Medida'
  },
  {
    id: '4',
    name: 'Torta de Morango Cremoso e Ganache',
    category: 'tortas-sobremesas',
    description: 'Massa sablée crocante amanteigada recheada com um sedoso creme de confeiteiro e morangos frescos meticulosamente arranjados e finalizados com geleia de brilho natural.',
    image: gourmet_tarts,
    tag: 'Artesanal',
    priceEstimate: 'Sob Consulta'
  },
  {
    id: '5',
    name: 'Bolo Red Velvet Supreme',
    category: 'bolos-decorados',
    description: 'Massa com toque aveludado de cacau, coloração rubi intensa e maravilhoso recheio cremoso à base de cream cheese premium e notas de baunilha de Madagascar.',
    image: decorated_cake,
    tag: 'Favorito',
    priceEstimate: 'Sob Consulta'
  },
  {
    id: '6',
    name: 'Bolo de Casamento Rústico Chic (Naked Cake)',
    category: 'bolos-casamento',
    description: 'A beleza crua e charmosa de camadas expostas, umedecidas com calda de baunilha, recheio generoso de doce de leite de panela e decorado com frutas silvestres e ramos de alecrim.',
    image: wedding_cake,
    tag: 'Luxo',
    priceEstimate: 'Projetos Exclusivos'
  },
  {
    id: '7',
    name: 'Trufas Belgas de Champagne & Framboesa',
    category: 'doces-finos',
    description: 'Combinação refinada de ganache de chocolate branco Callebaut com infusão de champagne rosé e geleia artesanal de framboesa, cobertos com pó de rubi.',
    image: champagne_truffles,
    tag: 'Novidade',
    priceEstimate: 'Sob Consulta'
  },
  {
    id: '8',
    name: 'Torta Banoffee Caramelo Toffee',
    category: 'tortas-sobremesas',
    description: 'Base de biscoitos amanteigados crocantes, doce de leite artesanal cozido lentamente, bananas frescas no ponto ideal, chantilly leve com toque de canela fresca.',
    image: banoffee_pie,
    tag: 'Irresistível',
    priceEstimate: 'Sob Consulta'
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: 'diff-1',
    title: 'Produção Artesanal',
    description: 'Cada bolo e doce é confeccionado em pequenos lotes com todo zelo técnico e dedicação artística.',
    iconName: 'Sparkles'
  },
  {
    id: 'diff-2',
    title: 'Ingredientes Premium',
    description: 'Trabalhamos exclusivamente com marcas consagradas, frutas frescas do dia e insumos importados.',
    iconName: 'Heart'
  },
  {
    id: 'diff-3',
    title: 'Entrega Segura',
    description: 'Logística cuidadosa para garantir que suas encomendas cheguem perfeitas e impecáveis à sua mesa.',
    iconName: 'Truck'
  },
  {
    id: 'diff-4',
    title: 'Design Exclusivo',
    description: 'Criações únicas e personalizadas para combinar perfeitamente com a estética do seu grande evento.',
    iconName: 'Palette'
  },
  {
    id: 'diff-5',
    title: 'Produtos Frescos',
    description: 'Sem conservantes. Tudo produzido sob encomenda para garantir o sabor fresco e molhadinho ideal.',
    iconName: 'Clock'
  },
  {
    id: 'diff-6',
    title: 'Qualidade Garantida',
    description: 'Receitas aperfeiçoadas ao longo de anos de experiência combinando texturas e sabores equilibrados.',
    iconName: 'Award'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Mariana Silveira',
    rating: 5,
    text: 'A Art Cakes fez o bolo do meu casamento e superou todas as expectativas! Os convidados elogiaram muito a massa super leve e o recheio de damasco. Atendimento impecável.',
    date: 'Há 2 semanas',
    platform: 'Google',
    avatarSeed: 'mariana'
  },
  {
    id: 'test-2',
    name: 'Rodrigo Prado',
    rating: 5,
    text: 'Maravilhosa experiência! Comprei uma torta de morango pro aniversário da minha mãe e virou a sensação da família. O capricho na embalagem e na apresentação é de outro nível!',
    date: 'Há 1 mês',
    platform: 'Google',
    avatarSeed: 'rodrigo'
  },
  {
    id: 'test-3',
    name: 'Ana Júlia Camargo',
    rating: 5,
    text: 'Os docinhos finos de pistache e as trufas de champanhe são divinos. Comprei para um evento corporativo e todo mundo amou. O atendimento pelo WhatsApp foi super ágil também.',
    date: 'Há 3 dias',
    platform: 'Google',
    avatarSeed: 'anajulia'
  },
  {
    id: 'test-4',
    name: 'Clara Albuquerque',
    rating: 5,
    text: 'Melhor doceria de Itapetininga, sem dúvidas! Os detalhes artísticos nos bolos personalizados são obras de arte, dá até dó de cortar! Fora que o sabor é incrivelmente equilibrado.',
    date: 'Há 2 meses',
    platform: 'Google',
    avatarSeed: 'clara'
  }
];
