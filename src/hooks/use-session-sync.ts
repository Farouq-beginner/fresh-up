'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/lib/store';

/**
 * Syncs the NextAuth session to the Zustand store.
 * This ensures that on page refresh or initial load,
 * the auth state (isAuthenticated, userName, etc.) is
 * populated from the active NextAuth session.
 */
export function useSessionSync() {
  const { data: session, status } = useSession();
  const setAuth = useAppStore((s) => s.setAuth);
  const clearAuth = useAppStore((s) => s.clearAuth);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      const role = (session.user as { role?: string }).role || 'USER';
      const name = session.user.name || '';
      const email = session.user.email || '';
      // Only update if not already set with same values
      if (!isAuthenticated) {
        setAuth({ name, email, role });
      }
    } else if (status === 'unauthenticated') {
      if (isAuthenticated) {
        clearAuth();
      }
    }
  }, [session, status, isAuthenticated, setAuth, clearAuth]);
}
