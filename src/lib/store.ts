import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data';

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    isCartOpen: boolean;
    coupon: string | null;
    discount: number;
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    toggleCart: () => void;
    clearCart: () => void;
    getCartTotal: () => number;
    applyCoupon: (code: string) => boolean;
    removeCoupon: () => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isCartOpen: false,
            coupon: null,
            discount: 0,
            addItem: (product) => {
                const currentItems = get().items;
                const existingItem = currentItems.find((item) => item.product.id === product.id);

                if (existingItem) {
                    set({
                        items: currentItems.map((item) =>
                            item.product.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        ),
                        isCartOpen: true,
                    });
                } else {
                    set({ items: [...currentItems, { product, quantity: 1 }], isCartOpen: true });
                }
            },
            removeItem: (productId) => {
                set({ items: get().items.filter((item) => item.product.id !== productId) });
            },
            updateQuantity: (productId, quantity) => {
                if (quantity < 1) return;
                set({
                    items: get().items.map((item) =>
                        item.product.id === productId ? { ...item, quantity } : item
                    ),
                });
            },
            toggleCart: () => set({ isCartOpen: !get().isCartOpen }),
            clearCart: () => set({ items: [], coupon: null, discount: 0 }),
            getCartTotal: () => {
                const subtotal = get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
                const discountAmount = subtotal * (get().discount / 100);
                return subtotal - discountAmount;
            },
            applyCoupon: (code) => {
                if (code.toUpperCase() === "SAVE20") {
                    set({ coupon: "SAVE20", discount: 20 });
                    return true;
                }
                return false;
            },
            removeCoupon: () => set({ coupon: null, discount: 0 }),
        }),
        {
            name: 'cart-storage',
        }
    )
);
