import { create } from "zustand";
import type { GridCell } from "./gridUtils";

interface GridStore {
  cells: GridCell[];
  setCells: (cells: GridCell[]) => void;
}

export const useGridStore = create<GridStore>((set) => ({
  cells: [],
  setCells: (cells) => set({ cells }),
}));