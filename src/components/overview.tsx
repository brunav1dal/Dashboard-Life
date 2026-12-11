import type { ReactNode } from 'react';
import type { Category, Goal, Task } from '../types';
import {
  Target,
  Flag,
  Clock3,
  SlidersHorizontal,
  CalendarDays,
} from 'lucide-react';
import { CategoryChart } from './category-chart';
import { progress } from '../lib/progress';
import { ChickenCoop } from './chicken-coop';
const pct = (n: number) => `${Math.round(n)}%`;
const formatDate = (date: string) =>
  new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
type OverviewProps = {
  categories: Category[];
  onChickenColor: (id: string, color: string) => void;
  average: number;
  goals: Goal[];
  tasks: Task[];
  completed: number;
  late: number;
  categoryItems: { name: string; color: string; value: number }[];
  showChart: boolean;
  setShowChart: (value: boolean) => void;
  weekly: Task[];
  days: string[];
  taskRow: (task: Task) => ReactNode;
  year: number;
  ready: boolean;
  openGoal: () => void;
  goalCard: (goal: Goal) => ReactNode;
  anchor: string;
  setPage: (page: string) => void;
};
export function Overview({
  categories,
  onChickenColor,
  average,
  goals,
  tasks,
  completed,
  late,
  categoryItems,
  showChart,
  setShowChart,
  weekly,
  days,
  taskRow,
  year,
  ready,
  openGoal,
  goalCard,
  anchor,
  setPage,
}: OverviewProps) {
  return (
    <>
      <ChickenCoop
        categories={categories}
        goals={goals}
        tasks={tasks}
        onColor={onChickenColor}
        disabled={!ready}
      >
        <div className="dashboard-grid">
          <section className="panel">
            <header className="section-heading">
              <div>
                <h2>Suas áreas da vida</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setShowChart(!showChart)}
                aria-label={showChart ? 'Ocultar gráfico' : 'Mostrar gráfico'}
              >
                <SlidersHorizontal size={18} />
              </button>
            </header>
            {showChart ? (
              <CategoryChart items={categoryItems} />
            ) : (
              <p className="empty">
                Gráfico oculto. Use o botão acima para exibir.
              </p>
            )}
          </section>
          <section className="panel">
            <header className="section-heading">
              <div>
                <h2>Foco da semana</h2>
                <p>
                  {formatDate(days[0])} a {formatDate(days[6])}
                </p>
              </div>
              <span className="count">
                {weekly.filter((t) => t.done).length}/{weekly.length}
              </span>
            </header>
            {weekly.length ? (
              weekly.slice(0, 4).map(taskRow)
            ) : (
              <div className="empty">
                <CalendarDays size={30} />
                <h3>Nenhuma tarefa nesta semana</h3>
              </div>
            )}
            <button
              className="text-button"
              onClick={() => setPage('Minha semana')}
            >
              Abrir planejamento semanal
            </button>
          </section>
        </div>

        <div className="dashboard-grid lower-grid">
          <section className="panel">
            <h2>Próximos prazos</h2>
            {goals
              .filter((g) => progress(g, tasks) < 100)
              .sort((a, b) => a.deadline.localeCompare(b.deadline))
              .slice(0, 4)
              .map((g) => (
                <div className="deadline" key={g.id}>
                  <span className="date-box">{formatDate(g.deadline)}</span>
                  <div>
                    <strong>{g.title}</strong>
                    <span>{g.priority} prioridade</span>
                  </div>
                  <span>{pct(progress(g, tasks))}</span>
                </div>
              ))}
            {!goals.some((g) => progress(g, tasks) < 100) && (
              <p className="empty">Nenhum prazo pendente por aqui.</p>
            )}
          </section>
          <section className="panel month-summary">
            <span className="eyebrow">
              RESUMO DO MÊS ·{' '}
              {new Date(anchor + 'T12:00:00').toLocaleDateString('pt-BR', {
                month: 'long',
              })}
            </span>
            <h2>Tarefas do mês</h2>
            <p>
              <strong>
                {
                  tasks.filter(
                    (t) => t.done && t.date.slice(0, 7) === anchor.slice(0, 7),
                  ).length
                }
              </strong>{' '}
              tarefas concluídas de{' '}
              {
                tasks.filter((t) => t.date.slice(0, 7) === anchor.slice(0, 7))
                  .length
              }{' '}
              planejadas.
            </p>
          </section>
        </div>
      </ChickenCoop>
      <section className="stats">
        {[
          {
            label: 'Progresso do ano',
            value: pct(average),
            detail: 'Média das suas metas',
            icon: Target,
          },
          {
            label: 'Metas em andamento',
            value: goals.length - completed,
            detail: `${goals.length} metas no planejamento`,
            icon: Flag,
          },
          {
            label: 'Precisam de atenção',
            value: late,
            detail: 'Metas com prazo vencido',
            icon: Clock3,
          },
        ].map((s, i) => (
          <article className="stat" key={s.label}>
            <div className="section-heading">
              <span>{s.label}</span>
              <s.icon size={18} />
            </div>
            <strong>{s.value}</strong>
            <small>{s.detail}</small>
            {i === 0 && (
              <progress
                value={average}
                max={100}
                aria-label="Progresso anual"
              />
            )}
          </article>
        ))}
      </section>
      <section className="overview-goals">
        <header className="section-heading section-space">
          <div>
            <h2>Metas em movimento</h2>
          </div>
          <button
            className="text-button"
            onClick={() => setPage('Metas anuais')}
          >
            Ver todas as metas
          </button>
        </header>
        {goals.length ? (
          <div className="goal-grid">{goals.slice(0, 3).map(goalCard)}</div>
        ) : (
          <div className="panel welcome">
            <span className="welcome-icon">
              <Target size={30} />
            </span>
            <div>
              <h3>Suas metas para {year}</h3>
            </div>
            <button
              className="secondary"
              disabled={!ready}
              onClick={() => openGoal()}
            >
              Criar minha primeira meta
            </button>
          </div>
        )}
      </section>
    </>
  );
}
