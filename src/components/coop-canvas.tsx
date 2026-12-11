'use client';
import { useEffect, useRef, useState } from 'react';
import type { FlockBird } from '../lib/flock';
import type { createCoopScene } from '../lib/coop-scene';
import { ChickenIllustration } from './chicken-illustration';

type Props = {
  flock: FlockBird[];
  selected: string;
  preview: boolean;
  hop: number;
  rotation: number;
  onSelect: (id: string) => void;
};
export function CoopCanvas(props: Props) {
  const host = useRef<HTMLDivElement>(null),
    controller = useRef<ReturnType<typeof createCoopScene> | null>(null),
    latest = useRef(props);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(
    'loading',
  );
  useEffect(() => {
    latest.current = props;
    controller.current?.update(props.flock, props.selected, props.preview);
  }, [props]);
  useEffect(() => {
    let cancelled = false;
    import('../lib/coop-scene')
      .then(({ createCoopScene }) => {
        if (cancelled || !host.current) return;
        try {
          controller.current = createCoopScene(
            host.current,
            (id) => latest.current.onSelect(id),
            () => {
              controller.current?.dispose();
              controller.current = null;
              setStatus('failed');
            },
          );
          controller.current.update(
            latest.current.flock,
            latest.current.selected,
            latest.current.preview,
          );
          setStatus('ready');
        } catch {
          controller.current?.dispose();
          controller.current = null;
          setStatus('failed');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('failed');
      });
    return () => {
      cancelled = true;
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);
  useEffect(() => {
    if (props.hop) controller.current?.hop();
  }, [props.hop]);
  useEffect(() => {
    if (props.rotation) controller.current?.rotate();
  }, [props.rotation]);
  const selected = props.flock.find((bird) => bird.id === props.selected);
  return (
    <div className="coop-canvas-wrap">
      <div
        className="coop-canvas"
        ref={host}
        role="img"
        aria-label={`Galinheiro 3D com ${props.flock.length} áreas. Selecione uma galinha pelos botões de áreas.`}
      />
      {status === 'loading' && (
        <div className="coop-loading" role="status">
          Preparando o galinheiro…
        </div>
      )}
      {status === 'failed' && (
        <div className="coop-fallback" role="status">
          <ChickenIllustration
            stage={props.preview ? 4 : (selected?.index ?? 0)}
          />
          <strong>3D indisponível neste navegador</strong>
          <span>Você ainda pode escolher áreas e salvar as cores abaixo.</span>
        </div>
      )}
      {status === 'ready' && (
        <span className="coop-scene-label">Seu galinheiro · 3D</span>
      )}
    </div>
  );
}
