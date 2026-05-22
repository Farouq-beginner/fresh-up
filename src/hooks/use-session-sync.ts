'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/lib/store';

/**
 * Syncs the NextAuth session to the Zustand store.
 * This ensures that on page refresh or initial load,
 * the auth state (isAuthenticated, userName, etc.) is
 * populated from the active NextAuth session.
 *
 * Also handles automatic view redirect:
 * - If authenticated and on landing/login/register → redirect to home/admin
 * - Sets sessionStatus so the app knows when session is resolved
 */
export function useSessionSync() {
  const { data: session, status } = useSession();
  const setAuth = useAppStore((s) => s.setAuth);
  const clearAuth = useAppStore((s) => s.clearAuth);
  const setSessionStatus = useAppStore((s) => s.setSessionStatus);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const view = useAppStore((s) => s.view);
  const setView = useAppStore((s) => s.setView);

  useEffect(() => {
    if (status === 'loading') {
      // Session is still being fetched - keep loading state
      setSessionStatus('loading');
      return;
    }

    if (status === 'authenticated' && session?.user) {
      const role = (session.user as { role?: string }).role || 'USER';
      const name = session.user.name || '';
      const email = session.user.email || '';

      if (!isAuthenticated) {
        setAuth({ name, email, role });
      }

      // Auto-redirect: if authenticated user is on landing/login/register, go to home/admin
      if (view === 'landing' || view === 'login' || view === 'register') {
        if (role === 'ADMIN') {
          setView('admin');
        } else {
          setView('home');
        }
      }
    } else if (status === 'unauthenticated') {
      if (isAuthenticated) {
        clearAuth();
      } else {
        setSessionStatus('unauthenticated');
      }
    }
  }, [session, status, isAuthenticated, view, setAuth, clearAuth, setSessionStatus, setView]);
}
