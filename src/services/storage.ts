import type { LifeData } from '../types';
const KEY = 'life-dashboard:v1';
export function validateData(value: unknown): LifeData {
  const fail = (): never => {
    throw new Error(
      'Backup inválido. Confira o formato e os vínculos dos registros.',
    );
  };
  if (!value || typeof value !== 'object') return fail();
  const d = value as LifeData;
  if (
    d.version !== 1 ||
    ![d.categories, d.goals, d.tasks, d.history].every(Array.isArray)
  )
    return fail();
  const str = (s: unknown): s is string => typeof s === 'string';
  const num = (n: unknown) => typeof n === 'number' && Number.isFinite(n);
  const date = (s: unknown) =>
    str(s) &&
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    !isNaN(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s;
  const stamp = (s: unknown) => str(s) && !isNaN(Date.parse(s));
  for (const list of [d.categories, d.goals, d.tasks, d.history])
    if (
      list.some((x) => !x || !str(x.id) || !x.id) ||
      new Set(list.map((x) => x.id)).size !== list.length
    )
      return fail();
  if (
    d.categories.some(
      (c) =>
        !str(c.name) ||
        !c.name.trim() ||
        !/^#[0-9a-f]{6}$/i.test(c.color) ||
        (c.chickenColor !== undefined &&
          (!str(c.chickenColor) || !/^#[0-9a-f]{6}$/i.test(c.chickenColor))),
    )
  )
    return fail();
  if (
    d.goals.some(
      (g) =>
        !str(g.title) ||
        !g.title.trim() ||
        !str(g.description) ||
        !str(g.indicator) ||
        !str(g.unit) ||
        !d.categories.some((c) => c.id === g.categoryId) ||
        !Number.isInteger(g.year) ||
        g.year < 2000 ||
        g.year > 2100 ||
        !date(g.deadline) ||
        Number(g.deadline.slice(0, 4)) !== g.year ||
        !['Alta', 'Média', 'Baixa'].includes(g.priority) ||
        !['tasks', 'quantity'].includes(g.model) ||
        ![g.initial, g.current, g.target].every(num) ||
        (g.model === 'quantity' && g.target <= g.initial) ||
        !stamp(g.createdAt) ||
        !stamp(g.updatedAt),
    )
  )
    return fail();
  if (
    d.tasks.some(
      (t) =>
        !str(t.title) ||
        !t.title.trim() ||
        !date(t.date) ||
        !d.goals.some(
          (g) => g.id === t.goalId && g.year === Number(t.date.slice(0, 4)),
        ) ||
        !num(t.weight) ||
        t.weight <= 0 ||
        typeof t.done !== 'boolean' ||
        !stamp(t.createdAt) ||
        !stamp(t.updatedAt),
    )
  )
    return fail();
  if (
    d.history.some(
      (h) =>
        !d.goals.some((g) => g.id === h.goalId) ||
        !stamp(h.date) ||
        !num(h.progress) ||
        h.progress < 0 ||
        h.progress > 100 ||
        !str(h.note),
    )
  )
    return fail();
  return d;
}
export const storage = {
  load(): LifeData | null {
    const raw = localStorage.getItem(KEY);
    return raw ? validateData(JSON.parse(raw)) : null;
  },
  save(data: LifeData) {
    localStorage.setItem(KEY, JSON.stringify(validateData(data)));
  },
};
