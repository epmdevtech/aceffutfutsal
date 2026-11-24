export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Matrículas' | 'Treinos' | 'Competições' | 'Institucional';
}

export const faqItems: FAQItem[] = [
  {
    id: 'como-conhecer',
    question: 'Como faço para conhecer a escolinha da ACEFF Futsal?',
    answer:
      'Use o canal indicado na seção de matrícula para conversar com a ACEFF e consultar a disponibilidade de aula experimental.',
    category: 'Matrículas'
  },
  {
    id: 'onde-ocorrem-treinos',
    question: 'Onde fica a ACEFF?',
    answer:
      'O endereço informado é Av. Egydio Gerônymo Munaretto, 4000, Jardim Panorama, Toledo (PR). Confirme com a coordenação o local da sua turma.',
    category: 'Treinos'
  },
  {
    id: 'faixa-etaria',
    question: 'A partir de qual idade é possível matricular?',
    answer:
      'Informe a idade do atleta à coordenação para confirmar quais turmas estão disponíveis.',
    category: 'Matrículas'
  },
  {
    id: 'competicoes-participacao',
    question: 'Todos os alunos participam de competições e campeonatos?',
    answer:
      'A participação depende da categoria e da programação. Consulte a coordenação sobre os eventos previstos para a turma.',
    category: 'Competições'
  },
  {
    id: 'uniforme-materiais',
    question: 'É necessário uniforme próprio para iniciar?',
    answer:
      'Confirme com a coordenação a roupa, o calçado e os materiais indicados antes de comparecer à aula experimental.',
    category: 'Treinos'
  },
  {
    id: 'valores-mensalidades',
    question: 'Quais são os valores das mensalidades e horários?',
    answer:
      'A coordenação informa os horários, valores e vagas de cada turma pelo canal de atendimento.',
    category: 'Matrículas'
  }
];
