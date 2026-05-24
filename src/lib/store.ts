'use client';

import { create } from 'zustand';
import { Product, CartItemType, AppView } from './types';

export type PromoDialogType = null | 'b2g1' | 'diskon20' | 'flash';

interface AppState {
  view: AppView;
  selectedProduct: Product | null;
  cart: CartItemType[];
  cartOpen: boolean;
  sessionId: string;
  activePromoDialog: PromoDialogType;
  b2g1PromoClaimed: boolean;
  promoDialogConfirmed: boolean;

  // Auth state (synced from NextAuth for immediate UI updates)
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  userRole: string;
  sessionStatus: 'loading' | 'authenticated' | 'unauthenticated';
  authSetAt: number; // Timestamp when auth was last set (for grace period)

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
  getFreeItemCount: () => number;
  addFreeItem: (product: Product) => void;
  removeFreeItem: (productId: string) => void;
  setActivePromoDialog: (dialog: PromoDialogType) => void;
  setB2g1PromoClaimed: (claimed: boolean) => void;
  setPromoDialogConfirmed: (confirmed: boolean) => void;
  setAuth: (data: { name: string; email: string; role: string }) => void;
  clearAuth: () => void;
  setSessionStatus: (status: 'loading' | 'authenticated' | 'unauthenticated') => void;
  initFromStorage: () => void;
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let sessionId = localStorage.getItem('freshup-session-id');
    if (!sessionId) {
      sessionId = generateId();
      localStorage.setItem('freshup-session-id', sessionId);
    }
    return sessionId;
  } catch {
    return generateId();
  }
}

// Keys for localStorage persistence
const AUTH_STORAGE_KEY = 'freshup-auth';

interface AuthStorageData {
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  userRole: string;
}

function saveAuthToStorage(data: AuthStorageData) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

function loadAuthFromStorage(): AuthStorageData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as AuthStorageData;
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

function clearAuthStorage() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  view: 'landing',
  selectedProduct: null,
  cart: [],
  cartOpen: false,
  sessionId: '',
  activePromoDialog: null,
  b2g1PromoClaimed: false,
  promoDialogConfirmed: false,
  isAuthenticated: false,
  userName: '',
  userEmail: '',
  userRole: '',
  sessionStatus: 'loading',
  authSetAt: 0,

  setView: (view) => set({ view }),
  selectProduct: (product) => set({ selectedProduct: product, view: product ? 'product' : 'home' }),
  setCartOpen: (open) => set({ cartOpen: open }),
  setCart: (items) => set({ cart: items }),
  setActivePromoDialog: (dialog) => set({ activePromoDialog: dialog }),
  setB2g1PromoClaimed: (claimed) => set({ b2g1PromoClaimed: claimed }),
  setPromoDialogConfirmed: (confirmed) => set({ promoDialogConfirmed: confirmed }),
  setAuth: (data) => {
    saveAuthToStorage({ isAuthenticated: true, userName: data.name, userEmail: data.email, userRole: data.role });
    set({ isAuthenticated: true, userName: data.name, userEmail: data.email, userRole: data.role, sessionStatus: 'authenticated', authSetAt: Date.now() });
  },
  clearAuth: () => {
    clearAuthStorage();
    set({ isAuthenticated: false, userName: '', userEmail: '', userRole: '', sessionStatus: 'unauthenticated', authSetAt: 0 });
  },
  setSessionStatus: (status) => set({ sessionStatus: status }),

  // Initialize auth state from localStorage (called once on mount)
  initFromStorage: () => {
    const stored = loadAuthFromStorage();
    if (stored && stored.isAuthenticated) {
      set({
        isAuthenticated: true,
        userName: stored.userName,
        userEmail: stored.userEmail,
        userRole: stored.userRole,
        sessionStatus: 'authenticated', // Trust localStorage immediately, no loading flash
        authSetAt: Date.now(), // Set timestamp for grace period
        view: stored.userRole === 'ADMIN' ? 'admin' : 'home', // Go directly to the right view
      });
    } else {
      // No stored auth — user has never logged in or explicitly logged out
      // Set to unauthenticated immediately so landing page shows without loading flash
      set({ sessionStatus: 'unauthenticated' });
    }

    // Also init sessionId
    const sid = getSessionId();
    if (sid) set({ sessionId: sid });
  },

  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existing = cart.find((item) => item.productId === product.id && !item.isFreeItem);
    if (existing) {
      set({
        cart: cart.map((item) =>
          item.productId === product.id && !item.isFreeItem
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
    } else {
      set({
        cart: [...cart, { id: generateId(), productId: product.id, quantity, product, isFreeItem: false }],
      });
    }
  },

  removeFromCart: (productId) => {
    const { cart } = get();
    const item = cart.find((i) => i.productId === productId);
    if (item?.isFreeItem) {
      set({
        cart: cart.filter((i) => i.productId !== productId),
        b2g1PromoClaimed: false,
      });
    } else {
      set({ cart: cart.filter((item) => item.productId !== productId) });
    }
  },

  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    const { cart } = get();
    const item = cart.find((i) => i.productId === productId);
    // Free items quantity is always 1
    if (item?.isFreeItem) return;
    set({
      cart: cart.map((item) =>
        item.productId === productId && !item.isFreeItem ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [], b2g1PromoClaimed: false }),

  getCartTotal: () => {
    return get().cart.reduce((total, item) => {
      if (item.isFreeItem) return total;
      return total + item.product.price * item.quantity;
    }, 0);
  },

  getCartCount: () => {
    return get().cart.reduce((count, item) => {
      if (item.isFreeItem) return count;
      return count + item.quantity;
    }, 0);
  },

  getFreeItemCount: () => {
    return get().cart.filter((item) => item.isFreeItem).length;
  },

  addFreeItem: (product) => {
    const { cart } = get();
    // Check if free item already exists
    const existingFree = cart.find((item) => item.isFreeItem);
    if (existingFree) {
      // Replace the free item
      set({
        cart: [...cart.filter((item) => !item.isFreeItem), { id: generateId(), productId: product.id, quantity: 1, product, isFreeItem: true }],
        b2g1PromoClaimed: true,
        activePromoDialog: null,
      });
    } else {
      set({
        cart: [...cart, { id: generateId(), productId: product.id, quantity: 1, product, isFreeItem: true }],
        b2g1PromoClaimed: true,
        activePromoDialog: null,
      });
    }
  },

  removeFreeItem: (productId) => {
    set({
      cart: get().cart.filter((item) => !(item.productId === productId && item.isFreeItem)),
      b2g1PromoClaimed: false,
    });
  },
}));

// SessionId is initialized lazily via the useSessionInit hook to avoid hydration mismatches
export function useSessionInit() {
  const sessionId = useAppStore((s) => s.sessionId);
  if (typeof window !== 'undefined' && !sessionId) {
    const id = getSessionId();
    if (id) useAppStore.setState({ sessionId: id });
  }
}
