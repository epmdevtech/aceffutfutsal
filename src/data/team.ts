export type TeamProfile = {
  id: string;
  name: string;
  role: string;
  kind: 'official' | 'demonstrative';
  portrait: { src: string; source: string; terms: string; usage: string };
  education?: string;
  specializations?: readonly string[];
  cref?: string;
  experience?: string;
  categories?: readonly string[];
  venue?: string;
  bio: string;
};

export type TeamPresentation = {
  profiles: readonly TeamProfile[];
  demonstration?: { notice: string; listLabel: string };
};

const officialTeam: TeamProfile[] = [];

const examples = [
  [
    'Helena Vale',
    'Treinadora de iniciação',
    'Propõe jogos curtos para apresentar os fundamentos e estimular a confiança com a bola.'
  ],
  [
    'Rafael Monteiro',
    'Treinador de formação',
    'Trabalha passe, domínio e finalização em situações que se repetem durante o jogo.'
  ],
  [
    'Mariana Avelar',
    'Treinadora de base',
    'Organiza atividades em pequenos grupos para desenvolver leitura de jogo e cooperação.'
  ],
  [
    'Daniel Siqueira',
    'Treinador de goleiros',
    'Planeja exercícios de posicionamento, reposição e tomada de decisão na defesa.'
  ],
  [
    'Teresa Moreira',
    'Preparadora física',
    'Propõe atividades de coordenação, equilíbrio e agilidade adequadas a cada etapa.'
  ],
  [
    'André Tavares',
    'Treinador de futsal',
    'Trabalha a transição entre ataque e defesa com exercícios próximos da rotina de quadra.'
  ],
  [
    'Camila Nogueira',
    'Treinadora de formação',
    'Conduz treinos de ocupação de espaços, comunicação e apoio entre colegas.'
  ],
  [
    'Eduardo Marins',
    'Coordenação técnica',
    'Organiza o planejamento dos treinos e acompanha a progressão entre as etapas.'
  ],
  [
    'Júlia Reis',
    'Treinadora de iniciação',
    'Usa exercícios com bola para estimular a participação e a autonomia dos atletas.'
  ],
  [
    'Leandro Campos',
    'Treinador de base',
    'Trabalha situações de competição e orienta a equipe na revisão das jogadas.'
  ]
] as const;

const demoTeam: TeamProfile[] = examples.map(([name, role, bio], index) => {
  const id = String(index + 1).padStart(2, '0');
  return {
    id,
    name,
    role,
    kind: 'demonstrative',
    bio,
    portrait: {
      src: `/images/team-demo/${id}.webp`,
      source: 'Retrato fictício gerado com OpenAI ImageGen para este projeto',
      terms: 'https://openai.com/policies/terms-of-use/',
      usage: 'Apresentação institucional demonstrativa da Aceffut'
    }
  };
});

export function getTeamPresentation(
  includeDemonstrative: boolean
): TeamPresentation {
  if (!includeDemonstrative || officialTeam.length > 0) {
    return { profiles: officialTeam };
  }

  return {
    profiles: demoTeam,
    demonstration: {
      notice:
        'Conteúdo demonstrativo para apresentação institucional. Os perfis e retratos são fictícios e não representam a equipe oficial da Aceffut.',
      listLabel: 'Perfis demonstrativos'
    }
  };
}
