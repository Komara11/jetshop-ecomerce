import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data';

interface RecentlyViewedState {
    items: Product[];
    addProduct: (product: Product) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
    persist(
        (set, get) => ({
            items: [],
            addProduct: (product) => {
                const currentItems = get().items;
                // Remove duplicate if exists, then add to front
                const filteredItems = currentItems.filter((item) => item.id !== product.id);
                const newItems = [product, ...filteredItems].slice(0, 10); // Keep last 10
                set({ items: newItems });
            },
        }),
        {
            name: 'recently-viewed-storage',
        }
    )
);
