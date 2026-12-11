'use client';
import './coop.css';
import './coop-dashboard.css';
import './coop-fullscreen.css';
import { useState, type ReactNode } from 'react';
import { Palette, RotateCw, Sparkles, X } from 'lucide-react';
import type { Category, Goal, Task } from '../types';
import { categoryFlock, featherColors } from '../lib/flock';
import { CoopCanvas } from './coop-canvas';

export function ChickenCoop({
  categories,
  goals,
  tasks,
  onColor,
  disabled = false,
  children,
}: {
  categories: Category[];
  goals: Goal[];
  tasks: Task[];
  onColor: (id: string, color: string) => void;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const [selection, setSelection] = useState(categories[0]?.id ?? ''),
    [preview, setPreview] = useState(false),
    [hop, setHop] = useState(0),
    [rotation, setRotation] = useState(0);
  const [customizing, setCustomizing] = useState(false);
  const immersive = Boolean(children);
  const flock = categoryFlock(categories, goals, tasks),
    selected = flock.find((bird) => bird.id === selection) ?? flock[0];
  function select(id: string) {
    setSelection(id);
    setPreview(false);
    setHop((n) => n + 1);
    if (immersive) setCustomizing(true);
  }
  if (!selected)
    return (
      <section className="panel">
        Crie uma área para começar seu galinheiro.
      </section>
    );
  return (
    <section
      className={immersive ? 'chicken-coop coop-immersive' : 'chicken-coop'}
      aria-labelledby="coop-title"
    >
      <header className="coop-heading">
        <div>
          <h2 id="coop-title">Meu galinheiro</h2>
        </div>
        <div className="coop-header-actions">
          <span className="coop-bird-count">
            {flock.length} {flock.length === 1 ? 'galinha' : 'galinhas'}
          </span>
          {immersive && (
            <button
              className="secondary"
              onClick={() => setCustomizing((value) => !value)}
              aria-expanded={customizing}
              aria-controls="coop-customizer"
            >
              <Palette size={16} />
              Personalizar
            </button>
          )}
        </div>
      </header>
      <div className="coop-layout">
        <div className="coop-world">
          <CoopCanvas
            flock={flock}
            selected={selected.id}
            preview={preview}
            hop={hop}
            rotation={rotation}
            onSelect={select}
          />
          <div className="coop-scene-controls">
            <button
              className="secondary"
              onClick={() => setRotation((n) => n + 1)}
              aria-label="Girar as galinhas"
            >
              <RotateCw size={16} />
              Girar
            </button>
            <button className="secondary" onClick={() => setHop((n) => n + 1)}>
              <Sparkles size={16} />
              Dar um pulinho
            </button>
          </div>
        </div>
        {immersive && <div className="coop-floating-content">{children}</div>}
        {(!immersive || customizing) && (
          <aside
            id="coop-customizer"
            className="coop-customizer"
            aria-label="Personalizar galinha da área selecionada"
          >
            {immersive && (
              <button
                className="icon-button coop-close-customizer"
                onClick={() => setCustomizing(false)}
                aria-label="Fechar personalização"
              >
                <X size={17} />
              </button>
            )}
            <span className="coop-eyebrow">ÁREA SELECIONADA</span>
            <h3>{selected.name}</h3>
            <span className="coop-stage">
              {preview ? 'Prévia adulta' : selected.stage.name}
            </span>
            <div className="coop-score">
              <strong>
                {(Math.floor(selected.percent * 10) / 10).toLocaleString(
                  'pt-BR',
                  { maximumFractionDigits: 1 },
                )}
                %
              </strong>
              <span>
                {selected.completed} de {selected.total} metas concluídas
              </span>
            </div>
            <progress
              value={selected.percent}
              max={100}
              aria-label={`Metas concluídas de ${selected.name}`}
            />
            <fieldset disabled={disabled} className="feather-field">
              <legend>
                <Palette size={16} />
                Cor das penas
              </legend>
              <div className="feather-swatches">
                {featherColors.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={
                      selected.feathers.toLowerCase() === color.value
                        ? 'feather-swatch chosen'
                        : 'feather-swatch'
                    }
                    style={{ backgroundColor: color.value }}
                    onClick={() => onColor(selected.id, color.value)}
                    aria-label={`Cor ${color.name} para ${selected.name}`}
                    aria-pressed={
                      selected.feathers.toLowerCase() === color.value
                    }
                  />
                ))}
              </div>
              <label className="custom-feather-color">
                Outra cor
                <input
                  type="color"
                  value={selected.feathers}
                  onChange={(e) => onColor(selected.id, e.target.value)}
                  aria-label={`Cor personalizada para ${selected.name}`}
                />
                <span>{selected.feathers.toUpperCase()}</span>
              </label>
            </fieldset>
            {selected.index < 4 && (
              <label className="adult-preview">
                <input
                  type="checkbox"
                  checked={preview}
                  onChange={(e) => setPreview(e.target.checked)}
                />
                Ver como fica adulta
              </label>
            )}
            {preview && (
              <p className="coop-preview-note" role="status">
                Prévia visual · seu progresso continua em{' '}
                {Math.floor(selected.percent)}%.
              </p>
            )}
          </aside>
        )}
      </div>
      <nav className="flock-selector" aria-label="Escolher galinha por área">
        {flock.map((bird) => (
          <button
            key={bird.id}
            onClick={() => select(bird.id)}
            className={
              bird.id === selected.id ? 'flock-choice selected' : 'flock-choice'
            }
            aria-pressed={bird.id === selected.id}
          >
            <span
              className="flock-avatar"
              style={{ backgroundColor: bird.feathers }}
              aria-hidden="true"
            >
              <span />
              <span />
            </span>
            <span className="flock-choice-name">
              {bird.name}
              <small>
                {bird.stage.name} · {Math.floor(bird.percent)}%
              </small>
            </span>
          </button>
        ))}
      </nav>
    </section>
  );
}
