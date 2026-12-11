import { test } from 'node:test';
import assert from 'node:assert/strict';
import { progress, weekDays, isOverdue } from '../src/lib/progress';
import { initialData } from '../src/lib/initial-data';
import { validateData } from '../src/services/storage';
import type { Goal, Task } from '../src/types';
const stamp = '2026-12-11T12:00:00.000Z';
const goal: Goal = {
  id: 'g',
  title: 'Reserva',
  description: '',
  indicator: 'Saldo',
  categoryId: 'finance',
  year: 2027,
  deadline: '2027-12-31',
  priority: 'Alta',
  model: 'quantity',
  initial: 0,
  current: 2000,
  target: 6000,
  unit: 'R$',
  createdAt: stamp,
  updatedAt: stamp,
};
const task: Task = {
  id: 't',
  title: 'Entrega',
  goalId: 'g',
  date: '2027-01-04',
  weight: 1,
  done: true,
  createdAt: stamp,
  updatedAt: stamp,
};
test('meta financeira não avança pela conclusão de tarefas', () => {
  assert.ok(Math.abs(progress(goal, [task]) - 100 / 3) < 1e-10);
  assert.equal(progress(goal, [task]), progress(goal, []));
});
test('considera valor inicial e limita progresso ao intervalo 0–100', () => {
  assert.equal(progress({ ...goal, initial: 1000, current: 3500 }, []), 50);
  assert.equal(progress({ ...goal, current: 9000 }, []), 100);
  assert.equal(progress({ ...goal, current: -1 }, []), 0);
});
test('entregas usam pesos e ignoram tarefas de outras metas', () => {
  assert.equal(
    progress({ ...goal, model: 'tasks' }, [
      task,
      { ...task, id: 't2', weight: 3, done: false },
      { ...task, id: 'other', goalId: 'other', weight: 90 },
    ]),
    25,
  );
  assert.equal(progress({ ...goal, model: 'tasks' }, []), 0);
});
test('reabrir uma entrega reduz progresso', () => {
  assert.equal(
    progress({ ...goal, model: 'tasks' }, [{ ...task, done: false }]),
    0,
  );
});
test('semana começa na segunda e atravessa anos corretamente', () => {
  assert.deepEqual(weekDays('2027-01-03'), [
    '2026-12-28',
    '2026-12-29',
    '2026-12-30',
    '2026-12-31',
    '2027-01-01',
    '2027-01-02',
    '2027-01-03',
  ]);
});
test('meta concluída não fica atrasada; prazo de hoje ainda não venceu', () => {
  assert.equal(isOverdue(goal, [], '2027-12-31'), false);
  assert.equal(isOverdue(goal, [], '2028-01-01'), true);
  assert.equal(isOverdue({ ...goal, current: 6000 }, [], '2028-01-01'), false);
});
test('backup válido é aceito e tarefas órfãs são rejeitadas', () => {
  const d = { ...initialData(), goals: [goal], tasks: [task] };
  assert.equal(validateData(d), d);
  assert.throws(() => validateData({ ...d, goals: [] }));
  assert.throws(() => validateData({ ...d, tasks: [task, task] }));
});
test('rejeita datas impossíveis, modelos inválidos e valores não finitos', () => {
  const d = { ...initialData(), goals: [goal] };
  for (const patch of [
    { deadline: '2027-02-30' },
    { model: 'unknown' },
    { current: Infinity },
    { target: 0 },
    { year: 2028 },
  ])
    assert.throws(() => validateData({ ...d, goals: [{ ...goal, ...patch }] }));
});
