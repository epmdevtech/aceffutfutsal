// src/data/sponsors.ts
// Estrutura de patrocinadores e apoiadores institucionais identificados nos canais da ACEFF.
// Aviso: Estrutura preparada para receber logotipos e vínculos contratuais após confirmação oficial.

export interface Sponsor {
  id: string;
  name: string;
  handle: string;
  role:
    | 'Patrocinador Master'
    | 'Apoiador Oficial'
    | 'Parceiro Esportivo'
    | 'Apoio Institucional';
  category:
    | 'Cooperativa & Finanças'
    | 'Energia & Tecnologia'
    | 'Comércio & Serviços'
    | 'Agropecuária'
    | 'Público';
  instagramUrl?: string;
  isConfirmed: boolean;
  statusNote: string;
}

export const sponsors: Sponsor[] = [
  {
    id: 'sicredi-progresso',
    name: 'Sicredi Progresso',
    handle: '@sicrediprogresso',
    role: 'Patrocinador Master',
    category: 'Cooperativa & Finanças',
    instagramUrl: 'https://www.instagram.com/sicrediprogresso/',
    isConfirmed: false,
    statusNote: 'Referência institucional presente nos uniformes'
  },
  {
    id: 'vertis-synergy',
    name: 'Vertys Solar Group',
    handle: '@vertisynergygroup',
    role: 'Patrocinador Master',
    category: 'Energia & Tecnologia',
    instagramUrl: 'https://www.instagram.com/vertisynergygroup/',
    isConfirmed: false,
    statusNote: 'Referência institucional presente nos uniformes'
  },
  {
    id: 'primato',
    name: 'Primato Cooperativa Agroindustrial',
    handle: '@primatocooperativa',
    role: 'Patrocinador Master',
    category: 'Agropecuária',
    instagramUrl: 'https://www.instagram.com/primatocooperativa/',
    isConfirmed: false,
    statusNote: 'Referência institucional presente nos uniformes'
  },
  {
    id: 'smel-toledo',
    name: 'SMEL Toledo (Secretaria Municipal de Esportes e Lazer)',
    handle: '@smeltoledo',
    role: 'Apoio Institucional',
    category: 'Público',
    isConfirmed: false,
    statusNote: 'Apoio ao fomento do desporto e categorias de base'
  },
  {
    id: 'f-panorama-toledo',
    name: 'Farmácia Panorama Toledo',
    handle: '@fpanoramatoledo',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/fpanoramatoledo/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'mottin-materiais',
    name: 'Mottin Materiais Elétricos',
    handle: '@mottinmateriaiseletricos',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/mottinmateriaiseletricos/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'gafuri-construcao',
    name: 'Gafuri Materiais de Construção',
    handle: '@gafurimateriaisdeconstrucao',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/gafurimateriaisdeconstrucao/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'meio-este-insumos',
    name: 'Meio Este Insumos Agrícolas',
    handle: '@meioesteinsumosagricolas',
    role: 'Apoiador Oficial',
    category: 'Agropecuária',
    instagramUrl: 'https://www.instagram.com/meioesteinsumosagricolas/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'omegasat',
    name: 'Omegasat Tecnologia e Segurança',
    handle: '@omegasatoficial',
    role: 'Apoiador Oficial',
    category: 'Energia & Tecnologia',
    instagramUrl: 'https://www.instagram.com/omegasatoficial/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'guidi-agropecuaria',
    name: 'Guidi Agropecuária',
    handle: '@guidiagropecuaria',
    role: 'Apoiador Oficial',
    category: 'Agropecuária',
    instagramUrl: 'https://www.instagram.com/guidiagropecuaria/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'gol-design',
    name: 'Gol Design Comunicação',
    handle: '@goldesigncomunicacao',
    role: 'Parceiro Esportivo',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/goldesigncomunicacao/',
    isConfirmed: false,
    statusNote: 'Comunicação visual esportiva'
  },
  {
    id: 'jozinho-lopasso',
    name: 'Jozinho Lopasso',
    handle: '@jozinholopasso',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/jozinholopasso/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'mao-de-concha',
    name: 'Mão de Concha',
    handle: '@maodeconcha',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/maodeconcha/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  },
  {
    id: 'dalton-scherer',
    name: 'Dalton Scherer',
    handle: '@dalton.scherer',
    role: 'Apoiador Oficial',
    category: 'Comércio & Serviços',
    instagramUrl: 'https://www.instagram.com/dalton.scherer/',
    isConfirmed: false,
    statusNote: 'Identificado em divulgações esportivas'
  }
];
