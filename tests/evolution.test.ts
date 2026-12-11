import { test } from 'node:test';
import assert from 'node:assert/strict';
import { completionEvolution } from '../src/lib/evolution';
test('a evolução usa a proporção de metas concluídas e trata planejamento vazio', () => {
  assert.equal(completionEvolution(0, 0).percent, 0);
  assert.equal(completionEvolution(3, 10).percent, 30);
  assert.equal(completionEvolution(3, 10).index, 1);
});
test('as cinco fases respeitam os limites e a galinha exige todas as metas', () => {
  for (const [completed, total, index] of [
    [0, 100, 0],
    [24, 100, 0],
    [25, 100, 1],
    [49, 100, 1],
    [50, 100, 2],
    [74, 100, 2],
    [75, 100, 3],
    [99, 100, 3],
    [999, 1000, 3],
    [1, 1, 4],
  ]) {
    assert.equal(completionEvolution(completed, total).index, index);
  }
});
