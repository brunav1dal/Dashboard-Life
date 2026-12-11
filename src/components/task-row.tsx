import { Pencil, Trash2 } from 'lucide-react';
import type { Task } from '../types';
const formatDate = (date: string) =>
  new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
export function TaskRow({
  t,
  goalTitle,
  onToggle,
  onEdit,
  onDelete,
}: {
  t: Task;
  goalTitle: string;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}) {
  return (
    <div className={`task-row ${t.done ? 'done' : ''}`} key={t.id}>
      <input
        type="checkbox"
        checked={t.done}
        onChange={() => onToggle(t)}
        aria-label={`Concluir ${t.title}`}
      />
      <div>
        <strong>{t.title}</strong>
        <span>
          {goalTitle} · {formatDate(t.date)}
        </span>
      </div>
      <button
        className="icon-button"
        onClick={() => onEdit(t)}
        aria-label={`Editar tarefa ${t.title}`}
      >
        <Pencil size={14} />
      </button>
      <button
        className="icon-button"
        onClick={() => {
          onDelete(t);
        }}
        aria-label={`Excluir tarefa ${t.title}`}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
