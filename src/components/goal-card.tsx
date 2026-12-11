import { Clock3, Pencil, Trash2 } from 'lucide-react';
import type { Goal, Task, Category } from '../types';
import { progress, isOverdue } from '../lib/progress';
const formatDate = (date: string) =>
  new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
const pct = (n: number) =>
  `${n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;
export function GoalCard({
  g,
  category,
  tasks,
  today,
  onEdit,
  onDelete,
}: {
  g: Goal;
  category: Category;
  tasks: Task[];
  today: string;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
}) {
  const p = progress(g, tasks);
  return (
    <article className="goal-card" key={g.id}>
      <div className="section-heading">
        <span
          className="tag"
          style={{ color: category.color, background: category.color + '12' }}
        >
          {category.name}
        </span>
        <span className={`priority ${g.priority === 'Alta' ? 'high' : ''}`}>
          {g.priority}
        </span>
      </div>
      <h3>{g.title}</h3>
      <p className="goal-description">{g.description || g.indicator}</p>
      <div className="progress-label">
        <span>
          {g.model === 'quantity'
            ? `${g.current.toLocaleString('pt-BR')} / ${g.target.toLocaleString('pt-BR')} ${g.unit}`
            : 'Entregas concluídas'}
        </span>
        <strong>{pct(p)}</strong>
      </div>
      <progress
        value={p}
        max={100}
        style={{ accentColor: category.color }}
        aria-label={`Progresso de ${g.title}`}
      />
      <footer>
        <span className={isOverdue(g, tasks, today) ? 'overdue' : ''}>
          <Clock3 size={14} />
          {formatDate(g.deadline)}
          {isOverdue(g, tasks, today) ? ' · atrasada' : ''}
        </span>
        <div className="actions">
          <button
            onClick={() => onEdit(g)}
            className="icon-button"
            aria-label={`Editar ${g.title}`}
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => {
              onDelete(g);
            }}
            className="icon-button"
            aria-label={`Excluir ${g.title}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </footer>
    </article>
  );
}
