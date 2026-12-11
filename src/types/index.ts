export type Category = {
  id: string;
  name: string;
  color: string;
  chickenColor?: string;
};
export type Goal = {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  year: number;
  deadline: string;
  priority: 'Alta' | 'Média' | 'Baixa';
  model: 'tasks' | 'quantity';
  initial: number;
  current: number;
  target: number;
  unit: string;
  indicator: string;
  createdAt: string;
  updatedAt: string;
};
export type Task = {
  id: string;
  title: string;
  goalId: string;
  date: string;
  weight: number;
  done: boolean;
  createdAt: string;
  updatedAt: string;
};
export type ProgressEntry = {
  id: string;
  goalId: string;
  date: string;
  progress: number;
  note: string;
};
export type LifeData = {
  version: 1;
  categories: Category[];
  goals: Goal[];
  tasks: Task[];
  history: ProgressEntry[];
};
