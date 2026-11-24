// src/data/gallery.ts
// Inventário tipado de imagens reais da ACEFF Futsal gerado a partir da auditoria oficial.

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  alt: string;
  category:
    'Campeonatos' | 'Jogos' | 'Comemorações' | 'Institucional' | 'Atletas';
  src: string;
  thumbnail: string;
  width: number;
  height: number;
  featured: boolean;
  tags: string[];
}

export const GALLERY_CATEGORIES = [
  'Todos',
  'Campeonatos',
  'Jogos',
  'Comemorações',
  'Institucional',
  'Atletas'
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const galleryItems: GalleryItem[] = [
  {
    id: 'atleta-com-bola',
    title: 'Domínio e Habilidade Técnica',
    description:
      'Atleta em condução de bola demonstrando fundamentos do futsal.',
    alt: 'Atleta mirim da ACEFF conduzindo a bola em velocidade na quadra',
    category: 'Jogos',
    src: '/images/athletes/atleta-conducao-bola.webp',
    thumbnail: '/images/thumbnails/atleta-conducao-bola-thumb.webp',
    width: 2774,
    height: 2774,
    featured: true,
    tags: ['fundamentos', 'conducao', 'habilidade']
  },
  {
    id: 'atleta-destaque-1',
    title: 'Jovem Atleta em Foco',
    description: 'Dedicação, foco e orgulho em vestir a camisa da ACEFF.',
    alt: 'Jovem atleta da ACEFF posando uniformizado na quadra',
    category: 'Atletas',
    src: '/images/athletes/atleta-destaque-1.webp',
    thumbnail: '/images/thumbnails/atleta-destaque-1-thumb.webp',
    width: 4096,
    height: 4096,
    featured: true,
    tags: ['atleta', 'destaque', 'foco']
  },
  {
    id: 'atleta-destaque-2',
    title: 'Atleta em Destaque',
    description:
      'Formação esportiva promovendo autoconfiança e companheirismo.',
    alt: 'Atleta da ACEFF em momento de concentração e preparação',
    category: 'Atletas',
    src: '/images/athletes/atleta-destaque-2.webp',
    thumbnail: '/images/thumbnails/atleta-destaque-2-thumb.webp',
    width: 960,
    height: 960,
    featured: false,
    tags: ['atleta', 'preparacao']
  },
  {
    id: 'campeao-acefut',
    title: 'Equipe Campeã ACEFF Futsal',
    description:
      'Elenco reunido celebrando a conquista de campeonato regional de futsal.',
    alt: 'Equipe da ACEFF Futsal comemorando título com troféu na quadra',
    category: 'Campeonatos',
    src: '/images/hero/hero-champion.webp',
    thumbnail: '/images/thumbnails/hero-champion-thumb.webp',
    width: 1170,
    height: 780,
    featured: true,
    tags: ['campeonato', 'equipe', 'trofeu', 'conquista']
  },
  {
    id: 'campeao-acefut-2',
    title: 'Celebração do Título',
    description:
      'Atletas e comissão técnica erguendo o troféu em momento de celebração.',
    alt: 'Atletas da ACEFF Futsal comemorando com o troféu de campeão',
    category: 'Campeonatos',
    src: '/images/championships/conquista-trofeu.webp',
    thumbnail: '/images/thumbnails/conquista-trofeu-thumb.webp',
    width: 1170,
    height: 780,
    featured: true,
    tags: ['trofeu', 'futsal', 'campeonato']
  },
  {
    id: 'comemoracao-atleta',
    title: 'A Vibração da Vitória',
    description:
      'Vibração e alegria de atleta após lance decisivo em partida oficial.',
    alt: 'Atleta da ACEFF vibrando em comemoração durante jogo de futsal',
    category: 'Comemorações',
    src: '/images/celebrations/comemoracao-gol.webp',
    thumbnail: '/images/thumbnails/comemoracao-gol-thumb.webp',
    width: 2688,
    height: 2688,
    featured: true,
    tags: ['gol', 'emocao', 'jogo']
  },
  {
    id: 'familia-aceffut',
    title: 'Família ACEFF e Comunidade',
    description:
      'Integração entre atletas, pais, responsáveis e comissão técnica.',
    alt: 'Comunidade, familiares e atletas reunidos no ginásio esportivo',
    category: 'Institucional',
    src: '/images/institutional/familia-aceffut.webp',
    thumbnail: '/images/thumbnails/familia-aceffut-thumb.webp',
    width: 1170,
    height: 780,
    featured: true,
    tags: ['familia', 'comunidade', 'uniao']
  },
  {
    id: 'formaçaõ-time',
    title: 'Formação em Quadra',
    description:
      'Equipe alinhada em quadra pronta para início da partida oficial.',
    alt: 'Atletas da ACEFF perfilados na quadra antes do apito inicial',
    category: 'Jogos',
    src: '/images/matches/formacao-time-quadra.webp',
    thumbnail: '/images/thumbnails/formacao-time-quadra-thumb.webp',
    width: 1080,
    height: 1350,
    featured: true,
    tags: ['jogos', 'formacao', 'tatica']
  },
  {
    id: 'idealizadores-aceffutsal',
    title: 'Idealizadores e Liderança',
    description:
      'Fundadores e coordenadores comprometidos com o futuro do futsal de Toledo.',
    alt: 'Idealizadores da ACEFF Futsal em momento institucional',
    category: 'Institucional',
    src: '/images/institutional/idealizadores.webp',
    thumbnail: '/images/thumbnails/idealizadores-thumb.webp',
    width: 1080,
    height: 1363,
    featured: true,
    tags: ['fundadores', 'lideranca', 'institucional']
  },
  {
    id: 'quadra-tecnico',
    title: 'Treinamento e Disciplina em Quadra',
    description:
      'Atividades práticas e orientação tática no ginásio de treinamento.',
    alt: 'Comissão técnica e atletas em atividade tática no ginásio de futsal',
    category: 'Institucional',
    src: '/images/institutional/treino-quadra.webp',
    thumbnail: '/images/thumbnails/treino-quadra-thumb.webp',
    width: 2560,
    height: 2560,
    featured: true,
    tags: ['treino', 'disciplina', 'quadra']
  },
  {
    id: 'treinador-time',
    title: 'Orientação e Formação Técnica',
    description:
      'Treinador instruindo e apoiando os jovens atletas durante a partida.',
    alt: 'Treinador da ACEFF orientando atletas no banco e beira de quadra',
    category: 'Institucional',
    src: '/images/institutional/treinador-orientacao.webp',
    thumbnail: '/images/thumbnails/treinador-orientacao-thumb.webp',
    width: 1080,
    height: 1350,
    featured: true,
    tags: ['treinador', 'formacao', 'metodologia']
  },
  {
    id: 'volta-olimpica',
    title: 'Volta Olímpica e Comemoração',
    description: 'Equipe celebrando a vitória com a torcida e familiares.',
    alt: 'Equipe da ACEFF dando volta olímpica com o troféu',
    category: 'Campeonatos',
    src: '/images/championships/volta-olimpica.webp',
    thumbnail: '/images/thumbnails/volta-olimpica-thumb.webp',
    width: 1170,
    height: 780,
    featured: true,
    tags: ['campeonato', 'vitoria', 'torcida']
  }
];
