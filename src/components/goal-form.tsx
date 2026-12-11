'use client';
import { useState } from 'react';
import type { Category, Goal } from '../types';
export function GoalForm({
  goal,
  categories,
  year,
  onSave,
}: {
  goal?: Goal;
  categories: Category[];
  year: number;
  onSave: (goal: Goal) => void;
}) {
  const [model, setModel] = useState(goal?.model ?? 'tasks');
  const [error, setError] = useState('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const initial = Number(f.get('initial') ?? 0),
          current = Number(f.get('current') ?? 0),
          target = Number(f.get('target') ?? 1);
        if (model === 'quantity' && target <= initial) {
          setError('O valor desejado deve ser maior que o inicial.');
          return;
        }
        const now = new Date().toISOString();
        onSave({
          id: goal?.id ?? crypto.randomUUID(),
          createdAt: goal?.createdAt ?? now,
          updatedAt: now,
          title: String(f.get('title')).trim(),
          description: String(f.get('description')),
          categoryId: String(f.get('categoryId')),
          year,
          deadline: String(f.get('deadline')),
          priority: f.get('priority') as Goal['priority'],
          model,
          initial,
          current,
          target,
          unit: String(f.get('unit') ?? ''),
          indicator: String(f.get('indicator')),
        });
      }}
    >
      <label>
        Título
        <input
          name="title"
          required
          pattern=".*\S.*"
          maxLength={140}
          defaultValue={goal?.title}
          placeholder="O que você quer conquistar?"
        />
      </label>
      <label>
        Descrição
        <textarea
          name="description"
          defaultValue={goal?.description}
          rows={2}
        />
      </label>
      <div className="form-grid">
        <label>
          Área
          <select name="categoryId" defaultValue={goal?.categoryId}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Prioridade
          <select name="priority" defaultValue={goal?.priority ?? 'Média'}>
            {['Alta', 'Média', 'Baixa'].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Prazo
        <input
          name="deadline"
          type="date"
          required
          min={`${year}-01-01`}
          max={`${year}-12-31`}
          defaultValue={goal?.deadline ?? `${year}-12-31`}
        />
      </label>
      <label>
        Indicador de sucesso
        <input
          name="indicator"
          required
          defaultValue={goal?.indicator}
          placeholder="Como você saberá que conseguiu?"
        />
      </label>
      <label>
        Modelo de progresso
        <select
          value={model}
          onChange={(e) => setModel(e.target.value as Goal['model'])}
        >
          <option value="tasks">Entregas com pesos</option>
          <option value="quantity">Valor quantitativo</option>
        </select>
      </label>
      {model === 'quantity' ? (
        <>
          <div className="form-grid">
            <label>
              Valor inicial
              <input
                name="initial"
                type="number"
                step="any"
                required
                defaultValue={goal?.initial ?? 0}
              />
            </label>
            <label>
              Valor atual
              <input
                name="current"
                type="number"
                step="any"
                required
                defaultValue={goal?.current ?? 0}
              />
            </label>
            <label>
              Valor desejado
              <input
                name="target"
                type="number"
                step="any"
                required
                defaultValue={goal?.target ?? 100}
              />
            </label>
            <label>
              Unidade
              <input
                name="unit"
                placeholder="R$, horas, créditos…"
                defaultValue={goal?.unit}
              />
            </label>
          </div>
          <p className="hint">
            Progresso = (atual − inicial) ÷ (desejado − inicial). Tarefas não
            alteram esse valor.
          </p>
        </>
      ) : (
        <p className="hint">
          Cada tarefa é uma entrega. O peso define quanto ela representa no
          total da meta.
        </p>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <button className="primary submit">Salvar meta</button>
    </form>
  );
}
