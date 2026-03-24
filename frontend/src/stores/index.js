import create from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  setLoading: (isLoading) => set({ isLoading })
}));

export const useProgramStore = create((set) => ({
  programs: [],
  selectedProgram: null,
  isLoading: false,

  setPrograms: (programs) => set({ programs }),
  setSelectedProgram: (program) => set({ selectedProgram: program }),
  addProgram: (program) => set((state) => ({
    programs: [...state.programs, program]
  })),
  updateProgram: (id, updates) => set((state) => ({
    programs: state.programs.map(p => p._id === id ? { ...p, ...updates } : p)
  })),
  setLoading: (isLoading) => set({ isLoading })
}));

export const useProductionStore = create((set) => ({
  productions: [],
  selectedProduction: null,
  isLoading: false,

  setProductions: (productions) => set({ productions }),
  setSelectedProduction: (production) => set({ selectedProduction: production }),
  updateProduction: (id, updates) => set((state) => ({
    productions: state.productions.map(p => p._id === id ? { ...p, ...updates } : p)
  })),
  setLoading: (isLoading) => set({ isLoading })
}));

export const useQualityStore = create((set) => ({
  issues: [],
  selectedIssue: null,
  isLoading: false,

  setIssues: (issues) => set({ issues }),
  setSelectedIssue: (issue) => set({ selectedIssue: issue }),
  addIssue: (issue) => set((state) => ({
    issues: [...state.issues, issue]
  })),
  updateIssue: (id, updates) => set((state) => ({
    issues: state.issues.map(i => i._id === id ? { ...i, ...updates } : i)
  })),
  setLoading: (isLoading) => set({ isLoading })
}));
