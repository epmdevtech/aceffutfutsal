export type SocialProgram = {
  path: string;
  title: string;
  description: string;
  linkLabel: string;
  notice: string;
  programTitle: string;
  introduction: string;
  publication: 'review' | 'published';
  records: readonly {
    period: { dateTime: string; label: string };
    description: string;
    source: { href: string; label: string };
  }[];
};

const socialProgram: SocialProgram = {
  path: '/projetos-sociais',
  title: 'Projetos sociais',
  description:
    'Registros históricos do futsal no contraturno escolar em Toledo, em 2023 e 2024.',
  linkLabel: 'Conheça os projetos sociais',
  notice: 'Registro histórico em revisão',
  programTitle: 'Futsal no contraturno escolar',
  introduction:
    'Registros do projeto de futsal da Aceffut em Toledo, em 2023 e 2024.',
  publication: 'review',
  records: [
    {
      period: { dateTime: '2023-08', label: 'Agosto de 2023' },
      description:
        'A Prati-Donaduzzi divulgou o lançamento do projeto de futsal no contraturno escolar em agosto. Em outubro, a Aceffut relatou à Gazeta de Toledo que oferecia atividades gratuitas no Jardim Europa e no Jardim Coopagro.',
      source: {
        href: 'https://gazetadetoledo.com.br/aceffut-aer-sadia-helte-participa-de-competicao-em-curitiba/',
        label: 'Relato da Aceffut à Gazeta de Toledo'
      }
    },
    {
      period: { dateTime: '2024-06', label: 'Junho de 2024' },
      description:
        'A Prati-Donaduzzi informou que o projeto atendia meninos de 7 a 15 anos e registrava mais de 150 inscritos nos ginásios do Jardim Europa e do Jardim Coopagro.',
      source: {
        href: 'https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar',
        label: 'Registro de junho de 2024 da Prati-Donaduzzi'
      }
    }
  ]
};

export function getSocialProgram(includeReview: boolean) {
  return includeReview || socialProgram.publication === 'published'
    ? socialProgram
    : null;
}
