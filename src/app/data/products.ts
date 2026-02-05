export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  description: string;
  benefits: string[];
  ingredients: string;
  howToUse: string;
  category: 'skincare' | 'haircare' | 'bodycare';
  skinTypes: string[];
  problems: string[];
  image: string;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isLimited?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Iluminador Natural de Baobá',
    tagline: 'Revele o brilho da sua pele Africana',
    price: 1250,
    originalPrice: 1650,
    description: 'Sérum iluminador enriquecido com óleo de baobá puro, especialmente formulado para realçar o brilho natural da pele Moçambicana.',
    benefits: [
      'Ilumina e uniformiza o tom da pele',
      'Hidratação profunda por 24 horas',
      'Reduz manchas e marcas',
      'Testado em peles Africanas',
      'Ingredientes 100% naturais'
    ],
    ingredients: 'Óleo de Baobá, Manteiga de Karité, Vitamina C, Ácido Hialurónico, Extrato de Moringa',
    howToUse: 'Aplique 2-3 gotas no rosto limpo, massageando suavemente. Use de manhã e à noite antes do hidratante.',
    category: 'skincare',
    skinTypes: ['Normal', 'Seca', 'Mista'],
    problems: ['Manchas', 'Pele sem brilho', 'Desidratação'],
    image: 'african woman glowing skin serum',
    rating: 4.8,
    reviewCount: 324,
    isBestSeller: true,
    isLimited: true
  },
  {
    id: '2',
    name: 'Creme Facial Karité & Moringa',
    tagline: 'Hidratação que a sua pele merece',
    price: 950,
    description: 'Hidratante facial rico em manteiga de karité e extrato de moringa, perfeito para o clima Moçambicano.',
    benefits: [
      'Hidratação intensa e duradoura',
      'Protege contra o sol e poluição',
      'Textura leve e não gordurosa',
      'Adequado para pele tropical'
    ],
    ingredients: 'Manteiga de Karité, Extrato de Moringa, Aloe Vera, Vitamina E',
    howToUse: 'Aplique generosamente no rosto e pescoço limpos, de manhã e à noite.',
    category: 'skincare',
    skinTypes: ['Seca', 'Normal', 'Sensível'],
    problems: ['Ressecamento', 'Sensibilidade', 'Linhas finas'],
    image: 'african woman applying face cream',
    rating: 4.7,
    reviewCount: 256,
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Óleo Capilar de Marula',
    tagline: 'Para cabelos fortes e brilhantes',
    price: 850,
    originalPrice: 1100,
    description: 'Óleo capilar nutritivo com marula e coco, especialmente desenvolvido para cabelos crespos e cacheados.',
    benefits: [
      'Nutre e fortalece os fios',
      'Reduz o frizz e quebra',
      'Promove crescimento saudável',
      'Brilho natural e duradouro'
    ],
    ingredients: 'Óleo de Marula, Óleo de Coco, Óleo de Jojoba, Vitamina E',
    howToUse: 'Aplique uma pequena quantidade nas pontas e comprimento do cabelo úmido ou seco.',
    category: 'haircare',
    skinTypes: ['Todos os tipos'],
    problems: ['Cabelo seco', 'Quebra', 'Frizz'],
    image: 'african woman curly hair oil',
    rating: 4.9,
    reviewCount: 412,
    isBestSeller: true
  },
  {
    id: '4',
    name: 'Sabonete Esfoliante de Café',
    tagline: 'Renove sua pele naturalmente',
    price: 450,
    description: 'Sabonete artesanal com café moçambicano e mel, para uma pele renovada e macia.',
    benefits: [
      'Esfolia suavemente',
      'Remove células mortas',
      'Estimula circulação',
      'Aroma natural revigorante'
    ],
    ingredients: 'Café Moçambicano, Mel Orgânico, Óleo de Coco, Manteiga de Karité',
    howToUse: 'Use durante o banho, massageando suavemente em movimentos circulares.',
    category: 'bodycare',
    skinTypes: ['Todos os tipos'],
    problems: ['Pele áspera', 'Células mortas', 'Falta de brilho'],
    image: 'coffee soap natural skincare',
    rating: 4.6,
    reviewCount: 189
  },
  {
    id: '5',
    name: 'Máscara Facial de Argila',
    tagline: 'Purifique e revitalize',
    price: 750,
    description: 'Máscara purificante com argila africana e carvão ativado para pele oleosa e mista.',
    benefits: [
      'Limpa profundamente os poros',
      'Controla oleosidade',
      'Previne acne e cravos',
      'Deixa a pele fresca e mate'
    ],
    ingredients: 'Argila Africana, Carvão Ativado, Chá Verde, Aloe Vera',
    howToUse: 'Aplique uma camada uniforme no rosto limpo, deixe agir 15 min, enxágue com água morna. Use 2x por semana.',
    category: 'skincare',
    skinTypes: ['Oleosa', 'Mista', 'Acneica'],
    problems: ['Oleosidade', 'Poros dilatados', 'Acne'],
    image: 'african woman clay mask spa',
    rating: 4.7,
    reviewCount: 298
  },
  {
    id: '6',
    name: 'Loção Corporal Coconut & Shea',
    tagline: 'Hidratação tropical para todo o corpo',
    price: 680,
    description: 'Loção corporal cremosa com coco e karité, absorção rápida e fragrância delicada.',
    benefits: [
      'Hidrata por 48 horas',
      'Absorção rápida',
      'Pele macia e perfumada',
      'Ingredientes naturais'
    ],
    ingredients: 'Óleo de Coco, Manteiga de Karité, Aloe Vera, Vitamina E',
    howToUse: 'Aplique generosamente no corpo após o banho, massageando até completa absorção.',
    category: 'bodycare',
    skinTypes: ['Todos os tipos'],
    problems: ['Pele seca', 'Ressecamento', 'Aspereza'],
    image: 'african woman body lotion moisturizer',
    rating: 4.8,
    reviewCount: 367,
    isBestSeller: true
  }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    author: 'Amina Silva',
    location: 'Maputo',
    rating: 5,
    comment: 'Produto maravilhoso! Minha pele nunca esteve tão radiante. Recomendo a todas as mulheres moçambicanas!',
    date: '2026-01-15',
    verified: true
  },
  {
    id: 'r2',
    productId: '1',
    author: 'Carolina Langa',
    location: 'Beira',
    rating: 5,
    comment: 'Finalmente um produto feito para nós! Minhas manchas reduziram muito em apenas 3 semanas.',
    date: '2026-01-10',
    verified: true
  },
  {
    id: 'r3',
    productId: '2',
    author: 'Rosa Cossa',
    location: 'Nampula',
    rating: 5,
    comment: 'Hidratante perfeito para o nosso clima. Não fica pesado e protege a pele o dia todo.',
    date: '2026-01-20',
    verified: true
  },
  {
    id: 'r4',
    productId: '3',
    author: 'Beatriz Nhantumbo',
    location: 'Matola',
    rating: 5,
    comment: 'Meu cabelo cresceu muito e está muito mais forte! Produto de qualidade.',
    date: '2026-01-18',
    verified: true
  }
];
