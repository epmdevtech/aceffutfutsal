const trajectoryDemo = {
  path: '/atletas-revelados',
  title: 'Trajetórias esportivas',
  description: 'Exemplo das etapas de uma trajetória na formação esportiva.',
  linkLabel: 'Conheça as trajetórias esportivas',
  notice: 'Exemplo fictício para apresentação',
  exampleTitle: 'Trajetória ilustrativa',
  stages: [
    {
      title: 'Formação de base',
      description:
        'Aprendizagem dos fundamentos e participação em treinos coletivos.'
    },
    {
      title: 'Nova etapa competitiva',
      description:
        'Entrada em uma nova categoria para desenvolver a experiência em competições.'
    }
  ]
};

export type TrajectoryDemo = typeof trajectoryDemo;

export function getTrajectoryDemo(includeDemo: boolean) {
  return includeDemo ? trajectoryDemo : null;
}
