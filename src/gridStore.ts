import { create } from "zustand";
import type { GridCell } from "./gridUtils";

interface GridStore {
    cells: GridCell[];
    sizeCache: Map<string, GridCell[]>;
    setCells: (cells: GridCell[]) => void;
    clearCache: () => void;
}

export const useGridStore = create<GridStore>((set) => ({
    cells: [],
    sizeCache: new Map(),
    setCells: (cells) => set({ cells }),
    clearCache: () => set({ sizeCache: new Map() }),
}));