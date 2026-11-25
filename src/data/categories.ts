import type { GalleryItem } from '../content/schemas/gallery';

// Categorias de formação esportiva da ACEFF Futsal.
// Nota: Dias, horários específicos e vagas devem ser confirmados com a coordenação via WhatsApp.

export interface SportCategory {
  id: string;
  name: string;
  range: string;
  focus: string;
  description: string;
  highlights: string[];
  phase: 'initiation' | 'development' | 'performance';
  photoId: string;
  photoPosition: string;
  photoApproved?: true;
}

export type FormationPhoto = Pick<
  GalleryItem,
  | 'id'
  | 'alt'
  | 'thumbnail'
  | 'thumbnailSmall'
  | 'thumbnailWidth'
  | 'width'
  | 'height'
>;

export interface FormationMedia {
  photos: FormationPhoto[];
  demo: boolean;
}

export const formationPhases = [
  { id: 'initiation', name: 'Iniciação', range: '5 a 9 anos' },
  { id: 'development', name: 'Desenvolvimento', range: '10 a 13 anos' },
  { id: 'performance', name: 'Rendimento', range: '14 a 17 anos' }
] as const;

export function categoryOption(category: SportCategory) {
  return `${category.name} (${category.range})`;
}

export const sportCategories: SportCategory[] = [
  {
    id: 'sub-07',
    name: 'Sub-07',
    phase: 'initiation',
    photoId: 'atleta-com-bola',
    photoApproved: true,
    photoPosition: '50% 38%',
    range: '5 a 7 anos',
    focus: 'Iniciação Esportiva e Psicomotricidade',
    description:
      'Estímulo ao desenvolvimento motor, ludicidade, noções espaciais e os primeiros contatos orientados com a bola de futsal em ambiente seguro.',
    highlights: [
      'Coordenação motora global',
      'Socialização e espírito de equipe',
      'Atividades lúdicas com bola'
    ]
  },
  {
    id: 'sub-09',
    name: 'Sub-09',
    phase: 'initiation',
    photoId: 'atleta-destaque-2',
    photoApproved: true,
    photoPosition: '51% 32%',
    range: '8 e 9 anos',
    focus: 'Fundamentos Básicos e Regras',
    description:
      'Aprimoramento do passe, recepção, condução e compreensão das primeiras regras e posicionamento tático dentro de quadra.',
    highlights: [
      'Fundamentos de passe e chute',
      'Disciplina e respeito aos colegas',
      'Jogos reduzidos formativos'
    ]
  },
  {
    id: 'sub-11',
    name: 'Sub-11',
    phase: 'development',
    photoId: 'quadra-tecnico',
    photoApproved: true,
    photoPosition: '54% 8%',
    range: '10 e 11 anos',
    focus: 'Desenvolvimento Técnico e Tático',
    description:
      'Transição para ritmo de jogo mais dinâmico, movimentação em bloco, marcação equilibrada e primeiras participações em festivais esportivos.',
    highlights: [
      'Noções táticas de marcação',
      'Agilidade e raciocínio rápido',
      'Competições formativas regionais'
    ]
  },
  {
    id: 'sub-13',
    name: 'Sub-13',
    phase: 'development',
    photoId: 'formaçaõ-time',
    photoApproved: true,
    photoPosition: '50% 56%',
    range: '12 e 13 anos',
    focus: 'Consolidação e Competições Regionais',
    description:
      'Aprofundamento tático, força e velocidade, preparação psicológica para torneios e desenvolvimento de liderança esportiva.',
    highlights: [
      'Sistemas de jogo (3x1, 4x0)',
      'Treinamento de goleiros específico',
      'Participação em campeonatos oficiais'
    ]
  },
  {
    id: 'sub-15',
    name: 'Sub-15',
    phase: 'performance',
    photoId: 'comemoracao-atleta',
    photoApproved: true,
    photoPosition: '50% 19%',
    range: '14 e 15 anos',
    focus: 'Rendimento e Alta Performance',
    description:
      'Treinamento com exigência técnica elevada, leitura de jogo apurada e foco em competições estaduais e torneios de destaque.',
    highlights: [
      'Condicionamento físico orientado',
      'Estratégia de bola parada',
      'Foco em rendimento esportivo'
    ]
  },
  {
    id: 'sub-17',
    name: 'Sub-17',
    phase: 'performance',
    photoId: 'atleta-destaque-1',
    photoApproved: true,
    photoPosition: '50% 36%',
    range: '16 e 17 anos',
    focus: 'Transição para Adulto e Competição',
    description:
      'Nível avançado de maturidade tática, intensidade de jogo e preparo físico para representar Toledo nas principais competições da modalidade.',
    highlights: [
      'Intensidade de alto nível',
      'Tomada de decisão sob pressão',
      'Projeção de atletas'
    ]
  }
];
