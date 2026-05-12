'use client';

import { create } from 'zustand';
import { Product, CartItemType, AppView } from './types';

interface AppState {
  view: AppView;
  selectedProduct: Product | null;
  cart: CartItemType[];
  cartOpen: boolean;
  sessionId: string;

  // Actions
  setView: (view: AppView) => void;
  selectProduct: (product: Product | null) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setCart: (items: CartItemType[]) => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  let sessionId = localStorage.getItem('freshup-session-id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('freshup-session-id', sessionId);
  }
  return sessionId;
}

export const useAppStore = create<AppState>((set, get) => ({
  view: 'home',
  selectedProduct: null,
  cart: [],
  cartOpen: false,
  sessionId: '',

  setView: (view) => set({ view }),
  selectProduct: (product) => set({ selectedProduct: product, view: product ? 'product' : 'home' }),
  setCartOpen: (open) => set({ cartOpen: open }),
  setCart: (items) => set({ cart: items }),

  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existing = cart.find((item) => item.productId === product.id);
    if (existing) {
      set({
        cart: cart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
    } else {
      set({
        cart: [...cart, { id: crypto.randomUUID(), productId: product.id, quantity, product }],
      });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter((item) => item.productId !== productId) });
  },

  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({
      cart: get().cart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),

  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  },

  getCartCount: () => {
    return get().cart.reduce((count, item) => count + item.quantity, 0);
  },
}));

// Initialize sessionId on client
if (typeof window !== 'undefined') {
  const sessionId = getSessionId();
  useAppStore.setState({ sessionId });
}
