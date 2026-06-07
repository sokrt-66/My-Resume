import { create } from 'zustand';

interface PortfolioState {
  activeSection: string;
  setActiveSection: (section: string) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  projectFilter: string;
  setProjectFilter: (filter: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),
  selectedProjectId: null,
  setSelectedProjectId: (id) => set({ selectedProjectId: id }),
  projectFilter: 'all',
  setProjectFilter: (filter) => set({ projectFilter: filter }),
  isDarkMode: true,
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
