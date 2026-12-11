'use client';
import type { Goal, Task } from '../types';
export function TaskForm({
  task,
  goals,
  date,
  onSave,
}: {
  task?: Task;
  goals: Goal[];
  date: string;
  onSave: (task: Task) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget),
          now = new Date().toISOString();
        onSave({
          id: task?.id ?? crypto.randomUUID(),
          createdAt: task?.createdAt ?? now,
          updatedAt: now,
          title: String(f.get('title')).trim(),
          goalId: String(f.get('goalId')),
          date: String(f.get('date')),
          weight: Number(f.get('weight')),
          done: task?.done ?? false,
        });
      }}
    >
      <label>
        Tarefa
        <input
          name="title"
          required
          pattern=".*\S.*"
          maxLength={180}
          defaultValue={task?.title}
          placeholder="Um próximo passo concreto"
        />
      </label>
      <label>
        Meta vinculada
        <select name="goalId" defaultValue={task?.goalId} required>
          {goals.map((g) => (
            <option key={g.id} value={g.id}>
              {g.title}
            </option>
          ))}
        </select>
      </label>
      <div className="form-grid">
        <label>
          Dia
          <input
            name="date"
            type="date"
            required
            min={`${goals[0]?.year}-01-01`}
            max={`${goals[0]?.year}-12-31`}
            defaultValue={task?.date ?? date}
          />
        </label>
        <label>
          Peso da entrega
          <input
            name="weight"
            type="number"
            min="0.01"
            step="0.01"
            required
            defaultValue={task?.weight ?? 1}
          />
        </label>
      </div>
      <p className="hint">
        Você pode mudar o dia sem perder o registro de criação. Em metas
        quantitativas, a tarefa organiza o trabalho, mas não soma ao indicador.
      </p>
      <button className="primary submit">Salvar tarefa</button>
    </form>
  );
}
