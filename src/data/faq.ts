import { sportCategories } from './categories';
import { locationPoints } from './location';
import { polesLink, type NavigationLink } from '../app/site-navigation';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  link?: NavigationLink;
  category: 'Matrículas' | 'Treinos' | 'Competições' | 'Institucional';
}

export const faqItems: FAQItem[] = [
  {
    id: 'como-conhecer',
    question: 'Como faço para conhecer a escolinha da Aceffut?',
    answer:
      'Envie uma mensagem direta para @aceffutfutsal no Instagram com a idade do atleta. A Aceffut orienta sobre a turma e informa se há aula experimental disponível.',
    category: 'Matrículas'
  },
  {
    id: 'onde-ocorrem-treinos',
    question: 'Onde acontecem os treinos?',
    answer: `A Aceffut tem dois polos em Toledo (PR): ${locationPoints
      .map(({ title }) => title)
      .join(' e ')}. Confirme o local da sua turma pelo Instagram.`,
    link: polesLink,
    category: 'Treinos'
  },
  {
    id: 'faixa-etaria',
    question: 'A partir de qual idade é possível matricular?',
    answer: `A formação atende atletas de 5 a 17 anos, em ${sportCategories.length} categorias do Sub-07 ao Sub-17. A Aceffut orienta sobre a categoria e confirma a disponibilidade de turma pelo Instagram.`,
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
      'Consulte horários, valores e vagas por mensagem direta no Instagram @aceffutfutsal. Informe a idade do atleta ou a categoria de interesse para a Aceffut orientar sobre a turma.',
    category: 'Matrículas'
  }
];
