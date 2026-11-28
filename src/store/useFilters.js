import { create } from "zustand";

const initial = { query: "", category: "All", condition: "All", make: "All", maxPrice: 0, sort: "newest" };

export const useFilters = create((set) => ({
  ...initial,
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  setCondition: (condition) => set({ condition }),
  setMake: (make) => set({ make }),
  setMaxPrice: (maxPrice) => set({ maxPrice: Number(maxPrice) }),
  setSort: (sort) => set({ sort }),
  reset: () => set(initial),
}));
