import type { Goal, Task } from '../types';
export function progress(goal: Goal, tasks: Task[]): number {
  if (goal.model === 'quantity')
    return Math.min(
      100,
      Math.max(
        0,
        ((goal.current - goal.initial) / (goal.target - goal.initial)) * 100,
      ),
    );
  const linked = tasks.filter((task) => task.goalId === goal.id);
  const total = linked.reduce((sum, task) => sum + task.weight, 0);
  return total
    ? (linked
        .filter((task) => task.done)
        .reduce((sum, task) => sum + task.weight, 0) /
        total) *
        100
    : 0;
}
export function localDate(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function weekDays(anchor: string): string[] {
  const date = new Date(`${anchor}T12:00:00`);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(date);
    day.setDate(day.getDate() + i);
    return localDate(day);
  });
}
export function isOverdue(goal: Goal, tasks: Task[], today: string): boolean {
  return goal.deadline < today && progress(goal, tasks) < 100;
}
