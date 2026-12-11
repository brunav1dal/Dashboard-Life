import { test } from 'node:test';
import assert from 'node:assert/strict';
import { categoryFlock } from '../src/lib/flock';
import { initialData } from '../src/lib/initial-data';
import { validateData } from '../src/services/storage';
import type { Goal } from '../src/types';
const now = '2026-12-11T12:00:00.000Z';
const goal: Goal = {
  id: 'g',
  title: 'CR',
  description: '',
  categoryId: 'academic',
  year: 2027,
  deadline: '2027-12-31',
  priority: 'Média',
  model: 'quantity',
  initial: 0,
  current: 10,
  target: 10,
  unit: '',
  indicator: 'Nota',
  createdAt: now,
  updatedAt: now,
};
test('cada área evolui apenas pelas próprias metas e usa cor individual', () => {
  const categories = initialData().categories.map((c) =>
    c.id === 'academic' ? { ...c, chickenColor: '#123456' } : c,
  );
  const flock = categoryFlock(
    categories,
    [goal, { ...goal, id: 'g2', current: 0 }],
    [],
  );
  assert.equal(flock[0].percent, 50);
  assert.equal(flock[0].index, 2);
  assert.equal(flock[0].feathers, '#123456');
  assert.equal(flock[1].percent, 0);
  assert.equal(flock[1].total, 0);
});
test('cor personalizada sobrevive ao backup e arquivos antigos continuam válidos', () => {
  const legacy = initialData();
  assert.equal(validateData(legacy), legacy);
  const next = {
    ...legacy,
    categories: legacy.categories.map((c) => ({
      ...c,
      chickenColor: '#b6a4df',
    })),
  };
  assert.equal(
    validateData(JSON.parse(JSON.stringify(next))).categories[0].chickenColor,
    '#b6a4df',
  );
});
test('rejeita cores inválidas sem aceitar arrays convertidos em strings', () => {
  for (const chickenColor of ['red', '#12', 'url(bad)', ['#123456'], null]) {
    const data = initialData();
    assert.throws(() =>
      validateData({
        ...data,
        categories: [{ ...data.categories[0], chickenColor }],
      }),
    );
  }
});
