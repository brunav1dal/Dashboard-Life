export const evolutionStages = [
  {
    name: 'Ovinho',
    minimum: 0,
    range: '0–24%',
    message: 'Tem coisa boa crescendo aqui.',
  },
  {
    name: 'Toc, toc!',
    minimum: 25,
    range: '25–49%',
    message: 'Alguém está querendo sair!',
  },
  {
    name: 'Olá, mundo!',
    minimum: 50,
    range: '50–74%',
    message: 'Olha quem acabou de chegar.',
  },
  {
    name: 'Pintinho',
    minimum: 75,
    range: '75–99%',
    message: 'Pequeno no tamanho. Grande nas conquistas.',
  },
  {
    name: 'Galinha!',
    minimum: 100,
    range: '100%',
    message: 'Có-có-conseguiu! Todas as metas concluídas.',
  },
] as const;

export function completionEvolution(completed: number, total: number) {
  const percent =
    total > 0 ? Math.min(100, Math.max(0, (completed / total) * 100)) : 0;
  const index = evolutionStages.findLastIndex(
    (stage) => percent >= stage.minimum,
  );
  return { percent, index, stage: evolutionStages[index] };
}
