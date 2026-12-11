'use client';
import { useRef, useState } from 'react';
import {
  LayoutDashboard,
  Target,
  CalendarDays,
  Layers,
  Settings2,
  Plus,
  ChevronLeft,
  ChevronRight,
  Check,
  Download,
  Upload,
  Sprout,
  Menu,
  Search,
} from 'lucide-react';
import { useLifeData } from '../hooks/use-life-data';
import { isOverdue, localDate, progress, weekDays } from '../lib/progress';
import { validateData } from '../services/storage';
import type { Goal, Task } from '../types';
import { Modal } from './modal';
import { GoalForm } from './goal-form';
import { TaskForm } from './task-form';
import { Overview } from './overview';
import { GoalCard } from './goal-card';
import { TaskRow } from './task-row';
import { ChickenCoop } from './chicken-coop';
const navigation = [
  { name: 'Visão geral', icon: LayoutDashboard },
  { name: 'Metas anuais', icon: Target },
  { name: 'Minha semana', icon: CalendarDays },
  { name: 'Áreas da vida', icon: Layers },
  { name: 'Configurações', icon: Settings2 },
];
const formatDate = (date: string) =>
  new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
const pct = (n: number) => `${Math.round(n)}%`;
export function LifeDashboard() {
  const { data, ready, error, commit } = useLifeData();
  const [page, setPage] = useState('Visão geral'),
    [year, setYear] = useState(2027),
    [anchor, setAnchor] = useState('2027-01-04');
  const [modal, setModal] = useState<
      'goal' | 'task' | 'category' | 'delete-goal' | 'delete-task' | null
    >(null),
    [editingGoal, setEditingGoal] = useState<Goal>(),
    [editingTask, setEditingTask] = useState<Task>(),
    [categoryId, setCategoryId] = useState(''),
    [query, setQuery] = useState(''),
    [status, setStatus] = useState('all'),
    [notice, setNotice] = useState(''),
    [showChart, setShowChart] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const today = localDate(),
    goals = data.goals.filter((g) => g.year === year),
    tasks = data.tasks.filter((t) => goals.some((g) => g.id === t.goalId)),
    days = weekDays(anchor),
    weekly = tasks.filter((t) => days.includes(t.date));
  const average = goals.length
      ? goals.reduce((sum, g) => sum + progress(g, tasks), 0) / goals.length
      : 0,
    completed = goals.filter((g) => progress(g, tasks) >= 100).length,
    late = goals.filter((g) => isOverdue(g, tasks, today)).length;
  const categoryItems = data.categories.map((c) => {
    const selected = goals.filter((g) => g.categoryId === c.id);
    return {
      name: c.name,
      color: c.color,
      value: selected.length
        ? selected.reduce((sum, g) => sum + progress(g, tasks), 0) /
          selected.length
        : 0,
    };
  });
  function openGoal(g?: Goal) {
    setEditingGoal(g);
    setModal('goal');
  }
  function changeChickenColor(id: string, color: string) {
    commit(
      {
        ...data,
        categories: data.categories.map((category) =>
          category.id === id ? { ...category, chickenColor: color } : category,
        ),
      },
      'Cor da galinha atualizada',
    );
  }
  function openTask(t?: Task) {
    setEditingTask(t);
    setModal('task');
  }
  function saveGoal(g: Goal) {
    if (
      commit(
        { ...data, goals: [...data.goals.filter((x) => x.id !== g.id), g] },
        'Meta salva',
      )
    )
      setModal(null);
  }
  function saveTask(t: Task) {
    if (
      commit(
        { ...data, tasks: [...data.tasks.filter((x) => x.id !== t.id), t] },
        'Entrega atualizada',
      )
    )
      setModal(null);
  }
  function toggle(t: Task) {
    commit(
      {
        ...data,
        tasks: data.tasks.map((x) =>
          x.id === t.id
            ? { ...x, done: !x.done, updatedAt: new Date().toISOString() }
            : x,
        ),
      },
      t.done ? 'Entrega reaberta' : 'Entrega concluída',
    );
  }
  function backup() {
    const raw = ready
      ? JSON.stringify(data, null, 2)
      : (localStorage.getItem('life-dashboard:v1') ?? '{}');
    const url = URL.createObjectURL(
      new Blob([raw], { type: 'application/json' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `life-dashboard-${today}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
  function shiftWeek(direction: number) {
    const next = new Date(anchor + 'T12:00:00');
    next.setDate(next.getDate() + 7 * direction);
    setAnchor(localDate(next));
  }
  const goalCard = (g: Goal) => (
    <GoalCard
      key={g.id}
      g={g}
      category={data.categories.find((c) => c.id === g.categoryId)!}
      tasks={tasks}
      today={today}
      onEdit={openGoal}
      onDelete={(g) => {
        setEditingGoal(g);
        setModal('delete-goal');
      }}
    />
  );
  const taskRow = (t: Task) => (
    <TaskRow
      key={t.id}
      t={t}
      goalTitle={goals.find((g) => g.id === t.goalId)?.title ?? ''}
      onToggle={toggle}
      onEdit={openTask}
      onDelete={(t) => {
        setEditingTask(t);
        setModal('delete-task');
      }}
    />
  );
  return (
    <div
      className={page === 'Visão geral' ? 'app-shell coop-home' : 'app-shell'}
    >
      <a href="#main" className="skip-link">
        Ir para o conteúdo
      </a>
      <aside id="main-navigation" className="sidebar">
        <a className="brand" href="/" aria-label="Life Dashboard início">
          <span className="brand-icon">
            <Sprout size={23} />
          </span>
          life<span className="brand-light">dashboard</span>
        </a>
        <p className="nav-caption">SEU ESPAÇO PESSOAL</p>
        <nav>
          {navigation.map((n) => (
            <button
              key={n.name}
              className={page === n.name ? 'nav-item active' : 'nav-item'}
              onClick={() => {
                setPage(n.name);
              }}
              aria-current={page === n.name ? 'page' : undefined}
            >
              <n.icon size={19} />
              {n.name}
            </button>
          ))}
        </nav>
        <div className="profile">
          <span className="avatar">BV</span>
          <div>
            <strong>Bruna Vidal</strong>
            <span>Meu planejamento pessoal</span>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="topbar-label">
            <details className="mobile-navigation" ref={mobileMenuRef}>
              <summary className="icon-button" aria-label="Abrir menu">
                <Menu />
              </summary>
              <nav aria-label="Navegação móvel">
                {navigation.map((n) => (
                  <button
                    key={n.name}
                    className={page === n.name ? 'nav-item active' : 'nav-item'}
                    aria-current={page === n.name ? 'page' : undefined}
                    onClick={() => {
                      setPage(n.name);
                      if (mobileMenuRef.current)
                        mobileMenuRef.current.open = false;
                    }}
                  >
                    <n.icon size={19} />
                    {n.name}
                  </button>
                ))}
              </nav>
            </details>
            <span>
              Meu espaço <span className="slash">/</span>{' '}
              <strong>{page}</strong>
            </span>
          </div>
          <div className="year-picker">
            <CalendarDays size={16} />
            <label className="sr-only" htmlFor="year">
              Ano de planejamento
            </label>
            <select
              id="year"
              value={year}
              onChange={(e) => {
                const y = Number(e.target.value);
                setYear(y);
                setAnchor(`${y}-01-04`);
              }}
            >
              {Array.from(
                new Set([
                  2026,
                  2027,
                  2028,
                  2029,
                  ...data.goals.map((g) => g.year),
                  year,
                ]),
              )
                .sort()
                .map((y) => (
                  <option key={y}>{y}</option>
                ))}
            </select>
            <button
              className="icon-button"
              aria-label="Adicionar próximo ano"
              onClick={() => {
                if (year < 2100) {
                  setYear(year + 1);
                  setAnchor(`${year + 1}-01-04`);
                }
              }}
            >
              <Plus size={15} />
            </button>
          </div>
        </header>
        <main id="main">
          <div className="page-heading">
            <div>
              <p className="eyebrow">
                {new Date().toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
              </p>
              <h1>{page === 'Visão geral' ? 'Olá, Bruna!' : page}</h1>
            </div>
            <div className="page-actions">
              <button
                className="icon-button backup-button"
                onClick={backup}
                aria-label="Exportar backup"
                title="Baixar backup"
              >
                <Download size={19} />
              </button>
              <button
                className="primary"
                disabled={!ready}
                onClick={() => openGoal()}
              >
                <Plus size={18} />
                Nova meta
              </button>
            </div>
          </div>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="notice">
              {notice}
            </p>
          )}
          {!ready && !error ? (
            <div className="empty">Carregando seu planejamento…</div>
          ) : (
            <>
              {page === 'Visão geral' && (
                <Overview
                  categories={data.categories}
                  onChickenColor={changeChickenColor}
                  average={average}
                  goals={goals}
                  tasks={tasks}
                  completed={completed}
                  late={late}
                  categoryItems={categoryItems}
                  showChart={showChart}
                  setShowChart={setShowChart}
                  weekly={weekly}
                  days={days}
                  taskRow={taskRow}
                  year={year}
                  ready={ready}
                  openGoal={openGoal}
                  goalCard={goalCard}
                  anchor={anchor}
                  setPage={setPage}
                />
              )}
              {page === 'Metas anuais' && (
                <>
                  <div className="filters">
                    <label className="search">
                      <Search size={17} />
                      <input
                        placeholder="Buscar metas…"
                        aria-label="Buscar metas"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </label>
                    <select
                      aria-label="Filtrar área"
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                    >
                      <option value="">Todas as áreas</option>
                      {data.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filtrar situação"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="all">Todas as situações</option>
                      <option value="active">Em andamento</option>
                      <option value="done">Concluídas</option>
                      <option value="late">Atrasadas</option>
                    </select>
                  </div>
                  <div className="goal-grid">
                    {goals
                      .filter(
                        (g) =>
                          (!categoryId || g.categoryId === categoryId) &&
                          g.title
                            .toLocaleLowerCase('pt-BR')
                            .includes(query.toLocaleLowerCase('pt-BR')) &&
                          (status === 'all' ||
                            (status === 'done' && progress(g, tasks) >= 100) ||
                            (status === 'active' && progress(g, tasks) < 100) ||
                            (status === 'late' && isOverdue(g, tasks, today))),
                      )
                      .map(goalCard)}
                  </div>
                  {!goals.length && (
                    <div className="panel empty">
                      Suas metas aparecerão aqui. Crie a primeira no botão “Nova
                      meta”.
                    </div>
                  )}
                  <section className="panel history">
                    <h2>Histórico de progresso</h2>
                    {data.history
                      .filter((h) => goals.some((g) => g.id === h.goalId))
                      .slice(-12)
                      .reverse()
                      .map((h) => (
                        <p key={h.id}>
                          <Check size={15} />
                          <span>
                            {goals.find((g) => g.id === h.goalId)?.title} ·{' '}
                            {h.note}
                          </span>
                          <strong>{pct(h.progress)}</strong>
                          <time>
                            {new Date(h.date).toLocaleString('pt-BR')}
                          </time>
                        </p>
                      ))}
                    {!data.history.some((h) =>
                      goals.some((g) => g.id === h.goalId),
                    ) && (
                      <p className="hint">
                        As mudanças de percentual serão registradas aqui.
                      </p>
                    )}
                  </section>
                </>
              )}
              {page === 'Minha semana' && (
                <>
                  <div className="week-toolbar">
                    <div className="week-controls">
                      <button
                        className="icon-button"
                        onClick={() => shiftWeek(-1)}
                        aria-label="Semana anterior"
                      >
                        <ChevronLeft />
                      </button>
                      <strong>
                        {formatDate(days[0])} — {formatDate(days[6])}
                      </strong>
                      <button
                        className="icon-button"
                        onClick={() => shiftWeek(1)}
                        aria-label="Próxima semana"
                      >
                        <ChevronRight />
                      </button>
                    </div>
                    <div className="week-actions">
                      <label className="sr-only" htmlFor="week-date">
                        Ir para semana
                      </label>
                      <input
                        id="week-date"
                        type="date"
                        value={anchor}
                        onChange={(e) => {
                          if (e.target.value) setAnchor(e.target.value);
                        }}
                      />
                      <button
                        className="secondary"
                        disabled={!goals.length || !ready}
                        onClick={() => openTask()}
                      >
                        <Plus size={17} />
                        Nova tarefa
                      </button>
                    </div>
                  </div>
                  {!goals.length && (
                    <p className="hint">
                      Crie uma meta para vincular suas tarefas.
                    </p>
                  )}
                  <div className="week-grid">
                    {days.map((day) => (
                      <section
                        className={`day-column ${day === today ? 'today' : ''}`}
                        key={day}
                      >
                        <header>
                          <span>
                            {new Date(day + 'T12:00:00').toLocaleDateString(
                              'pt-BR',
                              { weekday: 'short' },
                            )}
                          </span>
                          <strong>{day.slice(8)}</strong>
                        </header>
                        {tasks.filter((t) => t.date === day).map(taskRow)}
                        {!tasks.some((t) => t.date === day) && (
                          <p className="day-empty">Espaço para seus planos</p>
                        )}
                      </section>
                    ))}
                  </div>
                  <p className="hint">
                    Para reorganizar uma tarefa, use o lápis e altere o dia. A
                    data de criação é preservada.
                  </p>
                </>
              )}
              {page === 'Áreas da vida' && (
                <>
                  <ChickenCoop
                    categories={data.categories}
                    goals={goals}
                    tasks={tasks}
                    onColor={changeChickenColor}
                    disabled={!ready}
                  />
                  <div className="section-heading section-space">
                    <h2>Suas áreas</h2>
                    <button
                      className="secondary"
                      onClick={() => setModal('category')}
                      disabled={!ready}
                    >
                      <Plus size={17} />
                      Nova área
                    </button>
                  </div>
                  <div className="goal-grid">
                    {data.categories.map((c) => (
                      <article className="panel category-card" key={c.id}>
                        <span
                          style={{ background: c.color }}
                          className="category-dot"
                        />
                        <h3>{c.name}</h3>
                        <p>
                          {goals.filter((g) => g.categoryId === c.id).length}{' '}
                          metas em {year}
                        </p>
                        <progress
                          value={
                            categoryItems.find((i) => i.name === c.name)
                              ?.value ?? 0
                          }
                          max={100}
                          aria-label={`Progresso de ${c.name}`}
                          style={{ accentColor: c.color }}
                        />
                        <button
                          className="text-button"
                          onClick={() => {
                            setCategoryId(c.id);
                            setPage('Metas anuais');
                          }}
                        >
                          Explorar metas
                        </button>
                      </article>
                    ))}
                  </div>
                </>
              )}
              {page === 'Configurações' && (
                <div className="settings-grid">
                  <section className="panel">
                    <h2>Seus dados, sob seu cuidado</h2>
                    <p>
                      O MVP salva neste navegador. Não há conta ou sincronização
                      entre dispositivos nesta etapa.
                    </p>
                    <div className="settings-actions">
                      <button className="secondary" onClick={backup}>
                        <Download size={17} />
                        Exportar backup
                      </button>
                      <button
                        className="secondary"
                        onClick={() => fileRef.current?.click()}
                      >
                        <Upload size={17} />
                        Importar backup
                      </button>
                    </div>
                    <p className="hint">
                      Importar substitui os dados locais após confirmação.
                      Exporte uma cópia antes de trocar de navegador.
                    </p>
                  </section>
                  <section className="panel">
                    <h2>O que vem a seguir</h2>
                    <p>
                      Fase 2: Supabase, autenticação, PostgreSQL e
                      sincronização.
                    </p>
                    <p>
                      Fase 3: metas mensais, hierarquia, hábitos, calendário e
                      revisões.
                    </p>
                    <p>Fase 4: relatórios e evolução histórica.</p>
                  </section>
                </div>
              )}
            </>
          )}
          <footer className="main-footer">
            <Sprout size={15} />
            <span>Life Dashboard</span>
            <span>Fase 1 · MVP local</span>
          </footer>
        </main>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          try {
            if (file.size > 5_000_000)
              throw new Error('Arquivo muito grande. Limite: 5 MB.');
            const next = validateData(JSON.parse(await file.text()));
            if (
              window.confirm(
                'Substituir todos os dados locais por este backup?',
              )
            ) {
              if (commit(next, 'Backup restaurado', true))
                setNotice('Backup restaurado com sucesso.');
            }
          } catch (e) {
            setNotice(
              e instanceof Error
                ? e.message
                : 'Não foi possível importar o arquivo.',
            );
          }
        }}
      />
      {modal && (
        <Modal
          title={
            modal === 'goal'
              ? editingGoal
                ? 'Editar meta'
                : 'Uma nova possibilidade'
              : modal === 'task'
                ? editingTask
                  ? 'Editar tarefa'
                  : 'Seu próximo passo'
                : modal === 'category'
                  ? 'Nova área da vida'
                  : 'Confirmar exclusão'
          }
          onClose={() => setModal(null)}
        >
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {modal === 'category' && notice && (
            <p role="status" className="notice">
              {notice}
            </p>
          )}
          {modal === 'goal' && (
            <GoalForm
              goal={editingGoal}
              categories={data.categories}
              year={year}
              onSave={saveGoal}
            />
          )}
          {modal === 'task' && (
            <TaskForm
              task={editingTask}
              goals={goals}
              date={anchor.startsWith(String(year)) ? anchor : `${year}-01-04`}
              onSave={saveTask}
            />
          )}
          {modal === 'category' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const name = String(f.get('name')).trim();
                if (
                  data.categories.some(
                    (c) =>
                      c.name.toLocaleLowerCase() === name.toLocaleLowerCase(),
                  )
                ) {
                  setNotice('Essa área já existe.');
                  return;
                }
                if (
                  commit(
                    {
                      ...data,
                      categories: [
                        ...data.categories,
                        {
                          id: crypto.randomUUID(),
                          name,
                          color: String(f.get('color')),
                        },
                      ],
                    },
                    'Área criada',
                  )
                )
                  setModal(null);
              }}
            >
              <label>
                Nome
                <input name="name" required maxLength={60} />
              </label>
              <label>
                Cor
                <input name="color" type="color" defaultValue="#527eaa" />
              </label>
              <button className="primary submit">Salvar área</button>
            </form>
          )}
          {modal === 'delete-goal' && editingGoal && (
            <>
              <p>
                Excluir “{editingGoal.title}”? As tarefas e o histórico
                vinculados também serão excluídos. Esta ação não pode ser
                desfeita.
              </p>
              <button
                className="danger submit"
                onClick={() => {
                  if (
                    commit(
                      {
                        ...data,
                        goals: data.goals.filter(
                          (g) => g.id !== editingGoal.id,
                        ),
                        tasks: data.tasks.filter(
                          (t) => t.goalId !== editingGoal.id,
                        ),
                        history: data.history.filter(
                          (h) => h.goalId !== editingGoal.id,
                        ),
                      },
                      'Meta excluída',
                    )
                  )
                    setModal(null);
                }}
              >
                Excluir meta e tarefas
              </button>
            </>
          )}
          {modal === 'delete-task' && editingTask && (
            <>
              <p>
                Excluir “{editingTask.title}”? O progresso da meta será
                recalculado.
              </p>
              <button
                className="danger submit"
                onClick={() => {
                  if (
                    commit(
                      {
                        ...data,
                        tasks: data.tasks.filter(
                          (t) => t.id !== editingTask.id,
                        ),
                      },
                      'Entrega excluída',
                    )
                  )
                    setModal(null);
                }}
              >
                Excluir tarefa
              </button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
