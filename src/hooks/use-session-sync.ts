'use client';

import { useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/lib/store';

/**
 * Syncs the NextAuth session to the Zustand store.
 *
 * Key design decisions:
 * 1. On mount, `initFromStorage()` loads auth from localStorage (instant, no loading flash)
 * 2. NextAuth session check runs asynchronously
 *    - If authenticated: validate/update store with session data
 *    - If unauthenticated: apply a GRACE PERIOD before clearing auth
 *      (prevents race condition where NextAuth hasn't caught up after login)
 * 3. View redirects are handled ONLY in page.tsx, not here
 *    (prevents redirect loops from dependency array changes)
 * 4. Self-healing: if name is missing from session, fetch from profile API
 */

const AUTH_GRACE_PERIOD_MS = 8000; // 8 seconds grace period after login

export function useSessionSync() {
  const { data: session, status } = useSession();
  const setAuth = useAppStore((s) => s.setAuth);
  const clearAuth = useAppStore((s) => s.clearAuth);
  const setSessionStatus = useAppStore((s) => s.setSessionStatus);

  // Track whether we've ever seen an authenticated session from NextAuth
  const hasSeenAuthenticated = useRef(false);
  // Track whether we've attempted a profile fetch for self-healing
  const profileFetchAttempted = useRef(false);

  useEffect(() => {
    if (status === 'loading') {
      // Session is still being fetched - don't touch anything yet
      return;
    }

    if (status === 'authenticated' && session?.user) {
      hasSeenAuthenticated.current = true;

      const role = (session.user as { role?: string }).role || 'USER';
      const name = session.user.name || '';
      const email = session.user.email || '';

      if (name) {
        // Session has the name - update auth with full data
        setAuth({ name, email, role });
      } else {
        // Session is authenticated but name is missing - self-heal from profile API
        const storeName = useAppStore.getState().userName;
        if (!storeName && !profileFetchAttempted.current) {
          profileFetchAttempted.current = true;
          // Fetch from profile API to get the name
          fetch('/api/user/profile')
            .then((res) => res.ok ? res.json() : null)
            .then((data) => {
              if (data?.name) {
                setAuth({ name: data.name, email: data.email || email, role: data.role || role });
              } else {
                // Even profile API didn't have the name - just set what we have
                setAuth({ name: '', email, role });
              }
            })
            .catch(() => {
              setAuth({ name: '', email, role });
            });
        } else {
          // Store already has a name or we already tried - just update the rest
          setAuth({ name: storeName, email, role });
        }
      }
    } else if (status === 'unauthenticated') {
      // Read current state directly from store (avoids dependency loop)
      const { isAuthenticated, authSetAt } = useAppStore.getState();

      if (isAuthenticated) {
        const timeSinceAuthSet = Date.now() - authSetAt;

        if (timeSinceAuthSet < AUTH_GRACE_PERIOD_MS) {
          // Auth was set recently - this might be a race condition after login.
          // Wait for the grace period to pass, then re-check.
          const remainingTime = AUTH_GRACE_PERIOD_MS - timeSinceAuthSet;
          const timer = setTimeout(() => {
            // Re-check after the grace period
            const currentState = useAppStore.getState();
            if (currentState.isAuthenticated && !hasSeenAuthenticated.current) {
              // Still no confirmed session from NextAuth after grace period - session is truly invalid
              clearAuth();
            }
          }, remainingTime + 1000); // Add 1s buffer
          return () => clearTimeout(timer);
        } else {
          // Auth was set long ago and NextAuth says unauthenticated - session expired
          clearAuth();
        }
      } else {
        // Not authenticated in store either - just update session status
        setSessionStatus('unauthenticated');
      }
    }
  }, [session, status, setAuth, clearAuth, setSessionStatus]);
}
