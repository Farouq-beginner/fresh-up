'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/lib/store';

/**
 * Syncs the NextAuth session to the Zustand store.
 *
 * Flow:
 * 1. On mount, `initFromStorage()` loads auth from localStorage (instant, no loading flash)
 * 2. NextAuth session check runs asynchronously
 *    - If authenticated: validate/update store with session data
 *    - If unauthenticated: clear the stored auth (session expired / invalid)
 *    - This acts as a verification step for the localStorage data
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
      // Session is still being fetched - don't touch anything yet
      // If we have localStorage data, the user already sees the correct UI
      return;
    }

    if (status === 'authenticated' && session?.user) {
      const role = (session.user as { role?: string }).role || 'USER';
      const name = session.user.name || '';
      const email = session.user.email || '';

      // Always update auth with latest session data (in case name changed etc.)
      setAuth({ name, email, role });

      // Auto-redirect: if authenticated user is on landing/login/register, go to home/admin
      if (view === 'landing' || view === 'login' || view === 'register') {
        if (role === 'ADMIN') {
          setView('admin');
        } else {
          setView('home');
        }
      }
    } else if (status === 'unauthenticated') {
      // NextAuth says no session - clear any stale localStorage data
      if (isAuthenticated) {
        clearAuth();
      } else {
        setSessionStatus('unauthenticated');
      }

      // If on protected views, redirect to landing
      if (view !== 'landing' && view !== 'login' && view !== 'register') {
        setView('landing');
      }
    }
  }, [session, status, isAuthenticated, view, setAuth, clearAuth, setSessionStatus, setView]);
}
