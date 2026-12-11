import type { Category, Goal, Task } from '../types';
import { progress } from './progress';
import { completionEvolution } from './evolution';
export const featherColors = [
  { name: 'Dourada', value: '#ffc21c' },
  { name: 'Caramelo', value: '#d87516' },
  { name: 'Rosa', value: '#ec3e91' },
  { name: 'Violeta', value: '#8047dd' },
  { name: 'Azul', value: '#168ae6' },
  { name: 'Esmeralda', value: '#13ad6a' },
  { name: 'Grafite', value: '#34435b' },
  { name: 'Branca', value: '#fff7e6' },
];
export function categoryFlock(
  categories: Category[],
  goals: Goal[],
  tasks: Task[],
) {
  return categories.map((category, i) => {
    const linked = goals.filter((goal) => goal.categoryId === category.id);
    const completed = linked.filter(
      (goal) => progress(goal, tasks) >= 100,
    ).length;
    return {
      ...category,
      feathers:
        category.chickenColor ?? featherColors[i % featherColors.length].value,
      total: linked.length,
      completed,
      ...completionEvolution(completed, linked.length),
    };
  });
}
export type FlockBird = ReturnType<typeof categoryFlock>[number];
