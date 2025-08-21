
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Materia } from '../data/plan';
import { DatosMaterias2005, Materia2005 } from '../data/plan2005';



type PlanKey = '2025' | '2005';

interface MateriasState {
  planActivo: PlanKey;
  materias2025: Materia[];
  materias2005: Materia2005[];
  setMaterias: (materias: Materia[], plan?: PlanKey) => void;
  updateMateria: (id: number, changes: Partial<Materia>, plan?: PlanKey) => void;
  setPlanActivo: (plan: PlanKey) => void;
}


export const useMateriasStore = create<MateriasState>()(
  persist(
    (set, get) => ({
      planActivo: '2025',
      materias2025: [],
      materias2005: [],
      setMaterias: (materias, plan) => {
        if (plan === '2005') {
          set({ materias2005: materias });
        } else {
          set({ materias2025: materias });
        }
      },
      updateMateria: (id, changes, plan) => {
        if (plan === '2005') {
          set((state) => ({
            materias2005: state.materias2005.map((m) =>
              m.id === id ? { ...m, ...changes } : m
            ),
          }));
        } else {
          set((state) => ({
            materias2025: state.materias2025.map((m) =>
              m.id === id ? { ...m, ...changes } : m
            ),
          }));
        }
      },
      setPlanActivo: (plan) => set({ planActivo: plan }),
    }),
    {
      name: 'materias-unc-v2', // clave nueva para evitar conflictos
      // Inicialización custom para ambos planes
      partialize: (state) => ({
        planActivo: state.planActivo,
        materias2025: state.materias2025,
        materias2005: state.materias2005,
      }),
      // Migración: si no hay datos, usar los defaults
      onRehydrateStorage: () => (state) => {
        if (!state?.materias2025 || state.materias2025.length === 0) {
          state.materias2025 = require('../data/plan').DatosMaterias;
        }
        if (!state?.materias2005 || state.materias2005.length === 0) {
          state.materias2005 = require('../data/plan2005').DatosMaterias2005;
        }
      },
    }
  )
);
