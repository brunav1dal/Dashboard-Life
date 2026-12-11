'use client';
import { useEffect, useState } from 'react';
import type { LifeData } from '../types';
import { initialData } from '../lib/initial-data';
import { progress } from '../lib/progress';
import { storage, validateData } from '../services/storage';
export function useLifeData() {
  const [data, setData] = useState<LifeData>(initialData);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    try {
      setData(storage.load() ?? initialData());
      setReady(true);
    } catch {
      setError(
        'Não foi possível ler os dados locais. Exporte o arquivo de recuperação antes de restaurar um backup.',
      );
    }
  }, []);
  function commit(next: LifeData, note: string, replace = false) {
    try {
      if (!ready && !replace)
        throw new Error('Restaure um backup válido para continuar.');
      const date = new Date().toISOString();
      const history = replace
        ? next.history
        : [
            ...next.history,
            ...next.goals
              .filter((g) => {
                const old = data.goals.find((x) => x.id === g.id);
                return (
                  !old || progress(old, data.tasks) !== progress(g, next.tasks)
                );
              })
              .map((g) => ({
                id: crypto.randomUUID(),
                goalId: g.id,
                date,
                progress: progress(g, next.tasks),
                note,
              })),
          ];
      const validated = validateData({ ...next, history });
      storage.save(validated);
      setData(validated);
      setReady(true);
      setError('');
      return true;
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Não foi possível salvar. Exporte um backup e tente novamente.',
      );
      return false;
    }
  }
  return { data, ready, error, commit };
}
