import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ShoppingListItem } from '../types';

interface ShoppingListState {
  items: ShoppingListItem[];
  setItems: (items: ShoppingListItem[]) => void;
  toggleItem: (id: string) => void;
  clearList: () => void;
}

export const useShoppingListStore = create<ShoppingListState>()(
  persist(
    (set) => ({
      items: [],
      setItems: (items) => set({ items }),
      toggleItem: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
          ),
        })),
      clearList: () => set({ items: [] }),
    }),
    {
      name: 'shopping-list-storage',
    }
  )
);
