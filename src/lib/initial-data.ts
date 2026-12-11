import type { LifeData } from '../types';
export function initialData(): LifeData {
  return {
    version: 1,
    categories: [
      { id: 'academic', name: 'Acadêmico', color: '#7175ba' },
      { id: 'career', name: 'Carreira e tecnologia', color: '#527eaa' },
      { id: 'finance', name: 'Financeiro', color: '#438773' },
      { id: 'languages', name: 'Idiomas', color: '#bd8743' },
      { id: 'projects', name: 'Projetos pessoais', color: '#9a6b9c' },
      { id: 'travel', name: 'Viagens e experiências', color: '#4a8c95' },
      { id: 'routine', name: 'Organização da rotina', color: '#b47672' },
    ],
    goals: [],
    tasks: [],
    history: [],
  };
}
