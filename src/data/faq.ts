// src/data/faq.ts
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
      'Você pode entrar em contato diretamente pelo nosso canal de atendimento no WhatsApp ou preencher o formulário nesta página. Nossa coordenação agendará uma aula experimental para que a criança conheça a turma e a comissão técnica.',
    category: 'Matrículas'
  },
  {
    id: 'onde-ocorrem-treinos',
    question: 'Onde ficam os ginásios de treinamento?',
    answer:
      'Nossas atividades principais acontecem no Jardim Panorama em Toledo – PR (Av. Egydio Gerônymo Munaretto, 4000). As informações detalhadas de quadra e pontos de apoio são passadas no momento da inscrição.',
    category: 'Treinos'
  },
  {
    id: 'faixa-etaria',
    question: 'A partir de qual idade é possível matricular?',
    answer:
      'Atendemos da iniciação esportiva (a partir dos 5 anos na categoria Sub-07) até o rendimento juvenil (categoria Sub-17).',
    category: 'Matrículas'
  },
  {
    id: 'competicoes-participacao',
    question: 'Todos os alunos participam de competições e campeonatos?',
    answer:
      'A ACEFF incentiva a participação de todos os alunos em festivais, jogos amistosos e torneios internos. As equipes de rendimento que disputam competições oficiais regionais e estaduais são escaladas com base em critérios técnicos, assiduidade e disciplina nos treinos.',
    category: 'Competições'
  },
  {
    id: 'uniforme-materiais',
    question: 'É necessário uniforme próprio para iniciar?',
    answer:
      'Para a aula experimental, basta comparecer com roupa esportiva adequada (shorts, camiseta e tênis de futsal sem travas). Após a confirmação da matrícula, o uniforme oficial de treino da ACEFF é adquirido diretamente com a coordenação.',
    category: 'Treinos'
  },
  {
    id: 'valores-mensalidades',
    question: 'Quais são os valores das mensalidades e horários?',
    answer:
      'Como os horários variam por categoria e turma (manhã/tarde/noite), consulte diretamente nossa coordenação via WhatsApp para receber a grade atualizada de turmas com vagas abertas.',
    category: 'Matrículas'
  }
];
